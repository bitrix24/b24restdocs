# Chat Interface: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

The methods show the bot's action indicator in the chat, for example, "Support Bot is looking up some info...", and enable or disable the input field.

> Quick navigation: [all methods](#all-methods)

## When to Use the Methods of This Section {#when-to-use}

#|
|| **Task** | **Method** | **How It Looks to the User** ||
|| Show that the bot is working on a response during lengthy processing | [imbot.v2.Chat.InputAction.notify](./chat-input-action-notify.md) | An indicator appears below the messages, above the input field: "Support Bot is typing" or a status, for example, "Support Bot is looking up some info..." ||
|| Guide the user through the steps of a scenario and prevent them from sending arbitrary text | [imbot.v2.Chat.TextField.enabled](./chat-text-field-enabled.md) | The "Mute" button is shown instead of the input field. The user replies with the buttons below the bot's message ||
|#

The indicator text is set by the code in the `statusMessageCode` parameter. For the available codes, see the [imbot.v2.Chat.InputAction.notify](./chat-input-action-notify.md#status-codes) page. The indicator disappears when the bot sends a message. If the response is not ready yet and the indicator time is about to expire, call the method again: the countdown restarts.

Both methods work in group chats as well as in personal chats with the bot. The chat is set by the `dialogId` parameter — [Format of dialogId](../../index.md#dialog-id).

If the call is successful, both methods return `true` in the `result.result` field. For response examples, see the [imbot.v2.Chat.InputAction.notify](./chat-input-action-notify.md#response-handling) and [imbot.v2.Chat.TextField.enabled](./chat-text-field-enabled.md#response-handling) method pages.

The `imbot.v2.Chat.InputAction.notify` method replaces the deprecated [imbot.chat.sendTyping](../../../outdated/chats/imbot-chat-send-typing.md). The old API had no way to control the input field.

## How to Work with the Input Field {#how-to-start}

A scenario in which the user replies only with buttons works as follows:

1. Register commands for the buttons with the [imbot.v2.Command.register](../commands/command-register.md) method. Pass `hidden: true`: the commands will not appear in the bot's command list, and they do not need a `title`.
2. Send a message with buttons using the [imbot.v2.Chat.Message.send](../messages/chat-message-send.md) method. Specify `COMMAND` in the buttons, for example, `{"TEXT":"Confirm","COMMAND":"confirm","COMMAND_PARAMS":"42"}`. Do not use the `SEND` and `PUT` actions: they do not work when the field is disabled.
3. Disable the input field by calling [imbot.v2.Chat.TextField.enabled](./chat-text-field-enabled.md) with `enabled: false`.
4. Process the click: it arrives as the [ONIMBOTV2COMMANDADD](../events/events.md#onimbotv2commandadd) event. Respond with the [imbot.v2.Command.answer](../commands/command-answer.md) method within ten minutes. In a personal chat, the `chat` object in this event is empty, so pass `user.id` as a string in `dialogId`.
5. At the end of the scenario, restore the input field by calling the same method with `enabled: true`. Do this even if an error occurs; otherwise, the user is left without an input field.

## Limits {#limits}

#|
|| **Limit** | **Value** ||
|| Duration of the action indicator | 1–600 seconds. If `duration` is not specified — about 25 seconds ||
|| Access to the methods of this section | If the chat is private and the bot is not a participant, the methods return the `ACCESS_DENIED` error ||
|#

## Relationship with Other Objects {#relations}

**Bot.** The methods are executed on behalf of a registered bot: `botId` is passed in the calls, and for webhook authorization, `botToken` as well — [Bots](../bots/index.md).

**Commands.** A click on a button with `COMMAND` reaches the bot as a slash command call — [Commands](../commands/index.md).

**Messages.** The action indicator is usually displayed between receiving an event and sending a response with the [imbot.v2.Chat.Message.send](../messages/chat-message-send.md) method — [Messages](../messages/index.md).

**Keyboards.** A disabled input field is usually combined with buttons: the user continues the scenario by tapping instead of typing — [Working with Keyboards](../messages/message-keyboards.md).

## Overview of Methods {#all-methods}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Who can execute the methods: owner of the registered bot

#| 
|| **Method** | **Description** ||
|| [imbot.v2.Chat.InputAction.notify](./chat-input-action-notify.md) | Displays the bot's action indicator ||
|| [imbot.v2.Chat.TextField.enabled](./chat-text-field-enabled.md) | Enables or disables the text input field ||
|#

## Continue Your Exploration

- [API Change Log for imbot.v2](../../change-log.md)
- [{#T}](../../index.md)
- [{#T}](../../migration.md)
- [Messages for imbot.v2](../messages/index.md)
- [{#T}](../messages/message-keyboards.md)