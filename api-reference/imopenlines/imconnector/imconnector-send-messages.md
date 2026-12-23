# Send Messages to Bitrix24 imconnector.send.messages

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`imopenlines`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `imconnector.send.messages` accepts messages from an external system and forwards them to an open line in Bitrix24 via a custom connector.

The method parameters utilize values from the external system: user ID, chat ID, chat link, and its name in the application that registered the connector.

Upon execution, the method returns the chat ID and the open line dialog ID created in Bitrix24.

{% note info "" %}

The method works only in the context of the [application](../../../settings/app-installation/index.md) that registered the connector. For details, see [Connector Owner](./index.md#connector-owner).

{% endnote %} 

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **CONNECTOR***
[`string`](../../data-types.md) | The string code of the connector specified in the `ID` parameter when calling [imconnector.register](./imconnector-register.md) ||
|| **LINE***
[`integer`](../../data-types.md) | The ID of the open line. 

The ID can be obtained using the methods [imopenlines.config.get](../openlines/imopenlines-config-get.md) and [imopenlines.config.list.get](../openlines/imopenlines-config-list-get.md) ||
|| **MESSAGES***
[`array`](../../data-types.md) | An array of messages. Each element of the array represents a single message in the object format with three required blocks: `user`, `message`, `chat`. 

The structure of the object is described in detail [below](#messages) ||
|#

### MESSAGES Parameter {#messages}

#|
|| **Name**
`type` | **Description** ||
|| **user**
[`object`](../../data-types.md) | User data from the external system. 

The structure of the object is described in detail [below](#messages-user) ||
|| **message**
[`object`](../../data-types.md) | Message data from the external system. 

The structure of the object is described in detail [below](#messages-message) ||
|| **chat**
[`object`](../../data-types.md) | Chat data from the external system. 

The structure of the object is described in detail [below](#messages-chat) ||
|#

#### User Object {#messages-user}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`string`](../../data-types.md) | User ID in the external system. The value is generated on the side of the external system ||
|| **last_name**
[`string`](../../data-types.md) | User's last name ||
|| **name**
[`string`](../../data-types.md) | User's first name ||
|| **picture**
[`object`](../../data-types.md) | User's avatar. Pass it as an object with the `url` field, for example, `{"url":"https://example.com/u42.png"}`. The link must be public ||
|| **url**
[`string`](../../data-types.md) | Link to the user's profile in the external system ||
|| **gender**
[`string`](../../data-types.md) | User's gender. Supported values are `male` and `female` ||
|| **email**
[`string`](../../data-types.md) | User's email ||
|| **phone**
[`string`](../../data-types.md) | User's phone ||
|| **skip_phone_validate**
[`string`](../../data-types.md) | Disables phone validation before saving in CRM. Acceptable value is `Y`. If validation should be performed, do not pass this parameter ||
|#

The fields `name` and `last_name` can contain letters, spaces, hyphens, and apostrophes. Numbers and other special characters are not allowed. The maximum length for `name` and `last_name` is 25 characters. The language and case can be any.

{% note info "" %}

The `skip_phone_validate` parameter is recommended to be used only in rare cases when the number fails the built-in validation. This is a workaround to bypass the phone validator's limitations. In a typical scenario, pass the phone without this parameter.

{% endnote %} 

#### Message Object {#messages-message}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`string`](../../data-types.md) | Message ID in the external system. The value is generated on the side of the external system ||
|| **date**
[`integer`](../../data-types.md) | Message time in Unix Timestamp in seconds ||
|| **text**
[`string`](../../data-types.md) | Message text. You must pass either the `text` or `files` element. 

For acceptable formatting, refer to the article [Formatting](../../chats/messages/formatting.md) ||
|| **files**
[`array`](../../data-types.md) | An array of files. Each file is passed as an array of the form `array('url' => 'File link', 'name' => 'File name')`. The `url` link must be accessible from Bitrix24.

The format of the transmitted file is not restricted. In chat, the attachment can be displayed as an image for types: `jpe`, `jpg`, `jpeg`, `png`, `webp`, `gif`, `bmp` ||
|| **disable_crm**
[`string`](../../data-types.md) | Disables the CRM tracker for the message. Acceptable value is `Y`. If the CRM tracker should work, do not pass this parameter ||
|| **user_id**
[`integer`](../../data-types.md) | The ID of the manager in Bitrix24. If you pass `user_id`, the message will be sent on behalf of this manager ||
|#

#### Chat Object {#messages-chat}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`string`](../../data-types.md) | Chat or channel ID in the external system. 

It is recommended to pass the same value as in `DATA.ID` of the method [imconnector.connector.data.set](./imconnector-connector-data-set.md) ||
|| **name**
[`string`](../../data-types.md) | Chat or channel name. 

It is recommended to use the value from `DATA.NAME` ||
|| **url**
[`string`](../../data-types.md) | Link to the chat or channel in the external system. 

It is recommended to use the value from `DATA.URL` ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "CONNECTOR": "myconnector",
        "LINE": 107,
        "MESSAGES": [
          {
            "user": {
              "id": "ext-user-42",
              "last_name": "Weber",
              "name": "Klaus",
              "picture": {"url": "https://example.com/u42.png"},
              "url": "https://example.com/users/42",
              "gender": "male",
              "email": "ivan@example.com",
              "phone": "+19990000000",
              "skip_phone_validate": "Y"
            },
            "message": {
              "id": "ext-msg-1001",
              "date": 1773265993,
              "text": "Good afternoon",
              "files": [
                {"url": "https://example.com/files/spec.pdf", "name": "spec.pdf"}
              ],
              "disable_crm": "Y"
            },
            "chat": {
              "id": "channel-123",
              "name": "Support Channel",
              "url": "https://example.com/chats/123"
            }
          }
        ],
        "auth": "**put_access_token_here**"
      }' \
      https://**put_your_bitrix24_address**/rest/imconnector.send.messages
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type SendMessagesResult = {
      SUCCESS: boolean
      DATA: {
        RESULT: Array<{
          user: string
          message: {
            id: string
            date: object
            text: string
            files: unknown[]
          }
          chat: {
            id: string
            name: string
            description: string
          }
          extra: {
            skip_phone_validate?: string
            disable_tracker?: string
          }
          SUCCESS: boolean
          ERRORS?: string[]
          session?: {
            ID: string
            CHAT_ID: string
          }
        }>
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<SendMessagesResult>({
        method: 'imconnector.send.messages',
        params: {
          CONNECTOR: 'myconnector',
          LINE: 107,
          MESSAGES: [
            {
              user: {
                id: 'ext-user-42',
                last_name: 'Smith',
                name: 'John',
                picture: { url: 'https://example.com/u42.png' },
                url: 'https://example.com/users/42',
                gender: 'male',
                email: 'john@example.com',
                phone: '+499990000000',
                skip_phone_validate: 'Y',
              },
              message: {
                id: 'ext-msg-1001',
                date: 1773265993,
                text: 'Hello',
                files: [{ url: 'https://example.com/files/spec.pdf', name: 'spec.pdf' }],
                disable_crm: 'Y',
              },
              chat: {
                id: 'channel-123',
                name: 'Support channel',
                url: 'https://example.com/chats/123',
              },
            },
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Success:', result.SUCCESS, 'Sessions:', result.DATA.RESULT.map(r => r.session?.CHAT_ID))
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
      async function sendMessages() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imconnector.send.messages',
            params: {
              CONNECTOR: 'myconnector',
              LINE: 107,
              MESSAGES: [
                {
                  user: {
                    id: 'ext-user-42',
                    last_name: 'Smith',
                    name: 'John',
                    picture: { url: 'https://example.com/u42.png' },
                    url: 'https://example.com/users/42',
                    gender: 'male',
                    email: 'john@example.com',
                    phone: '+499990000000',
                    skip_phone_validate: 'Y',
                  },
                  message: {
                    id: 'ext-msg-1001',
                    date: 1773265993,
                    text: 'Hello',
                    files: [{ url: 'https://example.com/files/spec.pdf', name: 'spec.pdf' }],
                    disable_crm: 'Y',
                  },
                  chat: {
                    id: 'channel-123',
                    name: 'Support channel',
                    url: 'https://example.com/chats/123',
                  },
                },
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Success:', result.SUCCESS, 'Sessions:', result.DATA.RESULT.map(r => r.session?.CHAT_ID))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', sendMessages)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imconnector.send.messages(
            connector="myconnector",
            line=107,
            messages=[
                {
                    "user": {
                        "id": "ext-user-42",
                        "last_name": "Smith",
                        "name": "John",
                        "picture": {
                            "url": "https://example.com/u42.png",
                        },
                        "url": "https://example.com/users/42",
                        "gender": "male",
                        "email": "john@example.com",
                        "phone": "+499990000000",
                        "skip_phone_validate": "Y",
                    },
                    "message": {
                        "id": "ext-msg-1001",
                        "date": 1773265993,
                        "text": "Hello",
                        "files": [
                            {
                                "url": "https://example.com/files/spec.pdf",
                                "name": "spec.pdf",
                            },
                        ],
                        "disable_crm": "Y",
                    },
                    "chat": {
                        "id": "channel-123",
                        "name": "Support channel",
                        "url": "https://example.com/chats/123",
                    },
                },
            ],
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
    $result = $b24Service->core->call(
        'imconnector.send.messages',
        [
            'CONNECTOR' => 'myconnector',
            'LINE' => 107,
            'MESSAGES' => [
                [
                    'user' => [
                        'id' => 'ext-user-42',
                        'last_name' => 'Weber',
                        'name' => 'Klaus',
                        'picture' => ['url' => 'https://example.com/u42.png'],
                        'url' => 'https://example.com/users/42',
                        'gender' => 'male',
                        'email' => 'ivan@example.com',
                        'phone' => '+19990000000',
                        'skip_phone_validate' => 'Y',
                    ],
                    'message' => [
                        'id' => 'ext-msg-1001',
                        'date' => 1773265993,
                        'text' => 'Good afternoon',
                        'files' => [
                            ['url' => 'https://example.com/files/spec.pdf', 'name' => 'spec.pdf'],
                        ],
                        'disable_crm' => 'Y',
                    ],
                    'chat' => [
                        'id' => 'channel-123',
                        'name' => 'Support Channel',
                        'url' => 'https://example.com/chats/123',
                    ],
                ],
            ],
        ]
    );
    ```

- BX24.js

    ```js
    BX24.callMethod(
      'imconnector.send.messages',
      {
        CONNECTOR: 'myconnector',
        LINE: 107,
        MESSAGES: [
          {
            user: {
              id: 'ext-user-42',
              last_name: 'Weber',
              name: 'Klaus',
              picture: { url: 'https://example.com/u42.png' },
              url: 'https://example.com/users/42',
              gender: 'male',
              email: 'ivan@example.com',
              phone: '+19990000000',
              skip_phone_validate: 'Y',
            },
            message: {
              id: 'ext-msg-1001',
              date: 1773265993,
              text: 'Good afternoon',
              files: [{ url: 'https://example.com/files/spec.pdf', name: 'spec.pdf' }],
              disable_crm: 'Y',
            },
            chat: {
              id: 'channel-123',
              name: 'Support Channel',
              url: 'https://example.com/chats/123',
            },
          },
        ],
      },
      function(result) {
        console.log(result.data());
      }
    );
    ```

- PHP CRest

    ```php
    $result = CRest::call(
        'imconnector.send.messages',
        [
            'CONNECTOR' => 'myconnector',
            'LINE' => 107,
            'MESSAGES' => [
                [
                    'user' => [
                        'id' => 'ext-user-42',
                        'last_name' => 'Weber',
                        'name' => 'Klaus',
                        'picture' => ['url' => 'https://example.com/u42.png'],
                        'url' => 'https://example.com/users/42',
                        'gender' => 'male',
                        'email' => 'ivan@example.com',
                        'phone' => '+19990000000',
                        'skip_phone_validate' => 'Y',
                    ],
                    'message' => [
                        'id' => 'ext-msg-1001',
                        'date' => 1773265993,
                        'text' => 'Good afternoon',
                        'files' => [
                            ['url' => 'https://example.com/files/spec.pdf', 'name' => 'spec.pdf'],
                        ],
                        'disable_crm' => 'Y',
                    ],
                    'chat' => [
                        'id' => 'channel-123',
                        'name' => 'Support Channel',
                        'url' => 'https://example.com/chats/123',
                    ],
                ],
            ],
        ]
    );
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "imconnector.send.messages", b24.Params{
    	"CONNECTOR": "myconnector",
    	"LINE":      107,
    	"MESSAGES": []b24.Params{
    		{
    			"user": b24.Params{
    				"id":        "ext-user-42",
    				"last_name": "Weber",
    				"name":      "Klaus",
    				"picture": b24.Params{
    					"url": "https://example.com/u42.png",
    				},
    				"url":                 "https://example.com/users/42",
    				"gender":              "male",
    				"email":               "klaus@example.com",
    				"phone":               "+499990000000",
    				"skip_phone_validate": "Y",
    			},
    			"message": b24.Params{
    				"id":   "ext-msg-1001",
    				"date": 1773265993,
    				"text": "Good afternoon",
    				"files": []b24.Params{
    					{
    						"url":  "https://example.com/files/spec.pdf",
    						"name": "spec.pdf",
    					},
    				},
    				"disable_crm": "Y",
    			},
    			"chat": b24.Params{
    				"id":   "channel-123",
    				"name": "Support Channel",
    				"url":  "https://example.com/chats/123",
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("imconnector.send.messages: %w", err)
    }

    var item struct {
    	Success bool `json:"SUCCESS"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Success)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "CONNECTOR": "myconnector",
        "LINE": 107,
        "MESSAGES": [
            {
                "user": {
                    "id": "ext-user-42",
                    "last_name": "Weber",
                    "name": "Klaus",
                    "picture": {"url": "https://example.com/u42.png"},
                    "url": "https://example.com/users/42",
                    "gender": "male",
                    "email": "ivan@example.com",
                    "phone": "+19990000000",
                    "skip_phone_validate": "Y"
                },
                "message": {
                    "id": "ext-msg-1001",
                    "date": 1773265993,
                    "text": "Good afternoon",
                    "files": [
                        {
                            "url": "https://example.com/files/spec.pdf",
                            "name": "spec.pdf"
                        }
                    ],
                    "disable_crm": "Y"
                },
                "chat": {
                    "id": "channel-123",
                    "name": "Support Channel",
                    "url": "https://example.com/chats/123"
                }
            }
        ]
    });
    let result: Value = client.call_json("imconnector.send.messages", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "SUCCESS": true,
        "DATA": {
            "RESULT": [
                {
                    "user": "585",
                    "message": {
                        "id": "ext-msg-1001",
                        "date": {},
                        "text": "Good afternoon",
                        "files": []
                    },
                    "chat": {
                        "id": "channel-123",
                        "name": "Support Channel",
                        "description": "Link to the original post: https://example.com/chats/123"
                    },
                    "extra": {
                        "skip_phone_validate": "Y",
                        "disable_tracker": "Y"
                    },
                    "SUCCESS": true,
                    "session": {
                        "ID": "323",
                        "CHAT_ID": "1767"
                    }
                }
            ]
        }
    },
    "time": {
        "start": 1773265993,
        "finish": 1773265994.487149,
        "duration": 1.4871490001678467,
        "processing": 1,
        "date_start": "2026-03-11T13:53:13+02:00",
        "date_finish": "2026-03-11T13:53:14+02:00",
        "operating_reset_at": 1773266593,
        "operating": 1.1916680335998535
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **SUCCESS**
[`boolean`](../../data-types.md) | Returns `true` if the message was sent successfully ||
|| **DATA**
[`object`](../../data-types.md) | Data containing information about the sent messages. 

The structure of the object is described in detail [below](#result-data) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### DATA Object {#result-data}

#|
|| **Name**
`type` | **Description** ||
|| **RESULT**
[`array`](../../data-types.md) | An array of results for each element of `MESSAGES`. 

The structure of the element is described in detail [below](#result-item) ||
|#

#### RESULT[] Object {#result-item}

#|
|| **Name**
`type` | **Description** ||
|| **user**
[`string`](../../data-types.md) | Internal user ID in Bitrix24 ||
|| **message**
[`object`](../../data-types.md) | Message data after processing [(detailed description)](#result-item-message) ||
|| **chat**
[`object`](../../data-types.md) | Chat data after processing [(detailed description)](#result-item-chat) ||
|| **extra**
[`object`](../../data-types.md) | Additional flags for message processing [(detailed description)](#result-item-extra) ||
|| **SUCCESS**
[`boolean`](../../data-types.md) | Indicates successful processing of the current array element ||
|| **ERRORS**
[`array`](../../data-types.md) | An array of error texts for the current element, returned when `SUCCESS = false` ||
|| **session**
[`object`](../../data-types.md) | Information about the open line session, returned if available [(detailed description)](#result-item-session) ||
|#

#### Message Object {#result-item-message}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`string`](../../data-types.md) | External message ID ||
|| **date**
[`object`](../../data-types.md) | Message date after processing ||
|| **text**
[`string`](../../data-types.md) | Message text ||
|| **files**
[`array`](../../data-types.md) | An array of message files ||
|#

#### Chat Object {#result-item-chat}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`string`](../../data-types.md) | Chat or channel ID ||
|| **name**
[`string`](../../data-types.md) | Chat or channel name ||
|| **description**
[`string`](../../data-types.md) | Description of the chat, e.g., link to the original post ||
|#

#### Extra Object {#result-item-extra}

#|
|| **Name**
`type` | **Description** ||
|| **skip_phone_validate**
[`string`](../../data-types.md) | Indicates phone validation is disabled, returned when the value is `Y` ||
|| **disable_tracker**
[`string`](../../data-types.md) | Indicates the CRM tracker is disabled, returned when the value is `Y` ||
|#

#### Session Object {#result-item-session}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`string`](../../data-types.md) | Open line session ID ||
|| **CHAT_ID**
[`string`](../../data-types.md) | Chat ID in Bitrix24 ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error": "ERROR_ARGUMENT",
    "error_description": "Argument 'MESSAGES' is null or empty"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `403` | `WRONG_AUTH_TYPE` | Current authorization type is denied for this method Application context required | The method was called outside the application context OAuth ||
|| `400` | `ERROR_ARGUMENT` | Argument 'CONNECTOR' is null or empty | `CONNECTOR` not provided ||
|| `400` | `ERROR_ARGUMENT` | Argument 'LINE' is null or empty | `LINE` not provided ||
|| `400` | `WRONG_APP_ID` | Wrong app! | The `CONNECTOR` connector was registered by another application, no connector with this code is registered, or the code of a built-in connector was passed. For details, see [Connector Owner](./index.md#connector-owner) ||
|| `400` | `ERROR_ARGUMENT` | Argument 'MESSAGES' is null or empty | `MESSAGES` not provided ||
|| `400` | `ERROR_ARGUMENT` | The value of an argument 'MESSAGES' must be of type array | `MESSAGES` not passed as an array ||
|| `400` | `ERROR_ARGUMENT` | The MESSAGES parameter must be an array of messages (arrays) | Elements of `MESSAGES` not passed as arrays ||
|| `400` | `ERROR_ARGUMENT` | The incorrect structure of a message inside MESSAGES parameter | The `MESSAGES` element is missing `user`, `message`, or `chat` ||
|| `400` | `NOT_ACTIVE_LINE` | The line with this ID is inactive or does not exist | An inactive `LINE` was passed ||
|| `400` | `IMCONNECTOR_NO_CORRECT_PROVIDER` | Failed to find a suitable provider for the connector | Unable to initialize the provider for the connector ||
|| `400` | `IMCONNECTOR_NOT_SPECIFIED_CORRECT_COMMAND` | No valid command specified | Unable to determine the command for processing incoming data ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./imconnector-register.md)
- [{#T}](./imconnector-activate.md)
- [{#T}](./imconnector-status.md)
- [{#T}](./imconnector-connector-data-set.md)
- [{#T}](./imconnector-list.md)
- [{#T}](./imconnector-unregister.md)
- [{#T}](./imconnector-update-messages.md)
- [{#T}](./imconnector-delete-messages.md)
- [{#T}](./imconnector-send-status-delivery.md)
- [{#T}](./imconnector-chat-name-set.md)
- [{#T}](../../../tutorials/openlines/example-connector.md)