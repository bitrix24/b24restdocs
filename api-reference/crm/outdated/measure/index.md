# Units of Measurement: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note warning "" %}

**DEPRECATED**

The development of methods crm.measure.* has been halted.  
Please use the section [Units of Measurement (`catalog.measure.*`)](../../../catalog/measure/index.md).

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)  
> Who can execute the methods: any user

#|  
|| **Method** | **Description** ||  
|| [crm.measure.add](./crm-measure-add.md) | Adds a new unit of measurement ||  
|| [crm.measure.update](./crm-measure-update.md) | Updates an existing unit of measurement ||  
|| [crm.measure.get](./crm-measure-get.md) | Returns the values of all fields of a unit of measurement by its identifier ||  
|| [crm.measure.list](./crm-measure-list.md) | Returns a list of units of measurement ||  
|| [crm.measure.delete](./crm-measure-delete.md) | Deletes a unit of measurement ||  
|| [crm.measure.fields](./crm-measure-fields.md) | Returns the description of fields for units of measurement ||  
|#  