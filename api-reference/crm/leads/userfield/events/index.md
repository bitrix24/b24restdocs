# Overview of Events When Working with Custom Lead Fields

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Events allow applications to receive notifications about changes to the settings of custom lead fields: when a field is added, changed, or deleted, and when values are set for a list-type field.

Detailed information on working with events is described in the article [Concept and Benefits of Event Handling](../../../../events/index.md).

> Quick navigation: [all events](#all-events)

## How to Receive Events

You can subscribe to events for custom lead fields through:

- [outbound webhook](../../../../../local-integrations/local-webhooks.md)
- [application](../../../../../settings/app-installation/index.md) and the method [event.bind](../../../../events/event-bind.md)

An example of a handler for the event is described in the article [How to Test Your Handler for Bitrix24 Event Processing](../../../../events/test-handler.md).

## What the Handler Receives

The events pass the custom field identifier, the object it belongs to, and its code in the `data.FIELDS` object:

```json
{
    "event": "ONCRMLEADUSERFIELDUPDATE",
    "data": {
        "FIELDS": {
            "ID": "6977",
            "ENTITY_ID": "CRM_LEAD",
            "FIELD_NAME": "UF_CRM_1742999523"
        }
    }
}
```

The composition of `FIELDS` is the same for all four events. The field type, its settings, and the list of values are not passed in the event — retrieve them with the [crm.lead.userfield.get](../crm-lead-userfield-get.md) method using the received `ID`. After the `onCrmLeadUserFieldDelete` event, this method returns the `ERROR_NOT_FOUND` error: the field no longer exists in Bitrix24.

When a list-type field is created with the [crm.lead.userfield.add](../crm-lead-userfield-add.md) method, `onCrmLeadUserFieldAdd` is triggered first, followed by `onCrmLeadUserFieldSetEnumValues`. This also happens without the `LIST` parameter: the method sets an empty list.

When [crm.lead.userfield.update](../crm-lead-userfield-update.md) is called successfully with the `LIST` parameter for a list-type field, `onCrmLeadUserFieldUpdate` is triggered first, followed by `onCrmLeadUserFieldSetEnumValues`. The second event is triggered even if the set of values has not changed.

## Server Availability for Sending and Receiving Events

{% include notitle [Server Availability for Sending and Receiving Events](../../../../../_includes/events-index.md) %}

## Overview of Events {#all-events}

> Scope: [`crm`](../../../../scopes/permissions.md)
>
> Who can subscribe: any user

#|
|| **Event** | **Triggered By** ||
|| [onCrmLeadUserFieldAdd](./on-crm-lead-user-field-add.md) | When a custom field is added manually or via the method [crm.lead.userfield.add](../crm-lead-userfield-add.md) ||
|| [onCrmLeadUserFieldUpdate](./on-crm-lead-user-field-update.md) | When a custom field is changed manually or via the method [crm.lead.userfield.update](../crm-lead-userfield-update.md) ||
|| [onCrmLeadUserFieldDelete](./on-crm-lead-user-field-delete.md) | When a custom field is deleted manually or via the method [crm.lead.userfield.delete](../crm-lead-userfield-delete.md) ||
|| [onCrmLeadUserFieldSetEnumValues](./on-crm-lead-user-field-set-enum-values.md) | When values are set for a list-type custom field manually, when a list-type field is created via the method [crm.lead.userfield.add](../crm-lead-userfield-add.md), or when the method [crm.lead.userfield.update](../crm-lead-userfield-update.md) is called with the `LIST` parameter ||
|#