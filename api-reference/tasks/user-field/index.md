# Custom Fields in Tasks: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

In a task, there is a set of system fields: Assignee, watchers, due date, tags. The [tasks.task.getFields](../tasks-task-get-fields.md) method returns the full list of system fields. If the system fields are insufficient, you can create your own—custom fields.

The task card supports four types of custom fields: `string` — string, `double` — number, `datetime` — date with time, `boolean` — yes/no. The [task.item.userfield.gettypes](./task-item-user-field-get-types.md) method returns more types, and REST creates a field of any of them, but such a field is not displayed in the task card.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Custom Fields for Tasks](https://helpdesk.bitrix24.com/open/4884399)

## How to Get Started

1. Retrieve the available custom field types using the [task.item.userfield.gettypes](./task-item-user-field-get-types.md) method.
2. Retrieve field descriptions for configuring a custom field using the [task.item.userfield.getfields](./task-item-user-field-get-fields.md) method.
3. Create a custom field using the [task.item.userfield.add](./task-item-user-field-add.md) method.
4. Check the created field using the [task.item.userfield.get](./task-item-user-field-get.md) method or retrieve a list of fields using the [task.item.userfield.getlist](./task-item-user-field-get-list.md) method.
5. Update field parameters using the [task.item.userfield.update](./task-item-user-field-update.md) method if you need to adjust its labels, required status, or settings. The field code, type, and multiplicity cannot be changed after creation.
6. Delete the field using the [task.item.userfield.delete](./task-item-user-field-delete.md) method if it is no longer needed.

## Custom Field Features

All methods in this section accept parameters by position, not by name: the names `ID`, `DATA`, `ORDER`, `FILTER` are ignored. Pass the parameters in the order in which they are listed in the method's parameter table.

In method responses, the numeric values `ID` and `SORT` are returned as strings, flags as `Y` or `N`, and `total` is always `0`.

On Bitrix24 plans without custom fields in tasks, all methods in this section return the `Action not allowed` error. Only an administrator can create, update, and delete fields; any user can read them.

When creating a custom field using the [task.item.userfield.add](./task-item-user-field-add.md) method, the field name `FIELD_NAME` must include the prefix `UF_`. If the prefix is not specified, the system will automatically add it to the beginning of the name.

You can retrieve a list of all custom fields for tasks using the [task.item.userfield.getlist](./task-item-user-field-get-list.md) method. The list will include three system fields for tasks that link to other objects:

- `UF_CRM_TASK` — with CRM objects
- `UF_MAIL_MESSAGE` — with the email message
- `UF_TASK_WEBDAV_FILES` — with Drive files

These are created based on custom fields, so they appear in the list. Do not delete them using the [task.item.userfield.delete](./task-item-user-field-delete.md) method: the links between tasks and CRM, emails, or files are lost together with the field. More about the relationships of tasks with other objects can be found in the article [Tasks: Overview of Methods](../index.md).

## Relationship with Other Objects

**Task.** Custom fields are added to the task card. Values are passed in the task fields by field code, for example `UF_CRM_TASK` or a custom field with the `UF_` prefix, in the [tasks.task.add](../tasks-task-add.md) and [tasks.task.update](../tasks-task-update.md) methods. You can retrieve the values using the [tasks.task.get](../tasks-task-get.md) method.

**CRM.** The system field `UF_CRM_TASK` links a task to CRM objects. To link an object, specify its identifier with a prefix, for example `C_3` for a contact or `D_27` for a deal. You can retrieve CRM item identifiers using the [crm.item.list](../../crm/universal/crm-item-list.md) method.

**Drive.** The system field `UF_TASK_WEBDAV_FILES` links a task to Drive files. To attach files to an already created task, use the [tasks.task.files.attach](../tasks-task-files-attach.md) method.

## Overview of Methods {#all-methods}

> Scope: [`task`](../../scopes/permissions.md)
>
> Who can execute the method:
> - administrator — `add`, `update`, `delete`
> - any user — `get`, `getlist`, `gettypes`, `getfields`

#| 
|| **Method** | **Description** ||
|| [task.item.userfield.add](./task-item-user-field-add.md) | Creates a custom field ||
|| [task.item.userfield.update](./task-item-user-field-update.md) | Updates a custom field ||
|| [task.item.userfield.get](./task-item-user-field-get.md) | Retrieves a field by identifier `id` ||
|| [task.item.userfield.getlist](./task-item-user-field-get-list.md) | Retrieves a list of fields ||
|| [task.item.userfield.delete](./task-item-user-field-delete.md) | Deletes a custom field ||
|| [task.item.userfield.gettypes](./task-item-user-field-get-types.md) | Retrieves all available data types ||
|| [task.item.userfield.getfields](./task-item-user-field-get-fields.md) | Retrieves the description of custom field parameters ||
|#
