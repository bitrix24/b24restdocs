# Responding to the imbot.v2.Command.answer Command

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Who can execute the method: owner of the registered bot

The `imbot.v2.Command.answer` method sends the bot's response to a slash command call. It replaces the deprecated [imbot.command.answer](../../../outdated/commands/imbot-command-answer.md) method.

[A common command](./command-register.md#common-types) can be called in a chat where the bot is not a participant. The bot can respond there too: the response arrives as a system message that starts with the bot's name.

{% note warning "" %}

You can respond to a command within ten minutes. The period starts with the first call of any of the bot's commands in this chat, and new calls do not extend it.

The exception is a command that the user typed in a personal chat with the bot: you can respond to it at any time. For a button click in a personal chat, the period is the same — ten minutes.

Once the period has expired, the method returns `true` but does not send the message. In that case, respond with the [imbot.v2.Chat.Message.send](../messages/chat-message-send.md) method if the bot is a participant of the chat, or wait for the next command call.

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../../../_includes/required.md) %}

#| 
|| **Name**
`type` | **Description** ||
|| **botId*** 
[`integer`](../../../../data-types.md) | Bot ID. Returned by the [imbot.v2.Bot.register](../bots/bot-register.md) method ||
|| **botToken** 
[`string`](../../../../data-types.md) | Unique authorization token for the bot. Required for webhook authorization, not needed for OAuth.

Pass the current token: the one specified when registering the bot, or a new one if the token was changed with the [imbot.v2.Bot.update](../bots/bot-update.md) method ||
|| **commandId*** 
[`integer`](../../../../data-types.md) | Command ID — the `command.id` field of the [ONIMBOTV2COMMANDADD](../events/events.md#onimbotv2commandadd) event ||
|| **messageId*** 
[`integer`](../../../../data-types.md) | ID of the message with the command — the `message.id` field of the same event. The response arrives in the chat that contains this message ||
|| **dialogId*** 
[`string`](../../../../data-types.md) | Dialog ID — the `chat.dialogId` field of the same event. For group chats — `chat{chatId}`, for personal chats — the user ID as a string, for example, `"27"`. More details: [Format of dialogId](../../index.md#dialog-id).

If the user clicked a button in a personal chat with the bot, the `chat` object in the event is empty. In that case, pass `user.id` as a string ||
|| **fields***
[`object`](../../../../data-types.md) | Response content [(detailed description)](#fields). Pass at least one of the fields: `message`, `attach`, or `keyboard` ||
|#

### Parameter fields {#fields}

#| 
|| **Name**
`type` | **Description** ||
|| **message** 
[`string`](../../../../data-types.md) | Response text, up to 20,000 characters. The method truncates longer text and adds ` (...)`. More details: [Text Formatting](../messages/message-formatting.md) ||
|| **attach** 
[`object`](../../../../data-types.md) | Attachment — blocks below the response text, for example, a link or an image. Pass an object with the `BLOCKS` array. If you pass a plain array of blocks, the method sends the response without the attachment. More details: [How to use attachments](../messages/attachments/index.md) ||
|| **keyboard** 
[```array|object```](../../../../data-types.md) | Keyboard — buttons below the message. Pass an array of buttons or an object with the `BUTTONS` key. More details: [Working with keyboards](../messages/message-keyboards.md) ||
|| **system** 
[`boolean`](../../../../data-types.md) | Send the response as a system message that starts with the bot's name. Allowed values: `true`, `false`. Default is `false` ||
|| **urlPreview** 
[`boolean`](../../../../data-types.md) | Show link previews. Allowed values: `true`, `false`. Default is `true` ||
|#

> Boolean parameters accept `true` and `false`. If the client does not support JSON boolean, strings `"Y"` and `"N"` can be passed.

## Code Examples

{% include [Note on examples](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"botToken":"my_bot_token","commandId":42,"messageId":789,"dialogId":"chat5","fields":{"message":"Here is the help text..."}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.Command.answer
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"commandId":42,"messageId":789,"dialogId":"chat5","fields":{"message":"Here is the help text..."},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.Command.answer
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CommandAnswerResult = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v2.call.make<CommandAnswerResult>({
        method: 'imbot.v2.Command.answer',
        params: {
          botId: 456,
          botToken: 'my_bot_token',
          commandId: 42,
          messageId: 789,
          dialogId: 'chat5',
          fields: { message: 'Here is the help text...' },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Result:', result.result)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function answerCommand() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imbot.v2.Command.answer',
            params: {
              botId: 456,
              botToken: 'my_bot_token',
              commandId: 42,
              messageId: 789,
              dialogId: 'chat5',
              fields: { message: 'Here is the help text...' },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Result:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', answerCommand)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.command.answer(
            bot_id=456,
            bot_token="my_bot_token",
            command_id=42,
            message_id=789,
            dialog_id="chat5",
            fields={
                "message": "Here is the help text...",
            },
        ).response
        result = bitrix_response.result
        print(result)
    except BitrixAPIError as error:
        print(
            "Bitrix API error",
            f"error: {error.error}",
            f"error_description: {error.error_description}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK error: {error.message}")
    except Exception as error:
        print(f"Unexpected error: {error}")
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'imbot.v2.Command.answer',
                [
                    'botId' => 456,
                    'botToken' => 'my_bot_token',
                    'commandId' => 42,
                    'messageId' => 789,
                    'dialogId' => 'chat5',
                    'fields' => ['message' => 'Here is the help text...'],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'result: ' . print_r($result, true);
    } catch (Throwable $exception) {
        error_log($exception->getMessage());
        echo 'Error: ' . $exception->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'imbot.v2.Command.answer',
        {
            botId: 456,
            botToken: 'my_bot_token',
            commandId: 42,
            messageId: 789,
            dialogId: 'chat5',
            fields: { message: 'Here is the help text...' },
        },
        function(result) {
            if (result.error()) {
                console.error(result.error().ex);
            } else {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'imbot.v2.Command.answer',
        [
            'botId' => 456,
            'botToken' => 'my_bot_token',
            'commandId' => 42,
            'messageId' => 789,
            'dialogId' => 'chat5',
            'fields' => ['message' => 'Here is the help text...'],
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: ' . $result['error_description'];
    } else {
        echo 'Result: ' . var_export($result['result']['result'], true);
    }
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "imbot.v2.Command.answer", b24.Params{
    	"botId":     456,
    	"botToken":  "my_bot_token",
    	"commandId": 42,
    	"messageId": 789,
    	"dialogId":  "chat5",
    	"fields": b24.Params{
    		"message": "Here is the help text...",
    	},
    })
    if err != nil {
    	return fmt.Errorf("imbot.v2.Command.answer: %w", err)
    }

    var item struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "botId": 456,
        "botToken": std::env::var("B24_BOT_TOKEN")?,
        "commandId": 42,
        "messageId": 789,
        "dialogId": "chat5",
        "fields": {"message": "Here is the help text..."}
    });
    let result: Value = client.call_json("imbot.v2.Command.answer", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "result": true
    },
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

## Returned Data

#| 
|| **Name**
`type` | **Description** ||
|| **result** 
[`object`](../../../../data-types.md) | Result of the operation ||
|| **result.result** 
[`boolean`](../../../../data-types.md) | `true` if the method completed without an error. Also returned when the response period has expired and the message was not sent ||
|| **time** 
[`time`](../../../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "COMMAND_ANSWER_FAILED",
    "error_description": "Failed to send command answer"
}
```

{% include notitle [Error Handling](../../../../../_includes/error-info.md) %}

### Possible Error Codes

#| 
|| **Code** | **Description** | **Value** ||
|| `BOT_TOKEN_NOT_SPECIFIED` | Bot token not specified (botToken is required for webhook auth) | `botToken` is not specified. Required for webhook authorization ||
|| `BOT_ID_REQUIRED` | botId is required | `botId` is not specified ||
|| `BOT_NOT_FOUND` | Bot not found | Bot not found ||
|| `BOT_OWNERSHIP_ERROR` | Bot was installed by another rest application | The bot was registered by another application or with a different `botToken` ||
|| `100` | `Could not find value for parameter {messageId}` | A required parameter is not specified. Its name is in the error text ||
|| `100` | `Invalid value {27} to match with parameter {dialogId}. Should be value of type string.` | `dialogId` was passed as a number instead of a string ||
|| `100` | `Invalid value {abc} to match with parameter {fields}. Should be value of type array.` | The value passed in `fields` is not an object ||
|| `COMMAND_NOT_FOUND` | Command not found | The command was not found. For example, it was deleted after the call ||
|| `COMMAND_NOT_FOUND` | Command belongs to a different bot | The command belongs to another bot ||
|| `COMMAND_ANSWER_FAILED` | Failed to send command answer | The message with the specified `messageId` was not found ||
|| `EMPTY_MESSAGE` | The message text is empty | `fields` contains no text, no attachment, and no keyboard ||
|| `PARAM_ATTACH_ERROR` | PARAM_ATTACH_ERROR | The attachment exceeds 60,000 characters ||
|| `PARAM_KEYBOARD_ERROR` | PARAM_KEYBOARD_ERROR | The keyboard is too large: reduce the number of buttons or shorten their labels ||
|#

{% include [System Errors](../../../../../_includes/system-errors.md) %}

## Continue Learning

- [API imbot.v2 Change Log](../../change-log.md)
- [Commands imbot.v2](./index.md)
- [{#T}](./command-register.md)
- [{#T}](./command-update.md)
- [{#T}](./command-list.md)
- [{#T}](./command-unregister.md)
- [{#T}](../messages/chat-message-send.md)
- [{#T}](../events/event-get.md)
- [Events imbot.v2](../events/index.md)