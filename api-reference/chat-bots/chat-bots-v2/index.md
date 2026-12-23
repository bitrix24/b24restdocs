# Chatbots 2.0: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Chatbots 2.0 have two sets of methods:

- the `imbot.v2` methods work on behalf of the bot: they register it, send messages, respond to commands, and manage files and chats
- the [im.v2](./im.v2/index.md) methods work with the messenger without registering a bot: they receive events, upload and download files, and manage stickers. The application periodically requests accumulated events on its own. This is polling mode, and it does not require a public URL

> Quick navigation: [all methods](#all-methods)

## How to Get Started {#how-to-start}

A typical workflow with the new API:

1. Register the bot via [imbot.v2.Bot.register](./imbot.v2/bots/bot-register.md).
2. Receive bot events with the [imbot.v2.Event.get](./imbot.v2/events/event-get.md) method or at your own URL, see [Event Delivery Modes](#event-modes). If you need messenger events on behalf of a user, subscribe to them with the [im.v2.Event.subscribe](./im.v2/events/event-subscribe.md) method.
3. Send a message using [imbot.v2.Chat.Message.send](./imbot.v2/messages/chat-message-send.md).
4. If you need to read another message in the chat, retrieve it by ID with the [imbot.v2.Chat.Message.get](./imbot.v2/messages/chat-message-get.md) method. The method is available only to bots of type `supervisor` and `personal`. When a user replies to someone's message, the original message arrives in the `additionalMessages` field of the event.
5. If you need the dialog context for the response, retrieve the neighboring messages with the [imbot.v2.Chat.Message.getContext](./imbot.v2/messages/chat-message-get-context.md) method. It is also available only to bots of type `supervisor` and `personal`.
6. Upload files via [imbot.v2.File.upload](./imbot.v2/files/file-upload.md) and download via [imbot.v2.File.download](./imbot.v2/files/file-download.md).

For a detailed step-by-step scenario with cURL examples: [Quick Start](./quick-start.md).

## Section Navigation {#navigation}

#|
|| **If You Need To** | **Open the Subsection** ||
|| Register a bot and manage its properties | [Bots](./imbot.v2/bots/index.md) ||
|| Create a group chat, manage participants and managers | [Chats](./imbot.v2/chats/index.md) ||
|| Send, modify, and delete messages, work with reactions | [Messages](./imbot.v2/messages/index.md) ||
|| Format text with BB codes, add an attachment or buttons to a message | [Additional Messaging Features](./imbot.v2/messages/index.md#extras) ||
|| Register slash commands and respond to their calls | [Commands](./imbot.v2/commands/index.md) ||
|| Display the bot's action indicator or manage the input field | [Chat Interface](./imbot.v2/ui/index.md) ||
|| Receive bot events — messages, commands, adding to a chat | [Events imbot.v2](./imbot.v2/events/index.md) ||
|| Upload files to a chat on behalf of the bot and download them | [Files imbot.v2](./imbot.v2/files/index.md) ||
|| Pass data to the bot when a chat is opened, for example, a task ID, so that it immediately starts the required scenario | [Bot Context](./imbot.v2/bot-context.md) ||
|| Read messenger events on behalf of a user, without registering a bot | [Working with Chat im.v2](./im.v2/index.md) ||
|| Understand the structure of the Bot, Chat, Message, User, File, and Command objects | [Objects and Fields](./entities.md) ||
|| Move an existing bot from `imbot.*` to `imbot.v2` | [Migration from imbot to imbot.v2](./migration.md) ||
|#

## Authorization {#auth}

Chatbots 2.0 support two methods of authorization.

### Webhook

The URL contains the authorization token. This option is suitable for local integrations, AI agents, and testing.

```text
POST https://{account}/rest/{user_id}/{webhook_token}/{method_name}
Content-Type: application/json
```

With webhook authorization, the `botToken` parameter is required for the `imbot.v2` methods, except for [imbot.v2.Revision.get](./imbot.v2/revision-get.md). This is an arbitrary string that you set when registering the bot and then use in all calls on behalf of this bot. You can change the token with the [imbot.v2.Bot.update](./imbot.v2/bots/bot-update.md) method.

To create a webhook, see [Creating an Inbound Webhook](./quick-start.md#webhook-create). Select the `imbot` permission for the `imbot.v2` methods and `im` for the `im.v2` methods.

### OAuth

The token is passed as the `auth` parameter. This option is suitable for applications from the Marketplace and internal applications.

```text
POST https://{account}/rest/{method_name}?auth={access_token}
Content-Type: application/json
```

In OAuth authorization, the `botToken` parameter for `imbot.v2` is not needed because the bot is linked to the application via `client_id`.

## Bot Types {#bot-types}

The `fields.type` parameter when registering the bot determines its behavior in chats.

#|
|| **Type** | **Description** | **Event Visibility in Group Chats** ||
|| `bot` | Regular bot. Responds when addressed in a group chat or messaged directly | Receives messages that mention `@bot` and replies to its own messages ||
|| `supervisor` | System observer. Sees all messages in chats where it is a member | Receives user messages even without a mention. Messages from other bots are not delivered ||
|| `personal` | Personal assistant. Sees all messages in chats where it is a member | Receives events the same way as `supervisor`. Finding this bot in chat search is restricted for certain user groups ||
|| `openline` | Bot for Open Channels | Behavior is similar to `bot` ||
|#

The default type `bot` is suitable for most scenarios.

The `personal` type is recommended for AI assistants that require full context of group dialogue. Bots of this type will be hidden from search for users who do not have access.

{% note warning "" %}

Bots of types `personal` and `supervisor` receive a stream of all messages in the chats they are part of. The bot filters out irrelevant messages on its own.

{% endnote %}

## Response Format

All methods return a JSON response in a unified wrapper:

```json
{
    "result": {},
    "time": {
        "start": 1728626400.123,
        "finish": 1728626400.234,
        "duration": 0.111,
        "processing": 0.045,
        "date_start": "2024-10-11T08:00:00+02:00",
        "date_finish": "2024-10-11T08:00:00+02:00"
    }
}
```

- `result` — data of the method's response
- `time` — metadata about execution time

In case of an error, instead of `result`, it returns:

```json
{
    "error": "ERROR_CODE",
    "error_description": "Human-readable description"
}
```

The `error` field is stable and suitable for programmatic processing (switch/case). The `error_description` field is intended for logging — its text may change.

### Example of Error Handling

```php
$result = CRest::call('imbot.v2.Chat.Message.send', [
    'botId'    => $botId,
    'botToken' => $botToken,
    'dialogId' => $dialogId,
    'fields'   => ['message' => 'Hello'],
]);

if (isset($result['error'])) {
    switch ($result['error']) {
        case 'BOT_NOT_FOUND':
            // Bot deleted — re-register
            break;
        case 'ACCESS_DENIED':
            // Bot not in chat — skip
            break;
        default:
            error_log('API error: ' . $result['error'] . ' — ' . ($result['error_description'] ?? ''));
    }
}
```

Error codes for each method are listed in the section "Possible Error Codes" on the method's page.

## Boolean Parameters

Boolean parameters accept `true` / `false`. If your client does not support sending JSON boolean, you can pass strings `"Y"` / `"N"` — the API accepts both options.

## Format of dialogId {#dialog-id}

The `dialogId` parameter is a universal identifier for the dialogue. It is used in methods for working with chats, messages, and files.

#|
|| **Chat Type** | **Format** | **Example** | **Description** ||
|| Personal (P2P) | `"{userId}"` | `"5"` | User ID as a string. If you pass a number, the method returns error `100`. A dialog with the bot is created automatically ||
|| Group | `"chat{chatId}"` | `"chat142"` | String with the prefix `chat` and chat ID ||
|#

In personal chats, `dialogId` always contains the ID of the **other party**. If a user with ID `1` writes to a bot with ID `5`, the bot receives `dialogId = "1"` in the event, and the user receives `dialogId = "5"`. To respond, use `chat.dialogId` from the event: it already points to the correct dialog. If the user clicked a button in a personal chat, the `chat` object is empty: pass `user.id` as a string.

## Event Delivery Modes {#event-modes}

You set the mode in the `fields.eventMode` field when registering the bot with the [imbot.v2.Bot.register](./imbot.v2/bots/bot-register.md) method.

#|
|| **Mode** | **Description** | **When to Use** ||
|| `fetch` | The bot retrieves events via [imbot.v2.Event.get](./imbot.v2/events/event-get.md) | For AI agents, server bots, and integrations without a permanent HTTP server ||
|| `webhook` | Bitrix24 sends events to the bot's URL via HTTP POST | For bots with a dedicated HTTP server ||
|#

### Polling Events in Fetch Mode {#polling}

The bot periodically requests events with the [imbot.v2.Event.get](./imbot.v2/events/event-get.md) method. Pass the `nextOffset` value from the previous response in `offset`: this way the bot confirms the processed events and receives only new ones. If `hasMore = true`, request the next events after two seconds. If there are no new events, repeat the request after 5–30 seconds. For the loop code in PHP, see [Example of Polling in Fetch Mode](./imbot.v2/events/index.md#polling).

### Event Handler in Webhook Mode {#webhook-handler}

Bitrix24 sends the event as a POST request to the URL from `fields.webhookUrl` and expects HTTP 200 in response. The data arrives in `application/x-www-form-urlencoded` format, not JSON. If delivery fails, retries are not guaranteed — for reliability, use `fetch` mode. For the PHP code, see [Example of a Handler in Webhook Mode](./imbot.v2/events/index.md#webhook-handler).

## Limits {#limits}

#|
|| **Limit** | **Value** ||
|| Request rate | Depends on the plan, see [REST API Limits](../../../limits.md). When the limit is exceeded, the method returns HTTP 503 and the `QUERY_LIMIT_EXCEEDED` code: repeat the request later ||
|| Number of bots per application | 100 ||
|| File size in [imbot.v2.File.upload](./imbot.v2/files/file-upload.md) | 100 MB ||
|| Message length | 20,000 characters ||
|| Events per [imbot.v2.Event.get](./imbot.v2/events/event-get.md) call | 1–1000, 100 by default ||
|| Retention period for events in `fetch` mode | 24 hours ||
|#

## Relevance of Methods and Compatibility {#lifecycle}

All methods of this section are current and recommended for new development. There are no outdated methods within `imbot.v2` and `im.v2`.

If you have a bot built on the previous generation of the bot platform, move it to `imbot.v2`. The migration procedure and the method mapping table are available in [Migration from imbot to imbot.v2](./migration.md).

{% note info "" %}

The `imbot` and `imbot.v2` methods work in parallel: a bot registered in one version is visible in the other. The event format differs between the versions. A bot receives events only in the format of the version it was registered through.

{% endnote %}

A revision is an API version number: it shows which methods and fields are available in a specific Bitrix24. Revisions may differ between the cloud and on-premise versions. You can find out the revision with the [imbot.v2.Revision.get](./imbot.v2/revision-get.md) method.

New features, fixes, and breaking changes are collected on the [API imbot.v2 Change Log](./change-log.md) page. If the call or response format of a method changes, the previous format continues to be supported for six months after the change is published.

## Overview of Methods {#all-methods}

### Chatbots `imbot.v2`

> Scope: [`imbot`](../../scopes/permissions.md)
>
> Who can execute the methods: registering a bot, retrieving bot data and the list of bots — an authorized user; retrieving the API revision — any user; other methods — the owner of the registered bot

**[Bots](./imbot.v2/bots/index.md)**

#|
|| **Method** | **Description** ||
|| [imbot.v2.Bot.register](./imbot.v2/bots/bot-register.md) | Registers a new bot ||
|| [imbot.v2.Bot.update](./imbot.v2/bots/bot-update.md) | Updates bot properties ||
|| [imbot.v2.Bot.get](./imbot.v2/bots/bot-get.md) | Returns information about the bot ||
|| [imbot.v2.Bot.list](./imbot.v2/bots/bot-list.md) | Returns a list of the application's bots ||
|| [imbot.v2.Bot.unregister](./imbot.v2/bots/bot-unregister.md) | Deletes the bot ||
|#

**[Chats](./imbot.v2/chats/index.md)**

#|
|| **Method** | **Description** ||
|| [imbot.v2.Chat.add](./imbot.v2/chats/chat-add.md) | Creates a group chat ||
|| [imbot.v2.Chat.update](./imbot.v2/chats/chat-update.md) | Updates chat properties ||
|| [imbot.v2.Chat.get](./imbot.v2/chats/chat-get.md) | Returns information about the chat ||
|| [imbot.v2.Chat.setOwner](./imbot.v2/chats/chat-set-owner.md) | Assigns a new owner to the chat ||
|| [imbot.v2.Chat.leave](./imbot.v2/chats/chat-leave.md) | Removes the bot from the chat ||
|| [imbot.v2.Chat.User.add](./imbot.v2/chats/chat-user-add.md) | Adds participants to the chat ||
|| [imbot.v2.Chat.User.list](./imbot.v2/chats/chat-user-list.md) | Returns a list of chat participants ||
|| [imbot.v2.Chat.User.delete](./imbot.v2/chats/chat-user-delete.md) | Removes a participant from the chat ||
|| [imbot.v2.Chat.Manager.add](./imbot.v2/chats/chat-manager-add.md) | Adds chat managers ||
|| [imbot.v2.Chat.Manager.delete](./imbot.v2/chats/chat-manager-delete.md) | Removes chat managers ||
|#

**[Messages](./imbot.v2/messages/index.md)**

#|
|| **Method** | **Description** ||
|| [imbot.v2.Chat.Message.send](./imbot.v2/messages/chat-message-send.md) | Sends a message in the chat ||
|| [imbot.v2.Chat.Message.update](./imbot.v2/messages/chat-message-update.md) | Updates the bot's message ||
|| [imbot.v2.Chat.Message.delete](./imbot.v2/messages/chat-message-delete.md) | Deletes a message ||
|| [imbot.v2.Chat.Message.read](./imbot.v2/messages/chat-message-read.md) | Marks messages as read ||
|| [imbot.v2.Chat.Message.get](./imbot.v2/messages/chat-message-get.md) | Returns a message by ID. Only for `supervisor` and `personal` ||
|| [imbot.v2.Chat.Message.getContext](./imbot.v2/messages/chat-message-get-context.md) | Returns the specified message and the neighboring ones. Only for `supervisor` and `personal` ||
|| [imbot.v2.Chat.Message.Reaction.add](./imbot.v2/messages/chat-message-reaction-add.md) | Adds a reaction to a message ||
|| [imbot.v2.Chat.Message.Reaction.delete](./imbot.v2/messages/chat-message-reaction-delete.md) | Removes a reaction from a message ||
|#

**[Commands](./imbot.v2/commands/index.md)**

#|
|| **Method** | **Description** ||
|| [imbot.v2.Command.register](./imbot.v2/commands/command-register.md) | Registers a slash command ||
|| [imbot.v2.Command.update](./imbot.v2/commands/command-update.md) | Updates the command ||
|| [imbot.v2.Command.list](./imbot.v2/commands/command-list.md) | Returns a list of the bot's commands ||
|| [imbot.v2.Command.unregister](./imbot.v2/commands/command-unregister.md) | Deletes the command ||
|| [imbot.v2.Command.answer](./imbot.v2/commands/command-answer.md) | Responds to the command call ||
|#

**[Chat Interface](./imbot.v2/ui/index.md)**

#|
|| **Method** | **Description** ||
|| [imbot.v2.Chat.InputAction.notify](./imbot.v2/ui/chat-input-action-notify.md) | Shows the bot's action indicator ||
|| [imbot.v2.Chat.TextField.enabled](./imbot.v2/ui/chat-text-field-enabled.md) | Enables or disables the text input field ||
|#

**[Events](./imbot.v2/events/index.md)**

#|
|| **Method** | **Description** ||
|| [imbot.v2.Event.get](./imbot.v2/events/event-get.md) | Returns bot events in `fetch` mode ||
|#

For the data of each event, see [Event Formats for imbot.v2](./imbot.v2/events/events.md).

**[Files](./imbot.v2/files/index.md)**

#|
|| **Method** | **Description** ||
|| [imbot.v2.File.upload](./imbot.v2/files/file-upload.md) | Uploads a file to the chat ||
|| [imbot.v2.File.download](./imbot.v2/files/file-download.md) | Returns a link to download the file ||
|#

**API Revisions**

#|
|| **Method** | **Description** ||
|| [imbot.v2.Revision.get](./imbot.v2/revision-get.md) | Returns API and client protocol revision numbers ||
|#

### Working with Chat `im.v2`

> Scope: [`im`](../../scopes/permissions.md)
>
> Who can execute methods: user or application with access to the messenger

**[Events](./im.v2/events/index.md)**

#|
|| **Method** | **Description** ||
|| [im.v2.Event.subscribe](./im.v2/events/event-subscribe.md) | Subscribes to event records ||
|| [im.v2.Event.unsubscribe](./im.v2/events/event-unsubscribe.md) | Unsubscribes from event records ||
|| [im.v2.Event.get](./im.v2/events/event-get.md) | Returns events in polling mode ||
|#

For the data of each event, see [Event Formats im.v2](./im.v2/events/events.md).

**[Files](./im.v2/files/index.md)**

#|
|| **Method** | **Description** ||
|| [im.v2.File.upload](./im.v2/files/file-upload.md) | Uploads a file to the chat ||
|| [im.v2.File.download](./im.v2/files/file-download.md) | Returns a link to download the file ||
|#

**[Stickers](./im.v2/stickers/index.md)**

#|
|| **Method** | **Description** ||
|| [im.v2.Sticker.upload](./im.v2/stickers/sticker-upload.md) | Uploads a sticker file and returns its token ||
|| [im.v2.Sticker.Pack.add](./im.v2/stickers/sticker-pack-add.md) | Creates a custom sticker pack from uploaded files ||
|| [im.v2.Sticker.add](./im.v2/stickers/sticker-add.md) | Adds stickers to a custom pack ||
|| [im.v2.Sticker.Pack.get](./im.v2/stickers/sticker-pack-get.md) | Returns a sticker pack with all its stickers ||
|| [im.v2.Sticker.Pack.delete](./im.v2/stickers/sticker-pack-delete.md) | Deletes a custom sticker pack ||
|#

## Continue Learning

- [Change Log for API imbot.v2](./change-log.md)
- [{#T}](./quick-start.md)
- [{#T}](./entities.md)
- [{#T}](./migration.md)
- [{#T}](./imbot.v2/events/events.md)
- [{#T}](./im.v2/index.md)