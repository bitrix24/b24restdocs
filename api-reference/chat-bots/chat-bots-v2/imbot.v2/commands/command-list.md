# Get a List of Commands imbot.v2.Command.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Who can execute the method: owner of the registered bot

The `imbot.v2.Command.list` method returns a list of the bot's commands, including hidden and common ones. The list starts with the built-in messenger commands, for example, `/me`.

To update or delete a command, you need its ID. When registering a command, retain the ID from the response of the [imbot.v2.Command.register](./command-register.md) method.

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
|#

## Code Examples

{% include [Note on examples](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"botToken":"my_bot_token"}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.Command.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.Command.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CommandListResult = {
      commands: {
        id: number | string
        botId: number
        command: string
        category: string
        common: 'Y' | 'N'
        context: string
        title: string
        params: string
        extranet: 'Y' | 'N'
      }[]
    }

    try {
      const response = await $b24.actions.v2.call.make<CommandListResult>({
        method: 'imbot.v2.Command.list',
        params: {
          botId: 456,
          botToken: 'my_bot_token',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Commands:', result.commands.map((item) => item.command))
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
      async function listCommands() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imbot.v2.Command.list',
            params: {
              botId: 456,
              botToken: 'my_bot_token',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Commands:', result.commands.map((item) => item.command))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listCommands)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.command.list(
            bot_id=456,
            bot_token="my_bot_token",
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
                'imbot.v2.Command.list',
                [
                    'botId' => 456,
                    'botToken' => 'my_bot_token',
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
        'imbot.v2.Command.list',
        {
            botId: 456,
            botToken: 'my_bot_token',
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
        'imbot.v2.Command.list',
        [
            'botId' => 456,
            'botToken' => 'my_bot_token',
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: '. $result['error_description'];
    } else {
        print_r($result['result']['commands']);
    }
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "imbot.v2.Command.list", b24.Params{
    	"botId":    456,
    	"botToken": "my_bot_token",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("imbot.v2.Command.list: %w", err)
    }

    // The method wraps the response in an object with the "commands" key.
    raw, ok := b24.Unwrap(res.Result, "commands")
    if !ok {
    	return fmt.Errorf("no commands key in the response")
    }

    var items []struct {
    	ID       any    `json:"id"` // a string for built-in commands, for example, "def0"
    	BotID    b24.ID `json:"botId"`
    	Command  string `json:"command"`
    	Category string `json:"category"`
    	Common   string `json:"common"`
    	Context  string `json:"context"`
    	Title    string `json:"title"`
    	Params   string `json:"params"`
    	Extranet string `json:"extranet"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Command)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"botId": 456, "botToken": std::env::var("B24_BOT_TOKEN")?});
    let result: Value = client.call_json("imbot.v2.Command.list", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "commands": [
            {
                "id": "def0",
                "botId": 0,
                "command": "/me",
                "category": "Instant Messenger",
                "common": "Y",
                "context": "",
                "title": "Applies italic style",
                "params": "text",
                "extranet": "Y"
            },
            {
                "id": 42,
                "botId": 456,
                "command": "/help",
                "category": "Support Bot",
                "common": "N",
                "context": "",
                "title": "Show Help",
                "params": "query",
                "extranet": "N"
            }
        ]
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
|| **result.commands**
[`Command[]`](../../entities.md#command-list) | Array of built-in commands and bot commands [(detailed description)](#command-object) ||
|| **time**
[`time`](../../../../data-types.md#time) | Information about the request execution time ||
|#

### Fields of the Command Object {#command-object}

The set of fields differs from the response of the [imbot.v2.Command.register](./command-register.md) and [imbot.v2.Command.update](./command-update.md) methods: `common` and `extranet` arrive as the strings `Y` and `N`, and there is no `hidden` field, so you cannot tell whether a command is hidden.

#| 
|| **Name**
`type` | **Description** ||
|| **id**
[```integer|string```](../../../../data-types.md) | Command ID. A string for built-in commands, for example, `def0` ||
|| **botId**
[`integer`](../../../../data-types.md) | Bot ID. `0` for built-in commands ||
|| **command**
[`string`](../../../../data-types.md) | Command name with a slash, for example, `/help` ||
|| **category**
[`string`](../../../../data-types.md) | Bot name. For built-in commands, the section name, for example, `Instant Messenger` ||
|| **common**
[`string`](../../../../data-types.md) | The command is available in all chats: `Y` or `N` ||
|| **context**
[`string`](../../../../data-types.md) | Command context, for example, `chat` for the built-in command `/rename`. An empty string for bot commands ||
|| **title**
[`string`](../../../../data-types.md) | Command title in the Bitrix24 language. If there is no translation into this language, another available translation is returned ||
|| **params**
[`string`](../../../../data-types.md) | Description of the command parameters in the same language as `title` ||
|| **extranet**
[`string`](../../../../data-types.md) | The command is available to extranet users: `Y` or `N` ||
|#

For the full description of all object fields, see the [Objects and Fields](../../entities.md) page.

## Error Handling

HTTP Status: **400**

```json
{
    "error": "BOT_NOT_FOUND",
    "error_description": "Bot not found"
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
|#

{% include [System Errors](../../../../../_includes/system-errors.md) %}

## Continue Learning

- [API Change Log for imbot.v2](../../change-log.md)
- [Commands imbot.v2](./index.md)
- [{#T}](./command-register.md)
- [{#T}](./command-update.md)
- [{#T}](./command-unregister.md)
- [{#T}](./command-answer.md)