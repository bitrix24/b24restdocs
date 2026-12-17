# CRM Items in REST 3.0: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note info "" %}

These methods belong to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The methods in this group create, update, retrieve, and delete CRM items: deals, leads, contacts, companies, estimates, invoices, my companies, and SPA items. The object type is part of the method name: `crm.deal.add` creates a deal, `crm.lead.add` creates a lead, and `crm.smartprocess1038.add` creates an SPA item with the type ID `1038`. Separate methods return the current user's permissions for an item, set the primary company of a contact, create a deal from an estimate, and create an invoice or estimate from a deal.

> Quick navigation: [all methods](#all-methods)

## Object Types and Method Names

The documentation has one page per action that covers all object types. Each page starts with a table that lists the method name for every type.

#|
|| **Object type** | **Segment in the method name** | **Example** | **Fields** ||
|| Deal | `deal` | `crm.deal.add` | [Deal fields](./fields-deal.md) ||
|| Lead | `lead` | `crm.lead.add` | [Lead fields](./fields-lead.md) ||
|| Contact | `contact` | `crm.contact.add` | [Contact fields](./fields-contact.md) ||
|| Company | `company` | `crm.company.add` | [Company fields](./fields-company.md) ||
|| Vendor contact | `contractorcontact` | `crm.contractorcontact.add` | [Contact fields](./fields-contact.md) ||
|| Signing contact | `documentcontact` | `crm.documentcontact.add` | [Contact fields](./fields-contact.md) ||
|| Vendor | `contractorcompany` | `crm.contractorcompany.add` | [Company fields](./fields-company.md) ||
|| Estimate | `quote` | `crm.quote.add` | [Estimate fields](./fields-quote.md) ||
|| Invoice | `smartinvoice` | `crm.smartinvoice.add` | [Invoice fields](./fields-smart-invoice.md) ||
|| My company | `mycompany` | `crm.mycompany.add` | [My company fields](./fields-my-company.md) ||
|| SPA | `smartprocess<entityTypeId>` | `crm.smartprocess1038.add` | [SPA fields](./fields-smart-process.md) ||
|#

The SPA type ID `entityTypeId` is returned by the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method. The method name is written in lowercase: `crm.smartinvoice.add`, not `crm.smartInvoice.add`.

The set of methods available for an SPA depends on the settings of its type. For example, if client linking is disabled for the type, it has no `setprimarycontact` method. The fields that depend on the settings are described on the [SPA fields](./fields-smart-process.md) page.

## Getting Started

1. Look up the fields of the object type on its fields page or with the [crm.&lt;type&gt;.field.list](../fields/crm-entity-field-list-rest-v3.md) method. The method shows which fields can be edited, filtered, and sorted
2. Create an item with the [crm.&lt;type&gt;.add](./crm-entity-add-rest-v3.md) method. Leads, companies, and my companies require the `title` field, and contacts require `name` or `lastName`. To create an item based on an existing one, use [crm.&lt;type&gt;.copy](./crm-entity-copy-rest-v3.md): the method copies fields and product rows, and you can override values in `fields`. Activities are not copied, and CRM documents do not have this method
3. Retrieve an item with the [crm.&lt;type&gt;.get](./crm-entity-get-rest-v3.md) method or a list of items with the [crm.&lt;type&gt;.list](./crm-entity-list-rest-v3.md) method. Without the `select` parameter, these methods return only `id`: list the fields you need in `select`
4. Update an item with the [crm.&lt;type&gt;.update](./crm-entity-update-rest-v3.md) method. To add or remove a single value of a multiple field, such as a phone number or a contact, use [crm.&lt;type&gt;.addfieldvalue](./crm-entity-add-field-value-rest-v3.md) and [crm.&lt;type&gt;.deletefieldvalue](./crm-entity-delete-field-value-rest-v3.md). To check in advance whether the user can update and delete the item and which stages they can move it to, use the [crm.&lt;type&gt;.permissions.get](./crm-entity-permissions-get-rest-v3.md) method
5. Delete an item with the [crm.&lt;type&gt;.delete](./crm-entity-delete-rest-v3.md) method
6. If several CRM items refer to the same client or the same deal, merge them with the [crm.&lt;type&gt;.duplicate.merge](./crm-entity-duplicate-merge-rest-v3.md) method

## My Company

My company is the company on whose behalf you work with clients: its requisites are filled in on invoices and documents. The `crm.company.*` methods do not return my companies, and the `crm.mycompany.*` methods do not return client companies.

The `crm.mycompany.*` methods, except `getdefault`, are available only to a CRM administrator. To read the name, contacts, and requisites of my company without administrator permissions, use [crm.mycompany.basic.get](./crm-my-company-basic-get-rest-v3.md) and [crm.mycompany.basic.list](./crm-my-company-basic-list-rest-v3.md): they require only the permission to view companies, invoices, or documents.

The default my company is the one CRM fills in as the seller on invoices and documents when no company is selected. The [crm.mycompany.getdefault](./crm-my-company-get-default-rest-v3.md) method returns it without administrator permissions, and only a CRM administrator can set it with the [crm.mycompany.setdefault](./crm-my-company-set-default-rest-v3.md) method.

## Vendors and Signing Contacts {#system-categories}

Vendor contacts and companies, as well as contacts for signing documents, are stored in system pipelines of contacts and companies. The `crm.contact.*` and `crm.company.*` methods do not return such records. They have separate groups of methods:

#|
|| **Method group** | **Records** | **Methods** ||
|| `crm.contractorcontact.*` | Vendor contacts, the system contact pipeline with the code `CATALOG_CONTRACTOR_CONTACT` | Same as `crm.contact.*` ||
|| `crm.documentcontact.*` | Contacts for signing documents, the system contact pipeline with the code `SMART_DOCUMENT_CONTACT` | Same as `crm.contact.*` ||
|| `crm.contractorcompany.*` | Vendors, the system company pipeline with the code `CATALOG_CONTRACTOR_COMPANY` | Same as `crm.company.*` ||
|#

The parameters, fields, and responses of these groups match the contact and company methods. They have no separate pages: the method name for each group is listed in the "Method Name for the Object Type" table on the method page. For example, a vendor contact is created by the `crm.contractorcontact.add` method following the rules of [crm.&lt;type&gt;.add](./crm-entity-add-rest-v3.md), and its fields are described on the [contact fields](./fields-contact.md) page.

The pipeline is defined by the method group, so you do not need to pass it. The `crm.contractorcontact.add` method creates a contact directly in the vendor pipeline. The methods for items, requisites, addresses, activities, comments, history, and card views work only with records of their own pipeline. For a record ID from another pipeline, they return the error "Entity with ID `2185` was not found".

{% note warning "" %}

Settings methods apply to all contacts or all companies, not only to the records of the group: `category.*`, `field.get`, `field.list`, `field.custom.*`, `field.custom.enum.*`, `history.field.*`, `activity.field.*`, `requisite.preset.*`. For example, `crm.contractorcontact.field.custom.add` creates a custom field for all contacts, and `crm.contractorcontact.category.list` returns all contact pipelines.

{% endnote %}

How to set up a vendor for inventory documents is described in the article [How to Create a Vendor in CRM](../../../../tutorials/crm/how-to-add-crm-objects/how-to-add-contractor.md).

## Relationship with Other Objects

A CRM item is linked to pipelines, custom fields, contacts and companies, other CRM items, products, requisites, activities, change history, the recycle bin, and the card view.

**Pipelines and stages.** The item's pipeline is stored in the `categoryId` field, and its stage in `stageId`. Retrieve the values with the [crm.&lt;type&gt;.category.list](../categories/crm-entity-category-list-rest-v3.md) and [crm.&lt;type&gt;.category.stage.list](../categories/crm-entity-category-stage-list-rest-v3.md) methods. Deals, contacts, companies, and SPAs have pipelines; deals and SPAs have stages. The stages of the current pipeline to which the user can move the item are returned by the [crm.&lt;type&gt;.permissions.get](./crm-entity-permissions-get-rest-v3.md) method in the `allowedStagesId` field.

**Custom fields.** Values are passed in the same `fields` object by field name, for example, `UF_CRM_1687529546`. The fields themselves are created and updated by the [crm.&lt;type&gt;.field.custom.*](../fields/crm-entity-field-custom-list-rest-v3.md) group of methods.

**Contacts and companies.** Deals, leads, estimates, invoices, and SPA items are linked to contacts via the `contactsId` field and to a company via `companyId`. The primary contact is set by the [crm.&lt;type&gt;.setprimarycontact](./crm-entity-set-primary-contact-rest-v3.md) method. A contact is linked to companies via the `companiesId` field, and its primary company is returned in `companyId`. The primary company of a contact is set by the [crm.contact.setprimarycompany](./crm-contact-set-primary-company-rest-v3.md) method.

**Estimate and deal.** A deal is created based on an estimate by the [crm.quote.convert](./crm-quote-convert-rest-v3.md) method with `entityTypeId` equal to `2`. The method checks the required deal fields and runs the deal's automation rules and workflows. The estimate's custom fields must be synchronized with the deal fields, otherwise the deal is not created.

**Lead, deal, contact, and company.** A deal, contact, or company is created from a lead by the [crm.lead.convert](./crm-lead-convert-rest-v3.md) method: `entityTypeIds` is `[2]` for a deal, `[3]` for a contact, `[4]` for a company. The method binds an existing contact and company by the `contactId` and `companyId` parameters and moves the lead to the `CONVERTED` stage.

**Deal, invoice, and estimate.** An invoice or estimate is created based on a deal by the [crm.deal.convert](./crm-deal-convert-rest-v3.md) method: `entityTypeIds` is `[31]` for an invoice or `[7]` for an estimate. The deal's title, amount, currency, client, and products are transferred to the document. Each call creates a new document.

**Product rows.** Products of deals, leads, estimates, invoices, and SPAs are stored separately from the item fields. They are handled by the [crm.&lt;type&gt;.productrow.*](../product-rows/crm-entity-product-row-list-rest-v3.md) group of methods.

**Requisites and addresses.** Requisites and addresses of contacts and companies are separate objects. Their methods are described in the [crm.&lt;type&gt;.requisite.*](../requisites/crm-entity-requisite-list-rest-v3.md) and [crm.&lt;type&gt;.address.*](../addresses/crm-entity-address-list-rest-v3.md) groups.

**Activities.** The item's activities are returned by the [crm.&lt;type&gt;.activity.list](../activities/crm-entity-activity-list-rest-v3.md) method, calls by [crm.&lt;type&gt;.activity.call.list](../activities/crm-entity-activity-call-list-rest-v3.md), and Open Channel chats by [crm.&lt;type&gt;.activity.openline.list](../activities/crm-entity-activity-openline-list-rest-v3.md).

**History and recycle bin.** The history of item field changes is returned by the [crm.&lt;type&gt;.history.list](../history/crm-entity-history-list-rest-v3.md) method, and the stage history by [crm.&lt;type&gt;.stagehistory.list](../history/crm-entity-stage-history-list-rest-v3.md). If the recycle bin is enabled for the object type, a deleted item goes there. The list of deleted items is returned by [crm.recyclebin.list](../recyclebin/crm-recyclebin-list-rest-v3.md), and an item is restored by [crm.recyclebin.restore](../recyclebin/crm-recyclebin-restore-rest-v3.md). A restored item gets a new ID.

**Item card.** The fields and blocks a user sees in the item card are defined by [card views](../detail-page-layout/index.md).

## Overview of Methods {#all-methods}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permissions for items of this CRM object type. For my company, a CRM administrator

### Main

#|
|| **Method** | **Description** ||
|| [crm.&lt;type&gt;.add](./crm-entity-add-rest-v3.md) | Creates an item ||
|| [crm.&lt;type&gt;.update](./crm-entity-update-rest-v3.md) | Updates an item ||
|| [crm.&lt;type&gt;.get](./crm-entity-get-rest-v3.md) | Returns an item by ID ||
|| [crm.&lt;type&gt;.list](./crm-entity-list-rest-v3.md) | Returns a list of items with filtering, sorting, and pagination ||
|| [crm.&lt;type&gt;.copy](./crm-entity-copy-rest-v3.md) | Creates a copy of an item, values of fields can be overridden in `fields` ||
|| [crm.&lt;type&gt;.delete](./crm-entity-delete-rest-v3.md) | Deletes an item ||
|| [crm.&lt;type&gt;.duplicate.merge](./crm-entity-duplicate-merge-rest-v3.md) | Merges duplicates into the primary item and deletes them. If field values conflict, returns a list of conflicts ||
|| [crm.&lt;type&gt;.aggregate](./crm-entity-aggregate-rest-v3.md) | Counts items by filter ||
|| [crm.&lt;type&gt;.permissions.get](./crm-entity-permissions-get-rest-v3.md) | Returns the current user's permissions for an item: update, deletion, and available stages ||
|| [crm.&lt;type&gt;.permissions.field.list](./crm-entity-permissions-field-list-rest-v3.md) | Returns a list of item permission fields ||
|| [crm.&lt;type&gt;.permissions.field.get](./crm-entity-permissions-field-get-rest-v3.md) | Returns the description of an item permission field by name ||
|| [crm.quote.convert](./crm-quote-convert-rest-v3.md) | Creates a deal from an estimate ||
|| [crm.deal.convert](./crm-deal-convert-rest-v3.md) | Creates an invoice or estimate from a deal ||
|| [crm.lead.convert](./crm-lead-convert-rest-v3.md) | Converts a lead to a deal, contact, or company ||
|#

### Multiple Fields and Contacts

#|
|| **Method** | **Description** ||
|| [crm.&lt;type&gt;.addfieldvalue](./crm-entity-add-field-value-rest-v3.md) | Adds a value to a multiple field and keeps the other values ||
|| [crm.&lt;type&gt;.deletefieldvalue](./crm-entity-delete-field-value-rest-v3.md) | Removes a value from a multiple field and keeps the other values ||
|| [crm.&lt;type&gt;.setprimarycontact](./crm-entity-set-primary-contact-rest-v3.md) | Makes a linked contact primary ||
|| [crm.contact.setprimarycompany](./crm-contact-set-primary-company-rest-v3.md) | Makes a linked company primary for a contact ||
|#

### My Company

#|
|| **Method** | **Description** ||
|| [crm.mycompany.basic.get](./crm-my-company-basic-get-rest-v3.md) | Returns the name, contacts, and requisites of my company ||
|| [crm.mycompany.basic.list](./crm-my-company-basic-list-rest-v3.md) | Returns a list of my companies with contacts and requisites ||
|| [crm.mycompany.getdefault](./crm-my-company-get-default-rest-v3.md) | Returns the ID of the default my company ||
|| [crm.mycompany.setdefault](./crm-my-company-set-default-rest-v3.md) | Sets the default my company ||
|#

### Object Fields

#|
|| **Page** | **Description** ||
|| [Deal fields](./fields-deal.md) | Deal fields, their types and attributes ||
|| [Lead fields](./fields-lead.md) | Lead fields, their types and attributes ||
|| [Contact fields](./fields-contact.md) | Contact fields, their types and attributes ||
|| [Company fields](./fields-company.md) | Company fields, their types and attributes ||
|| [Estimate fields](./fields-quote.md) | Estimate fields, their types and attributes ||
|| [Invoice fields](./fields-smart-invoice.md) | Invoice fields, their types and attributes ||
|| [My company fields](./fields-my-company.md) | My company fields, their types and attributes ||
|| [SPA fields](./fields-smart-process.md) | SPA fields and how they depend on the type settings ||
|#
