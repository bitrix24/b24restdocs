# Departments and Teams: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Departments and teams in Bitrix24 form the structure of the company. The methods `humanresources.node.*` help retrieve data about a department or team, find the required department or team, build a hierarchy, create a new department or team, change their position in the tree, configure head authorities, and delete a department or team.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Company structure: New interface and features](https://helpdesk.bitrix24.com/open/23583540/)

{% note info "" %}

The methods in this section belong to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

## Differences Between Departments and Teams

**Departments.** Use departments when you need to describe the company's permanent structure: areas of work, reporting relationships, and staffing. When creating a department, specify its name and parent department. You can also add a description, heads, deputies, and employees right away.

**Teams.** Use teams when you need to gather employees from different departments for a common task or project. A team also has a leader and a deputy. When creating a team, specify its name and parent department or team. You can additionally set a description and a color.


## Working with Departments and Teams

1. If you need the names and types of the fields in the response, retrieve them with the [humanresources.node.field.list](./humanresources-node-field-list.md) and [humanresources.node.field.get](./humanresources-node-field-get.md) methods. The values you can pass are described on the [humanresources.node.add](./humanresources-node-add.md) and [humanresources.node.edit](./humanresources-node-edit.md) method pages.
2. Get a list of departments or teams through [humanresources.node.list](./humanresources-node-list.md). In the request, specify `type`: `DEPARTMENT` for departments or `TEAM` for teams.
3. Select the required `id` and request details through [humanresources.node.get](./humanresources-node-get.md). If you need to find a department or team by part of the name, use [humanresources.node.search](./humanresources-node-search.md).
4. To retrieve child departments and teams, pass the `id` of the parent department or team to the [humanresources.node.children](./humanresources-node-children.md) method.
5. Create a new department or team using the method [humanresources.node.add](./humanresources-node-add.md). When creating, you can immediately pass a list of future participants, as well as create or link chats, channels, and collabs.
6. Change the properties of a department or team using the method [humanresources.node.edit](./humanresources-node-edit.md), move them to a new parent using the method [humanresources.node.move](./humanresources-node-move.md), reposition them among their siblings using the method [humanresources.node.changeorder](./humanresources-node-changeorder.md), or delete them using the method [humanresources.node.delete](./humanresources-node-delete.md). The head authorities are returned by the method [humanresources.node.settings.get](./humanresources-node-settings-get.md) and updated by [humanresources.node.settings.update](./humanresources-node-settings-update.md).
7. Use [humanresources.node.count](./humanresources-node-count.md) when you need to quickly find out the number of departments and teams without loading the full list.


## Section Limitations

- The methods are called only at an address with `/rest/api/`, for example, `https://{installation_address}/rest/api/{user_id}/{webhook_token}/humanresources.node.list`. At an address without `/api/`, Bitrix24 will not find the method
- Access to view and modify departments and teams depends on the permissions of the current user. The [humanresources.node.list](./humanresources-node-list.md), [humanresources.node.search](./humanresources-node-search.md), and [humanresources.node.children](./humanresources-node-children.md) methods return only the departments and teams that the user can view
- The [humanresources.node.count](./humanresources-node-count.md) method works only if the user can view both departments and teams. If either of these permissions is missing, it returns the `INTERNAL_SERVER_ERROR` error
- You cannot filter or sort the list with the [humanresources.node.list](./humanresources-node-list.md) method, even if the [humanresources.node.field.list](./humanresources-node-field-list.md) method returned `filterable` or `sortable` with the value `true` for a field
- A department can only be a child of another department, while a team can be a child of a department or another team

{% note tip "User Documentation" %}

- [Create and edit a department in the company structure](https://helpdesk.bitrix24.com/open/23599408/)
- [Cross-functional teams in Bitrix24](https://helpdesk.bitrix24.com/open/25609471/)
- [Add a department to a chat, channel, or collab in Bitrix24](https://helpdesk.bitrix24.com/open/25442614/)
- [Configure access permissions to the company structure](https://helpdesk.bitrix24.com/open/23580546/)

{% endnote %}


## Connection with Other Objects

**Users.** When creating a department or team, the method [humanresources.node.add](./humanresources-node-add.md) accepts `userIds` with the identifiers of managers, deputies, and employees. User identifiers can be obtained using the method [user.get](../../user/user-get.md). For departments, the parameter `moveUsersToNode` determines whether employees will be transferred to the new department or added as participants.

**Chats and Channels.** When creating a department or team, you can immediately create a separate chat or channel through `createChat` and `createChannel` or link existing chats and channels through `bindingChatIds` and `bindingChannelIds`. Identifiers of existing chats and channels can be obtained using the method [im.recent.list](../../chats/im-recent-list.md).

**Collabs.** When creating a department or team, you can create a new collab through `createCollab` or link existing collabs through `bindingCollabIds`, if collabs are available in the plan. Identifiers of collabs can be obtained using the method [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md).


## Overview of Methods {#all-methods}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Who can perform the method: depends on the method

#| 
|| **Method** | **Description** ||
|| [humanresources.node.add](./humanresources-node-add.md) | Creates a department or team ||
|| [humanresources.node.edit](./humanresources-node-edit.md) | Updates fields of a department or team ||
|| [humanresources.node.get](./humanresources-node-get.md) | Returns a department or team by identifier ||
|| [humanresources.node.list](./humanresources-node-list.md) | Returns a list of departments or teams ||
|| [humanresources.node.delete](./humanresources-node-delete.md) | Deletes a department or team ||
|| [humanresources.node.search](./humanresources-node-search.md) | Searches for departments or teams by name ||
|| [humanresources.node.children](./humanresources-node-children.md) | Returns child departments and teams ||
|| [humanresources.node.count](./humanresources-node-count.md) | Returns the number of departments and teams ||
|| [humanresources.node.move](./humanresources-node-move.md) | Moves a department or team to a new parent ||
|| [humanresources.node.changeorder](./humanresources-node-changeorder.md) | Changes the position of a department or team among its siblings ||
|| [humanresources.node.settings.get](./humanresources-node-settings-get.md) | Returns the head authorities of a department or team ||
|| [humanresources.node.settings.update](./humanresources-node-settings-update.md) | Updates the head authorities of a department or team ||
|| [humanresources.node.field.list](./humanresources-node-field-list.md) | Returns a list of fields of a department or team ||
|| [humanresources.node.field.get](./humanresources-node-field-get.md) | Returns the description of a field of a department or team ||
|#


## Continue Exploring

- [{#T}](../node-member/index.md)
- [{#T}](../index.md)