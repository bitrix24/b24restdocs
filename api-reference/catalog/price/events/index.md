# Overview of Events When Working with Prices

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Events allow applications to respond to changes almost in real-time: receiving notifications about the creation, update, or deletion of a price. The prices themselves are described in the [Prices in the Trade Catalog](../index.md) section.

All three events carry the same data: `data.FIELDS` contains only the price `ID`. Retrieve the other fields using the [catalog.price.get](../catalog-price-get.md) method. A deleted price can no longer be retrieved, so retain the data you need in advance.

Detailed information on working with events is described in the article [Concept and Benefits of Event Processing](../../../events/index.md).

> Quick navigation: [all events](#all-events)

## How to Receive Events

You can subscribe to price events through the [application](../../../../settings/app-installation/index.md) and the [event.bind](../../../events/event-bind.md) method.

An example of a handler code for the event is described in the article [How to Test Your Handler for Processing Bitrix24 Events](../../../events/test-handler.md).

## Server Availability for Sending and Receiving Events

{% include notitle [Server Availability for Sending and Receiving Events](../../../../_includes/events-index.md) %}

## Overview of Events {#all-events}

> Scope: [`catalog`](../../../scopes/permissions.md)
>
> Who can subscribe: any user

#|
|| **Event** | **Triggered** ||
|| [CATALOG.PRICE.ON.ADD](./catalog-price-on-add.md) | When a price is added manually or using [catalog.price.add](../catalog-price-add.md) ||
|| [CATALOG.PRICE.ON.UPDATE](./catalog-price-on-update.md) | When a price is updated manually or using [catalog.price.update](../catalog-price-update.md) ||
|| [CATALOG.PRICE.ON.DELETE](./catalog-price-on-delete.md) | When a price is deleted manually or using [catalog.price.delete](../catalog-price-delete.md) ||
|#
