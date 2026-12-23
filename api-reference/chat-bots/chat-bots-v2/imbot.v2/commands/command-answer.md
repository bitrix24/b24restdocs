# Responding to the imbot.v2.Command.answer Command

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Who can execute the method: owner of the registered bot

The `imbot.v2.Command.answer` method sends the bot's response to a slash command call.

The bot can respond in the chat from which the command originated, even if the bot is not a participant in that chat. Access is temporarily granted based on the command token — `messageId` + `commandId`. If the bot is not a participant in the chat, the message is sent as a system message indicating the bot's name.

## Method Parameters

{% include [Note on required parameters](../../../../../_includes/required.md) %}

#| 
|| **Name**
`Type` | **Description** ||
|| **botId*** 
[`integer`](../../../../data-types.md) | Bot ID ||
|| **botToken** 
[`string`](../../../../data-types.md) | Unique authorization token for the bot. Required for webhook authorization, not needed for OAuth.

Pass the same botToken that was specified during the chat bot registration ||
|| **commandId*** 
[`integer`](../../../../data-types.md) | Command ID ||
|| **messageId*** 
[`integer`](../../../../data-types.md) | Message ID with the command ||
|| **dialogId*** 
[`string`](../../../../data-types.md) | Dialog ID. For group chats — `chat{chatId}`, for personal chats — `{userId}` ||
|| **fields** 
[`object`](../../../../data-types.md) | Fields of the response message. The structure of the object is described [below](#fields) ||
|#

### Parameter fields {#fields}

#| 
|| **Name**
`Type` | **Description** ||
|| **message** 
[`string`](../../../../data-types.md) | Response text. Maximum length — 20,000 characters ||
|| **attach** 
[`object`](../../../../data-types.md) \| [`array`](../../../../data-types.md) | An attachment: an object with the `BLOCKS` array or a plain array of blocks. More details: [How to use attachments](../messages/attachments/index.md) ||
|| **keyboard** 
[`array`](../../../../data-types.md) | Keyboard. More details: [Working with keyboards](../messages/message-keyboards.md) ||
|| **system** 
[`boolean`](../../../../data-types.md) | System message. Allowed values: `true`, `false`. Default is `false` ||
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

- JS

    ```js
    try {
      const response = await $b24.callMethod('imbot.v2.Command.answer', {
        botId: 456,
        commandId: 42,
        messageId: 789,
        dialogId: 'chat5',
        fields: { message: 'Here is the help text...' },
      });

      const { result } = response.getData();
      console.log('result:', result);
    } catch (error) {
      console.error('Error:', error);
    }
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.command.answer(
            bot_id=456,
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
            'commandId' => 42,
            'messageId' => 789,
            'dialogId' => 'chat5',
            'fields' => ['message' => 'Here is the help text...'],
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: ' . $result['error_description'];
    } else {
        echo 'Answer sent';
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
        "date_start": "2024-10-11T10:00:00+02:00",
        "date_finish": "2024-10-11T10:00:00+02:00"
    }
}
```

## Returned Data

#| 
|| **Name**
`Type` | **Description** ||
|| **result** 
[`object`](../../../../data-types.md) | Result of the operation ||
|| **result.result** 
[`boolean`](../../../../data-types.md) | `true` if the response was successfully sent ||
|| **time** 
[`time`](../../../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error": "COMMAND_ANSWER_FAILED",
    "error_description": "Command answer failed"
}
```

{% include notitle [Error Handling](../../../../../_includes/error-info.md) %}

### Possible Error Codes

#| 
|| **Code** | **Description** | **Value** ||
|| `BOT_TOKEN_NOT_SPECIFIED` | Bot token is not specified | `botToken` is not provided. Required for webhook authorization ||
|| `BOT_ID_REQUIRED` | Bot ID is required | `botId` is not provided ||
|| `BOT_NOT_FOUND` | Bot not found | Bot not found ||
|| `BOT_OWNERSHIP_ERROR` | Bot is registered by another application | Bot is registered by another application ||
|| `COMMAND_ANSWER_FAILED` | Command answer failed | Error sending response ||
|#

{% include [System Errors](../../../../../_includes/system-errors.md) %}

## Continue Learning

- [API imbot.v2 Change Log](../../change-log.md)
- [{#T}](./command-register.md)
- [{#T}](../messages/chat-message-send.md)
- [{#T}](../events/event-get.md)