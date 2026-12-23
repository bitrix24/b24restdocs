# Register the Team imbot.v2.Command.register

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Who can execute the method: owner of the registered bot

The method `imbot.v2.Command.register` registers a bot slash command.

The method is idempotent: a repeated call with the same `command` for the same bot from the same application returns the existing command without updating the data. To update, use [imbot.v2.Command.update](./command-update.md).

{% note warning "" %}

The method call format has changed: command parameters are now passed in the `fields` object. The old flat format will be supported until 30.09.2026. For more details, see [API imbot.v2 Change Log](../../change-log.md#command-register-fields).

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../../../_includes/required.md) %}

#|
|| **Name**
`Type` | **Description** ||
|| **botId***
[`integer`](../../../../data-types.md) | Bot ID ||
|| **botToken**
[`string`](../../../../data-types.md) | Unique authorization token for the bot. Required for webhook authorization, not needed for OAuth.

Pass the same `botToken` that was specified during the chat bot registration ||
|| **fields***
[`object`](../../../../data-types.md) | Object with command parameters [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`Type` | **Description** ||
|| **command***
[`string`](../../../../data-types.md) | Command without the `/` symbol. For example: `help` ||
|| **title**
[`object`](../../../../data-types.md) | Title of the command in different languages. An object `{langCode: text}`, where `langCode` is the two-letter language code in lowercase: `en`, `de`, etc.

Displayed in the list of available commands. Required for visible commands `hidden: false`. For hidden commands `hidden: true`, it can be omitted ||
|| **params**
[`object`](../../../../data-types.md) | Description of command parameters in different languages. An object `{langCode: text}`, similar to `title`. Displayed as a hint next to the command ||
|| **common**
[`boolean`](../../../../data-types.md) | Common command. Acceptable values: `true`, `false`. Default is `false`. For more details, see [Common and Local Commands](#common-types) ||
|| **hidden**
[`boolean`](../../../../data-types.md) | Hidden command. Acceptable values: `true`, `false`. Default is `false` ||
|| **extranetSupport**
[`boolean`](../../../../data-types.md) | Extranet support. Acceptable values: `true`, `false`. Default is `false` ||
|#

> Boolean parameters accept `true` and `false`. If the client does not support JSON boolean, strings `"Y"` and `"N"` can be passed.

## Common and Local Commands {#common-types}

The `common` parameter defines where the command is available:

- `common: true` — common command, available in any chat
- `common: false` — local command, available only in a personal dialogue with the bot and in chats where the bot is a participant

Typical use-cases:

- Common commands are suitable for global actions, such as searching or help without the bot needing to be present in the chat.
- Local commands are suitable for actions tied to a specific bot and the context of its chat.

The event for invoking the command: [ONIMBOTV2COMMANDADD](../events/events.md#onimbotv2commandadd).

## Code Examples

{% include [Examples Note](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"botToken":"my_bot_token","fields":{"command":"help","title":{"en":"Show help","de":"Hilfe anzeigen"},"params":{"en":"query","de":"Anfrage"}}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.Command.register
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"fields":{"command":"help","title":{"en":"Show help","de":"Hilfe anzeigen"},"params":{"en":"query","de":"Anfrage"}},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.Command.register
    ```

- JS

    ```js
    try {
      const response = await $b24.callMethod('imbot.v2.Command.register', {
        botId: 456,
        fields: {
          command: 'help',
          title: { en: 'Show help', de: 'Hilfe anzeigen' },
          params: { en: 'query', de: 'Anfrage' },
        },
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
        bitrix_response = client.imbot.v2.command.register(
            bot_id=456,
            fields={
                "command": "help",
                "title": {
                    "en": "Show help",
                    "ru": "Show help",
                },
                "params": {
                    "en": "query",
                    "ru": "exactly",
                },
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
                'imbot.v2.Command.register',
                [
                    'botId' => 456,
                    'fields' => [
                        'command' => 'help',
                        'title' => ['en' => 'Show help', 'de' => 'Hilfe anzeigen'],
                        'params' => ['en' => 'query', 'de' => 'Anfrage'],
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'result: '. print_r($result, true);
    } catch (Throwable $exception) {
        error_log($exception->getMessage());
        echo 'Error: '. $exception->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'imbot.v2.Command.register',
        {
            botId: 456,
            fields: {
                command: 'help',
                title: { en: 'Show help', de: 'Hilfe anzeigen' },
                params: { en: 'query', de: 'Anfrage' },
            },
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
        'imbot.v2.Command.register',
        [
            'botId' => 456,
            'fields' => [
                'command' => 'help',
                'title' => ['en' => 'Show help', 'de' => 'Hilfe anzeigen'],
                'params' => ['en' => 'query', 'de' => 'Anfrage'],
            ],
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: '. $result['error_description'];
    } else {
        echo 'Command ID: '. $result['result']['command']['id'];
    }
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "imbot.v2.Command.register", b24.Params{
    	"botId":    456,
    	"botToken": "my_bot_token",
    	"fields": b24.Params{
    		"command": "help",
    		"title": b24.Params{
    			"en": "Show help",
    		},
    		"params": b24.Params{
    			"en": "query",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("imbot.v2.Command.register: %w", err)
    }

    // The method wraps the response in an object with the "command" key.
    raw, ok := b24.Unwrap(res.Result, "command")
    if !ok {
    	return fmt.Errorf("no command key in the response")
    }

    var item struct {
    	ID              b24.ID `json:"id"`
    	BotID           b24.ID `json:"botId"`
    	Command         string `json:"command"`
    	Common          bool   `json:"common"`
    	Hidden          bool   `json:"hidden"`
    	ExtranetSupport bool   `json:"extranetSupport"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.BotID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "botId": 456,
        "botToken": std::env::var("B24_BOT_TOKEN")?,
        "fields": {
            "command": "help",
            "title": {"en": "Show help", "de": "Hilfe anzeigen"},
            "params": {"en": "query", "de": "Anfrage"}
        }
    });
    let result: Value = client.call_json("imbot.v2.Command.register", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "command": {
            "id": 42,
            "botId": 456,
            "command": "/help",
            "common": false,
            "hidden": false,
            "extranetSupport": false
        }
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
|| **result.command**
[`Command`](../../entities.md#command) | Object of the registered command [(detailed description)](#command-object) ||
|| **time**
[`time`](../../../../data-types.md#time) | Information about the request execution time ||
|#

### Fields of the Command Object {#command-object}

#|
|| **Field**
`Type` | **Description** ||
|| **id**
[`integer`](../../../../data-types.md) | Identifier of the command ||
|| **botId**
[`integer`](../../../../data-types.md) | Identifier of the bot ||
|| **command**
[`string`](../../../../data-types.md) | Text of the command ||
|| **common**
[`boolean`](../../../../data-types.md) | Command available in all chats ||
|| **hidden**
[`boolean`](../../../../data-types.md) | Command hidden from the command list ||
|| **extranetSupport**
[`boolean`](../../../../data-types.md) | Command available to extranet users ||
|#

Complete description of all object fields can be found on the [Objects and Fields](../../entities.md) page.

## Error Handling

HTTP status: **400**, **403**

```json
{
    "error": "COMMAND_REQUIRED",
    "error_description": "Command is required"
}
```

{% include notitle [Error Handling](../../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `BOT_TOKEN_NOT_SPECIFIED` | Bot token is not specified | `botToken` is not specified. Required for webhook authorization ||
|| `BOT_ID_REQUIRED` | Bot ID is required | `botId` is not specified ||
|| `BOT_NOT_FOUND` | Bot not found | Bot not found ||
|| `BOT_OWNERSHIP_ERROR` | Bot is registered by another application | Bot registered by another application ||
|| `COMMAND_NAME_INVALID` | Command name is invalid | Command name must be a string ||
|| `COMMAND_REQUIRED` | Command is required | Command (`fields.command`) is not specified ||
|| `COMMAND_TITLE_REQUIRED` | Command title is required | `fields.title` is not specified for visible command `fields.hidden: false` ||
|| `COMMAND_REGISTER_FAILED` | Command registration failed | Error registering command ||
|#

{% include [System Errors](../../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./command-update.md)
- [{#T}](./command-list.md)
- [{#T}](./command-unregister.md)
- [{#T}](./command-answer.md)
- [API imbot.v2 Change Log](../../change-log.md#command-register-fields) — the method call format has changed, the old format is supported until 2026-09