# CRM Company Details Custom Fields: Methods Overview

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Company details custom fields supplement the standard set of company details fields with integration-specific or business-specific data.

General rules for working with custom fields are described on the [Custom Fields in CRM](../../universal/user-defined-fields/index.md) page.

> Quick navigation: [All Methods](#all-methods)
>
> User documentation: [Custom Fields in CRM](https://helpdesk.bitrix24.com/open/22067852/)

## Getting Started

1. Select a data type `USER_TYPE_ID` from the [Data Types](#types) section
2. Create the field using the [crm.requisite.userfield.add](./crm-requisite-userfield-add.md) method. Pass `FIELD_NAME`, for example `CONTRACT_NUMBER`: the method adds the `UF_CRM_` prefix itself
3. Add the field to the required requisite templates using the [crm.requisite.preset.field.add](../presets/fields/crm-requisite-preset-field-add.md) method so that it appears in the requisite form
4. Fill in the field value in requisites using the [crm.requisite.add](../universal/crm-requisite-add.md) and [crm.requisite.update](../universal/crm-requisite-update.md) methods
5. Retrieve the list of fields using the [crm.requisite.userfield.list](./crm-requisite-userfield-list.md) method, and update or delete a field using the [crm.requisite.userfield.update](./crm-requisite-userfield-update.md) and [crm.requisite.userfield.delete](./crm-requisite-userfield-delete.md) methods

## Relationship with Other Objects

A requisite custom field is linked to requisite templates and to the requisites of contacts and companies.

**Requisite template.** A created field is available to all requisites, but the requisite form shows only the fields of its template. To make the field appear in the form, add it to the template using the [crm.requisite.preset.field.add](../presets/fields/crm-requisite-preset-field-add.md) method: pass the field code in the `FIELD_NAME` parameter, for example `UF_CRM_CONTRACT_NUMBER`. The list of fields that can still be added to a template is returned by the [crm.requisite.preset.field.availabletoadd](../presets/fields/crm-requisite-preset-field-available-to-add.md) method. The template identifier is returned by the [crm.requisite.preset.list](../presets/crm-requisite-preset-list.md) method.

**Requisite.** The custom field value is stored in the requisite under the `FIELD_NAME` key. Pass it in `fields` of the [crm.requisite.add](../universal/crm-requisite-add.md) and [crm.requisite.update](../universal/crm-requisite-update.md) methods, for example `{"UF_CRM_CONTRACT_NUMBER": "C-15/2026"}`. To retrieve the values, use the [crm.requisite.list](../universal/crm-requisite-list.md) method with `select: ["ID", "UF_*"]`. When a field is deleted using the [crm.requisite.userfield.delete](./crm-requisite-userfield-delete.md) method, its values are deleted from all requisites.

## Custom Field Identifiers

- `ID` — the custom field identifier, for example `235`. It is returned by the [crm.requisite.userfield.add](./crm-requisite-userfield-add.md) and [crm.requisite.userfield.list](./crm-requisite-userfield-list.md) methods and is required for the `get`, `update`, and `delete` methods
- `ENTITY_ID` — the identifier of the object to which the custom field belongs. For requisites, it is always `CRM_REQUISITE`, the add method sets it itself
- `FIELD_NAME` — the symbolic code of the custom field with the `UF_CRM_` prefix, for example `UF_CRM_CONTRACT_NUMBER`. This code is used to add the field to a template and to fill it in a requisite. The code length, including the prefix, is up to 50 characters
- `USER_TYPE_ID` — the data type of the custom field. The type and code cannot be changed after the field is created

### Data Types {#types}

For requisites, use one of the four [custom field types](../../universal/user-defined-fields/crm-userfield-types.md): `string`, `boolean`, `double`, or `datetime`. Only these types can be selected when creating a field in the requisite template settings, and only their values are formatted by Bitrix24 when requisites are displayed in lists and when contacts and companies are exported.

The [crm.requisite.userfield.add](./crm-requisite-userfield-add.md) method also accepts other types, for example `integer` or `enumeration`, and such a field can be added to a template. However, in lists and exports its value is displayed as stored: for an `enumeration` field, it is the option identifier rather than its name.

## Fields Describing a Company Details Custom Field

Fields required at creation are marked with `*`. Default values and passing rules are described on the [crm.requisite.userfield.add](./crm-requisite-userfield-add.md) method page.

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../../../data-types.md) | Identifier of the custom field ||
|| **ENTITY_ID**
[`string`](../../../data-types.md) | Identifier of the object to which the custom field belongs. For requisites, this is always `CRM_REQUISITE` ||
|| **FIELD_NAME***
[`string`](../../../data-types.md) | Symbolic code. For requisites, it always starts with the prefix `UF_CRM_` ||
|| **USER_TYPE_ID***
[`string`](../../../data-types.md) | Data type. Which types to use for requisites is described in the [Data Types](#types) section ||
|| **XML_ID**
[`string`](../../../data-types.md) | External field code for exchange with external systems ||
|| **SORT**
[`integer`](../../../data-types.md) | Field sort order ||
|| **MULTIPLE**
[`char`](../../../data-types.md) | Indicator of multiplicity. Possible values:
- `Y` — yes
- `N` — no
||
|| **MANDATORY**
[`char`](../../../data-types.md) | Indicator of mandatory status. Possible values:
- `Y` — yes
- `N` — no
||
|| **SHOW_FILTER**
[`char`](../../../data-types.md) | Show in the list filter. Possible values:
- `N` — do not show
- `I` — exact match
- `E` — mask
- `S` — substring
||
|| **SHOW_IN_LIST**
[`char`](../../../data-types.md) | Whether to show in the list. Possible values:
- `Y` — yes
- `N` — no
||
|| **EDIT_IN_LIST**
[`char`](../../../data-types.md) | Allow user editing? Possible values:
- `Y` — yes
- `N` — no
||
|| **IS_SEARCHABLE**
[`char`](../../../data-types.md) | Whether the field values participate in search. Possible values:
- `Y` — yes
- `N` — no
||
|| **EDIT_FORM_LABEL**
[`string`](../../../data-types.md) or [`object`](../../../data-types.md) | Label in the edit form: a string for all languages or an object of the form `{"de": "Vertragsnummer", "en": "Contract number"}` ||
|| **LIST_COLUMN_LABEL**
[`string`](../../../data-types.md) or [`object`](../../../data-types.md) | Column header in the list. Same format as `EDIT_FORM_LABEL` ||
|| **LIST_FILTER_LABEL**
[`string`](../../../data-types.md) or [`object`](../../../data-types.md) | Field label in the filter. Same format as `EDIT_FORM_LABEL` ||
|| **ERROR_MESSAGE**
[`string`](../../../data-types.md) or [`object`](../../../data-types.md) | Error message shown when filling in the field. Same format as `EDIT_FORM_LABEL` ||
|| **HELP_MESSAGE**
[`string`](../../../data-types.md) or [`object`](../../../data-types.md) | Field hint. Same format as `EDIT_FORM_LABEL` ||
|| **LIST**
[`uf_enum_element`](../../../data-types.md#uf_enum_element) | List items. A detailed description of the item fields is available on the [{#T}](../../universal/user-defined-fields/crm-userfield-enumeration-fields.md) page ||
|| **SETTINGS**
[`object`](../../../data-types.md) | Additional settings that depend on the field type. A detailed description of the settings is available on the [{#T}](../../universal/user-defined-fields/crm-userfield-settings-fields.md) page ||
|#

## Overview of Methods {#all-methods}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the methods: depending on the method — a user with "read" access permission for requisites can read the fields, while only a CRM administrator can change the set of fields

#|
|| **Method** | **Description** ||
|| [crm.requisite.userfield.add](./crm-requisite-userfield-add.md) | Creates a custom field for a requisite ||
|| [crm.requisite.userfield.update](./crm-requisite-userfield-update.md) | Modifies a custom field for a requisite ||
|| [crm.requisite.userfield.get](./crm-requisite-userfield-get.md) | Returns a custom field for a requisite by identifier ||
|| [crm.requisite.userfield.list](./crm-requisite-userfield-list.md) | Returns a list of custom fields for requisites by filter ||
|| [crm.requisite.userfield.delete](./crm-requisite-userfield-delete.md) | Deletes a custom field for a requisite ||
|#
