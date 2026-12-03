# Properties of Data Storage Items: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Properties are custom fields of the application's data storage items: a string, a number, or a file. For example, items of the `dish` storage can have a `price` property that stores the price of a dish.

The `entity.item.property.*` methods create properties, retrieve their list, update them, and delete them.

> Quick Navigation: [All Methods](#all-methods)

{% note info "" %}

The `entity.item.property.*` methods work only within the context of the [application](../../../../settings/app-installation/index.md).

{% endnote %}

## Getting Started

1. Obtain the storage identifier using the [entity.get](../../entities/entity-get.md) method.
2. Create a new property using the [entity.item.property.add](./entity-item-property-add.md) method.
3. Retrieve the list of properties and their codes using the [entity.item.property.get](./entity-item-property-get.md) method.
4. Modify the property parameters using the [entity.item.property.update](./entity-item-property-update.md) method.
5. Delete the unnecessary property using the [entity.item.property.delete](./entity-item-property-delete.md) method.

## Property Types

The type is set by the `TYPE` parameter when a property is created.

#|
|| **Type** | **What it stores** | **How to pass the value** ||
|| `S` | A string | A string value in the `PROPERTY_VALUES` parameter of the [entity.item.add](../entity-item-add.md) method ||
|| `N` | A number, including a decimal one, for example `12.5` | A numeric value in the `PROPERTY_VALUES` parameter ||
|| `F` | A file | A file in the format described in the article [How to Upload Files](../../../files/how-to-upload-files.md). In the response of the [entity.item.get](../entity-item-get.md) method, the property contains a link to the file ||
|#

Other types, for example the list type `L`, cannot be set: the [entity.item.property.add](./entity-item-property-add.md) and [entity.item.property.update](./entity-item-property-update.md) methods return the error `Wrong entity item property type`.

Without the `PROPERTY` parameter, the [entity.item.property.get](./entity-item-property-get.md) method returns the storage properties as an array. The sort index is returned as a string. An example of `result`:

```json
[
    {
        "PROPERTY": "color",
        "NAME": "Color",
        "TYPE": "S",
        "SORT": "100"
    },
    {
        "PROPERTY": "price",
        "NAME": "Price",
        "TYPE": "N",
        "SORT": "200"
    },
    {
        "PROPERTY": "photo",
        "NAME": "Photo",
        "TYPE": "F",
        "SORT": "300"
    }
]
```

## Specifics of Working with Properties

**Property code.** `PROPERTY` is the code used to pass property values for items. The characters `a-z`, `A-Z`, `0-9`, and `_` are allowed, and the first character cannot be a digit. Case does not matter when a property is created: if a `color` property exists, you cannot create `Color`. Case matters in the `PROPERTY_VALUES` of items: write the code exactly as it was created. The method skips a value for `COLOR` when the property is `color`.

**Renaming.** The property code is changed using the `PROPERTY_NEW` parameter of the [entity.item.property.update](./entity-item-property-update.md) method. After renaming, the new code is used in the `PROPERTY_VALUES` parameter of the items.

**Changing the type.** You can change the property type, and its values in items are retained. If you change `F` to `S` or `N`, the values contain file identifiers instead of file URLs. You cannot change the type to `F`: for files, create a new property using the [entity.item.property.add](./entity-item-property-add.md) method.

**Deletion.** The [entity.item.property.delete](./entity-item-property-delete.md) method deletes the property along with its values in all items of the storage. The values cannot be restored.

## Relationship with Other Objects

**Data Storage.** Each method in the group works with a single data storage of the application: its identifier is passed in the `ENTITY` parameter. The [entity.get](../../entities/entity-get.md) method returns the identifier; for the requirements for it, see [Storage Identifier](../../index.md#entity-id). If the storage was renamed with the `ENTITY_NEW` parameter of the [entity.update](../../entities/entity-update.md) method, pass the new identifier. A user with access permission level `X` (management) can create, update, and delete properties. The levels are described in the [Access Permission Levels](../../index.md#access-levels) section.

**Storage Items.** Property values are passed in the `PROPERTY_VALUES` parameter of the [entity.item.*](../index.md) methods. The methods take into account only the property codes that have already been created in the storage.

## Overview of Methods {#all-methods}

> Scope: [`entity`](../../../scopes/permissions.md)
>
> Who can execute the method: depends on the method

#| 
|| **Method** | **Description** ||
|| [entity.item.property.add](./entity-item-property-add.md) | Adds a property to data storage items ||
|| [entity.item.property.update](./entity-item-property-update.md) | Updates a property of data storage items ||
|| [entity.item.property.get](./entity-item-property-get.md) | Retrieves a list of properties for data storage items ||
|| [entity.item.property.delete](./entity-item-property-delete.md) | Deletes a property from data storage items ||
|#