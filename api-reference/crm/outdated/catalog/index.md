# Catalogs: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note warning "" %}

**DEPRECATED**

The development of methods crm.catalog.* has been halted.  
Please use the section [Catalog (`catalog.catalog.*`)](../../../catalog/catalog/index.md).

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)  
> Who can execute the method: any user

#|  
|| **Method** | **Description** ||  
|| [crm.catalog.fields](./crm-catalog-fields.md) | Returns the description of product catalog fields ||  
|| [crm.catalog.get](./crm-catalog-get.md) | Returns the product catalog by ID ||  
|| [crm.catalog.list](./crm-catalog-list.md) | Returns a list of product catalogs ||  
|#  