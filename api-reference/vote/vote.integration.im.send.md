# Create and Send a Vote in Chat vote.Integration.Im.send

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`vote`](../scopes/permissions.md)
>
> Who can execute the method: a user who can send messages to the chat

The method `vote.Integration.Im.send` creates a poll and sends it to a messenger chat. The user on whose behalf the method is called becomes the poll author. Only the author can stop the poll using the [vote.AttachedVote.stop](./vote.attachedvote.stop.md) method and resume it using the [vote.AttachedVote.resume](./vote.attachedvote.resume.md) method.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **chatId***
[`integer`](../data-types.md)| The identifier of the chat to which the vote is sent. It can be obtained using the methods [im.chat.add](../chats/im-chat-add.md), [im.chat.get](../chats/im-chat-get.md), [im.recent.get](../chats/im-recent-get.md), [im.recent.list](../chats/im-recent-list.md) ||
|| **IM_MESSAGE_VOTE_DATA***
[`object`](../data-types.md)| The poll data with the question and answer options [(detailed description)](#MESSAGE) ||
|| **templateId**
[`string`](../data-types.md)| The request ID set by your app. A lowercase version 4 UUID protects against duplicates: a repeated request with the same ID does not send a second message and returns the `messageId` of the first one. If the value is in a different format, a repeated request creates another poll ||
|#

### Parameter IM_MESSAGE_VOTE_DATA {#MESSAGE}

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **QUESTIONS***
[`object[]`](../data-types.md)| An array of poll questions [(detailed description)](#QUESTIONS). One question at most ||
|| **ANONYMITY**
[`integer`](../data-types.md)| Anonymity of the vote. Possible values:
- `0` — not specified, votes are visible, as with `1`
- `1` — votes are visible to chat members
- `2` — anonymous poll

By default, `1` ||
|| **OPTIONS**
[`integer`](../data-types.md)| Whether users can change and revoke their vote. Possible values:
- `0` — no
- `1` — yes

By default, `0` ||
|#

#### Structure of the Question in QUESTIONS {#QUESTIONS}

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **QUESTION***
[`string`](../data-types.md)| The text of the question ||
|| **ANSWERS***
[`object[]`](../data-types.md)| An array of answer options [(detailed description)](#ANSWERS). At least two and at most ten options ||
|| **FIELD_TYPE**
[`integer`](../data-types.md)| The type of field for the answer. Possible values:
- `0` — radio buttons, one answer option
- `1` — checkboxes, multiple choice

By default, `0` ||
|#

##### Structure of the Answer in ANSWERS {#ANSWERS}

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **MESSAGE***
[`string`](../data-types.md)| The text of the answer option ||
|#

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"chatId":2988,"IM_MESSAGE_VOTE_DATA":{"QUESTIONS":[{"QUESTION":"When shall we hold the team meeting?","FIELD_TYPE":0,"ANSWERS":[{"MESSAGE":"Tuesday"},{"MESSAGE":"Wednesday"},{"MESSAGE":"Thursday"}]}],"ANONYMITY":1,"OPTIONS":1}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/vote.Integration.Im.send
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"chatId":2988,"IM_MESSAGE_VOTE_DATA":{"QUESTIONS":[{"QUESTION":"When shall we hold the team meeting?","FIELD_TYPE":0,"ANSWERS":[{"MESSAGE":"Tuesday"},{"MESSAGE":"Wednesday"},{"MESSAGE":"Thursday"}]}],"ANONYMITY":1,"OPTIONS":1},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/vote.Integration.Im.send
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type VoteIntegrationImSendResult = {
      messageId: number
      voteId: number
    }

    try {
      const response = await $b24.actions.v2.call.make<VoteIntegrationImSendResult>({
        method: 'vote.Integration.Im.send',
        params: {
          chatId: 2988,
          IM_MESSAGE_VOTE_DATA: {
            QUESTIONS: [
              {
                QUESTION: 'When shall we hold the team meeting?',
                FIELD_TYPE: 0,
                ANSWERS: [
                  { MESSAGE: 'Tuesday' },
                  { MESSAGE: 'Wednesday' },
                  { MESSAGE: 'Thursday' },
                ],
              },
            ],
            ANONYMITY: 1,
            OPTIONS: 1,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Message ID:', result.messageId, 'Vote ID:', result.voteId)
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
      async function sendImVote() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'vote.Integration.Im.send',
            params: {
              chatId: 2988,
              IM_MESSAGE_VOTE_DATA: {
                QUESTIONS: [
                  {
                    QUESTION: 'When shall we hold the team meeting?',
                    FIELD_TYPE: 0,
                    ANSWERS: [
                      { MESSAGE: 'Tuesday' },
                      { MESSAGE: 'Wednesday' },
                      { MESSAGE: 'Thursday' },
                    ],
                  },
                ],
                ANONYMITY: 1,
                OPTIONS: 1,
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
          console.info('Message ID:', result.messageId, 'Vote ID:', result.voteId)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', sendImVote)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.vote.integration.im.send(
            chat_id=2988,
            im_message_vote_data={
                "QUESTIONS": [
                    {
                        "QUESTION": "When shall we hold the team meeting?",
                        "FIELD_TYPE": 0,
                        "ANSWERS": [
                            {
                                "MESSAGE": "Tuesday",
                            },
                            {
                                "MESSAGE": "Wednesday",
                            },
                            {
                                "MESSAGE": "Thursday",
                            },
                        ],
                    },
                ],
                "ANONYMITY": 1,
                "OPTIONS": 1,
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
                'vote.Integration.Im.send',
                [
                    'chatId' => 2988,
                    'IM_MESSAGE_VOTE_DATA' => [
                        'QUESTIONS' => [
                            [
                                'QUESTION' => 'When shall we hold the team meeting?',
                                'FIELD_TYPE' => 0,
                                'ANSWERS' => [
                                    ['MESSAGE' => 'Tuesday'],
                                    ['MESSAGE' => 'Wednesday'],
                                    ['MESSAGE' => 'Thursday']
                                ]
                            ]
                        ],
                        'ANONYMITY' => 1,
                        'OPTIONS' => 1
                    ]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error sending vote message: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "vote.Integration.Im.send",
        {
            "chatId": 2988,
            "IM_MESSAGE_VOTE_DATA": {
                "QUESTIONS": [
                    {
                        "QUESTION": "When shall we hold the team meeting?",
                        "FIELD_TYPE": 0,
                        "ANSWERS": [
                            {
                                "MESSAGE": "Tuesday"
                            },
                            {
                                "MESSAGE": "Wednesday"
                            },
                            {
                                "MESSAGE": "Thursday"
                            }
                        ]
                    }
                ],
                "ANONYMITY": 1,
                "OPTIONS": 1
            }
        },
        function(result)
        {
            if(result.error())
            {
                console.error(result.error());
            }
            else
            {
                console.dir(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'vote.Integration.Im.send',
        [
            'chatId' => 2988,
            'IM_MESSAGE_VOTE_DATA' => [
                'QUESTIONS' => [
                    [
                        'QUESTION' => 'When shall we hold the team meeting?',
                        'FIELD_TYPE' => 0,
                        'ANSWERS' => [
                            ['MESSAGE' => 'Tuesday'],
                            ['MESSAGE' => 'Wednesday'],
                            ['MESSAGE' => 'Thursday']
                        ]
                    ]
                ],
                'ANONYMITY' => 1,
                'OPTIONS' => 1
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "vote.Integration.Im.send", b24.Params{
    	"chatId": 2988,
    	"IM_MESSAGE_VOTE_DATA": b24.Params{
    		"QUESTIONS": []b24.Params{
    			{
    				"QUESTION":   "When shall we hold the team meeting?",
    				"FIELD_TYPE": 0,
    				"ANSWERS": []b24.Params{
    					{"MESSAGE": "Tuesday"},
    					{"MESSAGE": "Wednesday"},
    					{"MESSAGE": "Thursday"},
    				},
    			},
    		},
    		"ANONYMITY": 1,
    		"OPTIONS":   1,
    	},
    })
    if err != nil {
    	return fmt.Errorf("vote.Integration.Im.send: %w", err)
    }

    var item struct {
    	MessageID b24.ID `json:"messageId"`
    	VoteID    b24.ID `json:"voteId"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.MessageID, item.VoteID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "chatId": 2988,
        "IM_MESSAGE_VOTE_DATA": {
            "QUESTIONS": [
                {
                    "QUESTION": "When shall we hold the team meeting?",
                    "FIELD_TYPE": 0,
                    "ANSWERS": [
                        {
                            "MESSAGE": "Tuesday"
                        },
                        {
                            "MESSAGE": "Wednesday"
                        },
                        {
                            "MESSAGE": "Thursday"
                        }
                    ]
                }
            ],
            "ANONYMITY": 1,
            "OPTIONS": 1
        }
    });
    let result: Value = client.call_json("vote.Integration.Im.send", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "messageId": 23,
        "voteId": 7
    },
    "time": {
        "start": 1754470016.954889,
        "finish": 1754470017.043656,
        "duration": 0.08876705169677734,
        "processing": 0.07431983947753906,
        "date_start": "2025-08-06T11:46:56+02:00",
        "date_finish": "2025-08-06T11:46:57+02:00",
        "operating_reset_at": 1754470616,
        "operating": 0.3257129192352295
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../data-types.md)| The root element of the response. Contains the message and poll IDs [(detailed description)](#result) ||
|| **time**
[`time`](../data-types.md#time)| Information about the execution time of the request ||
|#

#### Response Element result {#result}

#|
|| **Name**
`type` | **Description** ||
|| **messageId**
[`integer`](../data-types.md)| The ID of the message sent to the chat. To retrieve the poll data, pass it to the [vote.AttachedVote.get](./vote.attachedvote.get.md) method in the `entityId` parameter together with `moduleId` and `entityType` ||
|| **voteId**
[`integer`](../data-types.md)| The ID of the created poll. This is not the `attachId` accepted by the [vote.AttachedVote.* methods](./index.md#all-methods) ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "0",
    "error_description": "Minimum possible answer options: 2."
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `CANCELED` | You cannot send messages to the specified chat. | The user is not a member of the chat or cannot post messages in it ||
|| `400` | `CHAT_ID` | Error creating a message | The chat `chatId` was not found ||
|| `400` | `100` | Could not find value for parameter {chatId} | A required parameter is not passed. Its name is given in curly braces ||
|| `400` | `0` | Poll question and answer options are required. | No questions are passed in the `QUESTIONS` field of `IM_MESSAGE_VOTE_DATA` ||
|| `400` | `0` | Maximum possible questions: 1. | `QUESTIONS` contains more than one question ||
|| `400` | `0` | The question text is not specified. | The `QUESTION` field is not filled in ||
|| `400` | `0` | The question "..." has no answers. | The `ANSWERS` field is not filled in ||
|| `400` | `0` | Minimum possible answer options: 2. | `ANSWERS` contains fewer than two options ||
|| `400` | `0` | Maximum possible answer options: 10. | `ANSWERS` contains more than ten options ||
|#

All errors in the poll data have the same code `0`. Distinguish them by the text, which is returned in the user's language.

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./vote.attachedvote.download.md)
- [{#T}](./vote.attachedvote.get.md)
- [{#T}](./vote.attachedvote.getAnswerVoted.md)
- [{#T}](./vote.attachedvote.getMany.md)
- [{#T}](./vote.attachedvote.getWithVoted.md)
- [{#T}](./vote.attachedvote.recall.md)
- [{#T}](./vote.attachedvote.resume.md)
- [{#T}](./vote.attachedvote.stop.md)
- [{#T}](./vote.attachedvote.vote.md)
