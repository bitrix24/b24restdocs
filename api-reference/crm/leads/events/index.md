# Overview of Events When Working with Leads

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Events allow applications to respond to changes in almost real-time: receiving notifications about the creation, update, or deletion of leads.

Detailed information on working with events is described in the article [Concept and Benefits of Event Processing](../../../events/index.md).

> Quick navigation: [all events](#all-events)

## How to Receive Events

You can subscribe to lead events through:

- [outbound webhook](../../../../local-integrations/local-webhooks.md)
- [application](../../../../settings/app-installation/index.md) and the method [event.bind](../../../events/event-bind.md)

An example of a handler code for the event is described in the article [How to Test Your Handler for Processing Bitrix24 Events](../../../events/test-handler.md).

## What the Handler Receives

All three lead events pass only the lead identifier in the `data.FIELDS` object:

```json
{
    "event": "ONCRMLEADADD",
    "data": {
        "FIELDS": {
            "ID": "1000983"
        }
    }
}
```

The event contains no field values and no list of changes. To find out what exactly changed, retrieve the lead with the [crm.lead.get](../crm-lead-get.md) method and compare the data with your own copy. After the `onCrmLeadDelete` event, this method returns the `Not found` error: the lead no longer exists in Bitrix24.

## Server Availability for Sending and Receiving Events

{% include notitle [Server Availability for Sending and Receiving Events](../../../../_includes/events-index.md) %}

## Overview of Events {#all-events}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can subscribe: any user

#|
|| **Event** | **Triggered By** ||
|| [onCrmLeadAdd](./on-crm-lead-add.md) | When a lead is added manually or via the [crm.lead.add](../crm-lead-add.md) method ||
|| [onCrmLeadUpdate](./on-crm-lead-update.md) | When a lead is updated manually or via the [crm.lead.update](../crm-lead-update.md) method ||
|| [onCrmLeadDelete](./on-crm-lead-delete.md) | When a lead is deleted manually or via the [crm.lead.delete](../crm-lead-delete.md) method ||
|#