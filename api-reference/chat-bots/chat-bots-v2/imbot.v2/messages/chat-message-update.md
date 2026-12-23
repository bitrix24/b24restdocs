# Update Message imbot.v2.Chat.Message.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Who can execute the method: owner of the registered bot

The `imbot.v2.Chat.Message.update` method updates a bot's message. Messages from other users, forwarded messages, and system messages cannot be updated. System messages are those sent with the `system: true` parameter.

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
|| **messageId***
[`integer`](../../../../data-types.md) | ID of the message to be updated. Returned by the [imbot.v2.Chat.Message.send](./chat-message-send.md) method in the `result.id` field ||
|| **fields***
[`object`](../../../../data-types.md) | Fields of the message to be updated [(detailed description)](#fields). Fields that are not in the request do not change ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **message**
[`string`](../../../../data-types.md) | New message text, up to 20,000 characters. The method truncates longer text and adds ` (...)`. More details: [Text Formatting](./message-formatting.md).

An empty string deletes the message if it has no file, attachment, or keyboard. If it has at least one of them, only the text is deleted ||
|| **attach**
[```object|string```](../../../../data-types.md) | New attachment in the full form: an object with the `BLOCKS` array. More details: [How to use attachments](./attachments/index.md).

Do not pass the short form, an array of blocks: the method does not accept it and removes the existing attachment. To remove the attachment, pass an empty string ||
|| **keyboard**
[```array|object|string```](../../../../data-types.md) | New keyboard: an array of buttons or an object with the `BUTTONS` key. More details: [Working with keyboards](./message-keyboards.md).

To remove the keyboard, pass the string `"N"`. With an empty array, an empty string, or `null`, the method returns `true`, but the buttons remain ||
|| **urlPreview**
[`boolean`](../../../../data-types.md) | Show link previews. Allowed values: `true`, `false`. Default is `true` ||
|#

## Code Examples

{% include [Note on examples](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"botToken":"my_bot_token","messageId":789,"fields":{"message":"Updated text","keyboard":"N"}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.Chat.Message.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"messageId":789,"fields":{"message":"Updated text","keyboard":"N"},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.Chat.Message.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type MessageUpdateResult = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v2.call.make<MessageUpdateResult>({
        method: 'imbot.v2.Chat.Message.update',
        params: {
          botId: 456,
          botToken: 'my_bot_token',
          messageId: 789,
          fields: {
            message: 'Updated text',
            keyboard: 'N',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Updated:', result.result)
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
      async function updateMessage() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imbot.v2.Chat.Message.update',
            params: {
              botId: 456,
              botToken: 'my_bot_token',
              messageId: 789,
              fields: {
                message: 'Updated text',
                keyboard: 'N',
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Updated:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateMessage)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.chat.message.update(
            bot_id=456,
            bot_token="my_bot_token",
            message_id=789,
            fields={
                "message": "Updated text",
                "keyboard": "N",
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
                'imbot.v2.Chat.Message.update',
                [
                    'botId' => 456,
                    'botToken' => 'my_bot_token',
                    'messageId' => 789,
                    'fields' => ['message' => 'Updated text', 'keyboard' => 'N'],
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
        'imbot.v2.Chat.Message.update',
        {
            botId: 456,
            botToken: 'my_bot_token',
            messageId: 789,
            fields: { message: 'Updated text', keyboard: 'N' },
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
        'imbot.v2.Chat.Message.update',
        [
            'botId' => 456,
            'botToken' => 'my_bot_token',
            'messageId' => 789,
            'fields' => ['message' => 'Updated text', 'keyboard' => 'N'],
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: ' . $result['error_description'];
    } else {
        echo 'Updated';
    }
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "imbot.v2.Chat.Message.update", b24.Params{
    	"botId":     456,
    	"botToken":  "my_bot_token",
    	"messageId": 789,
    	"fields": b24.Params{
    		"message":  "Updated text",
    		"keyboard": "N",
    	},
    })
    if err != nil {
    	return fmt.Errorf("imbot.v2.Chat.Message.update: %w", err)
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
        "messageId": 789,
        "fields": {"message": "Updated text", "keyboard": "N"}
    });
    let result: Value = client.call_json("imbot.v2.Chat.Message.update", &params).await?;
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
[`boolean`](../../../../data-types.md) | `true` if the update was successful ||
|| **time**
[`time`](../../../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "MESSAGE_ACCESS_DENIED",
    "error_description": "MESSAGE_ACCESS_DENIED"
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
|| `MESSAGE_NOT_FOUND` | MESSAGE_NOT_FOUND | The message was not found ||
|| `MESSAGE_ACCESS_DENIED` | MESSAGE_ACCESS_DENIED | The message cannot be updated: it belongs to another user or is a forwarded, system, or deleted message ||
|| `ACCESS_DENIED` | ACCESS_DENIED | The bot is not a participant in the private chat that contains this message ||
|| `PARAM_ATTACH_ERROR` | PARAM_ATTACH_ERROR | The attachment exceeds 60,000 characters ||
|| `PARAM_KEYBOARD_ERROR` | PARAM_KEYBOARD_ERROR | The keyboard is too large: reduce the number of buttons or shorten their labels ||
|#

{% include [System Errors](../../../../../_includes/system-errors.md) %}

## Continue Learning

- [API Change Log for imbot.v2](../../change-log.md)
- [{#T}](./chat-message-send.md)
- [{#T}](./chat-message-delete.md)
- [{#T}](./message-formatting.md)
- [{#T}](./attachments/index.md)
- [{#T}](./message-keyboards.md)
- [{#T}](./index.md)
- [{#T}](../../migration.md)