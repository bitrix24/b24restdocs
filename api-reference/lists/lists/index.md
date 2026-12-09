# Managing Universal Lists: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

The `lists.*` methods create, update, retrieve, and delete universal lists themselves: the name, description, labels, access permissions, and business process settings. List fields, sections, and elements are managed by separate groups of methods.

Universal lists let you keep track of any objects: contracts, certificates, requests, promotional materials. Lists can be created by a Bitrix24 administrator or by a user who is allowed to manage lists of this type. The same user configures the permissions: who can read and edit the list and who has no access to it.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [How to Create and Configure a List in Bitrix24](https://helpdesk.bitrix24.com/open/25744043/)

## Getting Started with a List

1. Choose the information block type `lists`, `bitrix_processes`, or `lists_socnet`. The types are described in [Types of Information Blocks for Lists](#types)
2. Create a list using the [lists.add](./lists-add.md) method and save the identifier from the response. To find an existing list, call [lists.get](./lists-get.md) with the required `IBLOCK_TYPE_ID`
3. Configure list fields using the [lists.field.*](../fields/index.md) methods
4. Add sections using the [lists.section.*](../sections/index.md) methods and elements using the [lists.element.*](../elements/index.md) methods
5. To change the name and labels, add permissions, or enable business processes, use [lists.update](./lists-update.md). To delete a list together with its data, use [lists.delete](./lists-delete.md)

## How to Specify a List in a Request

All methods in this section except [lists.get.iblock.type.id](./lists-get-iblock-type-id.md) accept a set of parameters:

- `IBLOCK_TYPE_ID` — the information block type of the list, required. Must match the type of the list
- `IBLOCK_ID` or `IBLOCK_CODE` — the identifier or symbolic code of the list, for example `253` or `contracts`. In [lists.add](./lists-add.md), `IBLOCK_CODE` is required; in [lists.get](./lists-get.md), both parameters are optional
- `SOCNET_GROUP_ID` — the group identifier, only for lists of the `lists_socnet` type

If you only know `IBLOCK_ID` or `IBLOCK_CODE`, the [lists.get.iblock.type.id](./lists-get-iblock-type-id.md) method returns the list type. It accepts only `IBLOCK_ID` or `IBLOCK_CODE`, without the type. Parameter names are accepted in any case.

## Types of Information Blocks for Lists {#types}

#|
|| **Type** | **Description** | **When to Use** ||
|| `lists` | Universal lists | Company lists in the Lists section ||
|| `bitrix_processes` | Processes | Lists whose elements start business processes from the Processes section ||
|| `lists_socnet` | Workgroup and project lists | Lists inside a specific group. Requires the `SOCNET_GROUP_ID` parameter ||
|#

## Links to Other Objects

Lists are linked to workgroups, business processes, and the company structure.

**Workgroups and projects.** A group list has the `lists_socnet` type and stores the group identifier in the `SOCNET_GROUP_ID` field. Pass this identifier to all `lists.*` methods; the Lists tool must be enabled in the group. A list in a group can be created by the group owner; a list cannot be moved to another group. You can retrieve the group identifier using the [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md) method.

**Business processes.** Business process support is enabled by the `BIZPROC` = `Y` field in the `FIELDS` parameter of the [lists.add](./lists-add.md) and [lists.update](./lists-update.md) methods. After that, list elements can start business processes: for example, a few days before a certificate expires, a process assigns a task to the responsible employee. Running processes and tasks are managed by the [bizproc.workflow.*](../../bizproc/index.md) and [bizproc.task.*](../../bizproc/bizproc-task/bizproc-task-list.md) methods.

**Users and departments.** List permissions are set by the `RIGHTS` parameter of the [lists.add](./lists-add.md) and [lists.update](./lists-update.md) methods: the key is a user or department code, the value is the permission letter. The format of codes and letters is described on the [lists.update](./lists-update.md) page. If a user has several permissions, for example personally and through a department, the highest one applies.

{% note tip "User documentation" %}

-  [Enable workflows in Lists](https://helpdesk.bitrix24.com/open/8440151/)

{% endnote %}

## Limitations and Specifics

- [lists.get](./lists-get.md) returns only active lists and no more than 50 per request. To get the next pages, pass the `start` parameter
- the symbolic code of a list must be unique among all information blocks in Bitrix24
- universal lists and processes are not available on all Bitrix24 plans. If the tool is unavailable, the `lists.add`, `lists.update`, `lists.get`, and `lists.delete` methods return an access error. The [lists.get.iblock.type.id](./lists-get-iblock-type-id.md) method does not check the plan and returns the type of any information block the user can read

## Overview of Methods {#all-methods}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Who can execute the method: depending on the method

#|
|| **Method** | **Description** ||
|| [lists.add](./lists-add.md) | Creates a universal list ||
|| [lists.update](./lists-update.md) | Changes list settings and labels, adds permissions ||
|| [lists.get](./lists-get.md) | Returns a list by identifier or code, or all lists of a type ||
|| [lists.delete](./lists-delete.md) | Deletes a list together with its elements, sections, and fields ||
|| [lists.get.iblock.type.id](./lists-get-iblock-type-id.md) | Returns the information block type of a list by identifier or code ||
|#
