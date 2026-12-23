# Messages: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

A chatbot exchanges messages with users in Bitrix24 chats, for example, by answering employees' questions. With the methods in this group, it sends, modifies, deletes, and reads messages, and adds and removes reactions.

The version 2 methods replace the deprecated [imbot.message.add](../../../outdated/messages/imbot-message-add.md), [imbot.message.update](../../../outdated/messages/imbot-message-update.md), [imbot.message.delete](../../../outdated/messages/imbot-message-delete.md), and [imbot.message.like](../../../outdated/messages/imbot-message-like.md). If your bot already uses the old methods, map the parameters using the [migration table](../../migration.md).

> Quick navigation: [all methods](#all-methods)

## How to Get Started {#how-to-start}

1. Receive an incoming message from the [ONIMBOTV2MESSAGEADD](../events/events.md#onimbotv2messageadd) event. The event delivers `chat.dialogId`, `message.id`, and the message text `message.text`. The bot either retrieves events itself or receives them at its own address — [Event Delivery Modes](../../index.md#event-modes).
2. Send a response with the [imbot.v2.Chat.Message.send](./chat-message-send.md) method, passing the `dialogId` from the event. To reply to a specific message, specify its ID in `fields.replyId`.
3. If necessary, modify the sent message with [imbot.v2.Chat.Message.update](./chat-message-update.md) or delete it with [imbot.v2.Chat.Message.delete](./chat-message-delete.md).
4. Mark the processed messages as read: pass `dialogId` and the `messageId` of the last one to the [imbot.v2.Chat.Message.read](./chat-message-read.md) method. The method returns the number of messages in this chat that the bot has not read yet.

Only bots of the `supervisor` and `personal` [types](../../index.md#bot-types) can read a message by ID: [imbot.v2.Chat.Message.get](./chat-message-get.md) returns a single message, and [imbot.v2.Chat.Message.getContext](./chat-message-get-context.md) returns this message and the neighboring ones, before and after it.

The description of the Message object fields is available in [Objects and Fields](../../entities.md#message).

## Additional Messaging Features {#extras}

When sending messages via [imbot.v2.Chat.Message.send](./chat-message-send.md), the following features are available:

- [Text Formatting (BB Codes)](./message-formatting.md) — bold, italic, links, quotes, and code in the message text
- [Attachments](./attachments/index.md) — structured blocks: text, links, images, files, tables
- [Keyboards](./message-keyboards.md) — interactive buttons under the message

## Limits {#limits}

#|
|| **Limit** | **Value** ||
|| Message text length | 20,000 characters. Any excess text is truncated ||
|| Messages per single `fields.forwardIds` forward | 100. Only messages from open chats and from chats where the bot is a participant can be forwarded ||
|| Modifying messages | The bot can modify only its own messages, except for forwarded ones ||
|| Deleting messages | The bot can delete its own messages. It can delete other users' messages and system messages only if it is the [owner or a manager of the chat](../chats/index.md#roles) ||
|| System messages with `fields.system: true` | They do not belong to the bot and have `authorId = 0`. They cannot be modified ||
|#

If a call fails, the method returns an error code in the `error` field. Common errors:

- `EMPTY_MESSAGE` — the new message contains no text, no attachment, and no messages to forward
- `MESSAGE_NOT_FOUND` — there is no message with the specified ID
- `MESSAGE_ACCESS_DENIED` — the bot cannot update another user's message, a forwarded message, or a system message
- `ACCESS_DENIED` — the bot does not have access to the chat or permission to post in it

The structure of an error response is described in the [Response Format](../../index.md#response-format) section, and the full list of codes is on the method pages.

## Relationship with Other Objects {#relations}

**Bot.** Messages are sent on behalf of a registered bot: every call passes `botId`, and for webhook authorization, `botToken` as well — [Bots](../bots/index.md).

**Chats.** The recipient of a message is set by the `dialogId` parameter: for group chats it is `chat{chatId}`, for private chats it is the ID of the other participant as a string, for example, `"27"`. More details — [Format of dialogId](../../index.md#dialog-id) and [Chats](../chats/index.md).

**Events.** The incoming flow of messages, their edits, deletions, and reactions reaches the bot through the `ONIMBOTV2MESSAGE*` and `ONIMBOTV2REACTIONCHANGE` events — [Events](../events/index.md).

**Commands.** The bot responds to a slash command with the [imbot.v2.Command.answer](../commands/command-answer.md) method, not with [imbot.v2.Chat.Message.send](./chat-message-send.md). Only this method can reply in a chat where the bot is not a participant — [Commands](../commands/index.md).

**Files.** The [imbot.v2.File.upload](../files/file-upload.md) method creates a message with the file itself, so sending a separate message is not needed — [Files](../files/index.md).

## Overview of Methods {#all-methods}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Who can execute methods: owner of the registered bot

#| 
|| **Method** | **Description** ||
|| [imbot.v2.Chat.Message.send](./chat-message-send.md) | Sends a message in the chat ||
|| [imbot.v2.Chat.Message.update](./chat-message-update.md) | Updates the bot's message ||
|| [imbot.v2.Chat.Message.delete](./chat-message-delete.md) | Deletes a message ||
|| [imbot.v2.Chat.Message.read](./chat-message-read.md) | Marks messages as read ||
|| [imbot.v2.Chat.Message.get](./chat-message-get.md) | Returns a message by ID. For `supervisor` and `personal` only ||
|| [imbot.v2.Chat.Message.getContext](./chat-message-get-context.md) | Returns the specified message and the neighboring ones. Only for `supervisor` and `personal` ||
|| [imbot.v2.Chat.Message.Reaction.add](./chat-message-reaction-add.md) | Adds a reaction to a message ||
|| [imbot.v2.Chat.Message.Reaction.delete](./chat-message-reaction-delete.md) | Removes a reaction from a message ||
|#

## Continue Your Exploration

- [API imbot.v2 Change Log](../../change-log.md)
- [{#T}](../../index.md)
- [{#T}](../../entities.md)
- [{#T}](../../migration.md)
- [imbot.v2 Files](../files/index.md)
- [Events imbot.v2](../events/index.md)
- [{#T}](./message-formatting.md)
- [{#T}](./attachments/index.md)
- [{#T}](./message-keyboards.md)