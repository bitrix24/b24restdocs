# Product Barcodes: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note info "" %}

The methods belong to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

A barcode is a code used to find a product with a scanner in a warehouse, at a checkout, and in the mobile app. A simple product and each variation can have up to 100 barcodes. Products with variations and services have no barcodes. The methods of this group retrieve product barcodes and set their list.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Use a Barcode Scanner](https://helpdesk.bitrix24.com/open/25894375/)

## How to Get Started

1. Get the product identifier using the [catalog.product.list](../product/catalog-product-list-rest-v3.md) method or the variation identifier using the [catalog.product.offer.list](../product/offer/catalog-product-offer-list-rest-v3.md) method
2. Retrieve the current barcodes using the [catalog.product.barcode.list](./catalog-product-barcode-list.md) method with a filter by `productId`
3. Set a new list using the [catalog.product.barcode.set](./catalog-product-barcode-set.md) method. The method replaces the entire list: to add a barcode, pass the existing barcodes together with the new one; to delete all barcodes, pass an empty array

## Relationship with Other Objects

**Products and variations.** Barcodes are set for simple products and variations. Product methods are described in the [Products](../product/index.md) and [Variations](../product/offer/index.md) sections. When a product is deleted, its barcodes are deleted too and can be assigned to another product.

**Inventory management.** If tracking of individual items by barcode is enabled in the catalog, barcodes of individual items are set in inventory documents in the Bitrix24 interface. The methods of this group do not return or change such barcodes, but they cannot be assigned to another product. The [catalog.document.element.*](../document/document-element/index.md) methods have no barcode field.

## Limitations

- A barcode is unique across the entire catalog and is case-insensitive: `abc-12` cannot be set if another product has `ABC-12`
- A barcode can be up to 100 characters long
- The `catalog.product.barcode.list` method filters only by a single `productId` and does not sort. These methods cannot find a product by its barcode

## Overview of Methods {#all-methods}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can execute the methods: a user with permission to view the catalog for reading and with permission to edit the product for changes

#|
|| **Method** | **Description** ||
|| [catalog.product.barcode.list](./catalog-product-barcode-list.md) | Returns the barcodes of a product or variation ||
|| [catalog.product.barcode.set](./catalog-product-barcode-set.md) | Replaces the list of barcodes of a product or variation ||
|| [catalog.product.barcode.field.list](./catalog-product-barcode-field-list.md) | Returns a list of barcode fields ||
|| [catalog.product.barcode.field.get](./catalog-product-barcode-field-get.md) | Returns the description of a barcode field by its name ||
|#
