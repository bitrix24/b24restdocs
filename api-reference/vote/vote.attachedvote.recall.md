# Recall Your Vote vote.AttachedVote.recall

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`vote`](../scopes/permissions.md)
>
> Who can execute the method: a user who has access to the chat or post with the poll

The method `vote.AttachedVote.recall` revokes the vote of the current user.

{% note warning "" %}

A vote can be revoked only if the poll is active and allows revoting. Otherwise, the vote remains, and the method returns the status `200` and an empty `result`. Check that the response contains the `attach` object.

{% endnote %}

## Method Parameters

There are three ways to call the method.

### 1. By the attached poll ID

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **attachId***
[`integer`](../data-types.md) | The ID of the attached poll: `attach.ID` in the response of the [vote.AttachedVote.get](./vote.attachedvote.get.md) method or the `ID` of an `items` element in the response of the [vote.AttachedVote.getMany](./vote.attachedvote.getMany.md) method ||
|#

### 2. By the poll element

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **moduleId***
[`string`](../data-types.md) | The module ID, possible values:
- `Im` for a poll in a chat
- `blog` for a poll in the feed ||
|| **entityType***
[`string`](../data-types.md) | The object type, possible values as written in JSON:
- `Bitrix\\Vote\\Attachment\\ImMessageConnector` for a poll in a chat
- `Bitrix\\Vote\\Attachment\\BlogPostConnector` for a poll in the feed ||
|| **entityId***
[`integer`](../data-types.md) | The element ID, possible values:
- the ID of the chat message with the poll. For a new poll, this is `messageId` from the response of the [vote.Integration.Im.send](./vote.integration.im.send.md) method. If the poll is already in the chat, find the message using the [im.dialog.messages.get](../chats/messages/im-dialog-messages-get.md) method: a message with a poll has `COMPONENT_ID` in `params` equal to `VoteMessage`
- the ID of the feed post with the poll: `ID` from the response of the [log.blogpost.get](../log/log-blogpost-get.md) method ||
|#

### 3. By the signed ID

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **signedAttachId***
[`string`](../data-types.md) | The signed ID of the attachment: `attach.signedAttachId` in the response of the [vote.AttachedVote.get](./vote.attachedvote.get.md) method ||
|#

### Common Optional Parameter

#|
|| **Name**
`type` | **Description** ||
|| **actionUuid**
[`string`](../data-types.md) | Client-side action identifier up to 1,000 characters long. The value is returned to the request initiator in the Pull event about a voting change and can be used to match the event with the request. By default, an empty string ||
|#

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"attachId":1}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/vote.AttachedVote.recall
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"attachId":1,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/vote.AttachedVote.recall
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type RecallResult = {
      attach?: {
        ID: number
        VOTE_ID: number
        COUNTER: number
        QUESTIONS: Record<string, unknown>
        ANONYMITY: number
        OPTIONS: number
        userAnswerMap: unknown[]
        canEdit: boolean
        canVote: boolean
        canRevote: boolean
        isVoted: boolean
        signedAttachId: string
        resultUrl: string
        downloadUrl: string
        entityId: number
        isFinished: boolean
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<RecallResult>({
        method: 'vote.AttachedVote.recall',
        params: {
          attachId: 1,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        if (result.attach) {
          console.info('Recalled vote attach ID:', result.attach.ID, 'isVoted:', result.attach.isVoted)
        } else {
          console.warn('The vote was not recalled')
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
      async function recallVote() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'vote.AttachedVote.recall',
            params: {
              attachId: 1,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          if (result.attach) {
            console.info('Recalled vote attach ID:', result.attach.ID, 'isVoted:', result.attach.isVoted)
          } else {
            console.warn('The vote was not recalled')
          }
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', recallVote)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.vote.attached_vote.recall(
            attach_id=1,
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
                'vote.AttachedVote.recall',
                [
                    'attachId' => 1
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error recalling vote: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "vote.AttachedVote.recall",
        {
            "attachId": 1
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
        'vote.AttachedVote.recall',
        [
            'attachId' => 1
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "vote.AttachedVote.recall", b24.Params{
    	"attachId": 1,
    })
    if err != nil {
    	return fmt.Errorf("vote.AttachedVote.recall: %w", err)
    }

    // The method wraps the response in an object with the "attach" key.
    // If the vote is not revoked, this key is missing.
    raw, ok := b24.Unwrap(res.Result, "attach")
    if !ok {
    	return fmt.Errorf("the vote is not revoked")
    }

    var item struct {
    	ID        b24.ID `json:"ID"`
    	VoteID    b24.ID `json:"VOTE_ID"`
    	Counter   int    `json:"COUNTER"`
    	Anonymity int    `json:"ANONYMITY"`
    	Options   int    `json:"OPTIONS"`
    	CanEdit   bool   `json:"canEdit"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.VoteID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"attachId": std::env::var("B24_ATTACH_ID")?});
    let result: Value = client.call_json("vote.AttachedVote.recall", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
  "result": {
    "attach": {
      "ID": 1,
      "VOTE_ID": 1,
      "COUNTER": 0,
      "QUESTIONS": {
        "1": {
          "ID": "1",
          "ACTIVE": "Y",
          "TIMESTAMP_X": "2025-08-05T09:08:31+02:00",
          "VOTE_ID": "1",
          "C_SORT": "10",
          "COUNTER": 0,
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
              "COUNTER": 0,
              "FIELD_TYPE": "0",
              "FIELD_WIDTH": "0",
              "FIELD_HEIGHT": "0",
              "FIELD_PARAM": null,
              "COLOR": "",
              "REACTION": "",
              "~FIELD_NAME": "bx_vote_event[1][BALLOT][1]",
              "FIELD_NAME": "bx_vote_event[1][BALLOT][1]",
              "MESSAGE_FIELD_NAME": "bx_vote_event[1][MESSAGE][1][1]",
              "~PERCENT": 0,
              "PERCENT": 0
            },
            "3": {
              "ID": "3",
              "ACTIVE": "Y",
              "TIMESTAMP_X": "2025-08-05T09:08:31+02:00",
              "QUESTION_ID": "1",
              "C_SORT": "20",
              "IMAGE_ID": null,
              "MESSAGE": "Better than anyone!",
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
      "userAnswerMap": [],
      "canEdit": true,
      "canVote": true,
      "canRevote": true,
      "isVoted": false,
      "signedAttachId": "1.52280488561bf567f33cf03b5ce353e154a9c3552b51b2ffb67be3bb7f26f986",
      "resultUrl": "/vote-result/me7hn922bm011mbf",
      "downloadUrl": "/bitrix/services/main/ajax.php?action=vote.AttachedVote.download&SITE_ID=s1&signedAttachId=1.52280488561bf567f33cf03b5ce353e154a9c3552b51b2ffb67be3bb7f26f986",
      "entityId": 13,
      "isFinished": false
    }
  },
  "time": {
    "start": 1754461747.345456,
    "finish": 1754461747.393074,
    "duration": 0.04761815071105957,
    "processing": 0.03604316711425781,
    "date_start": "2025-08-06T09:29:07+02:00",
    "date_finish": "2025-08-06T09:29:07+02:00",
    "operating_reset_at": 1754462347,
    "operating": 0
  }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`\|`array`](../data-types.md) | The root element of the response. Contains the `attach` object with information about the poll [(detailed description)](#attach). If the user has not voted, the method also returns `attach`. If the vote cannot be revoked, the value is an empty array ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

#### Response Element attach {#attach}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../data-types.md) | The ID of the attached vote ||
|| **VOTE_ID**
[`integer`](../data-types.md) | The ID of the vote itself ||
|| **COUNTER**
[`integer`](../data-types.md) | The number of users who voted ||
|| **QUESTIONS**
[`object`](../data-types.md) | The poll questions. The object key is the question ID, and the value is the question data and the `ANSWERS` object with the answer options. The fields are described in the [vote.AttachedVote.get](./vote.attachedvote.get.md#question) method. When a vote is revoked, the `COUNTER` values of the question and of the option from which the vote was removed are returned as numbers. For the other options, `COUNTER` is returned as a string ||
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
[`array`](../data-types.md) | The answers of the current user. After the vote is revoked, the value is an empty array ||
|| **canEdit**
[`boolean`](../data-types.md) | Can the current user edit the poll ||
|| **canVote**
[`boolean`](../data-types.md) | Can the current user vote ||
|| **canRevote**
[`boolean`](../data-types.md) | Can the current user re-vote ||
|| **isVoted**
[`boolean`](../data-types.md) | Has the current user already voted ||
|| **signedAttachId**
[`string`](../data-types.md) | The signed ID of the attachment ||
|| **resultUrl**
[`string`](../data-types.md) | The URL to view the poll results, without the domain ||
|| **downloadUrl**
[`string`](../data-types.md) | The URL to download the poll results, without the domain ||
|| **entityId**
[`integer`](../data-types.md) | The ID of the element to which the poll is attached ||
|| **isFinished**
[`boolean`](../data-types.md) | Is the poll finished ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "ATTACH_NOT_FOUND",
    "error_description": "Attach not found"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `0` | Attach read access denied | The user does not have access to the chat or post with the poll ||
|| `400` | `ATTACH_NOT_FOUND` | Attach not found | The poll was not found ||
|| `400` | `100` | Could not find value for parameter {moduleId} | The poll is not specified. Pass `attachId`, `signedAttachId`, or the `moduleId` + `entityType` + `entityId` combination ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./vote.attachedvote.download.md)
- [{#T}](./vote.attachedvote.get.md)
- [{#T}](./vote.attachedvote.getAnswerVoted.md)
- [{#T}](./vote.attachedvote.getMany.md)
- [{#T}](./vote.attachedvote.getWithVoted.md)
- [{#T}](./vote.attachedvote.resume.md)
- [{#T}](./vote.attachedvote.stop.md)
- [{#T}](./vote.attachedvote.vote.md)
- [{#T}](./vote.integration.im.send.md)
