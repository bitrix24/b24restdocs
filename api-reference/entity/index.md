# Data Storage: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

A data storage is a place in Bitrix24 for application records: client details, warehouse stock, a product catalog. For example, a delivery application can create a storage of dishes, sort the dishes into the "Soups" and "Desserts" sections, and give each dish a price and a photo.

Each storage is an [information block](*iblock) without a visual interface. A storage is available after the application is registered in Bitrix24.

> Quick navigation: [all methods](#all-methods)

{% note info "" %}

The methods in this section can be called only from an [application](../../settings/app-installation/index.md). You cannot call them via a webhook: the method returns the `ACCESS_DENIED` error. An application works only with its own storages and does not see the storages of other applications.

{% endnote %}

## Data Structure

Application data is stored in objects of four types: a storage contains sections and items, and items have properties. In all methods, the storage is specified with the [`ENTITY`](#entity-id) parameter.

**Storages**. Containers for application data. Each storage has a symbolic identifier, a name, and access permissions. Storages are managed by the [entity.*](./entities/index.md) methods. Deleting a storage also deletes all its sections, items, and properties. They cannot be restored.

**Sections**. Group items into a tree structure: a section can be nested in another section. Sections are managed by the [entity.section.*](./sections/index.md) methods; the same page shows an example of a section in the response.

**Items**. Application records. An item has a name, text fields, activity start and end dates, property values, and a link to a section. Items are managed by the [entity.item.*](./items/index.md) methods; the same page shows an example of an item in the response.

**Item Properties**. Additional fields of items, for example the price or photo of a dish. A property can be a string, a number, or a file. Properties are managed by the [entity.item.property.*](./items/properties/index.md) methods; the same page shows an example of a property list.

## Getting Started

1. Create a storage using the [entity.add](./entities/entity-add.md) method — specify the `ENTITY` identifier, a name, and access permissions

2. Define additional fields for items using the [entity.item.property.add](./items/properties/entity-item-property-add.md) method

3. If the data needs to be grouped, create sections using the [entity.section.add](./sections/entity-section-add.md) method

4. Add items using the [entity.item.add](./items/entity-item-add.md) method

5. Retrieve the data using the [entity.item.get](./items/entity-item-get.md) and [entity.section.get](./sections/entity-section-get.md) methods

## Storage Identifier {#entity-id}

`ENTITY` is the symbolic identifier of the storage. It is set at creation and passed to every method in this section. Only [entity.get](./entities/entity-get.md) is called without it, to retrieve the list of storages. If the identifier was changed with the `ENTITY_NEW` parameter of the [entity.update](./entities/entity-update.md) method, pass the new one.

Requirements for the identifier:

- characters: `a-z`, `A-Z`, `0-9`, `_`, for example `dish`. The method removes other characters: `dish-v2` becomes `dishv2`
- length: no more than 50 characters together with the `APP_<clientId>_` prefix, where `clientId` is the application identifier: `50 - strlen("APP_<clientId>_")`. For example, a local application has 16 characters left for the identifier itself. If the value is longer, the method returns an error that states the allowed length
- uniqueness: within the application

To retrieve the list of application storages and their identifiers, use the [entity.get](./entities/entity-get.md) method.

## Access Permission Levels {#access-levels}

Access permissions are set in the format `{"access_code":"permission_level"}`, for example `{"U1":"W","AU":"R"}`. Standard Bitrix24 access codes are used:

- `U<id>` — a user, for example `U1`
- `G<id>` — a user group, for example `G2`
- `AU` — all authorized users

To find out who an access code refers to, use the [access.name](../common/system/access-name.md) method.

#|
|| **Level** | **What it allows** ||
|| `R` | Read the sections and items of the storage ||
|| `W` | Read the data, as well as create, modify, and delete sections and items ||
|| `X` | All actions of the `W` level, as well as modifying and deleting the storage itself, managing its access permissions and item properties ||
|#

The methods skip other levels without an error, and such permissions are not added. The user who creates a storage or changes its permissions always gets the `X` level.

Permissions are managed through the `ACCESS` parameter of the [entity.add](./entities/entity-add.md) and [entity.update](./entities/entity-update.md) methods, or through the separate [entity.rights](./entities/entity-rights.md) method. Permissions passed in `ACCESS` replace the previous ones entirely: permissions that are not in `ACCESS` are removed. An empty object `{}` does not change the permissions. For details, see the [storage overview](./entities/index.md).

## Overview of Methods {#all-methods}

> Scope: [`entity`](../scopes/permissions.md)
>
> Who can execute the method: depending on the method

### Storages

#|
|| **Method** | **Description** ||
|| [entity.add](./entities/entity-add.md) | Adds a data storage ||
|| [entity.update](./entities/entity-update.md) | Updates the parameters of the data storage ||
|| [entity.get](./entities/entity-get.md) | Retrieves the parameters of the data storage or the list of application storages ||
|| [entity.delete](./entities/entity-delete.md) | Deletes the data storage ||
|| [entity.rights](./entities/entity-rights.md) | Retrieves or changes access permissions for the data storage ||
|#

### Sections

#|
|| **Method** | **Description** ||
|| [entity.section.add](./sections/entity-section-add.md) | Adds a data storage section ||
|| [entity.section.update](./sections/entity-section-update.md) | Updates a data storage section ||
|| [entity.section.get](./sections/entity-section-get.md) | Retrieves the list of data storage sections ||
|| [entity.section.delete](./sections/entity-section-delete.md) | Deletes a data storage section ||
|#

### Items

#|
|| **Method** | **Description** ||
|| [entity.item.add](./items/entity-item-add.md) | Adds a data storage item ||
|| [entity.item.update](./items/entity-item-update.md) | Updates a data storage item ||
|| [entity.item.get](./items/entity-item-get.md) | Retrieves the list of data storage items ||
|| [entity.item.delete](./items/entity-item-delete.md) | Deletes a data storage item ||
|#

### Item Properties

#|
|| **Method** | **Description** ||
|| [entity.item.property.add](./items/properties/entity-item-property-add.md) | Adds a property for data storage items ||
|| [entity.item.property.update](./items/properties/entity-item-property-update.md) | Updates a property for data storage items ||
|| [entity.item.property.get](./items/properties/entity-item-property-get.md) | Retrieves the list of properties for data storage items ||
|| [entity.item.property.delete](./items/properties/entity-item-property-delete.md) | Deletes a property for data storage items ||
|#

[*iblock]: An information block is an object for storing data with a clear structure: news, services, articles, product catalogs.