# Universal List Elements: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Elements are records of a universal list. Each element stores list field values: text, numbers, dates, files, links to CRM, and other data. Fields can be added and configured using the methods [lists.field.*](../fields/index.md).

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [How to add list elements](https://helpdesk.bitrix24.com/open/16701764/)

## Getting Started with Elements

1. Retrieve list parameters using the [lists.get](../lists/lists-get.md) method
2. Retrieve list fields using the [lists.field.get](../fields/lists-field-get.md) method to know property identifiers, their types, and required fields
3. Create an element using the [lists.element.add](./lists-element-add.md) method
4. Retrieve, update, and delete elements using the [lists.element.get](./lists-element-get.md), [lists.element.update](./lists-element-update.md), and [lists.element.delete](./lists-element-delete.md) methods
5. Retrieve links to files from element properties using the [lists.element.get.file.url](./lists-element-get-file-url.md) method

## Working with Elements

**How to specify a list and an element.** In all methods, pass the list type `IBLOCK_TYPE_ID` and either `IBLOCK_ID` or `IBLOCK_CODE`. For workgroup lists `lists_socnet`, also pass `SOCNET_GROUP_ID`. Specify an element by its identifier `ELEMENT_ID` or by its symbolic code `ELEMENT_CODE`. The code is set when the element is created and must be unique within the list.

**Fields and properties.** System fields are passed by name, for example `NAME`. Properties are passed with the key `PROPERTY_<identifier>`, for example `PROPERTY_951`. In the response, property values are returned as an object where the key is the value identifier. The value format for each property type is described in the [lists.element.add](./lists-element-add.md#parametr-fields) method.

**Full overwrite on update.** The [lists.element.update](./lists-element-update.md) method saves the element as a whole: fields that are not passed are cleared. Before updating, retrieve the current values using the [lists.element.get](./lists-element-get.md) method.

**Pagination.** The [lists.element.get](./lists-element-get.md) method returns up to 50 elements per request. Request the next page with the `start` parameter.

**REST 3.0 methods.** The [iblock.element.*](../../iblock/index.md) methods read elements only from information blocks with REST access enabled, so in cloud Bitrix24 work with elements using the `lists.element.*` methods. For details, see the [universal lists overview](../index.md).

## Relationships with Other Objects {#relations}

**Universal Lists.** Elements are created within lists. The list type, identifier, and code are returned by the [lists.get](../lists/lists-get.md) method. You can create a list using the [lists.add](../lists/lists-add.md) method.

**List Sections.** An element can be placed in a section using the parameter `IBLOCK_SECTION_ID` and moved to another section with the `FIELDS.IBLOCK_SECTION_ID` field of the [lists.element.update](./lists-element-update.md) method. To select the elements of a section, pass the `SECTION_ID` field in the [lists.element.get](./lists-element-get.md) filter. The section identifier can be obtained using the method [lists.section.get](../sections/lists-section-get.md).

**Elements from Other Lists.** The field type Link to elements connects elements from different lists. In such a field, you can select another list and specify its elements as values. The `ID` of the selected elements is stored within the field, while their names are displayed.

For example, the Size field in the Products list can refer to elements of the Sizes list.

The value is passed to the `PROPERTY_<property identifier>` property as the identifier of an element from another list, for example `"PROPERTY_957": ["131", "133"]`. The property identifier is returned by the [lists.field.get](../fields/lists-field-get.md) method, the list identifier by [lists.get](../lists/lists-get.md), and element identifiers by [lists.element.get](./lists-element-get.md).

**CRM Objects.** The field type Link to CRM elements connects list elements with CRM objects: [leads](../../crm/leads/index.md), [deals](../../crm/deals/index.md), [SPAs](../../crm/universal/index.md), [contacts](../../crm/contacts/index.md), and [companies](../../crm/companies/index.md). In list elements, this field is displayed as a link to the CRM object, and in the CRM card itself, a tab with the list name appears.

The format of the field value depends on the settings:

- If the field settings allow linking to only one object type, fill the field value with the [object identifier](../../crm/data-types.md#crm-binding-format-previous) without a prefix, for example `3`

- If linking to multiple object types is allowed, fill the field value with the [identifier with a type prefix](../../crm/data-types.md#crm-binding-format-previous), for example `C_3` — a contact with the identifier `3`. Type prefixes are listed in the [CRM Object Type](../../crm/data-types.md#object_type) table

**Users.** To work with users in list elements, fields of type Link to employee, Created by, and Modified by are used. The values in the Created by and Modified by fields are automatically filled by the system. In a field of type Link to employee, pass the user identifier to the `PROPERTY_<property identifier>` property, for example `"PROPERTY_951": ["15"]`.

The property identifier is returned by the [lists.field.get](../fields/lists-field-get.md) method, and the user identifier by [user.get](../../user/user-get.md).

**Drive.** The field type File (Drive) connects list elements with the Drive. To add a file to the element's field:

- upload the file to Drive using the methods [disk.folder.uploadfile](../../disk/folder/disk-folder-upload-file.md) or [disk.storage.uploadfile](../../disk/storage/disk-storage-upload-file.md)

- obtain the `ID` of the uploaded file

- attach the file using the methods [lists.element.add](./lists-element-add.md) or [lists.element.update](./lists-element-update.md), passing the `ID` with the `n` prefix, for example `n4213`

The download link for an attached file is returned by the [lists.element.get.file.url](./lists-element-get-file-url.md) method.

## Overview of Methods {#all-methods}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Who can execute the method: depending on the method

#|
|| **Method** | **Description** ||
|| [lists.element.add](./lists-element-add.md) | Creates a list element ||
|| [lists.element.update](./lists-element-update.md) | Updates a list element ||
|| [lists.element.get](./lists-element-get.md) | Returns an element or a list of elements ||
|| [lists.element.delete](./lists-element-delete.md) | Deletes a list element ||
|| [lists.element.get.file.url](./lists-element-get-file-url.md) | Returns links to files from an element property ||
|#
