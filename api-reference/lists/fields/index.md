# Universal List Fields: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Fields define the format and type of information that can be stored in list items: one field for the title, another for the date, and a third for the text description. Each field has a specified type: String, Creation Date, and HTML/Text. A complete list of field types is described in the `FIELDS` parameter of the [lists.field.add](./lists-field-add.md) method. Through field types, universal lists integrate with the CRM and Drive modules.

{% note warning "" %}

The type is set when creating the field and cannot be changed.

{% endnote %}

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Creating List Fields](https://helpdesk.bitrix24.com/open/16702950/)

## Getting Started with Fields

1. Retrieve list parameters using the [lists.get](../lists/lists-get.md) method.
2. Retrieve available field types using the [lists.field.type.get](./lists-field-type-get.md) method.
3. Create a field using the [lists.field.add](./lists-field-add.md) method or update an existing field using the [lists.field.update](./lists-field-update.md) method.
4. Retrieve and delete fields using the [lists.field.get](./lists-field-get.md) and [lists.field.delete](./lists-field-delete.md) methods.

## Linking to CRM Entities

The "Link to CRM Entities" field type connects list items with CRM objects: [leads](../../crm/leads/index.md), [deals](../../crm/deals/index.md), [SPAs](../../crm/universal/index.md), [contacts](../../crm/contacts/index.md), and [companies](../../crm/companies/index.md). In list items, this field is displayed as a link to the CRM object, and a tab with the list name is automatically created in the CRM object card.

When filling out the list, consider links to CRM objects: leads, deals, SPAs, contacts, and companies.

- If the field settings allow linking to only one object, fill in the field value with the [object identifier](../../crm/data-types.md#object_type) without the symbolic prefix. For example, `3` — contact. Otherwise, the field will be displayed but will not be exported to Excel.
- If linking to multiple objects is allowed, fill in the field value with the [identifier with prefix](../../crm/data-types.md#object_type). For example, `C_3` — contact.

## Documents and Files

Universal lists support two types of fields for working with files.

**File (Drive).** This field type is associated with Bitrix24 Drive and stores the identifier of the Drive object. Work with the file should be done using its identifier through the [disk.*](../../disk/index.md) methods.

**File.** This field type allows uploading and storing files directly in the list item. It does not have a Drive object identifier. Using Drive methods is not possible.

## Overview of Methods {#all-methods}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Who can execute the method: depending on the method

#|
|| **Method** | **Description** ||
|| [lists.field.add](./lists-field-add.md) | Creates a list field ||
|| [lists.field.update](./lists-field-update.md) | Updates a list field ||
|| [lists.field.get](./lists-field-get.md) | Returns field data ||
|| [lists.field.delete](./lists-field-delete.md) | Deletes a list field ||
|| [lists.field.type.get](./lists-field-type-get.md) | Returns available field types for the specified list ||
|#
