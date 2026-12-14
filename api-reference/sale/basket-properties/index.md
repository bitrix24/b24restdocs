# Properties of the Shopping Cart in an Online Store: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Cart properties, or cart item properties, are characteristics of a specific [cart item](../basket-item/index.md) in an order: size, color, article number. For example, a customer orders a T-shirt, and the application retains the "Size: M" property for this item. The same T-shirt in another order may be size L.

A cart item property is a separate object, not a product property in the catalog: it applies to only one item of an order. Bitrix24 stores its name and value as text, even if it copied them from the characteristics of a product variation.

> Quick navigation: [all methods](#all-methods)

## Connection of Cart Properties with Other Objects

**Cart item and order.** Each property belongs to one cart item, and the item ID is passed in `basketId`. The item must belong to an order: its `orderId` field is filled in the [sale.basketitem.list](../basket-item/sale-basket-item-list.md) response.

**Catalog products.** Properties of products and variations in the catalog are created and configured by the [catalog.productProperty.*](../../catalog/product-property/index.md) methods.

{% note tip "" %}

Working with product properties in the interface is described in the article [Create and Configure Product Properties in CRM](https://helpdesk.bitrix24.com/open/25882983/).

{% endnote %}

## How a Property Is Structured

#|
|| **Field** | **What it stores** | **Example** ||
|| `id` | Property ID. It is returned by the [sale.basketproperties.add](./sale-basket-properties-add.md) method | `17` ||
|| `basketId` | ID of the cart item the property belongs to | `6806` ||
|| `name` | Property name | `Size` ||
|| `value` | Property value | `M` ||
|| `code` | Symbolic code. It is used to search for properties with the [sale.basketproperties.list](./sale-basket-properties-list.md) method | `MYAPP_SIZE` ||
|| `sort` | Number used to sort the item's properties. Default is `100` | `10` ||
|| `xmlId` | External property code. If it is not passed, Bitrix24 generates the code itself | `bx_6b1a627972130` ||
|#

The [sale.basketproperties.add](./sale-basket-properties-add.md), [sale.basketproperties.get](./sale-basket-properties-get.md), and [sale.basketproperties.update](./sale-basket-properties-update.md) methods return a `result.basketProperty` object with these fields. Field types are described in the [sale_basket_item_property](../data-types.md#sale_basket_item_property) object. The same object is returned in the `properties` field of the [sale_basket_item](../data-types.md#sale_basket_item) cart item.

## How to Get Started

1. Retrieve the order items using the [sale.basketitem.list](../basket-item/sale-basket-item-list.md) method with a filter by `orderId` and retain the `id` of the item you need.
2. Add a property using the [sale.basketproperties.add](./sale-basket-properties-add.md) method: pass `basketId`, `name`, `value`, and `code`.
3. Check the item's properties using the [sale.basketproperties.list](./sale-basket-properties-list.md) method with a filter by `basketId`. The [sale.basketproperties.get](./sale-basket-properties-get.md) method returns a single property by its ID.
4. Update the property using the [sale.basketproperties.update](./sale-basket-properties-update.md) method.
5. Delete a property you no longer need using the [sale.basketproperties.delete](./sale-basket-properties-delete.md) method.

## What to Consider

- The [sale.basketproperties.list](./sale-basket-properties-list.md) response may contain properties that the application did not create: the internal properties `CATALOG.XML_ID` and `PRODUCT.XML_ID` of catalog items or characteristics of a product variation. To tell your own properties apart, start `code` with the application's prefix, for example `MYAPP_SIZE`
- A property cannot be moved to another item: `basketId` is ignored when the property is updated with the [sale.basketproperties.update](./sale-basket-properties-update.md) method
- Adding, updating, and deleting a property saves the entire order. If the order cannot be saved, for example because an event handler canceled the save, the method returns an error and the property does not change
- The [sale.basketproperties.list](./sale-basket-properties-list.md) method returns 50 records per page, and the `start` parameter sets the next page. Without a filter by `basketId`, the method returns the properties of all cart items

## Overview of Methods {#all-methods}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the methods: retrieve properties — a user with access to the Online Store, retrieve the field description — any user, add, update, and delete properties — a user with permission to modify data in the Online Store

#| 
|| **Method** | **Description** ||
|| [sale.basketproperties.add](./sale-basket-properties-add.md) | Adds a property to the cart item ||
|| [sale.basketproperties.update](./sale-basket-properties-update.md) | Updates a cart item property ||
|| [sale.basketproperties.get](./sale-basket-properties-get.md) | Returns the cart item property by its identifier ||
|| [sale.basketproperties.list](./sale-basket-properties-list.md) | Returns a list of cart item properties ||
|| [sale.basketproperties.delete](./sale-basket-properties-delete.md) | Deletes a property of the cart item ||
|| [sale.basketproperties.getFields](./sale-basket-properties-get-fields.md) | Returns the description of the cart item property fields ||
|#