# Data Storage Sections: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

A data storage is a place for the application's own data in Bitrix24. Sections group the storage items. A section can be nested in another section to build a tree: for example, in the `dish` storage, the "Desserts" section is located inside the section with the identifier `671`.

The `entity.section.*` methods create sections, retrieve their list, change them, and delete them.

> Quick Navigation: [All Methods](#all-methods)

{% note info "" %}

The `entity.section.*` methods only work in the context of the [application](../../../settings/app-installation/index.md).

{% endnote %}

## Getting Started

1. Obtain the storage identifier using the [entity.get](../entities/entity-get.md) method.
2. Create a section using the [entity.section.add](./entity-section-add.md) method.
3. Link items to the section using the `SECTION` parameter of the [entity.item.*](../items/index.md) methods.
4. Check the sections using the [entity.section.get](./entity-section-get.md) method: the response contains the section identifier `ID` and its parent identifier `SECTION`.

## What Can Be Set in a Section

Section fields are passed as separate parameters of the [entity.section.add](./entity-section-add.md) and [entity.section.update](./entity-section-update.md) methods.

#|
|| **Field**
`type` | **Description** ||
|| **NAME**
[`string`](../../data-types.md) | Section name, required on creation ||
|| **SECTION**
[`integer`](../../data-types.md) | Identifier of the parent section ||
|| **CODE**
[`string`](../../data-types.md) | Symbolic code: a short text identifier of the section, for example `desserts` ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Description ||
|| **ACTIVE**
[`string`](../../data-types.md) | Activity: `Y` or `N` ||
|| **SORT**
[`integer`](../../data-types.md) | Sorting index, `500` by default ||
|| **PICTURE**, **DETAIL_PICTURE**
[`file`](../../data-types.md) | Picture and detail picture in the format described in the article [How to Upload Files](../../files/how-to-upload-files.md). The response contains a link to the file ||
|| **UF_**
[`any`](../../data-types.md) | Custom fields `UF_*` in the format `"UF_CODE": value`, for example `"UF_COLOR": "#ff6600"` ||
|#

The [entity.section.get](./entity-section-get.md) method returns these fields except `UF_*`. The response also contains metadata fields: the `ID` identifier, authors, creation and modification dates, and the position in the tree. Numbers are returned as strings. Example of a section from the response:

```json
{
    "ID": "673",
    "CODE": "desserts",
    "TIMESTAMP_X": "2026-03-23T17:16:37+02:00",
    "DATE_CREATE": "2026-03-23T17:16:37+02:00",
    "CREATED_BY": "577",
    "MODIFIED_BY": "577",
    "ACTIVE": "Y",
    "SORT": "500",
    "NAME": "Desserts",
    "PICTURE": null,
    "DETAIL_PICTURE": null,
    "DESCRIPTION": null,
    "LEFT_MARGIN": "2",
    "RIGHT_MARGIN": "3",
    "DEPTH_LEVEL": "2",
    "ENTITY": "dish",
    "SECTION": "671"
}
```

## How to Retrieve Lists of Sections

The [entity.section.get](./entity-section-get.md) method returns sections in pages of `50` records; the page size cannot be changed. The next page is requested using the `start` parameter. For more details on pagination, refer to the article [Features of List Methods](../../../settings/how-to-call-rest-api/list-methods-pecularities.md).

You can filter and sort sections using the `FILTER` and `SORT` parameters. Comparison prefixes such as `>=`, `%`, or `!` can be added to the filter keys.

To retrieve the subsections of a section, pass the `SECTION_ID` key in the filter, for example `{"SECTION_ID": 671}`. The filter ignores the `SECTION` key: the method skips this condition and selects sections using the remaining conditions.

## Relationship with Other Objects

**Data Storage.** The storage identifier is passed to all methods of the group in the `ENTITY` parameter. You can retrieve it using the [entity.get](../entities/entity-get.md) method; for the requirements for the identifier, see [Storage Identifier](../index.md#entity-id). After the storage is renamed with the `ENTITY_NEW` parameter of the [entity.update](../entities/entity-update.md) method, pass the new identifier. For the permission level required to work with sections, see [Access Permission Levels](../index.md#access-levels).

**Storage Items.** An item is linked to a section using the `SECTION` parameter. Methods for working with items: [entity.item.*](../items/index.md).

**Parent Section.** The parent is set by the `SECTION` parameter. In the [entity.section.add](./entity-section-add.md) method, it makes the new section nested; without it, the section is created at the top level. In the [entity.section.update](./entity-section-update.md) method, it moves a section inside another one, and the value `0` returns the section to the top level. The [entity.section.delete](./entity-section-delete.md) method deletes a section together with its items, all nested sections, and their items.

## Overview of Methods {#all-methods}

> Scope: [`entity`](../../scopes/permissions.md)
>
> Who can execute the method: depending on the method

#| 
|| **Method** | **Description** ||
|| [entity.section.add](./entity-section-add.md) | Adds a data storage section ||
|| [entity.section.update](./entity-section-update.md) | Updates a data storage section ||
|| [entity.section.get](./entity-section-get.md) | Retrieves the list of data storage sections ||
|| [entity.section.delete](./entity-section-delete.md) | Deletes a data storage section ||
|#