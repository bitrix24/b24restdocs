# Send a message to a user on behalf of the Open Channel imopenlines.network.message.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`imopenlines`](../../scopes/permissions.md)
>
> Who can execute the method: any user, except when called with session authorization

The method `imopenlines.network.message.add` sends a message to a user on behalf of a Bitrix24 Network open channel.

Before sending, connect the channel using the [imopenlines.network.join](./imopenlines-network-join.md) method. If the channel is not connected, the method returns the `NOT_FOUND` error.

Method operation limitations:
- the method is unavailable with session authorization, in which case it returns the `WRONG_AUTH_TYPE` error
- you can send no more than one message per week to the same user. There is no limit for Bitrix24 with a Partner (NFR) license
- the keyboard can only be used for link buttons to external sites

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **CODE***
[`string`](../../data-types.md) | Code of the open channel, a string of 32 characters, for example `ab515f5d85a8b844d484f6ea75a2e494`.

The channel with this code must be connected using the [imopenlines.network.join](./imopenlines-network-join.md) method ||
|| **USER_ID***
[`integer`](../../data-types.md) | Identifier of the user in the current Bitrix24 who receives the message, for example `2`.

You can retrieve the user identifier using the [user.get](../../user/user-get.md) method ||
|| **MESSAGE***
[`string`](../../data-types.md) | Text of the message.

How to format text — in the article [Formatting](../../chats/messages/formatting.md) ||
|| **ATTACH**
[`object`](../../data-types.md) | Attachment. The attachment object in JSON format must be shorter than 60,000 characters.

The format of the attachment is described in the article [How to use attachments](../../chats/messages/attachments.md) ||
|| **KEYBOARD**
[`object`](../../data-types.md) | Keyboard. Pass an object with the `BUTTONS` array or the array of buttons itself.

How to create keyboards — in the article [Working with keyboards](../../chats/messages/keyboards.md) ||
|| **URL_PREVIEW**
[`char`](../../data-types.md) | Link preview. Possible values:
- `Y` — enabled
- `N` — disabled

Default is `Y` ||
|#

## Code Examples

{% include [Footnote on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "CODE": "ab515f5d85a8b844d484f6ea75a2e494",
        "USER_ID": 2,
        "MESSAGE": "We have prepared materials for connecting open channels",
        "ATTACH": {
          "ID": 1,
          "COLOR_TOKEN": "primary",
          "BLOCKS": [
            {
              "MESSAGE": "We have sent a checklist and connection diagram in the attachment"
            },
            {
              "FILE": [
                {
                  "NAME": "checklist-openlines.pdf",
                  "LINK": "https://cdn.example.com/docs/checklist-openlines.pdf",
                  "SIZE": 428736
                }
              ]
            },
            {
              "IMAGE": [
                {
                  "NAME": "Connection Diagram",
                  "LINK": "https://cdn.example.com/images/openlines-setup.png",
                  "PREVIEW": "https://cdn.example.com/images/openlines-setup-preview.png",
                  "WIDTH": 1280,
                  "HEIGHT": 720
                }
              ]
            }
          ]
        },
        "KEYBOARD": {
          "BUTTONS": [
            {
              "TEXT": "Open Instructions",
              "LINK": "https://help.example.com/openlines/setup",
              "DISPLAY": "LINE",
              "BG_COLOR_TOKEN": "primary"
            }
          ]
        },
        "URL_PREVIEW": "N"
      }' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imopenlines.network.message.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "CODE": "ab515f5d85a8b844d484f6ea75a2e494",
        "USER_ID": 2,
        "MESSAGE": "We have prepared materials for connecting open channels",
        "ATTACH": {
          "ID": 1,
          "COLOR_TOKEN": "primary",
          "BLOCKS": [
            {
              "MESSAGE": "We have sent a checklist and connection diagram in the attachment"
            },
            {
              "FILE": [
                {
                  "NAME": "checklist-openlines.pdf",
                  "LINK": "https://cdn.example.com/docs/checklist-openlines.pdf",
                  "SIZE": 428736
                }
              ]
            },
            {
              "IMAGE": [
                {
                  "NAME": "Connection Diagram",
                  "LINK": "https://cdn.example.com/images/openlines-setup.png",
                  "PREVIEW": "https://cdn.example.com/images/openlines-setup-preview.png",
                  "WIDTH": 1280,
                  "HEIGHT": 720
                }
              ]
            }
          ]
        },
        "KEYBOARD": {
          "BUTTONS": [
            {
              "TEXT": "Open Instructions",
              "LINK": "https://help.example.com/openlines/setup",
              "DISPLAY": "LINE",
              "BG_COLOR_TOKEN": "primary"
            }
          ]
        },
        "URL_PREVIEW": "N",
        "auth": "**put_access_token_here**"
      }' \
      https://**put_your_bitrix24_address**/rest/imopenlines.network.message.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'imopenlines.network.message.add',
        params: {
          CODE: 'ab515f5d85a8b844d484f6ea75a2e494',
          USER_ID: 2,
          MESSAGE: 'We have prepared materials for connecting open channels',
          ATTACH: {
            ID: 1,
            COLOR_TOKEN: 'primary',
            BLOCKS: [
              {
                MESSAGE: 'We have sent a checklist and connection diagram in the attachment',
              },
              {
                FILE: [
                  {
                    NAME: 'checklist-openlines.pdf',
                    LINK: 'https://cdn.example.com/docs/checklist-openlines.pdf',
                    SIZE: 428736,
                  },
                ],
              },
              {
                IMAGE: [
                  {
                    NAME: 'Connection diagram',
                    LINK: 'https://cdn.example.com/images/openlines-setup.png',
                    PREVIEW: 'https://cdn.example.com/images/openlines-setup-preview.png',
                    WIDTH: 1280,
                    HEIGHT: 720,
                  },
                ],
              },
            ],
          },
          KEYBOARD: {
            BUTTONS: [
              {
                TEXT: 'Open instructions',
                LINK: 'https://help.example.com/openlines/setup',
                DISPLAY: 'LINE',
                BG_COLOR_TOKEN: 'primary',
              },
            ],
          },
          URL_PREVIEW: 'N',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Message sent successfully:', result)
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
      async function sendNetworkMessage() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imopenlines.network.message.add',
            params: {
              CODE: 'ab515f5d85a8b844d484f6ea75a2e494',
              USER_ID: 2,
              MESSAGE: 'We have prepared materials for connecting open channels',
              ATTACH: {
                ID: 1,
                COLOR_TOKEN: 'primary',
                BLOCKS: [
                  {
                    MESSAGE: 'We have sent a checklist and connection diagram in the attachment',
                  },
                  {
                    FILE: [
                      {
                        NAME: 'checklist-openlines.pdf',
                        LINK: 'https://cdn.example.com/docs/checklist-openlines.pdf',
                        SIZE: 428736,
                      },
                    ],
                  },
                  {
                    IMAGE: [
                      {
                        NAME: 'Connection diagram',
                        LINK: 'https://cdn.example.com/images/openlines-setup.png',
                        PREVIEW: 'https://cdn.example.com/images/openlines-setup-preview.png',
                        WIDTH: 1280,
                        HEIGHT: 720,
                      },
                    ],
                  },
                ],
              },
              KEYBOARD: {
                BUTTONS: [
                  {
                    TEXT: 'Open instructions',
                    LINK: 'https://help.example.com/openlines/setup',
                    DISPLAY: 'LINE',
                    BG_COLOR_TOKEN: 'primary',
                  },
                ],
              },
              URL_PREVIEW: 'N',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Message sent successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', sendNetworkMessage)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imopenlines.network.message.add(
            code="ab515f5d85a8b844d484f6ea75a2e494",
            user_id=2,
            message="We have prepared materials for connecting open channels",
            attach={
                "ID": 1,
                "COLOR_TOKEN": "primary",
                "BLOCKS": [
                    {
                        "MESSAGE": "We have sent a checklist and connection diagram in the attachment",
                    },
                    {
                        "FILE": [
                            {
                                "NAME": "checklist-openlines.pdf",
                                "LINK": "https://cdn.example.com/docs/checklist-openlines.pdf",
                                "SIZE": 428736,
                            },
                        ],
                    },
                    {
                        "IMAGE": [
                            {
                                "NAME": "Connection diagram",
                                "LINK": "https://cdn.example.com/images/openlines-setup.png",
                                "PREVIEW": "https://cdn.example.com/images/openlines-setup-preview.png",
                                "WIDTH": 1280,
                                "HEIGHT": 720,
                            },
                        ],
                    },
                ],
            },
            keyboard={
                "BUTTONS": [
                    {
                        "TEXT": "Open instructions",
                        "LINK": "https://help.example.com/openlines/setup",
                        "DISPLAY": "LINE",
                        "BG_COLOR_TOKEN": "primary",
                    },
                ],
            },
            url_preview=False,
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
                'imopenlines.network.message.add',
                [
                    'CODE' => 'ab515f5d85a8b844d484f6ea75a2e494',
                    'USER_ID' => 2,
                    'MESSAGE' => 'We have prepared materials for connecting open channels',
                    'ATTACH' => [
                        'ID' => 1,
                        'COLOR_TOKEN' => 'primary',
                        'BLOCKS' => [
                            [
                                'MESSAGE' => 'We have sent a checklist and connection diagram in the attachment'
                            ],
                            [
                                'FILE' => [
                                    [
                                        'NAME' => 'checklist-openlines.pdf',
                                        'LINK' => 'https://cdn.example.com/docs/checklist-openlines.pdf',
                                        'SIZE' => 428736
                                    ]
                                ]
                            ],
                            [
                                'IMAGE' => [
                                    [
                                        'NAME' => 'Connection Diagram',
                                        'LINK' => 'https://cdn.example.com/images/openlines-setup.png',
                                        'PREVIEW' => 'https://cdn.example.com/images/openlines-setup-preview.png',
                                        'WIDTH' => 1280,
                                        'HEIGHT' => 720
                                    ]
                                ]
                            ]
                        ]
                    ],
                    'KEYBOARD' => [
                        'BUTTONS' => [
                            [
                                'TEXT' => 'Open Instructions',
                                'LINK' => 'https://help.example.com/openlines/setup',
                                'DISPLAY' => 'LINE',
                                'BG_COLOR_TOKEN' => 'primary'
                            ]
                        ]
                    ],
                    'URL_PREVIEW' => 'N',
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'imopenlines.network.message.add',
        {
            CODE: 'ab515f5d85a8b844d484f6ea75a2e494',
            USER_ID: 2,
            MESSAGE: 'We have prepared materials for connecting open channels',
            ATTACH: {
                ID: 1,
                COLOR_TOKEN: 'primary',
                BLOCKS: [
                    {
                        MESSAGE: 'We have sent a checklist and connection diagram in the attachment'
                    },
                    {
                        FILE: [
                            {
                                NAME: 'checklist-openlines.pdf',
                                LINK: 'https://cdn.example.com/docs/checklist-openlines.pdf',
                                SIZE: 428736
                            }
                        ]
                    },
                    {
                        IMAGE: [
                            {
                                NAME: 'Connection Diagram',
                                LINK: 'https://cdn.example.com/images/openlines-setup.png',
                                PREVIEW: 'https://cdn.example.com/images/openlines-setup-preview.png',
                                WIDTH: 1280,
                                HEIGHT: 720
                            }
                        ]
                    }
                ]
            },
            KEYBOARD: {
                BUTTONS: [
                    {
                        TEXT: 'Open Instructions',
                        LINK: 'https://help.example.com/openlines/setup',
                        DISPLAY: 'LINE',
                        BG_COLOR_TOKEN: 'primary'
                    }
                ]
            },
            URL_PREVIEW: 'N'
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error());
            }
            else
            {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'imopenlines.network.message.add',
        [
            'CODE' => 'ab515f5d85a8b844d484f6ea75a2e494',
            'USER_ID' => 2,
            'MESSAGE' => 'We have prepared materials for connecting open channels',
            'ATTACH' => [
                'ID' => 1,
                'COLOR_TOKEN' => 'primary',
                'BLOCKS' => [
                    [
                        'MESSAGE' => 'We have sent a checklist and connection diagram in the attachment'
                    ],
                    [
                        'FILE' => [
                            [
                                'NAME' => 'checklist-openlines.pdf',
                                'LINK' => 'https://cdn.example.com/docs/checklist-openlines.pdf',
                                'SIZE' => 428736
                            ]
                        ]
                    ],
                    [
                        'IMAGE' => [
                            [
                                'NAME' => 'Connection Diagram',
                                'LINK' => 'https://cdn.example.com/images/openlines-setup.png',
                                'PREVIEW' => 'https://cdn.example.com/images/openlines-setup-preview.png',
                                'WIDTH' => 1280,
                                'HEIGHT' => 720
                            ]
                        ]
                    ]
                ]
            ],
            'KEYBOARD' => [
                'BUTTONS' => [
                    [
                        'TEXT' => 'Open Instructions',
                        'LINK' => 'https://help.example.com/openlines/setup',
                        'DISPLAY' => 'LINE',
                        'BG_COLOR_TOKEN' => 'primary'
                    ]
                ]
            ],
            'URL_PREVIEW' => 'N',
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "imopenlines.network.message.add", b24.Params{
    	"CODE":    "ab515f5d85a8b844d484f6ea75a2e494",
    	"USER_ID": 2,
    	"MESSAGE": "We have prepared materials for connecting open channels",
    	"ATTACH": b24.Params{
    		"ID":          1,
    		"COLOR_TOKEN": "primary",
    		"BLOCKS": []b24.Params{
    			{
    				"MESSAGE": "We have sent a checklist and connection diagram in the attachment",
    			},
    			{
    				"FILE": []b24.Params{
    					{
    						"NAME": "checklist-openlines.pdf",
    						"LINK": "https://cdn.example.com/docs/checklist-openlines.pdf",
    						"SIZE": 428736,
    					},
    				},
    			},
    			{
    				"IMAGE": []b24.Params{
    					{
    						"NAME":    "Connection Diagram",
    						"LINK":    "https://cdn.example.com/images/openlines-setup.png",
    						"PREVIEW": "https://cdn.example.com/images/openlines-setup-preview.png",
    						"WIDTH":   1280,
    						"HEIGHT":  720,
    					},
    				},
    			},
    		},
    	},
    	"KEYBOARD": b24.Params{
    		"BUTTONS": []b24.Params{
    			{
    				"TEXT":           "Open Instructions",
    				"LINK":           "https://help.example.com/openlines/setup",
    				"DISPLAY":        "LINE",
    				"BG_COLOR_TOKEN": "primary",
    			},
    		},
    	},
    	"URL_PREVIEW": "N",
    })
    if err != nil {
    	return fmt.Errorf("imopenlines.network.message.add: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("done:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "CODE": "ab515f5d85a8b844d484f6ea75a2e494",
        "USER_ID": 2,
        "MESSAGE": "We have prepared materials for connecting open channels",
        "ATTACH": {
            "ID": 1,
            "COLOR_TOKEN": "primary",
            "BLOCKS": [
                {
                    "MESSAGE": "We have sent a checklist and connection diagram in the attachment"
                },
                {
                    "FILE": [
                        {
                            "NAME": "checklist-openlines.pdf",
                            "LINK": "https://cdn.example.com/docs/checklist-openlines.pdf",
                            "SIZE": 428736
                        }
                    ]
                },
                {
                    "IMAGE": [
                        {
                            "NAME": "Connection Diagram",
                            "LINK": "https://cdn.example.com/images/openlines-setup.png",
                            "PREVIEW": "https://cdn.example.com/images/openlines-setup-preview.png",
                            "WIDTH": 1280,
                            "HEIGHT": 720
                        }
                    ]
                }
            ]
        },
        "KEYBOARD": {
            "BUTTONS": [
                {
                    "TEXT": "Open Instructions",
                    "LINK": "https://help.example.com/openlines/setup",
                    "DISPLAY": "LINE",
                    "BG_COLOR_TOKEN": "primary"
                }
            ]
        },
        "URL_PREVIEW": "N"
    });
    let result: Value = client.call_json("imopenlines.network.message.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1773740787,
        "finish": 1773740787.828814,
        "duration": 0.8288140296936035,
        "processing": 0,
        "date_start": "2026-03-17T12:46:27+01:00",
        "date_finish": "2026-03-17T12:46:27+01:00",
        "operating_reset_at": 1773741387,
        "operating": 0.17312097549438477
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../data-types.md) | Returns `true` if the message was sent ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "CODE",
    "error_description": "You entered an invalid code"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `403` | `WRONG_AUTH_TYPE` | Access for this method not allowed by session authorization | Method called with session authorization ||
|| `400` | `CODE` | You entered an invalid code | Invalid code in the `CODE` parameter, expected a string of 32 characters ||
|| `400` | `IMBOT_ERROR` | Module IMBOT is not installed | IMBOT module is not installed ||
|| `400` | `NOT_FOUND` | Line not found | No channel with the specified code is connected to Bitrix24, or the code belongs to a service channel ||
|| `400` | `USER_ID_EMPTY` | User ID can't be empty | The `USER_ID` parameter is missing or is not a number ||
|| `400` | `USER_MESSAGE_LIMIT` | You cant send more than one message per week to each user | A message from the channel has already been sent to this user within the last 7 days ||
|| `400` | `MESSAGE_EMPTY` | Message can't be empty | Message text not specified ||
|| `400` | `ATTACH_OVERSIZE` | You have exceeded the maximum allowable size of attach | The attachment object in JSON format is longer than 60,000 characters ||
|| `400` | `ATTACH_ERROR` | Incorrect attach params | Attachment object failed validation ||
|| `400` | `KEYBOARD_ERROR` | Incorrect keyboard params | Keyboard object failed validation ||
|| `400` | `WRONG_REQUEST` | Message isn't added | Message not sent ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./imopenlines-network-join.md)
- [{#T}](../../chats/messages/formatting.md)
- [{#T}](../../chats/messages/attachments.md)
- [{#T}](../../chats/messages/keyboards.md)