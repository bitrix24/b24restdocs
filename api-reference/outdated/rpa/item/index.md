# Elements: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note warning "" %}

**DEPRECATED**

The development of methods rpa.item.* has been halted.  
Please use the [SPA CRM](../../../crm/universal/user-defined-object-types/index.md) section.

{% endnote %}

> Scope: [`rpa`](../../../scopes/permissions.md)  
> Who can execute the method: any user

Since the elements of each workflow are stored in separate tables, the identifiers of elements from different workflows will overlap.

Therefore, it is necessary to pass the workflow identifier `typeId` to all methods.

#|  
|| **Method** | **Description** ||  
|| [rpa.item.add](./rpa-item-add.md) | Adds a new element to the workflow with the identifier `typeId` ||  
|| [rpa.item.update](./rpa-item-update.md) | Updates the element with the identifier `id` in the workflow with the identifier `typeId` ||  
|| [rpa.item.get](./rpa-item-get.md) | Retrieves information about the element with the identifier `id` in the workflow with the identifier `typeId` ||  
|| [rpa.item.getTasks](./rpa-item-get-tasks.md) | Retrieves data about the current tasks of the element with the identifier `id` in the workflow with the identifier `typeId` ||  
|| [rpa.item.list](./rpa-item-list.md) | Retrieves a list of elements in the workflow with the identifier `typeId` ||  
|| [rpa.item.delete](./rpa-item-delete.md) | Deletes the element ||  
|#