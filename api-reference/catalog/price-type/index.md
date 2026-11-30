# Price Types in the Trade Catalog: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

A price type is an object in the Trade Catalog that allows management of various pricing categories for products and services. A single product can have multiple price types: wholesale, retail, partner.

One of the price types must be designated as the base type. The base price type cannot be deleted.

> Quick navigation: [all methods and events](#all-methods)

## How to Start

1. Create a price type using [catalog.priceType.add](./catalog-price-type-add.md). The method immediately grants viewing and purchasing at the new price type to user groups with IDs `1` and `2`
2. Add name translations using [catalog.priceTypeLang.*](./price-type-lang/index.md), if needed
3. Configure customer group access using [catalog.priceTypeGroup.*](./price-type-group/index.md)
4. Use the price type when creating a price using [catalog.price.add](../price/catalog-price-add.md)

## Price Types in REST 3.0

In [REST 3.0](../../rest-v3.md), price types, bindings to customer groups, and name translations have their own methods, including the `*.field.list` and `*.field.get` methods for retrieving the field schema. Methods available in both API versions are marked `v 3.0` in the tables.

Specifics of the new version methods:

- method names are written in lowercase: `catalog.pricetype.list`, `catalog.pricetype.group.add`, `catalog.pricetype.lang.getlanguages`. Calling `catalog.priceType.list` at the `/rest/api/` address returns the `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION` error
- the `base` field accepts `true` or `false`. The value `true` for another type removes the flag from the previous base type, and `false` for the base type leaves Bitrix24 without a base price type
- a new price type is available for viewing and purchasing only to the administrators group. The `catalog.pricetype.group.*` methods grant access to other groups
- the [catalog.pricetype.delete](./catalog-price-type-delete-rest-v3.md) method deletes the prices of this type, bindings to customer groups, name translations, and rounding rules along with the price type. The base type cannot be deleted
- customer group bindings have no `get` and `update` methods. Bindings are retrieved using the [catalog.pricetype.group.list](./price-type-group/catalog-price-type-group-list-rest-v3.md) method; to change a binding, delete it and create it again. The `access` field accepts `true` or `false`

## Relationship with Other Objects

**Price.** When creating a price, you must specify its type. You can set and change the price using the methods [catalog.price.*](../price/index.md).

**Price Rounding Rules.** Set rounding parameters for each price type using the methods [catalog.roundingRule.*](../rounding-rule/index.md).

**Translations of Price Type Names.** Specify the names of the price type for the languages used in Bitrix24. Use the methods [catalog.priceTypeLang.*](./price-type-lang/index.md).

## Overview of Methods and Events {#all-methods}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can execute the methods:
> - a user with the "View product catalog" or "Manage price types" access permission — to retrieve price types, bindings, translations, and field descriptions
> - a user with the "Manage price types" access permission — to add, update, and delete

### Main

{% list tabs %}

- Methods

    #|
    || **Method** | **Description** ||
    || [catalog.priceType.add](./catalog-price-type-add.md) | Adds a new price type ||
    || [catalog.pricetype.add](./catalog-price-type-add-rest-v3.md) | Adds a new price type v 3.0 ||
    || [catalog.priceType.update](./catalog-price-type-update.md) | Modifies the values of the price type fields ||
    || [catalog.pricetype.update](./catalog-price-type-update-rest-v3.md) | Modifies the values of the price type fields v 3.0 ||
    || [catalog.priceType.get](./catalog-price-type-get.md) | Returns information about the price type by its identifier ||
    || [catalog.pricetype.get](./catalog-price-type-get-rest-v3.md) | Returns information about the price type by its identifier v 3.0 ||
    || [catalog.priceType.list](./catalog-price-type-list.md) | Returns a list of price types by filter ||
    || [catalog.pricetype.list](./catalog-price-type-list-rest-v3.md) | Returns a list of price types by filter v 3.0 ||
    || [catalog.priceType.delete](./catalog-price-type-delete.md) | Deletes a price type ||
    || [catalog.pricetype.delete](./catalog-price-type-delete-rest-v3.md) | Deletes a price type v 3.0 ||
    || [catalog.priceType.getFields](./catalog-price-type-get-fields.md) | Returns the fields of the price type ||
    || [catalog.pricetype.field.list](./catalog-price-type-field-list.md) | Returns a list of price type fields v 3.0 ||
    || [catalog.pricetype.field.get](./catalog-price-type-field-get.md) | Returns the description of a price type field ||
    |#

- Events

    #|
    || **Event** | **Triggered** ||
    || [CATALOG.PRICE.TYPE.ON.ADD](./events/catalog-price-type-on-add.md) | When a price type is added ||
    || [CATALOG.PRICE.TYPE.ON.UPDATE](./events/catalog-price-type-on-update.md) | When a price type is updated ||
    || [CATALOG.PRICE.TYPE.ON.DELETE](./events/catalog-price-type-on-delete.md) | When a price type is deleted ||
    |#

{% endlist %}

### Translations of Price Type Names

#|
|| **Method** | **Description** ||
|| [catalog.priceTypeLang.add](./price-type-lang/catalog-price-type-lang-add.md) | Adds a translation for the price type name ||
|| [catalog.pricetype.lang.add](./price-type-lang/catalog-price-type-lang-add-rest-v3.md) | Adds a translation for the price type name v 3.0 ||
|| [catalog.priceTypeLang.update](./price-type-lang/catalog-price-type-lang-update.md) | Updates the translation for the price type name ||
|| [catalog.pricetype.lang.update](./price-type-lang/catalog-price-type-lang-update-rest-v3.md) | Updates the translation for the price type name v 3.0 ||
|| [catalog.priceTypeLang.get](./price-type-lang/catalog-price-type-lang-get.md) | Returns the values of the fields for the translation of the price type name ||
|| [catalog.priceTypeLang.list](./price-type-lang/catalog-price-type-lang-list.md) | Returns a list of translations of price type names by filter ||
|| [catalog.priceTypeLang.delete](./price-type-lang/catalog-price-type-lang-delete.md) | Deletes the translation for the price type name ||
|| [catalog.pricetype.lang.delete](./price-type-lang/catalog-price-type-lang-delete-rest-v3.md) | Deletes the translation for the price type name v 3.0 ||
|| [catalog.priceTypeLang.getLanguages](./price-type-lang/catalog-price-type-lang-get-languages.md) | Returns the available languages for translation ||
|| [catalog.pricetype.lang.getlanguages](./price-type-lang/catalog-price-type-lang-get-languages-rest-v3.md) | Returns the available languages for translation v 3.0 ||
|| [catalog.priceTypeLang.getFields](./price-type-lang/catalog-price-type-lang-get-fields.md) | Returns the fields for the translation of the price type name ||
|| [catalog.pricetype.lang.field.list](./price-type-lang/catalog-price-type-lang-field-list.md) | Returns a list of price type name translation fields v 3.0 ||
|| [catalog.pricetype.lang.field.get](./price-type-lang/catalog-price-type-lang-field-get.md) | Returns the description of a price type name translation field ||
|#

### Binding Price Types to Customer Groups

#|
|| **Method** | **Description** ||
|| [catalog.priceTypeGroup.add](./price-type-group/catalog-price-type-group-add.md) | Adds a binding of the price type to a customer group ||
|| [catalog.pricetype.group.add](./price-type-group/catalog-price-type-group-add-rest-v3.md) | Adds a binding of the price type to a customer group v 3.0 ||
|| [catalog.priceTypeGroup.list](./price-type-group/catalog-price-type-group-list.md) | Returns a list of bindings of price types to customer groups ||
|| [catalog.priceTypeGroup.delete](./price-type-group/catalog-price-type-group-delete.md) | Deletes the binding of the price type to a customer group ||
|| [catalog.pricetype.group.delete](./price-type-group/catalog-price-type-group-delete-rest-v3.md) | Deletes the binding of the price type to a customer group v 3.0 ||
|| [catalog.priceTypeGroup.getFields](./price-type-group/catalog-price-type-group-get-fields.md) | Returns the fields for the binding of price types to customer groups ||
|| [catalog.pricetype.group.field.list](./price-type-group/catalog-price-type-group-field-list.md) | Returns a list of fields for the binding of a price type to a customer group v 3.0 ||
|| [catalog.pricetype.group.field.get](./price-type-group/catalog-price-type-group-field-get.md) | Returns the description of a field for the binding of a price type to a customer group ||
|#
