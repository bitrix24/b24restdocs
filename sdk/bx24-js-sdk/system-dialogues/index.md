# System Dialogs: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

System dialogs are the standard selection windows of Bitrix24. The application invokes a dialog from its own frame, while Bitrix24 renders the window on top of that frame, so the application does not have to assemble a list of users or CRM entities and track access permissions. Dialogs are used when there is a need to select a user, access permissions, or CRM entities. Besides the selection dialogs, the application can show a system message window and a Bitrix24 pop-up notification.

> Quick Navigation: [All Methods](#all-methods)

## How to Select a Dialog

1. If you need to select a single employee, use [BX24.selectUser](./bx24-select-user.md), and [BX24.selectUsers](./bx24-select-users.md) for multiple ones.
2. If you need to select access permissions, use [BX24.selectAccess](./bx24-select-access.md).
3. If you need to select leads, contacts, companies, deals, or quotes, use [BX24.selectCRM](./bx24-select-crm.md).
4. If you need to inform the user about a result and wait until they close the window, use the [showAlert](./bx24-show-alert.md) command.
5. If you need to briefly report a result that requires no action from the user, use the [showNotification](./bx24-show-notification.md) command.

## What the Handler Receives

Dialogs do not return data directly. The selection result arrives in the `callback` function that you pass to the method.

#|
|| **Method** | **What the `callback` Receives** ||
|| [BX24.selectUser](./bx24-select-user.md) | An object with employee data: identifier, name, position, avatar, and subordination flags [(list of fields)](./bx24-select-user.md#callback) ||
|| [BX24.selectUsers](./bx24-select-users.md) | An array of objects with employee data: identifier, name, position, avatar, and subordination flags [(list of fields)](./bx24-select-users.md#callback) ||
|| [BX24.selectAccess](./bx24-select-access.md) | An array of `{provider, id, name}` objects, where `id` is an access code such as `U1`, `SG4_K`, `AU` ||
|| [BX24.selectCRM](./bx24-select-crm.md) | An object with the keys `lead`, `contact`, `company`, `deal`, `quote`. Each key holds an object containing the selected items under numeric keys ||
|| [showAlert](./bx24-show-alert.md) | An object `{result}`: first `show`, then `ok` or `close` when the user closes the window ||
|| [showNotification](./bx24-show-notification.md) | An object `{result}` with the value `show` ||
|#

The handler is triggered when the user confirms the selection with a button or selects an employee with a click. In [BX24.selectUser](./bx24-select-user.md), there is no confirmation button: the dialog closes on a click on an employee. If the user closes the dialog without making a selection, the handler is not called.

For the multiple selection dialogs — [BX24.selectUsers](./bx24-select-users.md) and [BX24.selectAccess](./bx24-select-access.md) — a confirmed empty selection yields an empty array, so check the length of the array. Selection dialogs return no error codes. The [showAlert](./bx24-show-alert.md) and [showNotification](./bx24-show-notification.md) commands return `{result: "error", errorCode: "INVALID_PARAMS"}` when the parameters are invalid.

## Key Considerations

- A dialog can be invoked only from an application embedded in Bitrix24, and only after [BX24.init](../system-functions/bx24-init.md)
- The message window and the notification are invoked not by separate functions but as commands via [BX24.placement.call](../../../api-reference/widgets/ui-interaction/bx24-placement-call.md)
- Dialogs require no scope of their own: they open the Bitrix24 interface instead of calling the REST API. Permissions and scope are checked in the methods you call with the identifiers you receive
- In the dialogs [BX24.selectAccess](./bx24-select-access.md) and [BX24.selectCRM](./bx24-select-crm.md), the user sees only the objects they have access to. The user selection dialogs show the whole organizational structure
- The `id` of a CRM entity arrives as a composite value with a type prefix, for example `L_1348` for a lead and `C_2` for a contact. Use the numeric part as the object identifier in CRM methods

## Relationships with Other Objects

**User.** The methods [BX24.selectUser](./bx24-select-user.md) and [BX24.selectUsers](./bx24-select-users.md) return the `id` of an employee as a string. Cast the value to a number and pass it to Bitrix24 methods that expect a `USER_ID`: for example, to [user.get](../../../api-reference/user/user-get.md) to retrieve employee details, or to the person responsible field when creating objects.

**Access Permissions.** The method [BX24.selectAccess](./bx24-select-access.md) returns access codes — `U1` for a user, `SG4_K` for the members of a workgroup, `AU` for all authorized users. Such codes are accepted by the visibility and permission parameters of other Bitrix24 objects, where the list of recipients is defined by a set of codes rather than by a single user.

**CRM.** The method [BX24.selectCRM](./bx24-select-crm.md) returns the selected leads, contacts, companies, deals, and quotes. The numeric part of `id` is passed to the methods of the corresponding CRM entity, for example to [crm.item.get](../../../api-reference/crm/universal/crm-item-get.md), and the entity type is taken from the response key.

**Application.** A dialog is invoked after the library is initialized — this is described in the [Initialization and Authorization](../system-functions/index.md) section. The selected identifiers are passed to Bitrix24 methods with the help of the [Calling REST Methods](../how-to-call-rest-methods/index.md) section, and so that the user does not select the same values at every launch, the result is retained with the functions of the [App Configurations](../options/index.md) section.

## Overview of Methods {#all-methods}

#|
|| **Method** | **Description** ||
|| [BX24.selectUser](./bx24-select-user.md) | Displays the standard dialog for selecting a single user ||
|| [BX24.selectUsers](./bx24-select-users.md) | Displays the standard dialog for selecting multiple users ||
|| [BX24.selectAccess](./bx24-select-access.md) | Displays the standard dialog for selecting access permissions ||
|| [BX24.selectCRM](./bx24-select-crm.md) | Displays the standard dialog for selecting CRM entities ||
|| [showAlert](./bx24-show-alert.md) | Displays a Bitrix24 system window with a title, a text, and an OK button ||
|| [showNotification](./bx24-show-notification.md) | Displays a Bitrix24 pop-up notification that hides itself ||
|#
