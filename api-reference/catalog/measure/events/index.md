# Measurement Unit Events: Overview of Events

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Events allow applications to respond to changes in almost real-time: receiving notifications about the creation, update, or deletion of a measurement unit. The units themselves are described in [Measurement Units](../index.md).

All three events have the same data: `data.FIELDS` contains only the `ID` of the measurement unit. Retrieve the other fields using the [catalog.measure.get](../catalog-measure-get.md) method. After deletion, the unit can no longer be retrieved, so retain the data you need in advance.

Detailed information on working with events is described in the article [Concept and Benefits of Event Processing](../../../events/index.md).

> Quick navigation: [all events](#all-events)
>
> User documentation: [How to add and configure units of measurement in CRM](https://helpdesk.bitrix24.com/open/7921829/)

## How to Receive Events

You can subscribe to measurement unit events through the [application](../../../../settings/app-installation/index.md) and the [event.bind](../../../events/event-bind.md) method.

An example of a handler code for the event is described in the article [How to Test Your Handler for Processing Bitrix24 Events](../../../events/test-handler.md).

## Server Availability for Sending and Receiving Events

{% include notitle [Server Availability for Sending and Receiving Events](../../../../_includes/events-index.md) %}

## Overview of Events {#all-events}

> Scope: [`catalog`](../../../scopes/permissions.md)
>
> Who can subscribe: any user

#|
|| **Event** | **Triggered** ||
|| [CATALOG.MEASURE.ON.ADD](./catalog-measure-on-add.md) | When a measurement unit is added manually or using [catalog.measure.add](../catalog-measure-add.md) ||
|| [CATALOG.MEASURE.ON.UPDATE](./catalog-measure-on-update.md) | When a measurement unit is updated manually or using [catalog.measure.update](../catalog-measure-update.md) ||
|| [CATALOG.MEASURE.ON.DELETE](./catalog-measure-on-delete.md) | When a measurement unit is deleted manually or using [catalog.measure.delete](../catalog-measure-delete.md) ||
|#
