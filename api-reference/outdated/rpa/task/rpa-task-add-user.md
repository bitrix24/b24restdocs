# Add User to Existing Task rpa.task.addUser

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`rpa`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note warning "DEPRECATED" %}

The development of this method has been halted. Use [Smart scripts](../../../crm/universal/user-defined-object-types/index.md) as an alternative to this functionality.

{% endnote %}

The method `rpa.task.addUser` will add a user to an existing task.

## Method Parameters

#|
|| **Name**
`type` | **Description** ||
|| **typeId** 
[`integer`](../../../data-types.md) | Process identifier ||
|| **stageId** 
[`integer`](../../../data-types.md) | Stage identifier ||
|| **Automation rule name** 
[`string`](../../../data-types.md) | Name of the Automation rule ||
|| **userValue** 
[`string`](../../../data-types.md) | String with user in the format `First Last [user ID]` ||
|#

## Continue Your Exploration 

- [{#T}](./index.md)
- [{#T}](./rpa-task-do.md)
- [{#T}](./rpa-task-delete.md)