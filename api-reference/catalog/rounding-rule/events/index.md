# Overview of Events When Working with Price Rounding Rules

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Events allow applications to instantly respond to changes. Applications receive notifications about the creation, update, or deletion of price rounding rules. The rules themselves are described in [Price Rounding Rules](../index.md).

All three events have the same data: `data.FIELDS` contains only the `ID` of the rule. Retrieve the other fields using the [catalog.roundingRule.get](../catalog-rounding-rule-get.md) method. After deletion, the rule can no longer be retrieved, so retain the data you need in advance.

Detailed information on working with events is described in the article [Concept and Benefits of Event Processing](../../../events/index.md).

> Quick navigation: [all events](#all-events)

## How to Receive Events

You can subscribe to rounding rule events through the [application](../../../../settings/app-installation/index.md) and the [event.bind](../../../events/event-bind.md) method.

An example of a handler for the event is described in the article [How to Test Your Handler for Processing Bitrix24 Events](../../../events/test-handler.md).

## Server Availability for Sending and Receiving Events

{% include notitle [Server Availability for Sending and Receiving Events](../../../../_includes/events-index.md) %}

## Overview of Events {#all-events}

> Scope: [`catalog`](../../../scopes/permissions.md)
>
> Who can subscribe: any user

#|
|| **Event** | **Triggered** ||
|| [CATALOG.ROUNDING.ON.ADD](./catalog-rounding-on-add.md) | When a rounding rule is added manually or using [catalog.roundingRule.add](../catalog-rounding-rule-add.md) ||
|| [CATALOG.ROUNDING.ON.UPDATE](./catalog-rounding-on-update.md) | When a rounding rule is updated manually or using [catalog.roundingRule.update](../catalog-rounding-rule-update.md) ||
|| [CATALOG.ROUNDING.ON.DELETE](./catalog-rounding-on-delete.md) | When a rounding rule is deleted manually or using [catalog.roundingRule.delete](../catalog-rounding-rule-delete.md) ||
|#
