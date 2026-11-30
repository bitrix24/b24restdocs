# Product Items

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note warning "" %}

**DEPRECATED**

The development of methods crm.productrow.* has been discontinued.  
Please use the section [Product Items (`crm.item.productrow.*`)](../../universal/product-rows/index.md).

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)  
> Who can execute the methods: any user

#|  
|| **Method** | **Description** ||  
|| [crm.productrow.fields](./crm-productrow-fields.md) | Retrieves all fields of product items ||  
|| [crm.productrow.list](./crm-productrow-list.md) | Retrieves a list of product item fields based on a filter ||  
|#