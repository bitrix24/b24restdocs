# Products

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note warning "" %}

**DEPRECATED**

The development of methods crm.product.* and crm.product.property.* has been halted.  
Please use the section [Products (`catalog.product.*`)](../../../catalog/product/index.md).

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: depends on the method

#|
|| **Method** | **Description** ||
|| [crm.product.add](./crm-product-add.md) | Creates a new product ||
|| [crm.product.delete](./crm-product-delete.md) | Deletes a product ||
|| [crm.product.fields](./crm-product-fields.md) | Returns the description of product fields ||
|| [crm.product.get](./crm-product-get.md) | Returns a product by its identifier ||
|| [crm.product.list](./crm-product-list.md) | Returns a list of products based on a filter ||
|| [crm.product.update](./crm-product-update.md) | Updates an existing product ||
|| [crm.product.property.types](./crm-product-property-types.md) | Returns a list of product property types ||
|| [crm.product.property.fields](./crm-product-property-fields.md) | Returns the description of fields for product properties ||
|| [crm.product.property.settings.fields](./crm-product-property-settings-fields.md) | Returns the description of fields for additional settings of custom-type product properties ||
|| [crm.product.property.enumeration.fields](./crm-product-property-enumeration-fields.md) | Returns the description of fields for list-type product property elements ||
|| [crm.product.property.add](./crm-product-property-add.md) | Creates a new product property ||
|| [crm.product.property.get](./crm-product-property-get.md) | Returns a product property by its identifier ||
|| [crm.product.property.list](./crm-product-property-list.md) | Returns a list of product properties ||
|| [crm.product.property.update](./crm-product-property-update.md) | Updates an existing product property ||
|| [crm.product.property.delete](./crm-product-property-delete.md) | Deletes a product property ||
|#

A comprehensive list of **product events** can be found in the article [Events](./events-custom/index.md).