# Overview of Events When Working with Estimates

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Events allow applications to respond to changes in almost real-time: receiving notifications about the creation, updating, or deletion of [estimates](../index.md).

Changes to custom fields are tracked through [custom field events for estimates](../user-field/events/index.md).

Detailed information on working with events is described in the article [Concept and Benefits of Event Processing](../../../events/index.md).

> Quick navigation: [all events](#all-events)

## How to Receive Events

You can subscribe to estimate events through:

- [outbound webhook](../../../../local-integrations/local-webhooks.md)
- [application](../../../../settings/app-installation/index.md) and the method [event.bind](../../../events/event-bind.md)

An example of a handler code for the event is described in the article [How to Test Your Handler for Processing Bitrix24 Events](../../../events/test-handler.md).

## What the Handler Receives

The `data.FIELDS.ID` field contains the estimate identifier. Other estimate fields are not passed in `data.FIELDS`.

You can retrieve the estimate data using the method [crm.quote.get](../crm-quote-get.md) or [crm.item.get](../../universal/crm-item-get.md) with `entityTypeId = 7`. Reading requires the corresponding permissions. After an estimate is deleted, its data can no longer be retrieved by identifier.

The [onCrmQuoteUpdate](./on-crm-quote-update.md) event does not report which fields were changed.

Example of `onCrmQuoteAdd` event data:

```json
{
    "event": "ONCRMQUOTEADD",
    "event_handler_id": "747",
    "data": {
        "FIELDS": {
            "ID": "71"
        }
    },
    "ts": "1743678788",
    "auth": {
        "access_token": "s6p6eclrvim6da22ft9ch94ekreb52lv",
        "expires_in": "3600",
        "scope": "crm",
        "domain": "some-domain.bitrix24.com",
        "server_endpoint": "https://oauth.bitrix.info/rest/",
        "status": "L",
        "client_endpoint": "https://some-domain.bitrix24.com/rest/",
        "member_id": "a223c6b3710f85df22e9377d6c4f7553",
        "application_token": "51856fefc120afa4b628cc82d3935cce"
    }
}
```

Bitrix24 sends the request with content-type `application/x-www-form-urlencoded`, and all values are transmitted as strings.

## Server Availability for Sending and Receiving Events

{% include notitle [Server Availability for Sending and Receiving Events](../../../../_includes/events-index.md) %}

## Overview of Events {#all-events}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can subscribe: any user. Administrator permissions are required for offline events

#|
|| **Event** | **Triggered** ||
|| [onCrmQuoteAdd](./on-crm-quote-add.md) | When an estimate is created manually or via the method [crm.quote.add](../crm-quote-add.md) ||
|| [onCrmQuoteUpdate](./on-crm-quote-update.md) | When an estimate is updated manually or via the method [crm.quote.update](../crm-quote-update.md) ||
|| [onCrmQuoteDelete](./on-crm-quote-delete.md) | When an estimate is deleted manually or via the method [crm.quote.delete](../crm-quote-delete.md) ||
|#
