# Overview of Events When Working with the News Feed

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Events allow applications to respond to changes almost in real-time: receiving notifications about the creation, updating, or deletion of messages in the News Feed.

Detailed information on working with events is described in the article [Concept and Benefits of Event Processing](../../events/index.md).

> Quick navigation: [all events](#all-events)
>
> User documentation: [Feed](https://helpdesk.bitrix24.com/section/47478/)

## How to Receive Events

You can subscribe to News Feed events through:

- [outbound webhook](../../../local-integrations/local-webhooks.md)
- [application](../../../settings/app-installation/index.md) and the method [event.bind](../../events/event-bind.md)

An example of a handler code for the event is described in the article [How to Test Your Handler for Processing Bitrix24 Events](../../events/test-handler.md).

## What the Handler Receives

All three events pass only the message ID `POST_ID` in the `data.FIELDS` object. The ID is passed as a string. A shortened request example without the `auth` key:

```json
{
    "event": "ONLIVEFEEDPOSTADD",
    "event_handler_id": "727",
    "data": {
        "FIELDS": {
            "POST_ID": "209"
        }
    },
    "ts": "1742999507"
}
```

To retrieve the title, text, and author of the message, pass `POST_ID` to the parameter of the same name in the [log.blogpost.get](../log-blogpost-get.md) method. The method returns the current version of the message, and the `OnLiveFeedPostUpdate` event does not indicate what changed. To find the changes, compare the method response with a previously retained copy. After the `OnLiveFeedPostDelete` event, the method returns an empty array: the message has already been deleted.

## Server Availability for Sending and Receiving Events

{% include notitle [Server Availability for Sending and Receiving Events](../../../_includes/events-index.md) %}

## Overview of Events {#all-events}

> Scope: [`log`](../../scopes/permissions.md)
>
> Who can subscribe: any user

#|
|| **Event** | **Triggered** ||
|| [OnLiveFeedPostAdd](./on-live-feed-post-add.md) | When a message is added to the News Feed manually or via the method [log.blogpost.add](../log-blogpost-add.md) ||
|| [OnLiveFeedPostUpdate](./on-live-feed-post-update.md) | When a message in the News Feed is edited manually or via the method [log.blogpost.update](../log-blogpost-update.md) ||
|| [OnLiveFeedPostDelete](./on-live-feed-post-delete.md) | When a message is deleted from the News Feed manually or via the method [log.blogpost.delete](../log-blogpost-delete.md) ||
|#
