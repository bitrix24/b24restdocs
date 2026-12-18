# Working with Chat: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

The `im.v2` methods allow you to receive user events while working with chats, manage files in chats, and manage sticker packs without registering a separate chat bot.

{% note info "" %}

`im.v2` is a new generation of methods for working with chats. Currently, there are fewer of them than in the main section, but they will gradually replace the existing implementations.

The already existing messenger methods are available in the [Chats with User](../../../chats/index.md) section.

{% endnote %}

> Quick navigation: [all methods](#all-methods)

## How to Choose the Section {#how-to-choose}

`im.v2` and `imbot.v2` solve different tasks and do not replace each other.

#|
|| **If You Need To** | **Open the Section** ||
|| Read the messenger event stream on behalf of a user or application, without registering a bot | The `im.v2` methods on this page ||
|| Create a chatbot: reply in chats, handle slash commands, manage group chats | [Chatbots 2.0](../index.md) ||
|| Maintain an integration built on the existing messenger methods | [Chats with User](../../../chats/index.md) ||
|#

The main differences from the bot platform methods:

- calls are executed on behalf of the current user — the `botId` and `botToken` parameters are not needed
- the `im` scope is required instead of `imbot`
- events require an explicit subscription and are delivered only in polling mode

## Working with Events {#events}

First, the application subscribes to event records, and then it periodically retrieves the accumulated queue itself.

1. Subscribe to event records with [im.v2.Event.subscribe](./events/event-subscribe.md)
2. Periodically retrieve new events with [im.v2.Event.get](./events/event-get.md)
3. Process all events in `result.events` and retain `result.nextOffset`
4. On the next `im.v2.Event.get` call, pass the retained value as `offset` to acknowledge the processed events. If processing fails, poll again with the previous `offset`
5. If `result.hasMore` is `true`, make the next request immediately. Otherwise, poll again later
6. To stop recording, use [im.v2.Event.unsubscribe](./events/event-unsubscribe.md)

For example, after `im.v2.Event.subscribe`, call `im.v2.Event.get` with `{"limit": 100}`. If the response contains `"nextOffset": 2002`, process the events and call `im.v2.Event.get` with `{"offset": 2002, "limit": 100}`. The response format and polling parameters are described on the [im.v2.Event.get](./events/event-get.md) page.

{% note info "What is polling mode" %}

Polling is a mode of receiving events where the application periodically requests accumulated events from the server. The server does not know the application's address and does not send anything on its own—it only accumulates the queue and delivers it upon request.

This distinguishes polling from webhook: in webhook mode, Bitrix24 calls the application's URL for each new event. Polling is convenient if the application does not have a permanent HTTP server or public URL.

{% endnote %}

The event types that arrive in `result.events[].type` are `ONIMV2MESSAGEADD`, `ONIMV2MESSAGEUPDATE`, `ONIMV2MESSAGEDELETE`, `ONIMV2REACTIONCHANGE`, and `ONIMV2JOINCHAT`. Their data is described in [Event Formats](./events/events.md).

## Working with Files {#files}

- Upload a file to the chat via [im.v2.File.upload](./files/file-upload.md).
- Get a download link for the uploaded file via [im.v2.File.download](./files/file-download.md).

The recipient is set by the `dialogId` parameter: for group chats — `chat{chatId}`, for private chats — the ID of the other participant. More details — [Format of dialogId](../index.md#dialog-id).

## Working with Stickers {#stickers}

- Upload the file of each sticker via [im.v2.Sticker.upload](./stickers/sticker-upload.md).
- Create a pack from the uploaded files via [im.v2.Sticker.Pack.add](./stickers/sticker-pack-add.md) or add stickers to your own pack via [im.v2.Sticker.add](./stickers/sticker-add.md).
- Retrieve a pack with all its stickers via [im.v2.Sticker.Pack.get](./stickers/sticker-pack-get.md).
- Delete a custom pack via [im.v2.Sticker.Pack.delete](./stickers/sticker-pack-delete.md).

The sticker file requirements and the procedure — [Stickers: Overview of Methods](./stickers/index.md).

## Limits and Restrictions {#limits}

#|
|| **Limit** | **Value** ||
|| Events per single `im.v2.Event.get` call | 1–1000, 100 by default ||
|| Storage period of recorded events | 24 hours ||
|| Number of event recipients | The events of a single user can be received by only one application ||
|| Maximum file size in `im.v2.File.upload` | 100 MB ||
|| Stickers in a pack | Up to 50 ||
|| Sticker packs per user | Up to 50 ||
|#

The general REST API limits also apply to the methods of this section — [REST API Limits](../../../../limits.md).

## Overview of Methods {#all-methods}

> Scope: [`im`](../../../scopes/permissions.md)
>
> Who can perform methods: user or application with access to the messenger

### Events

#| 
|| **Method** | **Description** ||
|| [im.v2.Event.subscribe](./events/event-subscribe.md) | Subscribes to event records ||
|| [im.v2.Event.unsubscribe](./events/event-unsubscribe.md) | Stops event recording ||
|| [im.v2.Event.get](./events/event-get.md) | Returns events in polling mode ||
|| [im.v2 Events](./events/events.md) | Description of event formats and data structures ||
|#

### Files

#| 
|| **Method** | **Description** ||
|| [im.v2.File.upload](./files/file-upload.md) | Uploads a file to the chat ||
|| [im.v2.File.download](./files/file-download.md) | Returns a link to download the file ||
|#

### Stickers

#|
|| **Method** | **Description** ||
|| [im.v2.Sticker.upload](./stickers/sticker-upload.md) | Uploads a sticker file and returns its token ||
|| [im.v2.Sticker.Pack.add](./stickers/sticker-pack-add.md) | Creates a custom sticker pack from uploaded files ||
|| [im.v2.Sticker.add](./stickers/sticker-add.md) | Adds stickers to a custom pack ||
|| [im.v2.Sticker.Pack.get](./stickers/sticker-pack-get.md) | Returns a sticker pack with all its stickers ||
|| [im.v2.Sticker.Pack.delete](./stickers/sticker-pack-delete.md) | Deletes a custom sticker pack ||
|#

## Continue Your Study

- [API imbot.v2 Change Log](../change-log.md)
- [im.v2 Events](./events/index.md)
- [im.v2 Files](./files/index.md)
- [im.v2 Stickers](./stickers/index.md)
- [Event Formats for im.v2](./events/events.md)
- [{#T}](../index.md)
- [{#T}](../entities.md)
