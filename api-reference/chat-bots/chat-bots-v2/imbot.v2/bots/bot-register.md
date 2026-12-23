# Register a Bot imbot.v2.Bot.register

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`imbot`](../../../../scopes/permissions.md)
>
> Who can execute the method: authorized user

The `imbot.v2.Bot.register` method registers a new chatbot. It replaces the [imbot.register](../../../outdated/bots/imbot-register.md) method of the first API version; the parameter mapping is in the [migration table](../../migration.md#methods).

If the application has already registered a bot with the same `fields.code`, the method returns that bot unchanged. To change the bot, use [imbot.v2.Bot.update](./bot-update.md).

{% note info "" %}

If the bot runs as part of an application, events will not be sent to the application until the installation is complete. [Check the application installation](../../../../../settings/app-installation/installation-finish.md).

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../../../_includes/required.md) %}

#| 
|| **Name** 
`type` | **Description** ||
|| **fields*** 
[`object`](../../../../data-types.md) | Object with bot parameters [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

#| 
|| **Name** 
`type` | **Description** ||
|| **code*** 
[`string`](../../../../data-types.md) | Bot code, for example, `support_bot`, up to 50 characters. Must be unique among all bots in Bitrix24, not just those of your application ||
|| **botToken** 
[`string`](../../../../data-types.md) | Unique authorization token for the bot. Required for authorization via webhook, not needed for OAuth.

Create the token yourself. When registering the bot, pass it inside `fields`, and in all subsequent calls via a webhook, pass it next to `botId`.

If you call the method via OAuth, do not pass the token next to `fields`. Otherwise, the application will lose access to the bot.

Use no more than 40 characters: this limit applies when changing the token with the [imbot.v2.Bot.update](./bot-update.md) method. When registering via a webhook, the method accepts up to 122 characters ||
|| **properties*** 
[`object`](../../../../data-types.md) | Properties of the bot profile [(detailed description)](#properties) ||
|| **type** 
[`string`](../../../../data-types.md) | Bot type: `bot`, `supervisor`, `personal`, or `openline`. For a description of the types and their behavior, see [Bot Types](../../index.md#bot-types).

Default is `bot` ||
|| **eventMode** 
[`string`](../../../../data-types.md) | Event delivery mode.

Allowed values:
- `fetch` — the bot retrieves events via [imbot.v2.Event.get](../events/event-get.md)
- `webhook` — events are sent via POST request to `webhookUrl`

Default is `fetch` ||
|| **webhookUrl** 
[`string`](../../../../data-types.md) | URL of the bot's event handler. Required when `eventMode = webhook` || 
|| **isHidden** 
[`boolean`](../../../../data-types.md) | Hide the bot from the contact list. Allowed values: `true`, `false`. Default is `false` ||
|| **isReactionsEnabled** 
[`boolean`](../../../../data-types.md) | Enable reactions for the bot's messages. Allowed values: `true`, `false`. Default is `true` ||
|| **isSupportOpenline** 
[`boolean`](../../../../data-types.md) | Enable support for Open Channels. Allowed values: `true`, `false`. Default is `false`; for bots of the `openline` type, always `true` ||
|| **backgroundId** 
[`string`](../../../../data-types.md) | Background of the bot's chat. Default is `null` — the background from the user settings is used. For available values, see the [table of backgrounds](#backgrounds). The method stores `null` instead of an unknown value ||
|#

### Parameter properties {#properties}

#| 
|| **Name** 
`type` | **Description** ||
|| **name*** 
[`string`](../../../../data-types.md) | Name of the bot. Displayed in the chat list and dialog header || 
|| **lastName** 
[`string`](../../../../data-types.md) | Last name of the bot || 
|| **workPosition** 
[`string`](../../../../data-types.md) | Bot's position, displayed in the profile. Default is "Chat bot" ||
|| **color** 
[`string`](../../../../data-types.md) | Avatar color, [available colors](../chats/chat-add.md#available-colors).

If the color is not specified or the code does not exist, Bitrix24 assigns a color automatically ||
|| **gender** 
[`string`](../../../../data-types.md) | Gender. Allowed values: `M`, `F`. Default is `M` ||
|| **avatar** 
[`file`](../../../../data-types.md) | Avatar. Pass a Base64 string without the prefix `data:*/*;base64,`.

How to prepare data: [How to upload files](../../../../files/how-to-upload-files.md#how-to-encode-a-file-in-base64) || 
|#

### Available Backgrounds {#backgrounds}

#| 
|| **ID** | **Theme** | **Color** || 
|| `azure` | dark | Blue || 
|| `mint` | dark | Mint || 
|| `steel` | dark | Steel || 
|| `slate` | dark | Slate || 
|| `teal` | dark | Teal || 
|| `cornflower` | dark | Cornflower || 
|| `sky` | light | Sky || 
|| `peach` | light | Peach || 
|| `frost` | light | Frost || 
|#

## Code Examples

{% include [Note on examples](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "fields": {
          "code": "support_bot",
          "botToken": "my_bot_token",
          "properties": {"name": "Support Bot", "workPosition": "AI Assistant"},
          "type": "bot",
          "eventMode": "fetch"
        }
      }' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.Bot.register
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "fields": {
          "code": "support_bot",
          "properties": {"name": "Support Bot", "workPosition": "AI Assistant"},
          "type": "bot",
          "eventMode": "fetch"
        },
        "auth": "**put_access_token_here**"
      }' \
      https://**put_your_bitrix24_address**/rest/imbot.v2.Bot.register
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type BotRegisterResult = {
      bot: {
        id: number
        code: string
        type: string
        eventMode: string
      }
      users: { id: number; name: string }[]
    }

    try {
      const response = await $b24.actions.v2.call.make<BotRegisterResult>({
        method: 'imbot.v2.Bot.register',
        params: {
          fields: {
            code: 'support_bot',
            botToken: 'my_bot_token',
            properties: {
              name: 'Support Bot',
              workPosition: 'AI Assistant',
            },
            type: 'bot',
            eventMode: 'fetch',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Bot ID:', result.bot.id)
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
      async function registerBot() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imbot.v2.Bot.register',
            params: {
              fields: {
                code: 'support_bot',
                botToken: 'my_bot_token',
                properties: {
                  name: 'Support Bot',
                  workPosition: 'AI Assistant',
                },
                type: 'bot',
                eventMode: 'fetch',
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
          console.info('Bot ID:', result.bot.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', registerBot)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imbot.v2.bot.register(
            fields={
                "code": "support_bot",
                "botToken": "my_bot_token",
                "properties": {
                    "name": "Support Bot",
                    "workPosition": "AI Assistant",
                },
                "type": "bot",
                "eventMode": "fetch",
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
                'imbot.v2.Bot.register',
                [
                    'fields' => [
                        'code' => 'support_bot',
                        'botToken' => 'my_bot_token',
                        'properties' => [
                            'name' => 'Support Bot',
                            'workPosition' => 'AI Assistant',
                        ],
                        'type' => 'bot',
                        'eventMode' => 'fetch',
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
        'imbot.v2.Bot.register',
        {
            fields: {
                code: 'support_bot',
                botToken: 'my_bot_token',
                properties: {
                    name: 'Support Bot',
                    workPosition: 'AI Assistant',
                },
                type: 'bot',
                eventMode: 'fetch',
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
        'imbot.v2.Bot.register',
        [
            'fields' => [
                'code' => 'support_bot',
                'botToken' => 'my_bot_token',
                'properties' => [
                    'name' => 'Support Bot',
                    'workPosition' => 'AI Assistant',
                ],
                'type' => 'bot',
                'eventMode' => 'fetch',
            ],
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: '. $result['error_description'];
    } else {
        echo 'Bot ID: '. $result['result']['bot']['id'];
    }
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "imbot.v2.Bot.register", b24.Params{
    	"fields": b24.Params{
    		"code":     "support_bot",
    		"botToken": "my_bot_token",
    		"properties": b24.Params{
    			"name":         "Support Bot",
    			"workPosition": "AI Assistant",
    		},
    		"type":      "bot",
    		"eventMode": "fetch",
    	},
    })
    if err != nil {
    	return fmt.Errorf("imbot.v2.Bot.register: %w", err)
    }

    // The response shape is shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "code": "support_bot",
            "botToken": std::env::var("B24_BOT_TOKEN")?,
            "properties": {"name": "Support Bot", "workPosition": "AI Assistant"},
            "type": "bot",
            "eventMode": "fetch"
        }
    });
    let result: Value = client.call_json("imbot.v2.Bot.register", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "bot": {
            "id": 456,
            "code": "support_bot",
            "type": "bot",
            "isHidden": false,
            "isSupportOpenline": false,
            "isReactionsEnabled": true,
            "backgroundId": null,
            "language": "en",
            "moduleId": "rest",
            "eventMode": "fetch",
            "countMessage": 0,
            "countCommand": 0,
            "countChat": 0,
            "countUser": 0
        },
        "users": [
            {
                "id": 456,
                "active": true,
                "name": "Support Bot",
                "firstName": "Support Bot",
                "lastName": "",
                "workPosition": "AI Assistant",
                "color": "#df532d",
                "avatar": "",
                "gender": "M",
                "birthday": "",
                "extranet": false,
                "bot": true,
                "connector": false,
                "externalAuthId": "bot",
                "status": "online",
                "idle": false,
                "lastActivityDate": false,
                "absent": false,
                "departments": [],
                "phones": false,
                "type": "bot"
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
[`object`](../../../../data-types.md) | Result of bot registration || 
|| **result.bot** 
[`Bot`](../../entities.md#bot) | Bot object in extended format (available only to the owner) [(detailed description)](#bot-object) || 
|| **result.users** 
[`User[]`](../../entities.md#user) | Array with the bot user: its `id` matches the bot ID [(detailed description)](#user-object) ||
|| **time** 
[`time`](../../../../data-types.md#time) | Information about the request execution time || 
|#

### Fields of the Bot Object {#bot-object}

#| 
|| **Name**
`type` | **Description** ||
|| **id** 
[`integer`](../../../../data-types.md) | Bot ID. Retain it: this is the `botId` for the other methods ||
|| **code** 
[`string`](../../../../data-types.md) | Symbolic code of the bot || 
|| **type** 
[`string`](../../../../data-types.md) | Type of the bot || 
|| **isHidden** 
[`boolean`](../../../../data-types.md) | The bot is hidden from the contact list ||
|| **isSupportOpenline** 
[`boolean`](../../../../data-types.md) | The bot supports Open Channels ||
|| **isReactionsEnabled** 
[`boolean`](../../../../data-types.md) | Reactions are enabled for bot messages || 
|| **backgroundId** 
[```string|null```](../../../../data-types.md) | ID of the chat background or `null` || 
|| **language** 
[`string`](../../../../data-types.md) | Bitrix24 language ||
|| **moduleId** 
[`string`](../../../../data-types.md) | Module identifier || 
|| **eventMode** 
[`string`](../../../../data-types.md) | Event delivery mode: `webhook` or `fetch` || 
|| **countMessage** 
[`integer`](../../../../data-types.md) | Internal counter ||
|| **countCommand** 
[`integer`](../../../../data-types.md) | Internal counter. It does not equal the number of registered commands ||
|| **countChat** 
[`integer`](../../../../data-types.md) | Internal counter ||
|| **countUser** 
[`integer`](../../../../data-types.md) | Internal counter ||
|#

### Fields of the User Object {#user-object}

#| 
|| **Name**
`type` | **Description** ||
|| **id** 
[`integer`](../../../../data-types.md) | Identifier of the user || 
|| **active** 
[`boolean`](../../../../data-types.md) | User is active || 
|| **name** 
[`string`](../../../../data-types.md) | User's full name || 
|| **firstName** 
[`string`](../../../../data-types.md) | User's first name || 
|| **lastName** 
[`string`](../../../../data-types.md) | User's last name || 
|| **workPosition** 
[`string`](../../../../data-types.md) | Position || 
|| **color** 
[`string`](../../../../data-types.md) | User's color || 
|| **avatar** 
[`string`](../../../../data-types.md) | Avatar URL || 
|| **gender** 
[`string`](../../../../data-types.md) | User's gender || 
|| **birthday** 
[`string`](../../../../data-types.md) | Date of birth || 
|| **extranet** 
[`boolean`](../../../../data-types.md) | User is an extranet user || 
|| **bot** 
[`boolean`](../../../../data-types.md) | Indicates if the user is a bot || 
|| **connector** 
[`boolean`](../../../../data-types.md) | User is connected via connector || 
|| **externalAuthId** 
[`string`](../../../../data-types.md) | External type of authorization || 
|| **status** 
[`string`](../../../../data-types.md) | User's status || 
|| **idle** 
[```string|boolean```](../../../../data-types.md) | Idle start time or `false` ||
|| **lastActivityDate** 
[```string|boolean```](../../../../data-types.md) | Date of last activity or `false` ||
|| **absent** 
[```string|boolean```](../../../../data-types.md) | Date of return from leave or `false` ||
|| **departments** 
[`array`](../../../../data-types.md) | List of departments || 
|| **phones** 
[```object|boolean```](../../../../data-types.md) | User's phone numbers, or `false` if there are none ||
|| **type** 
[`string`](../../../../data-types.md) | Type of user || 
|#

The example and the table show the main `User` fields. For the full description of all object fields, see the [Objects and Fields](../../entities.md) page.

## Error Handling

HTTP Status: **400**

```json
{
    "error": "BOT_CODE_REQUIRED",
    "error_description": "Bot code is required"
}
```

{% include notitle [Error Handling](../../../../../_includes/error-info.md) %}

### Possible Error Codes

#| 
|| **Code** | **Description** | **Value** || 
|| `BOT_TOKEN_NOT_SPECIFIED` | Bot token not specified (botToken is required for webhook auth) | `fields.botToken` is not specified. Required for webhook authorization ||
|| `100` | `Invalid value {abc} to match with parameter {fields}. Should be value of type array.` | The value passed in `fields` is not an object ||
|| `BOT_CODE_REQUIRED` | Bot code is required | The bot code `fields.code` is not specified ||
|| `BOT_PROPERTIES_REQUIRED` | Bot properties are required | The bot name `fields.properties.name` is not specified ||
|| `BOT_CODE_ALREADY_TAKEN` | Bot with this code already exists | A bot with this code was registered by another application or by a webhook with a different `botToken` ||
|| `BOT_INVALID_TYPE` | Invalid bot type | Invalid bot type. Allowed values: `bot`, `supervisor`, `personal`, `openline` ||
|| `BOT_INVALID_EVENT_MODE` | Invalid event mode | Invalid event delivery mode. Allowed values: `fetch`, `webhook` || 
|| `BOT_WEBHOOK_URL_REQUIRED` | Webhook URL is required for webhook event mode | `fields.webhookUrl` is not specified when `fields.eventMode = webhook` ||
|| `BOT_REGISTER_FAILED` | Bot registration failed | Bot registration error. For example, `fields.code` is longer than 50 characters, or, with webhook authorization, `fields.botToken` is longer than 122 characters ||
|| `BOT_INVALID_CALLBACK` | Invalid callback URL | Invalid handler URL, for example, with the `localhost` address ||
|| `BOT_LIMIT_EXCEEDED` | Bot limit exceeded | Application bot limit exceeded (100 bots) || 
|| `BOT_AVATAR_INCORRECT_TYPE` | Avatar must be an image file | The value passed in `avatar` is not an image, or it is a Base64 string with the `data:*/*;base64,` prefix ||
|| `BOT_AVATAR_INCORRECT_SIZE` | Avatar image exceeds maximum dimensions (5000x5000) | The width or height of the avatar exceeds 5000 pixels ||
|#

{% include [System Errors](../../../../../_includes/system-errors.md) %}

## Continue Learning

- [API Change Log for imbot.v2](../../change-log.md)
- [Bots imbot.v2](./index.md)
- [{#T}](./bot-update.md)
- [{#T}](./bot-get.md)
- [{#T}](./bot-list.md)
- [{#T}](./bot-unregister.md)
- [{#T}](../events/event-get.md)