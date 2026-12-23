# Passing Context to the Bot When Opening a Chat

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`imbot`](../../../scopes/permissions.md)
>
> Who receives the context: the application that registered the bot, or a webhook with the `botToken` specified when registering the bot

Context is arbitrary data in JSON format that the bot receives when a user opens a chat with it. You add the data to a link on an external site or in a QR code. The user follows the link, the messenger opens a dialog, and the data reaches the bot without any additional steps.

The data tells the bot why the user has come: the bot sends a link to the right card, launches the adaptation scenario, issues a coupon, or starts the authorization procedure.

To build the link, you need the bot ID. It is returned by the [imbot.v2.Bot.register](./bots/bot-register.md) method.

The link works for users of this Bitrix24. If the user is not authorized, the login page opens. This approach does not work for customers without an account.

## How the Mechanism Works

1. The user follows the link `?IM_DIALOG={botId}&BOT_CONTEXT={urlEncodedJson}` or a `bx` deep link, which opens the chat in the desktop application.
2. Bitrix24 opens a chat with the bot.
3. When the dialog is ready, the messenger sends an `im.v2.Chat.Bot.sendContext` request with `{dialogId, context}`.
4. Bitrix24 passes the context to the bot. A bot registered with the `imbot.v2.Bot.register` method receives the `ONIMBOTV2CONTEXTGET` event. For a bot inside a Bitrix24 module, its PHP handler is called.
5. The bot calls methods in response, for example, to send a message or show a keyboard.

In a private chat, the dialog ID is always the ID of the other party, so it differs between the link and the event. In the link, deep link, or [JS API](#js-api), specify the bot ID, for example, `456`. The `ONIMBOTV2CONTEXTGET` event contains the ID of the user who opened the chat, for example, `274`. To respond, take `dialogId` from the event.

{% note info "" %}

When the chat opens, the messenger removes the `BOT_CONTEXT` parameter from the browser's address bar.

{% endnote %}

## Link Formats

You can pass the context with two types of links: an http link opens the chat in the browser, and a `bx` deep link opens it in the desktop application. The bot receives the same data, so its processing does not depend on the link type.

Do not use the `%` character in context values, for example, `"50%"`. Otherwise, the bot will not receive the event.

The integration cannot determine whether the user has the desktop application installed. Offer both links in one of these ways:

- **Two buttons**—"Open in App" (`bx` deep link) and "Open in Browser" (http link). The user chooses.
- **Landing page**—automatically tries to open the `bx` deep link. If the application does not open within the allotted time, the page shows a button with the http link.

### Web: GET Parameters

The link leads to the `/online/` page. Put these parameters first, one right after the other: `IM_DIALOG`, then `BOT_CONTEXT`.

```text
https://{portal}/online/?IM_DIALOG={botId}&BOT_CONTEXT={urlEncodedJson}
```

#| 
|| **Parameter** | **Description** ||
|| `IM_DIALOG` | Bot ID for opening a private chat with the bot. Returned by the [imbot.v2.Bot.register](./bots/bot-register.md) method.

To open a group chat that the bot is a participant of, specify `chat{chatId}`, for example, `chat5`. All bots in this chat receive the context, so do not pass confidential data this way ||
|| `BOT_CONTEXT` | URL-encoded JSON object of arbitrary structure: `encodeURIComponent(JSON.stringify(context))` ||
|#

Example of a link for an external site with the context `{"action":"openTask","taskId":8017}`:

```html
<a href="https://portal.bitrix24.com/online/?IM_DIALOG=456&BOT_CONTEXT=%7B%22action%22%3A%22openTask%22%2C%22taskId%22%3A8017%7D">
    Ask the bot a question about the task
</a>
```

### Desktop Application: bx Deep Link

Deep link of the Bitrix24 desktop application. Opens a chat with the bot directly through the `bx://` protocol handler:

```text
bx://v2/{portal}/botContext/dialogId/{botId}/context/{urlEncodedJson}
```

#| 
|| **Segment** | **Description** ||
|| `v2` | Version of the application protocol, currently always `v2` ||
|| `{portal}` | Bitrix24 domain ||
|| `botContext` | Type of deep link, fixed value ||
|| `{botId}` | Bot ID ||
|| `{urlEncodedJson}` | `encodeURIComponent(JSON.stringify(context))` ||
|#

Example with the same context:

```text
bx://v2/portal.bitrix24.com/botContext/dialogId/456/context/%7B%22action%22%3A%22openTask%22%2C%22taskId%22%3A8017%7D
```

### Mobile Applications: No Dedicated Deep Link

The `bx://` protocol belongs to the desktop application. The Bitrix24 mobile applications for Android and iOS do not handle it.

A regular http link with the `BOT_CONTEXT` parameter works in them if the user taps it inside the application, for example, in a chat. The application opens the dialog with the bot and passes the context the same way the web interface does.

{% note warning "" %}

There is no way to open the mobile application directly in the required chat from a link on an external site—no such deep link exists. The `bitrix24://` protocol brings the application to the foreground but does not open the required chat. An http link from a site or a QR code opens the chat in the phone browser. The bot receives the context, and Bitrix24 prompts the user to switch to the application.

{% endnote %}

## JS API

{% include notitle [same-origin context](../../../../_includes/messenger-same-origin.md) %}

If the chat is opened programmatically from code hosted on the Bitrix24 domain, use the JS API:

```js
import { Messenger } from 'im.public';

Messenger.openChatWithBotContext('456', { action: 'openTask', taskId: 8017 });
```

#| 
|| **Parameter** | **Type** | **Description** ||
|| `dialogId` | `string` | Bot ID, or `chat{chatId}` of a group chat that the bot is a participant of ||
|| `context` | `object` | Arbitrary JSON object ||
|#

When the dialog opens, the method sends an `im.v2.Chat.Bot.sendContext` request.

This approach is not available in an application that runs in a frame. The [BX24.im.openMessenger](../../../../sdk/bx24-js-sdk/additional-functions/bx24-im-open-messenger.md) method opens the chat but does not pass the context. Give the user an http link.

## Testing the Bot Without a Link

To test the bot without a link, pass the context to it via REST. Call `im.v2.Chat.Bot.sendContext` with the [`im`](../../../scopes/permissions.md) scope, and pass the bot ID as a string in `dialogId` and the data in `context`. In fetch mode, numbers and `true` from such a call arrive unchanged rather than as strings.

## Event ONIMBOTV2CONTEXTGET

The bot receives the context through this event. The event arrives in the mode selected when registering the bot with the [imbot.v2.Bot.register](./bots/bot-register.md) method. No separate subscription is required.

- **Fetch mode** (`eventMode: "fetch"`, by default): the bot retrieves the event with the [imbot.v2.Event.get](./events/event-get.md) method during the next poll.
- **Webhook mode** (`eventMode: "webhook"`): the event arrives as a request to `webhookUrl`.

Complete descriptions of all fields, delivery modes, and data examples can be found in the [event reference](./events/events.md#onimbotv2contextget).

You need three fields to respond:

- `context` — data from the link
- `dialogId` — the dialog the bot responds to: in a private chat, it is the user ID, for example, `"274"`, and in a group chat, it is `"chat5"`
- `user` — the user who opened the chat

{% note warning "" %}

Values inside `context` from a link and the JS API arrive as strings in both modes:

- `8017` — as `"8017"`
- `true` — as `"Y"`, `false` — as `"N"`
- `null` and empty arrays are omitted

Other fields arrive as strings only in webhook mode: there, `user.id` is a string, while in fetch mode it is a number. Convert the values to the same type before comparing them. For the types of other fields, see [Data Types in Webhook Mode](./events/events.md#data-types-in-webhook-mode).

{% endnote %}

The body of the handler's response does not affect the scenario: the bot responds by calling methods, for example, [imbot.v2.Chat.Message.send](./messages/chat-message-send.md).

### Example of an Event in Fetch Mode

An event from the response of the [imbot.v2.Event.get](./events/event-get.md) method. The example omits the `eventId` and `date` fields, and the `bot`, `chat`, and `user` objects are shortened. Their fields are described in the article [{#T}](../entities.md).

```json
{
    "type": "ONIMBOTV2CONTEXTGET",
    "data": {
        "bot": { "id": 456, "code": "support_bot", "eventMode": "fetch" },
        "dialogId": "274",
        "context": { "action": "openTask", "taskId": "8017" },
        "chat": { "id": 4511, "dialogId": "274", "type": "private" },
        "user": { "id": 274, "name": "John Smith" },
        "language": "en"
    }
}
```

### Example: Webhook Context Handler

```php
// webhook_handler.php
require_once('crest.php');

// The request arrives as application/x-www-form-urlencoded, and all values are strings.
// Compare application_token with the stored one — see the "Security" section
if (($_POST['auth']['application_token'] ?? '') !== 'my_application_token') {
    http_response_code(403);
    exit;
}

if (($_POST['event'] ?? '') === 'ONIMBOTV2CONTEXTGET') {
    $eventData = $_POST['data'] ?? [];
    $context   = $eventData['context'] ?? [];
    $dialogId  = $eventData['dialogId'] ?? '';
    $botId     = (int)($eventData['bot']['id'] ?? 0);

    if (($context['action'] ?? null) === 'openTask') {
        $taskId = (int)($context['taskId'] ?? 0);
        CRest::call('imbot.v2.Chat.Message.send', [
            'botId'    => $botId,
            'botToken' => 'my_bot_token', // not needed for OAuth
            'dialogId' => $dialogId,
            'fields'   => ['message' => "How can I help with task {$taskId}?"],
        ]);
    }

    http_response_code(200);
    echo json_encode(['status' => 'ok']);
}
```

## Use Cases

### Launch via Link

The most common case: the link contains a short context, and the bot immediately launches the required scenario. You do not need to confirm the user's identity.

#| 
|| **Scenario** | **Example `context`** | **What the bot does** ||
|| Link to content | `{"action":"openTask","taskId":8017}` | Sends a link to the card, launches the scenario ||
|| Referral or invitation | `{"ref":"u12345"}` | Links the user to the person who invited them ||
|| Adaptation | `{"onboard":"teamX"}` | Pre-fills the team, role, or organization ||
|| Activation of a coupon or a gift | `{"claim":"GIFT-7H2K"}` | Issues a coupon, gift, or order ||
|| QR code in the office | `{"room":42}` | Shows the meeting room schedule or accepts a request ||
|#

**Two ways to pass data:**

- **Embedded data**—directly in the link. Suitable for small and non-confidential data.
- **Token link**—pass a short token in `BOT_CONTEXT`, for example, `{"token":"a1b2c3"}`, and your server uses it to look up the data. Suitable for large or confidential data.

### Binding and Authorization

You can use a bot to confirm the user's identity. The link is the same, but `BOT_CONTEXT` contains `pairCode`, a one-time code that the server uses to link a login or an account on your site to a Bitrix24 user. When the user confirms the action in the bot, your server creates a session or issues a personal key. The server controls the lifetime and state of `pairCode`.

In advance, register two hidden [bot commands](./commands/command-register.md) (`hidden: true`) for the buttons, for example, `pair_confirm` and `pair_decline`.

Typical scenario:

1. The external server generates `pairCode` and returns the bot link to the browser. It stores a separate secret, which the browser later uses to receive the result, in an `httpOnly` cookie.
2. The user follows the link, and the bot receives `ONIMBOTV2CONTEXTGET`. `context` contains `{"pairCode": "13bd812901b295c50adbc..."}`, and `user.id` contains the ID of the user authorized in Bitrix24.
3. The bot shows a confirmation card — a message with information about who requested the binding and the "Confirm" and "Decline" [buttons](./messages/message-keyboards.md). Specify the command name in the `COMMAND` field of the button and `pairCode` in `COMMAND_PARAMS`.
4. The user clicks "Confirm", and a separate `ONIMBOTV2COMMANDADD` event arrives. `command.command` contains the command name with a slash, for example, `/pair_confirm`, and `command.params` contains `pairCode`.
5. The server performs the binding: it creates a session or issues a key. Take the user ID from `user.id`. If the user clicked "Decline", the server marks the code as `declined` and issues nothing.
6. The bot reports the result with the [imbot.v2.Command.answer](./commands/command-answer.md) method. In the `ONIMBOTV2COMMANDADD` event from a private chat, the `chat` object is empty, so pass `user.id` as a string in `dialogId`.

## Security

{% note warning "" %}

When the bot receives the `ONIMBOTV2CONTEXTGET` event, it must not immediately create a session, bind an account, or issue a key. The event only starts the scenario, and the user's explicit confirmation in the bot completes it.

{% endnote %}

**Why confirmation is mandatory.** An attacker sends the victim a link to the victim's Bitrix24 with the attacker's own `pairCode` in `BOT_CONTEXT`. The victim follows the link, the bot receives `ONIMBOTV2CONTEXTGET`, and without confirmation the victim's identity would immediately be bound to the attacker's code. The confirmation card with the name or IP and the time of the request lets the user recognize someone else's request and decline it.

**Recommendations for any scenario:**

- **Data validation.** The user can change the contents of `BOT_CONTEXT` in the link. Check IDs, codes, and permissions on your server.
- **Sender verification.** In webhook mode, check `auth.application_token` from the request so that you do not accept a forged event with someone else's `user.id`. For more details, see [Webhook Notification Structure](./events/events.md#webhook-payload) and [{#T}](../../../events/safe-event-handlers.md).
- **User data in a message.** Before inserting a name, an email, or data from the context into the bot's message, replace the square brackets in them, for example, with parentheses. Otherwise, the BB codes will take effect. For more details, see [User Data in a Message](./messages/message-formatting.md#user-data).

**Recommendations for implementing binding:**

- **Two independent secrets.** `pairCode` is passed via the link, while the result (session or key) is received by the browser through a separate `httpOnly` cookie. An intercepted `pairCode` does not reveal the binding result.
- **Atomic state change.** Upon receiving `ONIMBOTV2CONTEXTGET`, change the record state to `awaiting_confirm` and store `user.id` in it in a single operation. When the button is clicked, change the state `awaiting_confirm → confirmed` in one atomic operation as well, and only if the `user.id` of the user who clicked the button matches the stored one.
- **Who requested the binding.** Show the name and email in the confirmation card. If they are unknown, show the IP and browser. In both cases, add the time of the request.

### Lifecycle of pairCode

#| 
|| **Parameter** | **Recommendation** ||
|| Format | 64 hexadecimal characters (256 bits), cryptographically random ||
|| Time to live (TTL) | ~10–15 minutes ||
|| States | ```pending → awaiting_confirm → confirmed | declined | expired``` ||
|| One-time use | Change the state in one atomic operation so that the code cannot be used twice ||
|| Protection against brute force | The handler responds with `200` to an event whose code is unknown or expired, or belongs to someone else, and the bot does not explain the reason for the rejection. Delete expired records on a schedule ||
|#

## Continue Learning

- [{#T}](./events/events.md) — complete description of all events, including `ONIMBOTV2CONTEXTGET` and `ONIMBOTV2COMMANDADD`
- [{#T}](../quick-start.md) — step-by-step start with bot registration and the first message
- [{#T}](./bots/bot-register.md) — bot registration parameters, `eventMode`, and `webhookUrl`
- [{#T}](./events/event-get.md) — retrieving events in fetch mode
- [{#T}](./messages/chat-message-send.md) — sending a response message from the bot
- [{#T}](./messages/message-keyboards.md) — buttons for the confirmation card
- [{#T}](./commands/command-register.md) — registering a command for the button