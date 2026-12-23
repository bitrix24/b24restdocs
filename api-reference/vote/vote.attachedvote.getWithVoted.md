# Get Voting Data with Voter Information vote.AttachedVote.getWithVoted

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`vote`](../scopes/permissions.md)
>
> Who can execute the method: a user who has access to the chat or post with the poll. With the `signedAttachId` parameter, access is not required

The method `vote.AttachedVote.getWithVoted` returns the data of a poll in a chat or in the feed and a list of voters for each answer option: up to 10 people by default, 50 at most. The full list of voters for an option is returned by the [vote.AttachedVote.getAnswerVoted](./vote.attachedvote.getAnswerVoted.md) method.

## Method Parameters

There are three options for calling the method.

### 1. By Attached Poll ID

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **attachId***
[`integer`](../data-types.md) | The ID of the attached poll: `attach.ID` in the response of the [vote.AttachedVote.get](./vote.attachedvote.get.md) method or the `ID` of an `items` element in the response of the [vote.AttachedVote.getMany](./vote.attachedvote.getMany.md) method ||
|#

### 2. By Poll Element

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

### 3. By Signed ID

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **signedAttachId***
[`string`](../data-types.md) | The signed ID of the attachment: `attach.signedAttachId` in the response of the [vote.AttachedVote.get](./vote.attachedvote.get.md) method.

With this ID, even a user without access to the chat or post can retrieve the poll data. Share it only with those who are allowed to see the poll ||
|#

### Common Optional Parameters

#|
|| **Name**
`type` | **Description** ||
|| **pageSize**
[`integer`](../data-types.md) | The number of voters to return for each answer option, from 1 to 50. If you pass more than 50, the method returns no more than 50. By default, `10` ||
|| **userForMobileFormat**
[`boolean`](../data-types.md) | The format of the voter data, possible values:
- `false` — the fields `ID`, `NAME`, `IMAGE`, `WORK_POSITION`
- `true` — the fields for the mobile app, for example `id`, `fullName`, `email`, `workPosition`, `avatarSize100`

By default, `false` ||
|#

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"attachId":1,"pageSize":10}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/vote.AttachedVote.getWithVoted
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"attachId":1,"pageSize":10,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/vote.AttachedVote.getWithVoted
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type GetWithVotedResult = {
      attach: {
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
      }
      voted: Record<string, Array<{
        ID: number
        NAME: string
        IMAGE: string | null
        WORK_POSITION: string | null
      }>> | []
    }

    try {
      const response = await $b24.actions.v2.call.make<GetWithVotedResult>({
        method: 'vote.AttachedVote.getWithVoted',
        params: {
          attachId: 1,
          pageSize: 10,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Attach ID:', result.attach.ID, '| Is voted:', result.attach.isVoted)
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
      async function getWithVoted() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'vote.AttachedVote.getWithVoted',
            params: {
              attachId: 1,
              pageSize: 10,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Attach ID:', result.attach.ID, '| Is voted:', result.attach.isVoted)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getWithVoted)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.vote.attached_vote.get_with_voted(
            attach_id=1,
            page_size=10,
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
                'vote.AttachedVote.getWithVoted',
                [
                    'attachId' => 1,
                    'pageSize' => 10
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
        "vote.AttachedVote.getWithVoted",
        {
            "attachId": 1,
            "pageSize": 10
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
        'vote.AttachedVote.getWithVoted',
        [
            'attachId' => 1,
            'pageSize' => 10
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "vote.AttachedVote.getWithVoted", b24.Params{
    	"attachId": 1,
    	"pageSize": 10,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("vote.AttachedVote.getWithVoted: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"attachId": 1, "pageSize": 10});
    let result: Value = client.call_json("vote.AttachedVote.getWithVoted", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "attach": {
            "ID": 1,
            "VOTE_ID": 1,
            "COUNTER": 1,
            "QUESTIONS": {
                "1": {
                    "ID": "1",
                    "ACTIVE": "Y",
                    "TIMESTAMP_X": "2025-08-12T11:47:50+02:00",
                    "VOTE_ID": "1",
                    "C_SORT": "10",
                    "COUNTER": "1",
                    "QUESTION": "First test vote",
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
                            "TIMESTAMP_X": "2025-08-12T11:47:50+02:00",
                            "QUESTION_ID": "1",
                            "C_SORT": "10",
                            "IMAGE_ID": null,
                            "MESSAGE": "first option",
                            "MESSAGE_TYPE": "html",
                            "COUNTER": "0",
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
                            "TIMESTAMP_X": "2025-08-12T11:47:50+02:00",
                            "QUESTION_ID": "1",
                            "C_SORT": "20",
                            "IMAGE_ID": null,
                            "MESSAGE": "second option",
                            "MESSAGE_TYPE": "html",
                            "COUNTER": "1",
                            "FIELD_TYPE": "0",
                            "FIELD_WIDTH": "0",
                            "FIELD_HEIGHT": "0",
                            "FIELD_PARAM": null,
                            "COLOR": "",
                            "REACTION": "",
                            "~FIELD_NAME": "bx_vote_event[1][BALLOT][1]",
                            "FIELD_NAME": "bx_vote_event[1][BALLOT][1]",
                            "MESSAGE_FIELD_NAME": "bx_vote_event[1][MESSAGE][1][3]",
                            "~PERCENT": 100,
                            "PERCENT": 100
                        },
                        "5": {
                            "ID": "5",
                            "ACTIVE": "Y",
                            "TIMESTAMP_X": "2025-08-12T11:47:50+02:00",
                            "QUESTION_ID": "1",
                            "C_SORT": "30",
                            "IMAGE_ID": null,
                            "MESSAGE": "third option",
                            "MESSAGE_TYPE": "html",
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
            "ANONYMITY": 0,
            "OPTIONS": 0,
            "userAnswerMap": {
                "1": {
                    "3": {
                        "EVENT_ID": "1",
                        "EVENT_QUESTION_ID": "1",
                        "ANSWER_ID": "3",
                        "ID": "1",
                        "MESSAGE": ""
                    }
                }
            },
            "canEdit": true,
            "canVote": false,
            "canRevote": false,
            "isVoted": true,
            "signedAttachId": "1.d6db75c1a03fe2313547841960f1d4e95906721cf211763be19855fc6aeec45b",
            "resultUrl": "\/vote-result\/qgp3r31sg4vj5vas",
            "downloadUrl": "\/bitrix\/services\/main\/ajax.php?action=vote.AttachedVote.download\u0026SITE_ID=s1\u0026signedAttachId=1.d6db75c1a03fe2313547841960f1d4e95906721cf211763be19855fc6aeec45b",
            "entityId": 32219,
            "isFinished": false
        },
        "voted": {
            "3": [
                {
                    "ID": 1,
                    "NAME": "Alex",
                    "IMAGE": "https:\/\/your-domain.bitrix24.com\/b13743910\/resize_cache\/2267\/cec8d72046af30148f6f5b573a3a0aa8\/main\/c7b\/c7bd44b1bab25dd97d038ce1b\/d5fb56b94dc2c3cd8c006a2c595a4895.jpg",
                    "WORK_POSITION": ""
                }
            ]
        }
    },
    "time": {
        "start": 1755077476.824466,
        "finish": 1755077476.928421,
        "duration": 0.10395503044128418,
        "processing": 0.10184097290039062,
        "date_start": "2025-08-13T12:31:16+02:00",
        "date_finish": "2025-08-13T12:31:16+02:00",
        "operating_reset_at": 1755078076,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../data-types.md) | The root element of the response. Contains information about the poll and the voters [(detailed description)](#result) ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

#### Response Element result {#result}

#|
|| **Name**
`type` | **Description** ||
|| **attach**
[`object`](../data-types.md) | The data of the attached poll [(detailed description)](#attach) ||
|| **voted**
[`object`\|`array`](../data-types.md) | The users who voted. The object key is the answer option ID, and the value is an array of users. The fields returned when `userForMobileFormat` = `false` are described in the table below [(detailed description)](#voted). Options without votes are not included in the object.

If no one has voted or the poll is anonymous, the value is an empty array ||
|#

##### Response Element attach {#attach}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../data-types.md) | The ID of the attached poll. Pass it in the `attachId` parameter ||
|| **VOTE_ID**
[`integer`](../data-types.md) | The ID of the poll itself. It cannot be used as `attachId` ||
|| **COUNTER**
[`integer`](../data-types.md) | The number of users who voted ||
|| **QUESTIONS**
[`object`](../data-types.md) | The poll questions. The object key is the question ID, and the value is the question data [(detailed description)](#question) ||
|| **ANONYMITY**
[`integer`](../data-types.md) | The anonymity of the poll, possible values:
- `0` — not specified, votes are visible, as with `1`
- `1` — votes are visible
- `2` — the poll is anonymous ||
|| **OPTIONS**
[`integer`](../data-types.md) | The poll settings, the sum of the values:
- `0` — no settings enabled
- `1` — revoting is allowed
- `2` — in the interface, only the poll author can see the results, but this method returns them to other users as well

For example, `3` means that both settings are enabled ||
|| **userAnswerMap**
[`object`\|`array`](../data-types.md) | The answers of the current user. The first-level key is the question ID, the second-level key is the answer option ID, and the value is the answer data [(detailed description)](#user-answer). If the user has not voted, the value is an empty array ||
|| **canEdit**
[`boolean`](../data-types.md) | Can the current user edit the poll ||
|| **canVote**
[`boolean`](../data-types.md) | Can the current user vote ||
|| **canRevote**
[`boolean`](../data-types.md) | Can the current user revote ||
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
[`boolean`](../data-types.md) | Is the poll completed ||
|#

##### Question Object {#question}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`string`](../data-types.md) | The question ID ||
|| **ACTIVE**
[`string`](../data-types.md) | Whether the question is active: `Y` or `N` ||
|| **TIMESTAMP_X**
[`datetime`](../data-types.md) | The date the question was modified ||
|| **VOTE_ID**
[`string`](../data-types.md) | The poll ID ||
|| **C_SORT**
[`string`](../data-types.md) | The sort order ||
|| **COUNTER**
[`string`](../data-types.md) | The number of users who answered the question ||
|| **QUESTION**
[`string`](../data-types.md) | The question text ||
|| **QUESTION_TYPE**
[`string`](../data-types.md) | The text format: `text` or `html` ||
|| **IMAGE_ID**
[`string`](../data-types.md) \| `null` | The ID of the question image. If there is no image, the value is `null` ||
|| **DIAGRAM**
[`string`](../data-types.md) | Whether to show the question in the results chart: `Y` or `N` ||
|| **DIAGRAM_TYPE**
[`string`](../data-types.md) | The chart type: `histogram` — histogram, `circle` — pie chart ||
|| **REQUIRED**
[`string`](../data-types.md) | Whether an answer to the question is required: `Y` or `N` ||
|| **FIELD_TYPE**
[`string`](../data-types.md) | The selection type, possible values:
- `0` — a single option
- `1` — multiple options
- `2` — a single option from a drop-down list
- `3` — multiple options from a list
- `99999` — the type is specified separately for each option, in its `FIELD_TYPE` field ||
|| **FIELD_NAME**
[`string`](../data-types.md) | The name of the question field in the poll web form ||
|| **IMAGE**
[`object`](../data-types.md) \| `null` | The data of the question image. If there is no image, the value is `null` ||
|| **ANSWERS**
[`object`](../data-types.md) | The answer options. The object key is the option ID, and the value is its data [(detailed description)](#answer) ||
|#

##### Answer Option Object {#answer}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`string`](../data-types.md) | The answer option ID ||
|| **ACTIVE**
[`string`](../data-types.md) | Whether the option is active: `Y` or `N` ||
|| **TIMESTAMP_X**
[`datetime`](../data-types.md) | The date the option was modified ||
|| **QUESTION_ID**
[`string`](../data-types.md) | The question ID ||
|| **C_SORT**
[`string`](../data-types.md) | The sort order ||
|| **IMAGE_ID**
[`string`](../data-types.md) \| `null` | The ID of the option image. If there is no image, the value is `null` ||
|| **MESSAGE**
[`string`](../data-types.md) | The option text ||
|| **MESSAGE_TYPE**
[`string`](../data-types.md) | The text format: `text` or `html` ||
|| **COUNTER**
[`string`](../data-types.md) | The number of users who selected the option ||
|| **FIELD_TYPE**
[`string`](../data-types.md) | The field type of the option, possible values:
- `0`, `1`, `2`, `3` — the same types as for the question
- `4` — a single-line text field
- `5` — a multi-line text field ||
|| **FIELD_WIDTH**, **FIELD_HEIGHT**
[`string`](../data-types.md) | The width and height of the option field in the poll web form ||
|| **FIELD_PARAM**
[`string`](../data-types.md) \| `null` | The attributes of the option field in the poll web form. If not specified, the value is `null` ||
|| **COLOR**
[`string`](../data-types.md) | The color of the option in the chart ||
|| **REACTION**
[`string`](../data-types.md) | The reaction associated with the option ||
|| **~FIELD_NAME**, **FIELD_NAME**, **MESSAGE_FIELD_NAME**
[`string`](../data-types.md) | The names of the option fields in the poll web form ||
|| **~PERCENT**
[`double`](../data-types.md) | The percentage of respondents to the question who selected this option. Not rounded ||
|| **PERCENT**
[`double`](../data-types.md) | The `~PERCENT` value rounded to two decimal places ||
|#

##### User Answer Object {#user-answer}

#|
|| **Name**
`type` | **Description** ||
|| **EVENT_ID**
[`string`](../data-types.md) | The ID of the selected option record, the same as `ID` ||
|| **EVENT_QUESTION_ID**
[`string`](../data-types.md) | The ID of the question answer record ||
|| **ANSWER_ID**
[`string`](../data-types.md) | The ID of the selected answer option ||
|| **ID**
[`string`](../data-types.md) | The ID of the selected option record ||
|| **MESSAGE**
[`string`](../data-types.md) | The text entered by the user. If a predefined option was selected, the value is an empty string ||
|#

##### Element of the User Array in voted {#voted}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../data-types.md) | User ID ||
|| **NAME**
[`string`](../data-types.md) | The user's name in the format specified in the Bitrix24 settings. If both the first and last names are empty, the value is the user's login ||
|| **IMAGE**
[`string`](../data-types.md) \| `null` | A link to the user image. If there is no image, the value is `null` ||
|| **WORK_POSITION**
[`string`](../data-types.md) \| `null` | The user's job title. If it is not specified, the value is `null` or an empty string ||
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
- [{#T}](./vote.attachedvote.recall.md)
- [{#T}](./vote.attachedvote.resume.md)
- [{#T}](./vote.attachedvote.stop.md)
- [{#T}](./vote.attachedvote.vote.md)
- [{#T}](./vote.integration.im.send.md)
