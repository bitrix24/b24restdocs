# Products in the Trade Catalog: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Using REST methods, you can create simple products or services, as well as products with variations.

For a simple product, use `catalog.product.*`; for a service, use `catalog.product.service.*`. Create a product with variations through a parent product using `catalog.product.sku.*` and its related variations using `catalog.product.offer.*`. The fields for each type are described in [Catalog data types](../data-types.md); use the corresponding group's `getFieldsByFilter` method to retrieve the fields available in a specific catalog.

A simple product or service is a single inventory item with a name and unit of measurement. A product variation is a trade offer where the product has additional characteristics, such as color and size. For each combination of characteristics, a separate inventory item with a unique SKU is created.

Product methods are available in two API versions: REST 2 and [REST 3.0](../../rest-v3.md). In the method tables, REST 3.0 methods are marked as `v 3.0`. The specifics of the new version are described in the [Products in REST 3.0](#rest3) section.

> Quick navigation: [all methods and events](#all-methods)
>
> User documentation:
> - [Add products to the catalog](https://helpdesk.bitrix24.com/open/18532198/)
> - [Working with the product variants](https://helpdesk.bitrix24.com/open/18839102/)

## How to Start

1. Get the trade catalog identifier using [catalog.catalog.list](../catalog/catalog-catalog-list.md)
2. If products need to be distributed across sections, create sections using [catalog.section.*](../section/index.md)
3. Create a [product](./catalog-product-add.md), a [service](./service/catalog-product-service-add.md), or a [parent product](./sku/catalog-product-sku-add.md) with [variations](./offer/catalog-product-offer-add.md)
4. Add images using [catalog.productImage.add](../product-image/catalog-product-image-add.md) or through image fields when creating a product
5. Set the price using [catalog.price.*](../price/index.md)
6. Verify the result with [catalog.product.get](./catalog-product-get.md) or the corresponding `get` method for a service, parent product, or variation

## Relationship with Other Objects

**Trade Catalog.** A product must be linked to a specific trade catalog. You can obtain the identifiers of available trade catalogs using the [catalog.catalog.list](../catalog/catalog-catalog-list.md) method.

**Sections of the Trade Catalog.** Products are typically distributed across sections. To create and manage sections, use the method group [catalog.section.*](../section/index.md).

**Units of Measurement.** You can add the necessary units of measurement using the [catalog.measure.*](../measure/index.md) methods.

**Product and Variation Images.** To help customers understand what the product is, add product images: a detailed picture, a preview image, as well as additional images. For this, use the [catalog.productImage.*](../product-image/index.md) methods.

**Product and Variation Properties.** All products and variations in the online store have a set of properties that distinguish them from one another, such as color or size. These properties help customers search for and select products on the site. Create properties using the [catalog.productProperty.*](../product-property/index.md) methods.

**Price Types.** Price types allow you to manage different pricing categories. A single product can have multiple prices: wholesale, retail, partner. To manage price types, use the [catalog.priceType.*](../price-type/index.md) methods.

**Price.** Specify the product price using the [catalog.price.*](../price/index.md) methods.

**Inventory Management.** If inventory management is enabled, you do not need to specify the available quantity when creating or editing a product — inventory management will automatically set the values.

## Products in REST 3.0 {#rest3}

In [REST 3.0](../../rest-v3.md), products, services, parent products, and variations have methods for adding, updating, retrieving, deleting, and downloading files, as well as the `*.field.list` and `*.field.get` methods for retrieving the field schema. Methods available in both API versions are marked `v 3.0` in the tables. The directory of product types is returned by the [catalog.product.type.list](./catalog-product-type-list.md) method.

Specifics of the new version methods:

- product properties are passed in `fields.properties` with the `PROPERTY_{id}` keys. In the `update` methods, pass the value of a single property as an object `{"VALUE": ...}`: the method does not save a value passed as a string
- the `list` methods require a condition on `iblockId` with the `=` operator in `filter`. Filtering by property values is not supported. A page returns no more than 50 records
- the `add` and `update` methods do not save the `previewPicture` and `detailPicture` images. Upload images using the [catalog.product.image.add](../product-image/catalog-product-image-add-rest-v3.md) method
- in the response, `previewPicture` and `detailPicture` contain the file identifier. The file can be retrieved using the [catalog.product.download](./catalog-product-download-rest-v3.md) method
- when inventory management is enabled, `quantity`, `purchasingPrice`, and `purchasingCurrency` are not saved
- the [catalog.product.fields.getbyfilter](./catalog-product-fields-get-by-filter.md) method returns the fields of a simple product and is called in lowercase only
- in addition to catalog permissions, the methods check the user's permissions for the catalog information block: to read, edit, or delete a product

## Overview of Methods and Events {#all-methods}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can perform the method: depending on the method

### Products

{% list tabs %}

- Methods

    #|
    || **Method** | **Description** ||
    || [catalog.product.add](./catalog-product-add.md) | Adds a product ||
    || [catalog.product.add](./catalog-product-add-rest-v3.md) | Adds a product v 3.0 ||
    || [catalog.product.update](./catalog-product-update.md) | Updates product fields ||
    || [catalog.product.update](./catalog-product-update-rest-v3.md) | Updates product fields v 3.0 ||
    || [catalog.product.get](./catalog-product-get.md) | Returns product field values by identifier ||
    || [catalog.product.get](./catalog-product-get-rest-v3.md) | Returns product field values by identifier v 3.0 ||
    || [catalog.product.list](./catalog-product-list.md) | Returns a list of products by filter ||
    || [catalog.product.list](./catalog-product-list-rest-v3.md) | Returns a list of products by filter v 3.0 ||
    || [catalog.product.download](./catalog-product-download.md) | Downloads product files by provided parameters ||
    || [catalog.product.download](./catalog-product-download-rest-v3.md) | Downloads product files by provided parameters v 3.0 ||
    || [catalog.product.delete](./catalog-product-delete.md) | Deletes a product ||
    || [catalog.product.delete](./catalog-product-delete-rest-v3.md) | Deletes a product v 3.0 ||
    || [catalog.product.getFieldsByFilter](./catalog-product-get-fields-by-filter.md) | Returns product fields by filter ||
    || [catalog.product.field.list](./catalog-product-field-list.md) | Returns a list of product fields v 3.0 ||
    || [catalog.product.field.get](./catalog-product-field-get.md) | Returns the description of a product field ||
    || [catalog.product.fields.getbyfilter](./catalog-product-fields-get-by-filter.md) | Returns product fields by filter v 3.0 ||
    || [catalog.product.type.list](./catalog-product-type-list.md) | Returns a list of product types ||
    || [catalog.product.type.field.list](./catalog-product-type-field-list.md) | Returns a list of product type fields ||
    || [catalog.product.type.field.get](./catalog-product-type-field-get.md) | Returns the description of a product type field ||
    |#

- Events

    #|
    || **Event** | **Triggered** ||
    || [CATALOG.PRODUCT.ON.ADD](./events/catalog-product-on-add.md) | When a product is added ||
    || [CATALOG.PRODUCT.ON.UPDATE](./events/catalog-product-on-update.md) | When a product is updated ||
    || [CATALOG.PRODUCT.ON.DELETE](./events/catalog-product-on-delete.md) | When a product is deleted ||
    |#

{% endlist %}

Addition, update, and deletion events are described in the [Product Events Overview](./events/index.md).

### Services

{% list tabs %}

- Methods

    #|
    || **Method** | **Description** ||
    || [catalog.product.service.add](./service/catalog-product-service-add.md) | Adds a service ||
    || [catalog.product.service.add](./service/catalog-product-service-add-rest-v3.md) | Adds a service v 3.0 ||
    || [catalog.product.service.update](./service/catalog-product-service-update.md) | Updates service fields ||
    || [catalog.product.service.update](./service/catalog-product-service-update-rest-v3.md) | Updates service fields v 3.0 ||
    || [catalog.product.service.get](./service/catalog-product-service-get.md) | Returns service field values by identifier ||
    || [catalog.product.service.get](./service/catalog-product-service-get-rest-v3.md) | Returns service field values by identifier v 3.0 ||
    || [catalog.product.service.list](./service/catalog-product-service-list.md) | Returns a list of services by filter ||
    || [catalog.product.service.list](./service/catalog-product-service-list-rest-v3.md) | Returns a list of services by filter v 3.0 ||
    || [catalog.product.service.download](./service/catalog-product-service-download.md) | Downloads service files by provided parameters ||
    || [catalog.product.service.download](./service/catalog-product-service-download-rest-v3.md) | Downloads service files by provided parameters v 3.0 ||
    || [catalog.product.service.delete](./service/catalog-product-service-delete.md) | Deletes a service ||
    || [catalog.product.service.delete](./service/catalog-product-service-delete-rest-v3.md) | Deletes a service v 3.0 ||
    || [catalog.product.service.getFieldsByFilter](./service/catalog-product-service-get-fields-by-filter.md) | Returns service fields by filter ||
    || [catalog.product.service.field.list](./service/catalog-product-service-field-list.md) | Returns a list of service fields v 3.0 ||
    || [catalog.product.service.field.get](./service/catalog-product-service-field-get.md) | Returns the description of a service field ||
    |#

- Events

    #|
    || **Event** | **Triggered** ||
    || [CATALOG.PRODUCT.ON.ADD](./events/catalog-product-on-add.md) | When a service is added ||
    || [CATALOG.PRODUCT.ON.UPDATE](./events/catalog-product-on-update.md) | When a service is updated ||
    || [CATALOG.PRODUCT.ON.DELETE](./events/catalog-product-on-delete.md) | When a service is deleted ||
    |#

{% endlist %}

For the service structure and choosing methods, see the [Services Overview](./service/index.md).

### Products with Variations: Parent Products

{% list tabs %}

- Methods

    #|
    || **Method** | **Description** ||
    || [catalog.product.sku.add](./sku/catalog-product-sku-add.md) | Adds a parent product ||
    || [catalog.product.sku.add](./sku/catalog-product-sku-add-rest-v3.md) | Adds a parent product v 3.0 ||
    || [catalog.product.sku.update](./sku/catalog-product-sku-update.md) | Updates parent product fields ||
    || [catalog.product.sku.update](./sku/catalog-product-sku-update-rest-v3.md) | Updates parent product fields v 3.0 ||
    || [catalog.product.sku.get](./sku/catalog-product-sku-get.md) | Returns parent product field values by identifier ||
    || [catalog.product.sku.get](./sku/catalog-product-sku-get-rest-v3.md) | Returns parent product field values by identifier v 3.0 ||
    || [catalog.product.sku.list](./sku/catalog-product-sku-list.md) | Returns a list of parent products by filter ||
    || [catalog.product.sku.list](./sku/catalog-product-sku-list-rest-v3.md) | Returns a list of parent products by filter v 3.0 ||
    || [catalog.product.sku.download](./sku/catalog-product-sku-download.md) | Downloads parent product files by provided parameters ||
    || [catalog.product.sku.download](./sku/catalog-product-sku-download-rest-v3.md) | Downloads parent product files by provided parameters v 3.0 ||
    || [catalog.product.sku.delete](./sku/catalog-product-sku-delete.md) | Deletes a parent product ||
    || [catalog.product.sku.delete](./sku/catalog-product-sku-delete-rest-v3.md) | Deletes a parent product v 3.0 ||
    || [catalog.product.sku.getFieldsByFilter](./sku/catalog-product-sku-get-fields-by-filter.md) | Returns parent product fields by filter ||
    || [catalog.product.sku.field.list](./sku/catalog-product-sku-field-list.md) | Returns a list of parent product fields v 3.0 ||
    || [catalog.product.sku.field.get](./sku/catalog-product-sku-field-get.md) | Returns the description of a parent product field ||
    |#

- Events

    #|
    || **Event** | **Triggered** ||
    || [CATALOG.PRODUCT.ON.ADD](./events/catalog-product-on-add.md) | When a parent product is added ||
    || [CATALOG.PRODUCT.ON.UPDATE](./events/catalog-product-on-update.md) | When a parent product is updated ||
    || [CATALOG.PRODUCT.ON.DELETE](./events/catalog-product-on-delete.md) | When a parent product is deleted ||
    |#

{% endlist %}

For the parent product structure and choosing methods, see the [Parent Products Overview](./sku/index.md).

### Products with Variations: Variations

{% list tabs %}

- Methods

    #|
    || **Method** | **Description** ||
    || [catalog.product.offer.add](./offer/catalog-product-offer-add.md) | Adds a product variation ||
    || [catalog.product.offer.add](./offer/catalog-product-offer-add-rest-v3.md) | Adds a product variation v 3.0 ||
    || [catalog.product.offer.update](./offer/catalog-product-offer-update.md) | Updates product variation fields ||
    || [catalog.product.offer.update](./offer/catalog-product-offer-update-rest-v3.md) | Updates product variation fields v 3.0 ||
    || [catalog.product.offer.get](./offer/catalog-product-offer-get.md) | Returns product variation field values by identifier ||
    || [catalog.product.offer.get](./offer/catalog-product-offer-get-rest-v3.md) | Returns product variation field values by identifier v 3.0 ||
    || [catalog.product.offer.list](./offer/catalog-product-offer-list.md) | Returns a list of product variations by filter ||
    || [catalog.product.offer.list](./offer/catalog-product-offer-list-rest-v3.md) | Returns a list of product variations by filter v 3.0 ||
    || [catalog.product.offer.download](./offer/catalog-product-offer-download.md) | Downloads product variation files by provided parameters ||
    || [catalog.product.offer.download](./offer/catalog-product-offer-download-rest-v3.md) | Downloads product variation files by provided parameters v 3.0 ||
    || [catalog.product.offer.delete](./offer/catalog-product-offer-delete.md) | Deletes a product variation ||
    || [catalog.product.offer.delete](./offer/catalog-product-offer-delete-rest-v3.md) | Deletes a product variation v 3.0 ||
    || [catalog.product.offer.getFieldsByFilter](./offer/catalog-product-offer-get-fields-by-filter.md) | Returns product variation fields by filter ||
    || [catalog.product.offer.field.list](./offer/catalog-product-offer-field-list.md) | Returns a list of product variation fields v 3.0 ||
    || [catalog.product.offer.field.get](./offer/catalog-product-offer-field-get.md) | Returns the description of a product variation field ||
    |#

- Events

    #|
    || **Event** | **Triggered** ||
    || [CATALOG.PRODUCT.ON.ADD](./events/catalog-product-on-add.md) | When a variation is added ||
    || [CATALOG.PRODUCT.ON.UPDATE](./events/catalog-product-on-update.md) | When a variation is updated ||
    || [CATALOG.PRODUCT.ON.DELETE](./events/catalog-product-on-delete.md) | When a variation is deleted ||
    |#

{% endlist %}

For the variation structure and choosing methods, see the [Variations Overview](./offer/index.md).
