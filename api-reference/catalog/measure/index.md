# Measurement Units in the Trade Catalog: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Every product has a measurement unit: weight, quantity, volume, and so on. Bitrix24 offers popular options, but you can add your own.

A measurement unit has a unique numeric `code`, a `measureTitle` name, and a `symbol`. The `isDefault` field indicates whether it is the default. The object structure is described in [`catalog_measure`](../data-types.md#catalog_measure), and [catalog.measure.getFields](./catalog-measure-get-fields.md) returns field properties.

To set the primary measurement unit, specify the value `Y` in the `isDefault` parameter. Then, when creating a new product, it will be automatically selected in the detail form. There can be only one primary unit: to change it, first clear the flag on the current unit, then set it on the new one.

> Quick navigation: [all methods and events](#all-methods)
>
> User documentation:
> - [How to add and configure units of measurement in CRM](https://helpdesk.bitrix24.com/open/7921829/)
> - [Units of measurement in services](https://helpdesk.bitrix24.com/open/17366738/)

## Getting Started

1. Retrieve available fields and their properties with [catalog.measure.getFields](./catalog-measure-get-fields.md)
2. Find an existing unit with [catalog.measure.list](./catalog-measure-list.md), or create one with [catalog.measure.add](./catalog-measure-add.md), specifying `code` and `measureTitle`
3. Retrieve its `id` from the add or list response and pass it to [catalog.measure.get](./catalog-measure-get.md) to verify the data
4. If needed, update the unit with [catalog.measure.update](./catalog-measure-update.md) or delete it with [catalog.measure.delete](./catalog-measure-delete.md)

## Measurement Units in REST 3.0

In [REST 3.0](../../rest-v3.md), measurement units have methods for adding, updating, retrieving, and deleting, as well as the `catalog.measure.field.list` and `catalog.measure.field.get` methods for retrieving the field schema. Methods available in both API versions are marked `v 3.0` in the table.

Specifics of the new version methods:

- the `isDefault` field accepts and returns `true` or `false`; the values `Y` and `N` are not supported
- to change the default unit, pass `isDefault: false` for the current unit using the [catalog.measure.update](./catalog-measure-update-rest-v3.md) method, then pass `isDefault: true` for the new one. Passing `true` again to the current default unit succeeds without an error, unlike in the previous version
- empty string fields are returned as an empty string, not `null`

## Measurement Unit Ratio

If you sell products by fractions or in packs, specify the measurement unit ratio in the product detail form. Examples:

- for fabric, set the ratio to 0.1 so that customers can order in increments of 0.1 meters, for example, 3.6 meters
- for beverages in packs of 6 bottles, use a ratio of 6: 1 unit equals 6 bottles, 3 units equals 18 bottles

You can view measurement unit ratios using the methods [catalog.ratio.*](../ratio/index.md).

## Relationship with Other Objects

**Products.** Create and edit products using the following groups of methods:

- [catalog.product.*](../product/index.md) — for simple products
- [catalog.product.service.*](../product/service/index.md) — for services
- [catalog.product.sku.*](../product/sku/index.md) — for parent products of products with variations
- [catalog.product.offer.*](../product/offer/index.md) — for variations of products

## Overview of Methods and Events {#all-methods}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can execute the methods: a user with the "View product catalog" or "View and select warehouses" access permission. Adding, updating, and deleting also require the "Create and edit units of measurement" access permission. The `catalog.measure.field.list` and `catalog.measure.field.get` methods are available to any user

{% list tabs %}

- Methods

    #|
    || **Method** | **Description** ||
    || [catalog.measure.add](./catalog-measure-add.md) | Adds a measurement unit ||
    || [catalog.measure.add](./catalog-measure-add-rest-v3.md) | Adds a measurement unit v 3.0 ||
    || [catalog.measure.update](./catalog-measure-update.md) | Updates a measurement unit ||
    || [catalog.measure.update](./catalog-measure-update-rest-v3.md) | Updates a measurement unit v 3.0 ||
    || [catalog.measure.get](./catalog-measure-get.md) | Returns information about a measurement unit by its identifier ||
    || [catalog.measure.get](./catalog-measure-get-rest-v3.md) | Returns information about a measurement unit by its identifier v 3.0 ||
    || [catalog.measure.list](./catalog-measure-list.md) | Returns a list of measurement units ||
    || [catalog.measure.list](./catalog-measure-list-rest-v3.md) | Returns a list of measurement units v 3.0 ||
    || [catalog.measure.delete](./catalog-measure-delete.md) | Deletes a measurement unit ||
    || [catalog.measure.delete](./catalog-measure-delete-rest-v3.md) | Deletes a measurement unit v 3.0 ||
    || [catalog.measure.getFields](./catalog-measure-get-fields.md) | Returns available fields of measurement units ||
    || [catalog.measure.field.list](./catalog-measure-field-list.md) | Returns a list of measurement unit fields v 3.0 ||
    || [catalog.measure.field.get](./catalog-measure-field-get.md) | Returns the description of a measurement unit field ||
    |#

- Events

    #|
    || **Event** | **Triggered** ||
    || [CATALOG.MEASURE.ON.ADD](./events/catalog-measure-on-add.md) | When a measurement unit is added ||
    || [CATALOG.MEASURE.ON.UPDATE](./events/catalog-measure-on-update.md) | When a measurement unit is updated ||
    || [CATALOG.MEASURE.ON.DELETE](./events/catalog-measure-on-delete.md) | When a measurement unit is deleted ||
    |#

{% endlist %}
