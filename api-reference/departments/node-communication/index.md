# Department and Team Communications: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Department and team communications connect the company's structural elements with chats, channels, and collabs. The methods `humanresources.node.communication.*` help retrieve current connections, bind existing communications, unbind them, or create default communications.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Add a department to a chat, channel, or collab in Bitrix24](https://helpdesk.bitrix24.com/open/25442614/)

{% note info "" %}

The methods in this section belong to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

## Getting Started

1. Obtain the `id` of the department or team using the [humanresources.node.list](../node/humanresources-node-list.md) method.
2. Check related chats, channels, and collabs using the [humanresources.node.communication.list](./humanresources-node-communication-list.md) method.
3. Modify connections using the [humanresources.node.communication.edit](./humanresources-node-communication-edit.md) method: pass the communication type, identifiers for binding, or a list for removal.


## Types of Communications

#|
|| **Type** | **Description** ||
|| `CHAT` | Chat associated with a department or team ||
|| `CHANNEL` | Channel associated with a department or team ||
|| `COLLAB` | Collab associated with a department or team ||
|#

## Limitations and Common Failures

- viewing communications requires the "View departments" or "View teams" permission, and modifying them requires the permission to manage communications of the relevant type, for example "Manage department chats"
- the [humanresources.node.communication.edit](./humanresources-node-communication-edit.md) method silently skips chats, channels, and collabs from `ids` that could not be bound, so check the result using the [humanresources.node.communication.list](./humanresources-node-communication-list.md) method
- a default communication is created via `createDefault` only if the department or team has a head

Error codes are listed on the method pages, and the REST 3.0 error format is described in the [REST 3.0 overview](../../rest-v3.md#response).


## Connection with Other Objects

**Departments and Teams.** All methods use the identifier of the department or team. It can be obtained using the [humanresources.node.list](../node/humanresources-node-list.md) method or checked using the [humanresources.node.get](../node/humanresources-node-get.md) method.

**Chats and Channels.** The [humanresources.node.communication.edit](./humanresources-node-communication-edit.md) method accepts identifiers of existing chats or channels in `ids` and `removeIds`. Identifiers can be obtained using the [im.recent.list](../../chats/im-recent-list.md) method.

**Collabs.** To bind or unbind a collab, pass `communicationType` with the value `COLLAB`. Collab identifiers can be obtained using the [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md) method.


## Overview of Methods {#all-methods}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Who can execute the method: depends on the method

#|
|| **Method** | **Description** ||
|| [humanresources.node.communication.edit](./humanresources-node-communication-edit.md) | Modifies related chats, channels, or collabs of a department or team ||
|| [humanresources.node.communication.list](./humanresources-node-communication-list.md) | Returns related chats, channels, and collabs of a department or team ||
|#


## Continue Exploring

- [{#T}](../node/index.md)
- [{#T}](../node-member/index.md)
- [{#T}](../index.md)
