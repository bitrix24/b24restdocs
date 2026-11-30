# Localization of Order and Delivery Statuses in Online Stores: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

[Order and Delivery Statuses](../status/index.md) can be adapted for different languages.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Configure Order and Delivery Statuses in Bitrix24](https://helpdesk.bitrix24.com/open/26012583/)

## Localization Languages

Status localization is available for the following languages:
- `ar` — Arabic,
- `br` — Portuguese,
- `de` — German,
- `en` — English,
- `fr` — French,
- `hi` — Hindi,
- `id` — Indonesian,
- `in` — English for India,
- `it` — Italian,
- `ja` — Japanese,
- `la` — Spanish,
- `ms` — Malay,
- `pl` — Polish,
- `de` — German,
- `sc` — Simplified Chinese,
- `tc` — Traditional Chinese,
- `th` — Thai,
- `tr` — Turkish,
- `ua` — Ukrainian,
- `vn` — Vietnamese.

The list of current languages can be obtained using the method [sale.statusLang.getListLangs](./sale-status-lang-get-list-langs.md).

## Connection of Status Localization with Other Objects

**Status.** Specify the identifier of the required status. The list of identifiers can be obtained using the method [sale.status.list](../status/sale-status-list.md).

## How to Get Started

1. Retrieve the list of available languages using [sale.statusLang.getListLangs](./sale-status-lang-get-list-langs.md).
2. Retrieve the status ID using [sale.status.list](../status/sale-status-list.md).
3. Add localization using [sale.statusLang.add](./sale-status-lang-add.md).
4. Check the result using [sale.statusLang.list](./sale-status-lang-list.md).

## Overview of Methods {#all-methods}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the methods: administrator

#|
|| **Method** | **Description** ||
|| [sale.statusLang.getListLangs](./sale-status-lang-get-list-langs.md) | Returns a list of languages for localizing the order or delivery status ||
|| [sale.statusLang.add](./sale-status-lang-add.md) | Adds localization for a status ||
|| [sale.statusLang.list](./sale-status-lang-list.md) | Returns a list of status localizations ||
|| [sale.statusLang.deleteByFilter](./sale-status-lang-delete-by-filter.md) | Deletes localization for a status ||
|| [sale.statusLang.getFields](./sale-status-lang-get-fields.md) | Returns fields for status localization ||
|#