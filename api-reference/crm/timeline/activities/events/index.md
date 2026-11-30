# Overview of Events in CRM Activities

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Events allow applications to respond to changes in near real-time, providing notifications about the creation, updating, and deletion of activities in the CRM timeline.

A detailed explanation of working with events is provided in the article [Concept and Benefits of Event Processing](../../../../events/index.md).

> Quick navigation: [all events](#all-events)

## How to Receive Events

You can subscribe to activity events through:

- [outbound webhook](../../../../../local-integrations/local-webhooks.md)
- [application](../../../../../settings/app-installation/index.md) and the [event.bind](../../../../events/event-bind.md) method

An example of a handler code for the event is described in the article [How to Test Your Handler for Processing Bitrix24 Events](../../../../events/test-handler.md).

Events are not sent to the application until its installation is complete. [Check the application installation](../../../../../settings/app-installation/installation-finish.md)

## What the Handler Receives

Activity events pass only the identifier of the activity in the `data.FIELDS.ID` field. To retrieve the remaining data, call the [crm.activity.get](../activity-base/crm-activity-get.md) method, or [crm.activity.configurable.get](../configurable/crm-activity-configurable-get.md) for a configurable activity. After an activity is deleted, these methods no longer return its data.

The events are triggered for activities of all kinds: system, universal, configurable, and activities of custom types.

## Server Availability for Sending and Receiving Events

{% include notitle [Server Availability for Sending and Receiving Events](../../../../../_includes/events-index.md) %}

## Overview of Events {#all-events}

> Scope: [`crm`](../../../../scopes/permissions.md)
>
> Who can subscribe: any user

#| 
|| **Event** | **Triggered** ||
|| [onCrmActivityAdd](./on-crm-activity-add.md) | When an activity is created manually or via the [crm.activity.add](../activity-base/crm-activity-add.md) method ||
|| [onCrmActivityUpdate](./on-crm-activity-update.md) | When an activity is updated manually or via the [crm.activity.update](../activity-base/crm-activity-update.md) method ||
|| [onCrmActivityDelete](./on-crm-activity-delete.md) | When an activity is deleted manually or via the [crm.activity.delete](../activity-base/crm-activity-delete.md) method ||
|#