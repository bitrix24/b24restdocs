# Universal List Sections: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Sections group list items by category and can be nested in each other.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [List View Settings](https://helpdesk.bitrix24.com/open/18128266/)

## Getting Started with Sections

1. Retrieve list parameters using the [lists.get](../lists/lists-get.md) method.
2. Create a section using the [lists.section.add](./lists-section-add.md) method: pass the symbolic code `SECTION_CODE` and the name `FIELDS.NAME`.
3. Retrieve, update, and delete sections using the [lists.section.get](./lists-section-get.md), [lists.section.update](./lists-section-update.md), and [lists.section.delete](./lists-section-delete.md) methods.

## Relationships with Other Objects

**Universal lists.** Each section belongs to a specific list. To add a section to a list, pass the information block type `IBLOCK_TYPE_ID` and either the identifier `IBLOCK_ID` or the symbolic code `IBLOCK_CODE` of the list. Values can be obtained using the [lists.get](../lists/lists-get.md) method.

**Nested sections.** The parent section is set by the `IBLOCK_SECTION_ID` parameter of the [lists.section.add](./lists-section-add.md) method. If the parameter is not passed or equals `0`, the section is created at the root of the list. The [lists.section.get](./lists-section-get.md) method returns the parent identifier in the `IBLOCK_SECTION_ID` field and the nesting level in the `DEPTH_LEVEL` field, and the `SECTION_ID` filter selects child sections. To move a section to another parent, use the `IBLOCK_SECTION_ID` parameter of the [lists.section.update](./lists-section-update.md) method.

**List items.** Sections group [list items](../elements/index.md). The section of an item is set by the `IBLOCK_SECTION_ID` parameter in the item methods, and the items of a section can be selected with the `SECTION_ID` filter in the [lists.element.get](../elements/lists-element-get.md) method. The filter does not include items of subsections. For details, see [Relationships with Other Objects](../elements/index.md#relations).

{% note warning "" %}

The [lists.section.delete](./lists-section-delete.md) method deletes a section together with its nested sections and their items. The deletion cannot be undone

{% endnote %}

## Overview of Methods {#all-methods}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Who can execute the method: depending on the method

#|
|| **Method** | **Description** ||
|| [lists.section.add](./lists-section-add.md) | Creates a list section ||
|| [lists.section.update](./lists-section-update.md) | Updates a list section ||
|| [lists.section.get](./lists-section-get.md) | Returns a section or a list of sections ||
|| [lists.section.delete](./lists-section-delete.md) | Deletes a list section ||
|#
