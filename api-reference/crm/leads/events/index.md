# Overview of Events When Working with Leads

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Events allow applications to respond to changes in almost real-time: receiving notifications about the creation, update, or deletion of leads.

Lead events remain current even though [development of the `crm.lead.*` methods has been discontinued](../index.md). The events are triggered whenever a lead changes, regardless of how: manually, via the `crm.lead.*` methods, the universal `crm.item.*` methods, or REST 3.0 methods. SPA item events [onCrmDynamicItem*](../../universal/events/index.md) are not sent for leads.

All three events pass only the lead identifier in the `data.FIELDS.ID` field, with no field values and no list of changes. To find out what changed, request the lead in the handler with the [crm.lead.get](../crm-lead-get.md) or [crm.item.get](../../universal/crm-item-get.md) method with `entityTypeId: 1` and compare the data with your own copy. A full POST request example with the `event`, `data`, `ts`, and `auth` keys is provided on the event pages. After deletion, the lead is no longer available: `crm.lead.get` returns the `Not found` error, so retain the data you need in advance.

Which event arrives in special cases:

- a lead stage change — [onCrmLeadUpdate](./on-crm-lead-update.md)
- lead conversion — [onCrmLeadUpdate](./on-crm-lead-update.md): the lead moves to a successful stage and gets linked to the contact and company if they are created during conversion. The created objects trigger their own events, for example [onCrmDealAdd](../../deals/events/on-crm-deal-add.md)
- moving a lead to the Recycle Bin — [onCrmLeadDelete](./on-crm-lead-delete.md); permanent deletion from the Recycle Bin does not trigger an event
- restoring a lead from the Recycle Bin — [onCrmLeadAdd](./on-crm-lead-add.md) with a new lead identifier

Custom field configurations for leads are tracked by a separate group: [events for custom lead fields](../userfield/events/index.md). A change to a custom field value of a lead arrives as [onCrmLeadUpdate](./on-crm-lead-update.md).

Detailed information on working with events is described in the article [Concept and Benefits of Event Processing](../../../events/index.md).

> Quick navigation: [all events](#all-events)

## How to Receive Events

You can subscribe to lead events through:

- [outbound webhook](../../../../local-integrations/local-webhooks.md)
- [application](../../../../settings/app-installation/index.md) and the method [event.bind](../../../events/event-bind.md)

An example of a handler code for the event is described in the article [How to Test Your Handler for Processing Bitrix24 Events](../../../events/test-handler.md).

## Server Availability for Sending and Receiving Events

{% include notitle [Server Availability for Sending and Receiving Events](../../../../_includes/events-index.md) %}

## Overview of Events {#all-events}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can subscribe: any user. Administrator permissions are required for offline events

#|
|| **Event** | **Triggered By** ||
|| [onCrmLeadAdd](./on-crm-lead-add.md) | When a lead is created manually or via the [crm.lead.add](../crm-lead-add.md), [crm.item.add](../../universal/crm-item-add.md) with `entityTypeId: 1`, and REST 3.0 [crm.lead.add](../../rest-v3/items/crm-entity-add-rest-v3.md) methods ||
|| [onCrmLeadUpdate](./on-crm-lead-update.md) | When a lead is updated manually or via the [crm.lead.update](../crm-lead-update.md), [crm.item.update](../../universal/crm-item-update.md) with `entityTypeId: 1`, and REST 3.0 [crm.lead.update](../../rest-v3/items/crm-entity-update-rest-v3.md) methods ||
|| [onCrmLeadDelete](./on-crm-lead-delete.md) | When a lead is deleted manually or via the [crm.lead.delete](../crm-lead-delete.md), [crm.item.delete](../../universal/crm-item-delete.md) with `entityTypeId: 1`, and REST 3.0 [crm.lead.delete](../../rest-v3/items/crm-entity-delete-rest-v3.md) methods ||
|#