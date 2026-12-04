# Details in CRM: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Details are separate CRM objects that store the legal data of a contact or company: tax and registration numbers, banking details, and addresses. The document generator uses details to fill in invoices, acts, and contracts.

The `Details` field is available:
- in contacts and companies — where buyer data is stored
- in your companies — where your company's data as the seller is stored. Your companies are located in a separate section of the CRM settings

{% note warning "" %}

For new development, use the requisite methods in [REST 3.0](../rest-v3/requisites/index.md) — see the replacement table in [Current API Version](#actual-version). Retain the methods of this section in existing integrations and where REST 3.0 has no equivalent.

{% endnote %}

> Quick navigation: [all methods and events](#all-methods)
>
> User documentation: [add company details](https://helpdesk.bitrix24.com/open/5870771/), [use of company details](https://helpdesk.bitrix24.com/open/16059544/)

## Current API Version {#actual-version}

Requisite methods in [REST 3.0](../rest-v3/requisites/index.md) include the owner type in their names, for example `crm.company.requisite.add` or `crm.contact.requisite.add`, and are called at `/rest/api/`. Replacements for all CRM methods are listed on the [Migrating to the New CRM Methods](../migration.md) page.

#|
|| **Previous Version Method** | **REST 3.0 Equivalent** ||
|| `crm.requisite.*` | [crm.&lt;type&gt;.requisite.*](../rest-v3/requisites/index.md). The requisites of all contacts and companies at once are returned by [crm.requisite.list](../rest-v3/requisites/crm-requisite-list-rest-v3.md) ||
|| `crm.requisite.bankdetail.*` | [crm.&lt;type&gt;.requisite.bankrequisite.*](../rest-v3/requisites/crm-entity-requisite-bank-requisite-add-rest-v3.md) ||
|| `crm.address.*` | Requisite addresses — [crm.&lt;type&gt;.requisite.address.*](../rest-v3/requisites/crm-entity-requisite-address-add-rest-v3.md), addresses of contacts, companies, and leads — [crm.&lt;type&gt;.address.*](../rest-v3/addresses/index.md) ||
|| `crm.requisite.link.*` | Client requisites — [crm.&lt;type&gt;.clientrequisite.*](../rest-v3/requisites/crm-entity-client-requisite-get-rest-v3.md), my company requisites in a deal and invoice — [crm.&lt;type&gt;.mycompanyrequisite.*](../rest-v3/requisites/crm-entity-my-company-requisite-get-rest-v3.md). The my company requisite in an estimate and SPA item can be selected only with the `crm.requisite.link.*` methods ||
|| `crm.requisite.preset.list`, `crm.requisite.preset.get` | [crm.&lt;type&gt;.requisite.preset.list](../rest-v3/requisites/crm-entity-requisite-preset-list-rest-v3.md), [crm.&lt;type&gt;.requisite.preset.get](../rest-v3/requisites/crm-entity-requisite-preset-get-rest-v3.md) ||
|| Other `crm.requisite.preset.*`, `crm.requisite.preset.field.*`, `crm.requisite.userfield.*` | No equivalent, use the previous version methods ||
|#

## How to Choose a Section

Requisite methods are split into subsections by the objects they work with.

#|
|| **If You Need To** | **Open the Section** ||
|| Create a requisite for a contact or company, retrieve or update its data | [Universal Company Details](./universal/index.md) ||
|| Add a legal, actual, or other address to a requisite | [Addresses](./addresses/index.md) ||
|| Store a bank account, BIC, and other payment data | [Banking Details](./bank-detail/index.md) ||
|| Specify which requisites to insert into an invoice, quote, or deal | [Linking Company Details to CRM Objects](./links/index.md) ||
|| Manage the set of requisite fields for a country or counterparty type | [Requisite Templates](./presets/index.md) and [Customizable Template Fields](./presets/fields/index.md) ||
|| Add a custom field to a requisite | [CRM Company Details Custom Fields](./user-fields/index.md) ||
|| Receive notifications about requisite changes | [Events](./events/index.md) ||
|#

## Getting Started

This sequence is for the previous version methods. For new development, use the equivalents in [Current API Version](#actual-version).

1. Choose a requisite template — it defines the set of fields. The list of templates is returned by the [crm.requisite.preset.list](./presets/crm-requisite-preset-list.md) method
2. Create a requisite using the [crm.requisite.add](./universal/crm-requisite-add.md) method. Pass the template identifier to it, along with the type and identifier of the owner — a contact or a company
3. Supplement the requisite with [addresses](./addresses/index.md) and [banking details](./bank-detail/index.md) if they are needed in documents
4. Link the requisite to a deal, invoice, or quote using the methods of the [Linking Company Details to CRM Objects](./links/index.md) section so that it is inserted into printed forms

## Connection of Details with Other CRM Entities

**Contact.** A requisite is linked to a contact by the fields `ENTITY_TYPE_ID = 3` and `ENTITY_ID` — the contact identifier. The default details template is Person.

**Company.** A requisite is linked to a company by the fields `ENTITY_TYPE_ID = 4` and `ENTITY_ID` — the company identifier. The default details template is Company.

**My Company.** The details of the company selected as the main seller are automatically filled in all documents.

**Address.** A separate entity accessible through the standard `Address` field. Addresses can only be linked to requisites or leads. To work with addresses, use the group of methods [crm.address.*](./addresses/index.md), where the requisite identifier is passed in the `ENTITY_ID` parameter.

**Documents.** Any printed forms: invoices, acts, contracts, and others generated through the document generator. Which requisites end up in a document is determined by the link registered with the [crm.requisite.link.*](./links/index.md) methods.

**Details template.** Each requisite is created from a template that defines its set of fields for a country and counterparty type. How templates and their fields work is described in the [Requisite Templates](./presets/index.md) section.

{% note tip "User Documentation" %}

- [Updates in working with addresses and contact or company details in CRM](https://helpdesk.bitrix24.com/open/11785262/)
- [Documents in CRM: how to create and send in a couple of minutes](https://helpdesk.bitrix24.com/open/19441484/)
- [Contact or company details templates](https://helpdesk.bitrix24.com/open/5869609/)

{% endnote %}

## Overview of Methods and Events {#all-methods}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute methods: depending on the method — access permissions are checked against the object that owns the requisite

### Basic

{% list tabs %}

- Methods

    #| 
    || **Method** | **Description** ||
    || [crm.requisite.add](./universal/crm-requisite-add.md) | Creates a new requisite ||
    || [crm.requisite.update](./universal/crm-requisite-update.md) | Updates an existing requisite ||
    || [crm.requisite.get](./universal/crm-requisite-get.md) | Returns a requisite by ID ||
    || [crm.requisite.list](./universal/crm-requisite-list.md) | Returns a list of requisites by filter ||
    || [crm.requisite.delete](./universal/crm-requisite-delete.md) | Deletes a requisite and all associated objects ||
    || [crm.requisite.fields](./universal/crm-requisite-fields.md) | Returns the description of requisite fields ||
    |#

- Events

    #| 
    || **Event** | **Triggered** ||
    || [onCrmRequisiteAdd](./events/on-crm-requisite-add.md) | When a requisite is added ||
    || [onCrmRequisiteUpdate](./events/on-crm-requisite-update.md) | When a requisite is modified ||
    || [onCrmRequisiteDelete](./events/on-crm-requisite-delete.md) | When a requisite is deleted ||
    |#

{% endlist %}

### Addresses

{% list tabs %}

- Methods 

    #| 
    || **Method** | **Description** ||
    || [crm.address.add](./addresses/crm-address-add.md) | Adds a new address for a requisite or lead ||
    || [crm.address.update](./addresses/crm-address-update.md) | Modifies an address for a requisite or lead ||
    || [crm.address.list](./addresses/crm-address-list.md) | Returns a list of addresses by filter ||
    || [crm.address.delete](./addresses/crm-address-delete.md) | Deletes an address ||
    || [crm.address.fields](./addresses/crm-address-fields.md) | Returns the formal description of address fields ||
    |#

- Events

    #| 
    || **Event** | **Triggered** ||
    || [onCrmAddressRegister](./events/on-crm-address-register.md) | When an address is registered ||
    || [onCrmAddressUnregister](./events/on-crm-address-unregister.md) | When an address is deleted ||
    |#

{% endlist %}

### Banking Details

{% list tabs %}

- Methods 

    #| 
    || **Method** | **Description** ||
    || [crm.requisite.bankdetail.add](./bank-detail/crm-requisite-bank-detail-add.md) | Creates a new banking requisite ||
    || [crm.requisite.bankdetail.update](./bank-detail/crm-requisite-bank-detail-update.md) | Modifies an existing banking requisite ||
    || [crm.requisite.bankdetail.get](./bank-detail/crm-requisite-bank-detail-get.md) | Returns a banking requisite by ID ||
    || [crm.requisite.bankdetail.list](./bank-detail/crm-requisite-bank-detail-list.md) | Returns a list of banking requisites by filter ||
    || [crm.requisite.bankdetail.delete](./bank-detail/crm-requisite-bank-detail-delete.md) | Deletes a banking requisite ||
    || [crm.requisite.bankdetail.fields](./bank-detail/crm-requisite-bank-detail-fields.md) | Returns the formal description of banking requisite fields ||
    |#

- Events

    #| 
    || **Event** | **Triggered** ||
    || [onCrmBankDetailAdd](./events/on-crm-bank-detail-add.md) | When a banking requisite is added ||
    || [onCrmBankDetailUpdate](./events/on-crm-bank-detail-update.md) | When a banking requisite is modified ||
    || [onCrmBankDetailDelete](./events/on-crm-bank-detail-delete.md) | When a banking requisite is deleted ||
    |#

{% endlist %}

### Custom Requisite Fields

{% list tabs %}

- Methods 

    #| 
    || **Method** | **Description** ||
    || [crm.requisite.userfield.add](./user-fields/crm-requisite-userfield-add.md) | Creates a new custom field for a requisite ||
    || [crm.requisite.userfield.update](./user-fields/crm-requisite-userfield-update.md) | Modifies an existing custom field for a requisite ||
    || [crm.requisite.userfield.get](./user-fields/crm-requisite-userfield-get.md) | Returns a custom field for a requisite by ID ||
    || [crm.requisite.userfield.list](./user-fields/crm-requisite-userfield-list.md) | Returns a list of custom fields for a requisite by filter ||
    || [crm.requisite.userfield.delete](./user-fields/crm-requisite-userfield-delete.md) | Deletes a custom field for a requisite ||
    |#

- Events

    #| 
    || **Event** | **Triggered** ||
    || [onCrmRequisiteUserFieldAdd](./events/on-crm-requisite-user-field-add.md) | When a custom field is added ||
    || [onCrmRequisiteUserFieldUpdate](./events/on-crm-requisite-user-field-update.md) | When a custom field is modified ||
    || [onCrmRequisiteUserFieldDelete](./events/on-crm-requisite-user-field-delete.md) | When a custom field is deleted ||
    || [onCrmRequisiteUserFieldSetEnumValues](./events/on-crm-requisite-user-field-set-enum-values.md) | When the set of values for a custom field of list type is modified ||
    |#

{% endlist %}

### Connections of Requisites with CRM Entities

#| 
|| **Method** | **Description** ||
|| [crm.requisite.link.register](./links/crm-requisite-link-register.md) | Registers the connection of requisites with an entity ||
|| [crm.requisite.link.get](./links/crm-requisite-link-get.md) | Returns the connection of requisites with an entity ||
|| [crm.requisite.link.list](./links/crm-requisite-link-list.md) | Returns a list of requisites connections by filter ||
|| [crm.requisite.link.unregister](./links/crm-requisite-link-unregister.md) | Deletes the connection of requisites with an entity ||
|| [crm.requisite.link.fields](./links/crm-requisite-link-fields.md) | Returns the formal description of fields for requisites connections ||
|#

### Requisites Templates

#| 
|| **Method** | **Description** ||
|| [crm.requisite.preset.add](./presets/crm-requisite-preset-add.md) | Creates a new requisites template ||
|| [crm.requisite.preset.update](./presets/crm-requisite-preset-update.md) | Modifies a requisites template ||
|| [crm.requisite.preset.get](./presets/crm-requisite-preset-get.md) | Returns a requisites template by ID ||
|| [crm.requisite.preset.list](./presets/crm-requisite-preset-list.md) | Returns a list of requisites templates by filter ||
|| [crm.requisite.preset.delete](./presets/crm-requisite-preset-delete.md) | Deletes a requisites template ||
|| [crm.requisite.preset.countries](./presets/crm-requisite-preset-countries.md) | Returns the list of countries available for requisites templates ||
|| [crm.requisite.preset.fields](./presets/crm-requisite-preset-fields.md) | Returns the formal description of fields for requisites templates ||
|#

### Customizable Requisite Template Fields

#| 
|| **Method** | **Description** ||
|| [crm.requisite.preset.field.add](./presets/fields/crm-requisite-preset-field-add.md) | Adds a customizable field to the requisites template ||
|| [crm.requisite.preset.field.update](./presets/fields/crm-requisite-preset-field-update.md) | Modifies a customizable field in the requisites template ||
|| [crm.requisite.preset.field.get](./presets/fields/crm-requisite-preset-field-get.md) | Returns the description of a customizable field in the requisites template by ID ||
|| [crm.requisite.preset.field.list](./presets/fields/crm-requisite-preset-field-list.md) | Returns a list of all customizable fields for a specific requisites template ||
|| [crm.requisite.preset.field.delete](./presets/fields/crm-requisite-preset-field-delete.md) | Deletes a customizable field from the requisites template ||
|| [crm.requisite.preset.field.availabletoadd](./presets/fields/crm-requisite-preset-field-available-to-add.md) | Returns fields available for addition to the specified requisites template ||
|| [crm.requisite.preset.field.fields](./presets/fields/crm-requisite-preset-field-fields.md) | Returns a formal description of a customizable field in the requisites template ||
|#