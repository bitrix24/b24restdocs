# Overview of Events When Working with CRM Custom Types

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Events allow applications to respond to changes in near real-time: receiving notifications about the addition, update, or deletion of CRM custom types.

A CRM custom type is a [smart process](../../user-defined-object-types/index.md). The events of this section are triggered when the smart process itself is created, updated, or deleted. Changes to the elements inside a smart process are tracked by the events in the [Smart Process Element Events](../index.md) section, and changes to custom fields by the [custom field settings events](../../userfieldconfig/events/index.md).

Detailed information on working with events is described in the article [Concept and Benefits of Event Processing](../../../../events/index.md).

> Quick navigation: [all events](#all-events)

## How to Receive Events

You can subscribe to CRM custom type events through:

- [outbound webhook](../../../../../local-integrations/local-webhooks.md)
- [application](../../../../../settings/app-installation/index.md) and the [event.bind](../../../../events/event-bind.md) method

An example of a handler code for the event is described in the article [How to Test Your Handler for Processing Bitrix24 Events](../../../../events/test-handler.md).

## What the Handler Receives

In all events of this section, the handler receives the `data.FIELDS` object with a single key `ID`. It contains the primary key of the type record, not the `entityTypeId` of the smart process.

A shortened example of the POST request body for `onCrmTypeAdd`. The full contents of `auth` are described on the [event page](on-crm-type-add.md#auth).

```json
{
    "event": "ONCRMTYPEADD",
    "event_handler_id": "7",
    "data": {
        "FIELDS": {
            "ID": "45"
        }
    },
    "ts": "1723545943",
    "auth": {
        "scope": "crm",
        "domain": "some-domain.bitrix24.com"
    }
}
```

Authorization tokens may be absent from `auth`. If the handler runs in an application, check `auth` and retain the authorization received when the application was installed for subsequent method calls.

To retrieve the `entityTypeId` and the remaining settings, pass this value as `id` to the [crm.type.get](../../user-defined-object-types/crm-type-get.md) method. This call requires read access to the smart process or administrative access to it. For the deletion event, the type data is no longer available — match the `ID` against what you previously retained in your own system.

For example, an application synchronizes its list of smart processes with Bitrix24. First, it retrieves existing types using [crm.type.list](../../user-defined-object-types/crm-type-list.md), which requires administrative access to CRM. After `onCrmTypeAdd`, the application retrieves `data.FIELDS.ID`, calls `crm.type.get` with that value in the `id` parameter, and retains the settings along with the `ID`. After `onCrmTypeUpdate`, it repeats the request and updates the record. After `onCrmTypeDelete`, it removes the record from its list using the retained `ID`.

## Server Availability for Sending and Receiving Events

{% include notitle [Server Availability for Sending and Receiving Events](../../../../../_includes/events-index.md) %}

## Overview of Events {#all-events}

> Scope: [`crm`](../../../../scopes/permissions.md)
>
> Who can subscribe: any user

#| 
|| **Event** | **Triggered** ||
|| [onCrmTypeAdd](./on-crm-type-add.md) | When a CRM custom type is created manually or via the [crm.type.add](../../user-defined-object-types/crm-type-add.md) method ||
|| [onCrmTypeUpdate](./on-crm-type-update.md) | When a CRM custom type is updated manually or via the [crm.type.update](../../user-defined-object-types/crm-type-update.md) method ||
|| [onCrmTypeDelete](./on-crm-type-delete.md) | When a CRM custom type is deleted manually or via the [crm.type.delete](../../user-defined-object-types/crm-type-delete.md) method ||
|#
