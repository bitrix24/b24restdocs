# Processes: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note warning "" %}

**DEPRECATED**

The development of methods rpa.type.* has been halted.  
Please use the section [Smart Processes CRM](../../../crm/universal/user-defined-object-types/index.md).

{% endnote %}

> Scope: [`rpa`](../../../scopes/permissions.md)  
> Who can execute the method: any user

#|  
|| **Method** | **Description** ||  
|| [rpa.type.add](./rpa-type-add.md) | Creates a new workflow ||  
|| [rpa.type.update](./rpa-type-update.md) | Updates a workflow ||  
|| [rpa.type.get](./rpa-type-get.md) | Retrieves information about a workflow by its `id` ||  
|| [rpa.type.list](./rpa-type-list.md) | Gets a list of workflows with field descriptions ||  
|| [rpa.type.delete](./rpa-type-delete.md) | Deletes a workflow ||  
|#  