# Get Multiple Votes vote.AttachedVote.getMany

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`vote`](../scopes/permissions.md)
>
> Who can execute the method: a user who has access to all chats or posts with the requested polls

The method `vote.AttachedVote.getMany` returns the data of multiple polls by the IDs of the chat messages or feed posts they are attached to.

{% note warning "" %}

The method returns either all of the requested polls or none. The status `200` and an empty `result` are returned if:

- at least one poll is not found or is not available to the user
- more than 50 IDs are passed

Check that the response contains the `items` array. If it does not, pass each ID separately to the [vote.AttachedVote.get](./vote.attachedvote.get.md) method: it returns an error for a poll that is not found or not available.

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **moduleId***
[`string`](../data-types.md) | Module identifier, possible values:
- `Im` for polls in a chat
- `blog` for polls in the feed ||
|| **entityType***
[`string`](../data-types.md) | The object type, possible values as written in JSON:
- `Bitrix\\Vote\\Attachment\\ImMessageConnector` for polls in a chat
- `Bitrix\\Vote\\Attachment\\BlogPostConnector` for polls in the feed ||
|| **entityIds***
[`integer[]`](../data-types.md) | An array of element IDs, up to 50. Possible values:
- the IDs of the chat messages with polls. For a new poll, this is `messageId` from the response of the [vote.Integration.Im.send](./vote.integration.im.send.md) method. If the polls are already in the chat, find the messages using the [im.dialog.messages.get](../chats/messages/im-dialog-messages-get.md) method: messages with polls have `COMPONENT_ID` in `params` equal to `VoteMessage`
- the IDs of the feed posts with polls: `ID` from the response of the [log.blogpost.get](../log/log-blogpost-get.md) method ||
|#

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"moduleId":"Im","entityType":"Bitrix\\Vote\\Attachment\\ImMessageConnector","entityIds":[13,15,17]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/vote.AttachedVote.getMany
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"moduleId":"Im","entityType":"Bitrix\\Vote\\Attachment\\ImMessageConnector","entityIds":[13,15,17],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/vote.AttachedVote.getMany
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type AttachedVoteGetManyResult = {
      items?: {
        ID: number
        VOTE_ID: number
        COUNTER: number
        QUESTIONS: Record<string, unknown>
        ANONYMITY: number
        OPTIONS: number
        userAnswerMap: Record<string, unknown> | []
        canEdit: boolean
        canVote: boolean
        canRevote: boolean
        isVoted: boolean
        signedAttachId: string
        resultUrl: string
        downloadUrl: string
        entityId: number
        isFinished: boolean
      }[]
    }

    try {
      const response = await $b24.actions.v2.call.make<AttachedVoteGetManyResult>({
        method: 'vote.AttachedVote.getMany',
        params: {
          moduleId: 'Im',
          entityType: 'Bitrix\\Vote\\Attachment\\ImMessageConnector',
          entityIds: [13, 15, 17],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        if (result.items) {
          console.info('Votes fetched:', result.items.length, result.items)
        } else {
          console.warn('At least one vote is not found or not accessible')
        }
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
      async function getManyAttachedVotes() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'vote.AttachedVote.getMany',
            params: {
              moduleId: 'Im',
              entityType: 'Bitrix\\Vote\\Attachment\\ImMessageConnector',
              entityIds: [13, 15, 17],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          if (result.items) {
            console.info('Votes fetched:', result.items.length, result.items)
          } else {
            console.warn('At least one vote is not found or not accessible')
          }
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getManyAttachedVotes)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.vote.attached_vote.get_many(
            module_id="Im",
            entity_type="Bitrix\\Vote\\Attachment\\ImMessageConnector",
            entity_ids=[
                13,
                15,
                17,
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
    try {
        $response = $b24Service
            ->core
            ->call(
                'vote.AttachedVote.getMany',
                [
                    'moduleId' => 'Im',
                    'entityType' => 'Bitrix\\Vote\\Attachment\\ImMessageConnector',
                    'entityIds' => [13, 15, 17]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "vote.AttachedVote.getMany",
        {
            "moduleId": "Im",
            "entityType": "Bitrix\\Vote\\Attachment\\ImMessageConnector",
            "entityIds": [13, 15, 17]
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
        'vote.AttachedVote.getMany',
        [
            'moduleId' => 'Im',
            'entityType' => 'Bitrix\\Vote\\Attachment\\ImMessageConnector',
            'entityIds' => [13, 15, 17]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "vote.AttachedVote.getMany", b24.Params{
    	"moduleId":   "Im",
    	"entityType": "Bitrix\\Vote\\Attachment\\ImMessageConnector",
    	"entityIds":  []int{13, 15, 17},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("vote.AttachedVote.getMany: %w", err)
    }

    // The method wraps the response in an object with the "items" key.
    // If at least one poll cannot be retrieved, this key is missing.
    items, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("one of the polls is not found or not available")
    }
    fmt.Printf("%s\n", items)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "moduleId": "Im",
        "entityType": "Bitrix\\Vote\\Attachment\\ImMessageConnector",
        "entityIds": [
            13,
            15,
            17
        ]
    });
    let result: Value = client.call_json("vote.AttachedVote.getMany", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

The example shows one of the three elements of the `items` array.

```json
{
    "result": {
      "items": [
        {
          "ID": 1,
          "VOTE_ID": 1,
          "COUNTER": 1,
          "QUESTIONS": {
            "1": {
              "ID": "1",
              "ACTIVE": "Y",
              "TIMESTAMP_X": "2025-08-05T09:08:31+02:00",
              "VOTE_ID": "1",
              "C_SORT": "10",
              "COUNTER": "1",
              "QUESTION": "How are you?",
              "QUESTION_TYPE": "text",
              "IMAGE_ID": null,
              "DIAGRAM": "Y",
              "DIAGRAM_TYPE": "histogram",
              "REQUIRED": "N",
              "FIELD_TYPE": "0",
              "FIELD_NAME": "bx_vote_event[1][BALLOT][1]",
              "IMAGE": null,
              "ANSWERS": {
                "1": {
                  "ID": "1",
                  "ACTIVE": "Y",
                  "TIMESTAMP_X": "2025-08-05T09:08:31+02:00",
                  "QUESTION_ID": "1",
                  "C_SORT": "10",
                  "IMAGE_ID": null,
                  "MESSAGE": "Great!",
                  "MESSAGE_TYPE": "text",
                  "COUNTER": "1",
                  "FIELD_TYPE": "0",
                  "FIELD_WIDTH": "0",
                  "FIELD_HEIGHT": "0",
                  "FIELD_PARAM": null,
                  "COLOR": "",
                  "REACTION": "",
                  "~FIELD_NAME": "bx_vote_event[1][BALLOT][1]",
                  "FIELD_NAME": "bx_vote_event[1][BALLOT][1]",
                  "MESSAGE_FIELD_NAME": "bx_vote_event[1][MESSAGE][1][1]",
                  "~PERCENT": 100,
                  "PERCENT": 100
                },
                "3": {
                  "ID": "3",
                  "ACTIVE": "Y",
                  "TIMESTAMP_X": "2025-08-05T09:08:31+02:00",
                  "QUESTION_ID": "1",
                  "C_SORT": "20",
                  "IMAGE_ID": null,
                  "MESSAGE": "Best of all!",
                  "MESSAGE_TYPE": "text",
                  "COUNTER": "0",
                  "FIELD_TYPE": "0",
                  "FIELD_WIDTH": "0",
                  "FIELD_HEIGHT": "0",
                  "FIELD_PARAM": null,
                  "COLOR": "",
                  "REACTION": "",
                  "~FIELD_NAME": "bx_vote_event[1][BALLOT][1]",
                  "FIELD_NAME": "bx_vote_event[1][BALLOT][1]",
                  "MESSAGE_FIELD_NAME": "bx_vote_event[1][MESSAGE][1][3]",
                  "~PERCENT": 0,
                  "PERCENT": 0
                },
                "5": {
                  "ID": "5",
                  "ACTIVE": "Y",
                  "TIMESTAMP_X": "2025-08-05T09:08:31+02:00",
                  "QUESTION_ID": "1",
                  "C_SORT": "30",
                  "IMAGE_ID": null,
                  "MESSAGE": "What's up??",
                  "MESSAGE_TYPE": "text",
                  "COUNTER": "0",
                  "FIELD_TYPE": "0",
                  "FIELD_WIDTH": "0",
                  "FIELD_HEIGHT": "0",
                  "FIELD_PARAM": null,
                  "COLOR": "",
                  "REACTION": "",
                  "~FIELD_NAME": "bx_vote_event[1][BALLOT][1]",
                  "FIELD_NAME": "bx_vote_event[1][BALLOT][1]",
                  "MESSAGE_FIELD_NAME": "bx_vote_event[1][MESSAGE][1][5]",
                  "~PERCENT": 0,
                  "PERCENT": 0
                }
              }
            }
          },
          "ANONYMITY": 1,
          "OPTIONS": 1,
          "userAnswerMap": {
            "1": {
              "1": {
                "EVENT_ID": "1",
                "EVENT_QUESTION_ID": "1",
                "ANSWER_ID": "1",
                "ID": "1",
                "MESSAGE": ""
              }
            }
          },
          "canEdit": true,
          "canVote": false,
          "canRevote": true,
          "isVoted": true,
          "signedAttachId": "1.52280488561bf567f33cf03b5ce353e154a9c3552b51b2ffb67be3bb7f26f986",
          "resultUrl": "/vote-result/me7hn922bm011mbf",
          "downloadUrl": "/bitrix/services/main/ajax.php?action=vote.AttachedVote.download&SITE_ID=s1&signedAttachId=1.52280488561bf567f33cf03b5ce353e154a9c3552b51b2ffb67be3bb7f26f986",
          "entityId": 13,
          "isFinished": false
        }
      ]
    },
    "time": {
      "start": 1754402559.791454,
      "finish": 1754402559.82089,
      "duration": 0.02943587303161621,
      "processing": 0.017578840255737305,
      "date_start": "2025-08-05T17:02:39+02:00",
      "date_finish": "2025-08-05T17:02:39+02:00",
      "operating_reset_at": 1754403159,
      "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`\|`array`](../data-types.md) | The root element of the response. If the method returned no polls, the value is an empty array ||
|| **items**
[`object[]`](../data-types.md) | An array of polls [(detailed description)](#items). Contained in `result` ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

#### Element of the items Array {#items}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../data-types.md) | The ID of the attached poll. Pass it in the `attachId` parameter of other methods, for example [vote.AttachedVote.getAnswerVoted](./vote.attachedvote.getAnswerVoted.md) ||
|| **VOTE_ID**
[`integer`](../data-types.md) | The ID of the poll itself. It cannot be used as `attachId` ||
|| **COUNTER**
[`integer`](../data-types.md) | The number of users who voted ||
|| **QUESTIONS**
[`object`](../data-types.md) | The poll questions. The object key is the question ID, and the value is the question data and the `ANSWERS` object with the answer options. The fields are described in the [vote.AttachedVote.get](./vote.attachedvote.get.md#question) method ||
|| **ANONYMITY**
[`integer`](../data-types.md) | The anonymity of the poll, possible values:
- `0` — not specified, votes are visible, as with `1`
- `1` — votes are visible
- `2` — the poll is anonymous ||
|| **OPTIONS**
[`integer`](../data-types.md) | The poll settings, the sum of the values:
- `0` — no settings enabled
- `1` — revoting is allowed
- `2` — in the interface, only the poll author can see the results

For example, `3` means that both settings are enabled ||
|| **userAnswerMap**
[`object`\|`array`](../data-types.md) | The answers of the current user. The first-level key is the question ID, the second-level key is the answer option ID, and the value is the answer data. The fields are described in the [vote.AttachedVote.get](./vote.attachedvote.get.md#user-answer) method. If the user has not voted, the value is an empty array ||
|| **canEdit**
[`boolean`](../data-types.md) | Can the current user edit the poll ||
|| **canVote**
[`boolean`](../data-types.md) | Can the current user vote ||
|| **canRevote**
[`boolean`](../data-types.md) | Can the current user revote ||
|| **isVoted**
[`boolean`](../data-types.md) | Has the current user already voted ||
|| **signedAttachId**
[`string`](../data-types.md) | The signed ID of the attachment. With it, even a user without access to the chat or post can retrieve the poll data. Share it only with those who are allowed to see the poll ||
|| **resultUrl**
[`string`](../data-types.md) | The URL to view the poll results, without the domain ||
|| **downloadUrl**
[`string`](../data-types.md) | The URL to download the poll results, without the domain ||
|| **entityId**
[`integer`](../data-types.md) | Identifier of the entity to which the poll is attached ||
|| **isFinished**
[`boolean`](../data-types.md) | Is the poll completed ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "100",
    "error_description": "Could not find value for parameter {entityIds}"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Could not find value for parameter {entityIds} | A required parameter is not passed. Its name is given in curly braces ||
|| `400` | `100` | Invalid value {1} to match with parameter {entityIds}. Should be value of type array. | A number is passed in `entityIds`. Pass an array even for a single ID ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./vote.attachedvote.download.md)
- [{#T}](./vote.attachedvote.get.md)
- [{#T}](./vote.attachedvote.getAnswerVoted.md)
- [{#T}](./vote.attachedvote.getWithVoted.md)
- [{#T}](./vote.attachedvote.recall.md)
- [{#T}](./vote.attachedvote.resume.md)
- [{#T}](./vote.attachedvote.stop.md)
- [{#T}](./vote.attachedvote.vote.md)
- [{#T}](./vote.integration.im.send.md)
