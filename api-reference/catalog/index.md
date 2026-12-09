# Trade Catalog: Overview of Sections

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

The Commercial Catalog in Bitrix24 serves as a unified catalog of products and services for CRM and online stores. It helps maintain up-to-date information on items, expedites document generation in CRM, and automates data exchange with external systems.

The sections of the Commercial Catalog cover essential data and settings:

- products, services, and variations
- prices, price types, markups, and rounding rules
- product properties and their values
- catalog structure and product images
- units of measurement, coefficients, and VAT rates
- warehouses, stock levels, and inventory documents
- events on changes to products, prices, and reference data

> Quick navigation: [All Catalog Sections](#all-methods)
>
> User documentation: [Product catalog](https://helpdesk.bitrix24.com/open/25829591/)

## How to Choose a Section

#|
|| **If you need to** | **Open the section** ||
|| Work with products, services, and variations | [Products](./product/index.md) ||
|| Create and modify prices, price types, and rounding rules | [Price](./price/index.md), [Price Types](./price-type/index.md), [Rounding Rules](./rounding-rule/index.md) ||
|| Configure product properties, list values, and display parameters | [Product and Variation Properties](./product-property/index.md), [List Property Values](./product-property-enum/index.md), [Product and Variation Property Parameters](./product-property-feature/index.md), [Section Settings for Properties](./product-property-section/index.md) ||
|| Work with product and variation images | [Product and Variation Images](./product-image/index.md) ||
|| Retrieve and set barcodes of products and variations | [Product Barcodes](./product-barcode/index.md) ||
|| Work with warehouses, stock levels, and inventory documents | [Warehouses](./store/index.md), [Stock Levels by Warehouse](./store-product/index.md), [Inventory Accounting](./document/index.md) ||
|| Get catalog reference values | [Enumerations](./enum/index.md), [Units of Measurement](./measure/index.md), [VAT Rates](./vat/index.md), [Markups](./extra/index.md) ||
|| Get notified when catalog objects are added, updated, or deleted without repeated `list` requests | [Product Events](./product/events/index.md), [Price Events](./price/events/index.md), [Price Type Events](./price-type/events/index.md), [Rounding Rule Events](./rounding-rule/events/index.md), [Measurement Unit Events](./measure/events/index.md) ||
|#

{% note tip "User documentation" %}

- [How to Create a Product in the Catalog](https://helpdesk.bitrix24.com/open/25792447/)
- [How to Work with Product Variations](https://helpdesk.bitrix24.com/open/18839102/)
- [How to Work with Product Properties](https://helpdesk.bitrix24.com/open/13413370/)
- [Services in CRM](https://helpdesk.bitrix24.com/open/16680094/)

{% endnote %}

## Getting Started

1. Check the structure of the required object, field names, and their types on the page [Data Types and Object Structure in the Catalog REST API](./data-types.md).
2. Identify the main object of the scenario: product, price, property, warehouse, or accounting document.
3. Open the relevant section and retrieve the list of objects using the `list` method to gather working identifiers.
4. Modify the object using the `add` or `update` methods of the appropriate section.
5. Verify the result using the `get` method and, if necessary, clarify available fields using the `getFields` method.
6. If your integration needs to be notified about catalog changes, subscribe to events using the [event.bind](../events/event-bind.md) method in the context of an [application](../../settings/app-installation/index.md). Events are available for products, prices, price types, rounding rules, and units of measurement — see the list in the [Events](#events) section.

See the complete scenario for creating a product with properties and a price in the tutorial [How to Add a Product with Custom Property Values](../../tutorials/catalog/index.md).

## Trade Catalog in REST 3.0

[REST 3.0](../rest-v3.md) provides methods for trade catalogs, sections, products, services, products with variations, product images and properties, property values, parameters, and section settings, warehouses and inventory balances, inventory accounting documents, units of measurement, VAT rates, prices, price types, rounding rules, markups, and unit of measurement coefficients. Methods available in both API versions are marked `v 3.0` in the tables. The specifics of the new version are described on the overview pages of the subsections:

- [Trade Catalog](./catalog/index.md), [Catalog Sections](./section/index.md)
- [Products](./product/index.md), [Parent Products](./product/sku/index.md), [Variations](./product/offer/index.md), [Services](./product/service/index.md), [Product and Variation Images](./product-image/index.md), [Product Barcodes](./product-barcode/index.md), [Product and Variation Properties](./product-property/index.md), [List Property Values](./product-property-enum/index.md), [Property Parameters](./product-property-feature/index.md), [Section Property Settings](./product-property-section/index.md)
- [Price](./price/index.md), [Price Types](./price-type/index.md), [Price Rounding Rules](./rounding-rule/index.md), [Markups](./extra/index.md)
- [Units of Measure](./measure/index.md), [Unit of Measure Coefficient](./ratio/index.md), [VAT Rates](./vat/index.md)
- [Warehouses](./store/index.md), [Inventory Balances](./store-product/index.md), [Inventory Management](./document/index.md), [Inventory Document Products](./document/document-element/index.md), [Inventory Document Custom Fields](./userfield-document/index.md), [Working with CRM Vendors](./documentcontractor/index.md), [Inventory Management Vendors](./contractor/index.md)

Some method names of the new version are written in lowercase only, for example `catalog.pricetype.list` and `catalog.roundingrule.list`.

The deprecated inventory management methods `catalog.document.confirm`, `catalog.document.unconfirm`, `catalog.document.fields`, and `catalog.document.element.fields` are kept for existing integrations — their replacements are listed in the [Inventory Management](./document/index.md) section. The [Inventory Management Vendors](./contractor/index.md) directory works only if vendors have not been moved to CRM. Otherwise, use the [methods for working with CRM vendors](./documentcontractor/index.md).

## Lists and Errors

**Lists in REST 2.** The `list` methods return an array under a key named after the object in the plural, for example `result.products` or `result.prices`, and the `total` field with the total count. A page contains 50 records; request the next page with the `start` parameter.

**Lists in REST 3.0.** The `list` methods return an array in `result.items`. The page is set by the `pagination` object with the `limit`, `page`, and `offset` keys. `limit` values greater than `50` are reduced to `50`.

**Errors.** REST 2 methods return a numeric code in `error`, for example `200040300010` when the user does not have permission to view the catalog. REST 3.0 methods return an exception code, for example `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`. The codes of a specific method are listed on its page, and general handling rules are described in the [Error Codes](../../error-codes.md) article.

## Access Permissions

By default, only the Bitrix24 administrator can edit the catalog and configure access permissions. The administrator can also grant this permission to other employees.

{% note tip "User documentation" %}

- [How to Configure Access Permissions for the Product Catalog](https://helpdesk.bitrix24.com/open/25386568/)

{% endnote %}

## Connection with Other Objects

**CRM.** Catalog data is used in the product lines of deals, invoices, and estimates: the product ID, price, discount, and VAT are transmitted. For scenarios involving vendors, use the methods [Working with CRM Vendors](./documentcontractor/index.md).

**Online Store.** The catalog generates data for the storefront and product detail pages of the online store.

**Files.** In the catalog methods, files and images are transmitted in the `fileData` or `fileContent` format: file name and content in Base64. The upload format and examples are provided on the page [How to Upload Files](../files/how-to-upload-files.md).

## Overview of Catalog Sections {#all-methods}

> Scope: [`catalog`](../scopes/permissions.md)
>
> Who can execute the method: depends on the method

### Main Catalog Objects

#|
|| **Section** | **Description** ||
|| [Trade Catalog](./catalog/index.md) | Basic methods for working with the trade catalog ||
|| [Products](./product/index.md) | Methods for working with products ||
|| [Variable Products: Parent Products](./product/sku/index.md) | Methods for working with parent products ||
|| [Variable Products: Variations](./product/offer/index.md) | Methods for working with product variations ||
|| [Services](./product/service/index.md) | Methods for working with services ||
|| [Catalog Sections](./section/index.md) | Methods for working with catalog sections ||
|| [Product and Variation Images](./product-image/index.md) | Methods for working with product and variation images ||
|| [Product Barcodes](./product-barcode/index.md) | Methods for retrieving and replacing barcodes of products and variations ||
|#

### Prices and Pricing

#|
|| **Section** | **Description** ||
|| [Price](./price/index.md) | Methods for working with prices ||
|| [Price Types](./price-type/index.md) | Methods for working with price types ||
|| [Assigning Price Types to Customer Groups](./price-type/price-type-group/index.md) | Methods for binding price types to customer groups ||
|| [Price Type Name Translations](./price-type/price-type-lang/index.md) | Methods for translating price type names ||
|| [Price Rounding Rules](./rounding-rule/index.md) | Methods for working with rounding rules ||
|| [Markups](./extra/index.md) | Methods for working with markups ||
|#

### Product Properties and Parameters

#|
|| **Section** | **Description** ||
|| [Product and Variation Properties](./product-property/index.md) | Methods for working with product and variation properties ||
|| [List Property Values](./product-property-enum/index.md) | Methods for working with list property values ||
|| [Product and Variation Property Parameters](./product-property-feature/index.md) | Methods for working with product and variation property parameters ||
|| [Sectional Property Settings](./product-property-section/index.md) | Methods for working with section settings for properties ||
|#

### Reference and Utility Sections

#|
|| **Section** | **Description** ||
|| [Enumerations](./enum/index.md) | Reference values used in catalog methods ||
|| [Units of Measure](./measure/index.md) | Methods for working with units of measurement ||
|| [Unit of Measure Coefficient](./ratio/index.md) | Methods for working with unit of measurement coefficients ||
|| [VAT Rates](./vat/index.md) | Methods for working with VAT rates ||
|#

### Warehouses and Accounting Documents

#|
|| **Section** | **Description** ||
|| [Warehouses](./store/index.md) | Methods for working with warehouses ||
|| [Stock by Warehouse](./store-product/index.md) | Methods for retrieving product stock levels by warehouse ||
|| [Inventory Management](./document/index.md) | Methods for working with inventory accounting documents ||
|| [Inventory Document Products](./document/document-element/index.md) | Methods for working with product lines in accounting documents ||
|| [Inventory Document Custom Fields](./userfield-document/index.md) | Methods for working with custom fields in accounting documents ||
|| [Working with CRM Vendors](./documentcontractor/index.md) | Methods for working with vendors in inventory accounting documents ||
|| [Inventory Management Vendors](./contractor/index.md) | Methods for working with the inventory management vendor directory ||
|#

### Events {#events}

You can subscribe to events from an application using the [event.bind](../events/event-bind.md) method. Each object has three events: add, update, and delete.

#|
|| **Section** | **Events** ||
|| [Product Events](./product/events/index.md) | `CATALOG.PRODUCT.ON.ADD`, `CATALOG.PRODUCT.ON.UPDATE`, `CATALOG.PRODUCT.ON.DELETE` — for products, services, parent products, and variations ||
|| [Price Events](./price/events/index.md) | `CATALOG.PRICE.ON.ADD`, `CATALOG.PRICE.ON.UPDATE`, `CATALOG.PRICE.ON.DELETE` ||
|| [Price Type Events](./price-type/events/index.md) | `CATALOG.PRICE.TYPE.ON.ADD`, `CATALOG.PRICE.TYPE.ON.UPDATE`, `CATALOG.PRICE.TYPE.ON.DELETE` ||
|| [Rounding Rule Events](./rounding-rule/events/index.md) | `CATALOG.ROUNDING.ON.ADD`, `CATALOG.ROUNDING.ON.UPDATE`, `CATALOG.ROUNDING.ON.DELETE` ||
|| [Measurement Unit Events](./measure/events/index.md) | `CATALOG.MEASURE.ON.ADD`, `CATALOG.MEASURE.ON.UPDATE`, `CATALOG.MEASURE.ON.DELETE` ||
|#
