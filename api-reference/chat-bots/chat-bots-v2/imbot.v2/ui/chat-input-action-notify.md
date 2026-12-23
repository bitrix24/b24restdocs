# Send the bot action indicator imbot.v2.Chat.InputAction.notify

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Who can execute the method: owner of the registered bot

The `imbot.v2.Chat.InputAction.notify` method shows the bot's action indicator in the chat, for example, "Support Bot is thinking...". Participants see it below the messages, above the input field. When the bot sends a message, the indicator disappears.

To change the text or keep the indicator visible longer, call the method again.

The method replaces the deprecated [imbot.chat.sendTyping](../../../outdated/chats/imbot-chat-send-typing.md).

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
|| **dialogId***
[`string`](../../../../data-types.md) | Dialog ID. For group chats — `chat{chatId}`, for personal chats — the user ID as a string, for example, `"27"`. More details: [Format of dialogId](../../index.md#dialog-id) ||
|| **statusMessageCode**
[`string`](../../../../data-types.md) | Action status code [(available codes)](#status-codes). If the code is not specified or is not in the list, the indicator shows the bot's name and the words "is typing" ||
|| **duration**
[`integer`](../../../../data-types.md) | How many seconds to show the indicator, from 1 to 600. If not specified — about 25 seconds. The method replaces an out-of-range number with 1 or 600 without an error ||
|#

### Available statusMessageCode {#status-codes}

The indicator text starts with the bot's name, for example, "Support Bot is looking up some info...".

#|
|| **Code** | **Text After the Bot's Name** ||
|| `IMBOT_AGENT_ACTION_THINKING` | is thinking... ||
|| `IMBOT_AGENT_ACTION_SEARCHING` | is looking up some info... ||
|| `IMBOT_AGENT_ACTION_GENERATING` | is coming up with a reply... ||
|| `IMBOT_AGENT_ACTION_ANALYZING` | is analyzing the request... ||
|| `IMBOT_AGENT_ACTION_PROCESSING` | is processing data... ||
|| `IMBOT_AGENT_ACTION_TRANSLATING` | is translating... ||
|| `IMBOT_AGENT_ACTION_CONNECTING` | is connecting to service... ||
|| `IMBOT_AGENT_ACTION_CHECKING` | is verifying data... ||
|| `IMBOT_AGENT_ACTION_CALCULATING` | is calculating... ||
|| `IMBOT_AGENT_ACTION_READING_DOCS` | is perusing documentation... ||
|| `IMBOT_AGENT_ACTION_COMPOSING` | is composing a reply... ||
|#

## Code Examples

{% include [Note on examples](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"botToken":"my_bot_token","dialogId":"chat5","statusMessageCode":"IMBOT_AGENT_ACTION_THINKING","duration":30}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.Chat.InputAction.notify
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"dialogId":"chat5","statusMessageCode":"IMBOT_AGENT_ACTION_THINKING","duration":30,"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.Chat.InputAction.notify
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type InputActionNotifyResult = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v2.call.make<InputActionNotifyResult>({
        method: 'imbot.v2.Chat.InputAction.notify',
        params: {
          botId: 456,
          botToken: 'my_bot_token',
          dialogId: 'chat5',
          statusMessageCode: 'IMBOT_AGENT_ACTION_THINKING',
          duration: 30,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Action sent:', result.result)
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
      async function notifyInputAction() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imbot.v2.Chat.InputAction.notify',
            params: {
              botId: 456,
              botToken: 'my_bot_token',
              dialogId: 'chat5',
              statusMessageCode: 'IMBOT_AGENT_ACTION_THINKING',
              duration: 30,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Action sent:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', notifyInputAction)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.chat.input_action.notify(
            bot_id=456,
            bot_token="my_bot_token",
            dialog_id="chat5",
            status_message_code="IMBOT_AGENT_ACTION_THINKING",
            duration=30,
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
                'imbot.v2.Chat.InputAction.notify',
                [
                    'botId' => 456,
                    'botToken' => 'my_bot_token',
                    'dialogId' => 'chat5',
                    'statusMessageCode' => 'IMBOT_AGENT_ACTION_THINKING',
                    'duration' => 30,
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
        'imbot.v2.Chat.InputAction.notify',
        {
            botId: 456,
            botToken: 'my_bot_token',
            dialogId: 'chat5',
            statusMessageCode: 'IMBOT_AGENT_ACTION_THINKING',
            duration: 30,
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
        'imbot.v2.Chat.InputAction.notify',
        [
            'botId' => 456,
            'botToken' => 'my_bot_token',
            'dialogId' => 'chat5',
            'statusMessageCode' => 'IMBOT_AGENT_ACTION_THINKING',
            'duration' => 30,
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: ' . $result['error_description'];
    } else {
        echo 'Action sent';
    }
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "imbot.v2.Chat.InputAction.notify", b24.Params{
    	"botId":             456,
    	"botToken":          "my_bot_token",
    	"dialogId":          "chat5",
    	"statusMessageCode": "IMBOT_AGENT_ACTION_THINKING",
    	"duration":          30,
    })
    if err != nil {
    	return fmt.Errorf("imbot.v2.Chat.InputAction.notify: %w", err)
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
        "dialogId": "chat5",
        "statusMessageCode": "IMBOT_AGENT_ACTION_THINKING",
        "duration": 30
    });
    let result: Value = client.call_json("imbot.v2.Chat.InputAction.notify", &params).await?;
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
[`boolean`](../../../../data-types.md) | `true` if the call is successful ||
|| **time**
[`time`](../../../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "ACCESS_DENIED"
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
|| `100` | `Could not find value for parameter {chatId}` | `dialogId` is not specified, or a number was passed instead of a string ||
|| `CHAT_NOT_FOUND` | CHAT_NOT_FOUND | The chat with the specified `dialogId` was not found ||
|| `ACCESS_DENIED` | ACCESS_DENIED | The chat is private, and the bot is not a participant ||
|#

{% include [System Errors](../../../../../_includes/system-errors.md) %}

## Continue Learning

- [API imbot.v2 Change Log](../../change-log.md)
- [{#T}](./index.md)
- [{#T}](./chat-text-field-enabled.md)
- [{#T}](../messages/chat-message-send.md)
- [{#T}](../../migration.md)