# Update a Command imbot.v2.Command.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Who can execute the method: owner of the registered bot

The `imbot.v2.Command.update` method updates a slash command of the bot. It replaces the deprecated [imbot.command.update](../../../outdated/commands/imbot-command-update.md) method.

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
[`integer`](../../../../data-types.md) | Command ID. Returned by the [imbot.v2.Command.register](./command-register.md) method in the `result.command.id` field ||
|| **fields***
[`object`](../../../../data-types.md) | Command fields to update [(detailed description)](#fields). Fields that are not in the request do not change ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **command**
[`string`](../../../../data-types.md) | New command name without the `/` symbol. The method does not store a name that contains a space or is longer than 255 characters, although it does not return an error: check the `command` field in the response. With such a name, `common`, `hidden`, and `extranetSupport` are not stored either.

Buttons that call the command by its previous name stop working ||
|| **title**
[`object`](../../../../data-types.md) | Title of the command in different languages, up to 255 characters. An object `{langCode: text}`, where `langCode` is the two-letter language code in lowercase. The result depends on the value of `text`:

- a string — the method adds or updates the translation
- `null` — deletes the translation
- an empty string — stores an empty title
- a string longer than 255 characters — deletes the previous translation, does not store the new one, and does not return an error

Translations into languages that are not in the object do not change.

Example: `{"de": "Neu", "en": null}` will update `de` and remove `en` ||
|| **params**
[`object`](../../../../data-types.md) | Description of the parameters in different languages. It changes only together with the title: specify the same languages in `title`. An empty string deletes the description.

Up to 255 characters: if the description is longer, the method deletes both the description and the title in this language and does not return an error ||
|| **common**
[`boolean`](../../../../data-types.md) | Common command. Allowed values: `true`, `false`. For more details, see [Common and Local Commands](./command-register.md#common-types) ||
|| **hidden**
[`boolean`](../../../../data-types.md) | Hidden command. Allowed values: `true`, `false`. A command without a `title` stays hidden even with `false` ||
|| **extranetSupport**
[`boolean`](../../../../data-types.md) | The command is available to extranet users. Allowed values: `true`, `false` ||
|#

> Boolean parameters accept `true` and `false`. If the client does not support JSON boolean, strings `"Y"` and `"N"` can be passed.

## Code Examples

{% include [Note on examples](../../../../../_includes/examples.md) %}

### Example 1. Updating Translations

Update the title in `de` and `en`. Translations in other languages, if any, will remain unchanged.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"botToken":"my_bot_token","commandId":42,"fields":{"title":{"en":"Updated help","de":"Aktualisierte Hilfe"}}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.Command.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"commandId":42,"fields":{"title":{"en":"Updated help","de":"Aktualisierte Hilfe"}},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.Command.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CommandUpdateResult = {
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
      const response = await $b24.actions.v2.call.make<CommandUpdateResult>({
        method: 'imbot.v2.Command.update',
        params: {
          botId: 456,
          botToken: 'my_bot_token',
          commandId: 42,
          fields: {
            title: {
              en: 'Updated help',
              de: 'Aktualisierte Hilfe',
            },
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
      async function updateCommand() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imbot.v2.Command.update',
            params: {
              botId: 456,
              botToken: 'my_bot_token',
              commandId: 42,
              fields: {
                title: {
                  en: 'Updated help',
                  de: 'Aktualisierte Hilfe',
                },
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

      document.addEventListener('DOMContentLoaded', updateCommand)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.command.update(
            bot_id=456,
            bot_token="my_bot_token",
            command_id=42,
            fields={
                "title": {
                    "en": "Updated help",
                    "de": "Aktualisierte Hilfe",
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
                'imbot.v2.Command.update',
                [
                    'botId' => 456,
                    'botToken' => 'my_bot_token',
                    'commandId' => 42,
                    'fields' => [
                        'title' => [
                            'en' => 'Updated help',
                            'de' => 'Aktualisierte Hilfe',
                        ],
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
        'imbot.v2.Command.update',
        {
            botId: 456,
            botToken: 'my_bot_token',
            commandId: 42,
            fields: {
                title: {
                    en: 'Updated help',
                    de: 'Aktualisierte Hilfe',
                },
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
        'imbot.v2.Command.update',
        [
            'botId' => 456,
            'botToken' => 'my_bot_token',
            'commandId' => 42,
            'fields' => [
                'title' => [
                    'en' => 'Updated help',
                    'de' => 'Aktualisierte Hilfe',
                ],
            ],
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: '. $result['error_description'];
    } else {
        echo 'result: '. print_r($result['result'], true);
    }
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "imbot.v2.Command.update", b24.Params{
    	"botId":     456,
    	"botToken":  "my_bot_token",
    	"commandId": 42,
    	"fields": b24.Params{
    		"title": b24.Params{
    			"en": "Updated help",
    			"de": "Aktualisierte Hilfe",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("imbot.v2.Command.update: %w", err)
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
        "commandId": 42,
        "fields": {
            "title": {"en": "Updated help", "de": "Aktualisierte Hilfe"}
        }
    });
    let result: Value = client.call_json("imbot.v2.Command.update", &params).await?;
    ```

{% endlist %}

### Example 2. Deleting a Translation

Update `de` and delete `en`. To delete a translation, pass `null` instead of the text. This does not work via BX24.js and PHP CRest: they do not pass `null`, and the translation remains.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"botToken":"my_bot_token","commandId":42,"fields":{"title":{"de":"Hilfe","en":null}}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.Command.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"botId":456,"commandId":42,"fields":{"title":{"de":"Hilfe","en":null}},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.Command.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CommandUpdateResult = {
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
      const response = await $b24.actions.v2.call.make<CommandUpdateResult>({
        method: 'imbot.v2.Command.update',
        params: {
          botId: 456,
          botToken: 'my_bot_token',
          commandId: 42,
          fields: {
            title: {
              de: 'Hilfe',
              en: null,
            },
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
      async function deleteTranslation() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imbot.v2.Command.update',
            params: {
              botId: 456,
              botToken: 'my_bot_token',
              commandId: 42,
              fields: {
                title: {
                  de: 'Hilfe',
                  en: null,
                },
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

      document.addEventListener('DOMContentLoaded', deleteTranslation)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.command.update(
            bot_id=456,
            bot_token="my_bot_token",
            command_id=42,
            fields={
                "title": {
                    "de": "Hilfe",
                    "en": None,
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
                'imbot.v2.Command.update',
                [
                    'botId' => 456,
                    'botToken' => 'my_bot_token',
                    'commandId' => 42,
                    'fields' => [
                        'title' => [
                            'de' => 'Hilfe',
                            'en' => null,
                        ],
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

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "imbot.v2.Command.update", b24.Params{
    	"botId":     456,
    	"botToken":  "my_bot_token",
    	"commandId": 42,
    	"fields": b24.Params{
    		"title": b24.Params{
    			"de": "Hilfe",
    			"en": nil,
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("imbot.v2.Command.update: %w", err)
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
        "commandId": 42,
        "fields": {"title": {"de": "Hilfe", "en": null}}
    });
    let result: Value = client.call_json("imbot.v2.Command.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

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
[`Command`](../../entities.md#command) | Object of the updated command [(detailed description)](#command-object). The title and the parameter description are not included in the response ||
|| **time**
[`time`](../../../../data-types.md#time) | Information about the request execution time ||
|#

### Fields of the Command Object {#command-object}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../../../data-types.md) | Command ID ||
|| **botId**
[`integer`](../../../../data-types.md) | Bot ID ||
|| **command**
[`string`](../../../../data-types.md) | Command name with a slash, for example, `/help` ||
|| **common**
[`boolean`](../../../../data-types.md) | Command available in all chats ||
|| **hidden**
[`boolean`](../../../../data-types.md) | Command hidden from the command list ||
|| **extranetSupport**
[`boolean`](../../../../data-types.md) | Command available to extranet users ||
|#

For the full description of all object fields, see the [Objects and Fields](../../entities.md) page.

## Error Handling

HTTP Status: **400**

```json
{
    "error": "COMMAND_NOT_FOUND",
    "error_description": "Command not found"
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
|| `100` | `Could not find value for parameter {commandId}` | `commandId` is not specified ||
|| `100` | `Invalid value {abc} to match with parameter {commandId}. Should be value of type int.` | The value passed in `commandId` is not a number ||
|| `100` | `Invalid value {abc} to match with parameter {fields}. Should be value of type array.` | The value passed in `fields` is not an object ||
|| `COMMAND_NOT_FOUND` | Command not found | The command was not found ||
|| `COMMAND_NOT_FOUND` | Command belongs to a different bot | The command belongs to another bot ||
|| `COMMAND_NAME_EMPTY` | Command name cannot be empty | An empty command name was passed ||
|| `COMMAND_NAME_INVALID` | Command name must be a string | The command name is not a string ||
|| `COMMAND_ALREADY_EXISTS` | Command with this name already exists | The bot already has another command with this name ||
|| `COMMAND_TITLE_INVALID` | Title must be an object with language keys | The value passed in `fields.title` is not an object ||
|#

{% include [System Errors](../../../../../_includes/system-errors.md) %}

## Continue Learning

- [API imbot.v2 Change Log](../../change-log.md)
- [Commands imbot.v2](./index.md)
- [{#T}](./command-register.md)
- [{#T}](./command-list.md)
- [{#T}](./command-unregister.md)
- [{#T}](./command-answer.md)