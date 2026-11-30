# Get Links to Files Attached to a Task task.item.getfiles

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`task`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `task.item.getfiles` returns an array containing links to files attached to a task.

{% note warning "DEPRECATED" %}

Development of this method has been halted. Please use [tasks.task.get](../../tasks-task-get.md).

{% endnote %}

## Method Parameters

#| 
|| **Name** | **Description** ||
|| **TASKID** | Task identifier || 
|#
