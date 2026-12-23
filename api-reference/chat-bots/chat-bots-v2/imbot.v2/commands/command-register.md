# Register a Command imbot.v2.Command.register

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Who can execute the method: owner of the registered bot

The `imbot.v2.Command.register` method registers a slash command of the bot. It replaces the deprecated [imbot.command.register](../../../outdated/commands/imbot-command-register.md) method.

If the bot already has a command with this name, the method returns the command unchanged. To change the command, use [imbot.v2.Command.update](./command-update.md).

{% note warning "" %}

Pass the command parameters in the `fields` object. The method still accepts the old flat format, where the parameters are placed next to `botId`, but its support period ended on 30.09.2026. For more details, see [API imbot.v2 Change Log](../../change-log.md#command-register-fields).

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
|| **fields***
[`object`](../../../../data-types.md) | Object with command parameters [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **command***
[`string`](../../../../data-types.md) | Command name without the `/` symbol, for example, `help`. Up to 255 characters, without spaces ||
|| **title**
[`object`](../../../../data-types.md) | Title of the command in different languages, up to 255 characters. The method does not store a longer title, although it does not return an error. An object `{langCode: text}`, where `langCode` is the two-letter language code in lowercase: `en`, `de`, etc.

Displayed in the list of available commands. Required for visible commands `hidden: false`. For hidden commands `hidden: true`, it can be omitted ||
|| **params**
[`object`](../../../../data-types.md) | Description of the command parameters — what to enter after the command name, for example, `query` for `/help`. Displayed as a hint next to the command. Up to 255 characters: if the description is longer, the method stores neither the description nor the title in this language and does not return an error.

An object `{langCode: text}` with the same languages as in `title`: the method does not store descriptions in other languages ||
|| **common**
[`boolean`](../../../../data-types.md) | Common command. Acceptable values: `true`, `false`. Default is `false`. For more details, see [Common and Local Commands](#common-types) ||
|| **hidden**
[`boolean`](../../../../data-types.md) | Hidden command. It is not in the list of available commands, but the user can type it in the chat or call it with a button. Acceptable values: `true`, `false`. Default is `false` ||
|| **extranetSupport**
[`boolean`](../../../../data-types.md) | The command is available to extranet users. Acceptable values: `true`, `false`. Default is `false` ||
|#

> Boolean parameters accept `true` and `false`. If the client does not support JSON boolean, strings `"Y"` and `"N"` can be passed.

## Common and Local Commands {#common-types}

The `common` parameter defines where the command is available:

- `common: true` — a common command, also available in chats without the bot. Suitable, for example, for search or help
- `common: false` — a local command, available only in a personal chat with the bot and in chats where the bot is a participant. Suitable for actions related to the bot itself and its chat

When the user calls the command, the bot receives the [ONIMBOTV2COMMANDADD](../events/events.md#onimbotv2commandadd) event. You can respond to the call with the [imbot.v2.Command.answer](./command-answer.md) method.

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

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CommandRegisterResult = {
      command: {
        id: number
        botId: number
        command: string
        common: boolean
        hidden: boolean
        extranetSupport: boolean
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<CommandRegisterResult>({
        method: 'imbot.v2.Command.register',
        params: {
          botId: 456,
          botToken: 'my_bot_token',
          fields: {
            command: 'help',
            title: { en: 'Show help', de: 'Hilfe anzeigen' },
            params: { en: 'query', de: 'Anfrage' },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Command ID:', result.command.id)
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
      async function registerCommand() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imbot.v2.Command.register',
            params: {
              botId: 456,
              botToken: 'my_bot_token',
              fields: {
                command: 'help',
                title: { en: 'Show help', de: 'Hilfe anzeigen' },
                params: { en: 'query', de: 'Anfrage' },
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
          console.info('Command ID:', result.command.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', registerCommand)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.command.register(
            bot_id=456,
            bot_token="my_bot_token",
            fields={
                "command": "help",
                "title": {
                    "en": "Show help",
                    "de": "Hilfe anzeigen",
                },
                "params": {
                    "en": "query",
                    "de": "Anfrage",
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
                    'botToken' => 'my_bot_token',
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
            botToken: 'my_bot_token',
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
            'botToken' => 'my_bot_token',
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
    			"de": "Hilfe anzeigen",
    		},
    		"params": b24.Params{
    			"en": "query",
    			"de": "Anfrage",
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
|| **result.command**
[`Command`](../../entities.md#command) | Object of the registered command [(detailed description)](#command-object) ||
|| **time**
[`time`](../../../../data-types.md#time) | Information about the request execution time ||
|#

### Fields of the Command Object {#command-object}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../../../data-types.md) | Command ID. Retain it: you will need it to update or delete the command ||
|| **botId**
[`integer`](../../../../data-types.md) | Bot ID ||
|| **command**
[`string`](../../../../data-types.md) | Command name with a slash. For example, if you pass `help`, the method returns `/help` ||
|| **common**
[`boolean`](../../../../data-types.md) | Command available in all chats ||
|| **hidden**
[`boolean`](../../../../data-types.md) | The command is hidden from the command list. If `true` is returned but you did not hide the command, check the length of `title` and `params`: if no title is stored, the command becomes hidden ||
|| **extranetSupport**
[`boolean`](../../../../data-types.md) | Command available to extranet users ||
|#

For the full description of all object fields, see the [Objects and Fields](../../entities.md) page.

## Error Handling

HTTP status: **400**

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
|| `BOT_TOKEN_NOT_SPECIFIED` | Bot token not specified (botToken is required for webhook auth) | `botToken` is not specified. Required for webhook authorization ||
|| `BOT_ID_REQUIRED` | botId is required | `botId` is not specified ||
|| `BOT_NOT_FOUND` | Bot not found | Bot not found ||
|| `BOT_OWNERSHIP_ERROR` | Bot was installed by another rest application | The bot was registered by another application or with a different `botToken` ||
|| `100` | `Invalid value {abc} to match with parameter {fields}. Should be value of type array.` | The value passed in `fields` is not an object ||
|| `COMMAND_REQUIRED` | Command is required | The command name `fields.command` is not specified ||
|| `COMMAND_NAME_INVALID` | Command name must be a string | The command name is not a string ||
|| `COMMAND_TITLE_REQUIRED` | Title is required for visible commands | For a visible command (`fields.hidden: false`), `fields.title` is not specified or is not an object ||
|| `COMMAND_REGISTER_FAILED` | Command registration failed | The command name contains a space or is longer than 255 characters ||
|#

{% include [System Errors](../../../../../_includes/system-errors.md) %}

## Continue Learning

- [API imbot.v2 Change Log](../../change-log.md)
- [Commands imbot.v2](./index.md)
- [{#T}](./command-update.md)
- [{#T}](./command-list.md)
- [{#T}](./command-unregister.md)
- [{#T}](./command-answer.md)