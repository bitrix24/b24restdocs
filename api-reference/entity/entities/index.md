# Managing Data Storages: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

A data storage is a place in Bitrix24 where an application stores its records. Records are stored in items, and items can be grouped by sections. For example, a delivery application can create a storage of dishes and organize them into the "Soups" and "Desserts" sections. You can configure access permissions for a storage.

The `entity.*` methods create and delete storages, return their list, and change their parameters and permissions.

> Quick navigation: [all methods](#all-methods)

{% note info "" %}

The `entity.*` methods work only in the context of an [application](../../../settings/app-installation/index.md); they cannot be called via a webhook.

{% endnote %}

## Getting Started

1. Create a storage using the [entity.add](./entity-add.md) method: set `ENTITY`, the name, and, if needed, the `ACCESS` permissions.

2. Check the storage using the [entity.get](./entity-get.md) method: with the `ENTITY` parameter, the method returns one storage; without it, all storages of the application.

3. Create sections using the [entity.section.\*](../sections/index.md) methods and add items using the [entity.item.\*](../items/index.md) methods.

## Working with Access Permissions

Access permissions can be set when creating the storage, modified along with its parameters, or updated separately.

#| 
|| **Scenario** | **What to use** ||
|| Create a storage with the required permissions right away | `ACCESS` parameter in [entity.add](./entity-add.md) ||
|| Change storage parameters and access permissions in one call | `ACCESS` parameter in [entity.update](./entity-update.md) ||
|| Retrieve or change only access permissions | [entity.rights](./entity-rights.md) method ||
|#

Permissions are passed as an object where the key is an access code and the value is a permission level. For example, `{"U1":"W","AU":"R"}` allows the user with ID `1` to change sections and items, and all authorized users to read them. The access codes and the `R`, `W`, and `X` permission levels are described in the [Access Permission Levels](../index.md#access-levels) section.

Only a user with the `X` level on the storage can change permissions. The user who creates a storage or changes its permissions is automatically granted the `X` level.

A new set of permissions replaces the previous one entirely. If you pass `{"G2":"R"}` to a storage with the permissions `{"U1":"W","AU":"R"}`, `U1` and `AU` lose access. To add a permission, retrieve the current set using the [entity.rights](./entity-rights.md) method without `ACCESS`, then pass the whole set together with the new entry in `ACCESS` of the same method.

## Specifics of Working with Storages

**Identifier.** The storage identifier is the `ENTITY` string that the application sets when creating the storage, for example `dish`. It is unique within the application: different applications can have storages with the same identifier. For the requirements for the value, see the [Storage Identifier](../index.md#entity-id) section.

**Renaming.** You can change the identifier using the `ENTITY_NEW` parameter of the [entity.update](./entity-update.md) method. After that, pass the new value to all methods with the `ENTITY` parameter, including the section and item methods.

**Deletion.** The [entity.delete](./entity-delete.md) method deletes the storage along with all of its sections, items, and item properties. This data cannot be restored.

## Relationships with Other Objects

Sections, items, and properties are linked to a storage by the `ENTITY` parameter: it is passed to all their methods.

**Storage Sections.** After creating a storage, you can group items by sections. Use the [entity.section.*](../sections/index.md) methods to work with sections.

**Storage Items.** The main application data is stored in items. Use the [entity.item.*](../items/index.md) methods to work with them.

**Item Properties.** You can create additional fields for storage items. Use the [entity.item.property.*](../items/properties/index.md) methods to work with properties.

## Overview of Methods {#all-methods}

> Scope: [`entity`](../../scopes/permissions.md)
>
> Who can execute the method: depending on the method

#| 
|| **Method** | **Description** ||
|| [entity.add](./entity-add.md) | Adds a data storage ||
|| [entity.update](./entity-update.md) | Updates the parameters of the data storage ||
|| [entity.get](./entity-get.md) | Retrieves the parameters of the data storage or the list of application storages ||
|| [entity.delete](./entity-delete.md) | Deletes the data storage ||
|| [entity.rights](./entity-rights.md) | Retrieves or changes access permissions for the data storage ||
|#