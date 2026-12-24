# Overview of Events When Working with Workgroups and Projects

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Events allow applications to respond to changes almost in real-time: receiving notifications about the creation, updating, or deletion of workgroups and projects.

Detailed information on working with events is described in the article [Concept and Benefits of Event Processing](../../events/index.md).

> Quick navigation: [all events](#all-events)
>
> User documentation: [Workgroups and Projects in Bitrix24](https://helpdesk.bitrix24.com/open/24633004/)

## How to Receive Events

You can subscribe to workgroup events through:

- [outbound webhook](../../../local-integrations/local-webhooks.md)
- [application](../../../settings/app-installation/index.md) and the method [event.bind](../../events/event-bind.md)

In `event.bind`, you can pass the event name in any case; the handler receives it in uppercase, for example `ONSONETGROUPADD`.

The event passes only the group identifier in `data.FIELDS.ID`. To retrieve group data, such as the name, owner, and type, call the [socialnetwork.api.workgroup.get](../socialnetwork-api-workgroup-get.md) method with this identifier in the `params.groupId` parameter. It requires the `socialnetwork` scope. After the `onSonetGroupDelete` event, the group no longer exists, and the method does not return its data. Other methods for working with groups are described in the [section overview](../index.md).

An example of a handler for the event is described in the article [How to Test Your Handler for Processing Bitrix24 Events](../../events/test-handler.md).

## Server Availability for Sending and Receiving Events

{% include notitle [Server Availability for Sending and Receiving Events](../../../_includes/events-index.md) %}

## Overview of Events {#all-events}

> Scope: [`sonet_group`](../../scopes/permissions.md)
>
> Who can subscribe: any user

#|
|| **Event** | **Triggered By** ||
|| [onSonetGroupAdd](./on-sonet-group-add.md) | When a workgroup is added manually or by the method [sonet_group.create](../sonet-group-create.md) ||
|| [onSonetGroupUpdate](./on-sonet-group-update.md) | When a workgroup is edited manually, by the method [sonet_group.update](../sonet-group-update.md), and when the owner is changed by the method [sonet_group.setowner](../sonet-group-setowner.md). The event does not report which fields have changed. The event is not triggered when the member list changes ||
|| [onSonetGroupDelete](./on-sonet-group-delete.md) | When a workgroup is deleted manually or by the method [sonet_group.delete](../sonet-group-delete.md) ||
|#
