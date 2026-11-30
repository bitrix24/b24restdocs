# Execute the rpa.task.do Command

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`rpa`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use [Smart scripts](../../../crm/universal/user-defined-object-types/index.md) as an alternative to this functionality.

{% endnote %}

This method executes a task.

The set of parameters depends on the task.

If the task creates a timeline entry for the element, the method returns the element `item` and the timeline entry `timeline` in the response. The method returns this data only if the user can view the element after completing the task.

## Continue Your Exploration

- [{#T}](./index.md)
- [{#T}](./rpa-task-add-user.md)
- [{#T}](./rpa-task-delete.md)