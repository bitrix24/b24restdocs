# Data Storage Items: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

A data storage item is a single application record, for example a dish on a menu with its name, price, and photo. An item holds core fields, property values, and a link to a section.

The `entity.item.*` methods create items, retrieve their list, update them, and delete them.

> Quick navigation: [all methods](#all-methods)

{% note info "" %}

The `entity.item.*` methods work only in the context of the [application](../../../settings/app-installation/index.md).

{% endnote %}

## Getting Started

1. Create a storage using the [entity.add](../entities/entity-add.md) method or retrieve the identifier of an existing one using the [entity.get](../entities/entity-get.md) method.

2. If sections are used in the storage, get the section identifier using the [entity.section.get](../sections/entity-section-get.md) method.

3. If items need additional fields, for example a price or a photo, create properties or retrieve the codes of existing ones using the [entity.item.property.*](./properties/index.md) methods.

4. Create the first item using the [entity.item.add](./entity-item-add.md) method.

5. Retrieve the list of items and their identifiers using the [entity.item.get](./entity-item-get.md) method.

6. Modify the item parameters using the [entity.item.update](./entity-item-update.md) method.

7. Delete the unnecessary item using the [entity.item.delete](./entity-item-delete.md) method.

## What an Item Can Store

**Core fields.** The name `NAME`, preview text `PREVIEW_TEXT`, detailed text `DETAIL_TEXT`, symbolic code `CODE`, sort index `SORT`, activity `ACTIVE`, and activity dates `DATE_ACTIVE_FROM` and `DATE_ACTIVE_TO`. They are passed as separate parameters of the [entity.item.add](./entity-item-add.md) and [entity.item.update](./entity-item-update.md) methods.

**Property values.** Additional data is passed in the `PROPERTY_VALUES` parameter in the format `{"PROPERTY_CODE": value}`. A value is stored only if a property with this code has already been created in the storage using the [entity.item.property.add](./properties/entity-item-property-add.md) method.

**Custom fields.** Items have no `UF_*` fields: the methods accept them without an error but do not store them. Store additional data in properties.

**Files.** The preview picture, the detail picture, and the values of properties of the `F` (file) type are passed in the format described in the article [How to Upload Files](../../files/how-to-upload-files.md). In the response of the [entity.item.get](./entity-item-get.md) method, such fields contain a link to the file.

A shortened example of an item from the [entity.item.get](./entity-item-get.md) response. Numbers are returned as strings, and an `F` type property is returned as a file URL:

```json
{
    "ID": "7730",
    "TIMESTAMP_X": "2026-12-04T00:38:24+02:00",
    "DATE_CREATE": "2026-12-04T00:37:47+02:00",
    "ACTIVE": "Y",
    "DATE_ACTIVE_FROM": "2026-12-01T10:00:00+02:00",
    "DATE_ACTIVE_TO": "",
    "SORT": "10",
    "NAME": "Margherita",
    "PREVIEW_PICTURE": null,
    "PREVIEW_TEXT": "Tomatoes, mozzarella, basil",
    "CODE": "margherita",
    "ENTITY": "dish",
    "SECTION": "594",
    "PROPERTY_VALUES": {
        "color": "red",
        "price": "100",
        "photo": "https://cdn-com.bitrix24.com/b1234567/im/c80/c80414bc68c2802ba530b659697333b6/f9p4alw2zylaiuicmlxwhftbvkt1tjms"
    }
}
```

## How to Retrieve Lists of Items

The [entity.item.get](./entity-item-get.md) method returns items in pages of `50` records; the page size cannot be changed. Request the next page with the `start` parameter.

You can filter and sort items with the `FILTER` and `SORT` parameters. You can add a comparison prefix to a filter key, for example `>=`, `%`, or `!`. To select items by property, pass the `PROPERTY_<PROPERTY_CODE>` key; to select by section, pass the `SECTION` key.

For more details on pagination, refer to the article [Features of List Methods](../../../settings/how-to-call-rest-api/list-methods-pecularities.md).

## Relationship with Other Objects

**Data Storage.** The storage identifier is passed to all methods of the group in the `ENTITY` parameter. The [entity.get](../entities/entity-get.md) method returns it; for the requirements for the identifier, see [Storage Identifier](../index.md#entity-id). If the storage was renamed by the [entity.update](../entities/entity-update.md) method with the `ENTITY_NEW` parameter, pass the new identifier. For the required permission levels, see [Access Permission Levels](../index.md#access-levels).

**Storage Sections.** An item can be linked to a section via the `SECTION` parameter. To work with sections, use the [entity.section.*](../sections/index.md) methods.

**Item Properties.** Additional fields for an item are created in advance using the [entity.item.property.*](./properties/index.md) methods. The list of available codes and their types is returned by the [entity.item.property.get](./properties/entity-item-property-get.md) method.

## Overview of Methods {#all-methods}

> Scope: [`entity`](../../scopes/permissions.md)
>
> Who can execute the method: depending on the method

#| 
|| **Method** | **Description** ||
|| [entity.item.add](./entity-item-add.md) | Adds a data storage item ||
|| [entity.item.update](./entity-item-update.md) | Updates a data storage item ||
|| [entity.item.get](./entity-item-get.md) | Retrieves a list of data storage items ||
|| [entity.item.delete](./entity-item-delete.md) | Deletes a data storage item ||
|#