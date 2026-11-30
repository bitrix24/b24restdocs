# Overview of Events When Working with Custom Fields in Estimates

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Events allow applications to respond to changes almost in real-time: receiving notifications about the creation, updating, or deletion of [custom fields in estimates](../index.md).

To track changes to the estimates themselves, use [estimate events](../../events/index.md).

Detailed work with events is described in the article [Concept and Benefits of Event Handling](../../../../events/index.md).

> Quick navigation: [all events](#all-events)

## How to Receive Events

You can subscribe to events for custom fields in estimates through:

- [outbound webhook](../../../../../local-integrations/local-webhooks.md)
- [application](../../../../../settings/app-installation/index.md) and the method [event.bind](../../../../events/event-bind.md)

An example of a handler for the event is described in the article [How to Test Your Handler for Handling Bitrix24 Events](../../../../events/test-handler.md).

## What the Handler Receives

Custom field events do not pass the entire field description. The handler receives the identifier, the object type, and the field code.

`data.FIELDS` contains three values:

- `ID` — the identifier of the custom field. The description of an existing field is returned by the method [crm.quote.userfield.get](../crm-quote-user-field-get.md) using this identifier
- `ENTITY_ID` — the symbolic identifier of the object the field belongs to. For estimates, it is always `CRM_QUOTE`
- `FIELD_NAME` — the full name of the field with the prefix `UF_CRM_`. The value of the field is passed to the methods [crm.quote.add](../../crm-quote-add.md) and [crm.quote.update](../../crm-quote-update.md) under this name

All four events arrive with the same set of fields. Distinguish them by the event code in the `event` field, not by the composition of `data.FIELDS`. After a field is deleted, its description can no longer be retrieved by identifier.

Example of `onCrmQuoteUserFieldAdd` event data:

```json
{
    "event": "ONCRMQUOTEUSERFIELDADD",
    "event_handler_id": "753",
    "data": {
        "FIELDS": {
            "ID": "6981",
            "ENTITY_ID": "CRM_QUOTE",
            "FIELD_NAME": "UF_CRM_QUOTE_1743678817"
        }
    },
    "ts": "1743678828",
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

When a list field is created via the method [crm.quote.userfield.add](../crm-quote-user-field-add.md), `onCrmQuoteUserFieldAdd` is triggered first, followed by `onCrmQuoteUserFieldSetEnumValues`, even if no list of values is passed.

When a list field is updated via the method [crm.quote.userfield.update](../crm-quote-user-field-update.md) with the `LIST` array, `onCrmQuoteUserFieldUpdate` is triggered first, followed by `onCrmQuoteUserFieldSetEnumValues`, even if the list values have not changed.

## Server Availability for Sending and Receiving Events

{% include notitle [Server Availability for Sending and Receiving Events](../../../../../_includes/events-index.md) %}

## Overview of Events {#all-events}

> Scope: [`crm`](../../../../scopes/permissions.md)
>
> Who can subscribe: any user. Administrator permissions are required for offline events

#|
|| **Event** | **Triggered** ||
|| [onCrmQuoteUserFieldAdd](./on-crm-quote-user-field-add.md) | When a custom field is added manually or via the method [crm.quote.userfield.add](../crm-quote-user-field-add.md) ||
|| [onCrmQuoteUserFieldUpdate](./on-crm-quote-user-field-update.md) | When a custom field is updated manually or via the method [crm.quote.userfield.update](../crm-quote-user-field-update.md) ||
|| [onCrmQuoteUserFieldDelete](./on-crm-quote-user-field-delete.md) | When a custom field is deleted manually or via the method [crm.quote.userfield.delete](../crm-quote-user-field-delete.md) ||
|| [onCrmQuoteUserFieldSetEnumValues](./on-crm-quote-user-field-set-enum-values.md) | When values of a list-type custom field are set manually, when the field is created via the method [crm.quote.userfield.add](../crm-quote-user-field-add.md), or when a list of values is passed to the method [crm.quote.userfield.update](../crm-quote-user-field-update.md) ||
|#