# Get Data of Attached Vote vote.AttachedVote.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`vote`](../scopes/permissions.md)
>
> Who can execute the method: a user who has access to the chat or post with the poll. With the `signedAttachId` parameter, access is not required

The method `vote.AttachedVote.get` returns the data of a poll attached to a chat message or a feed post: the questions, the answer options, the number of votes, and the answers of the current user.

## Method Parameters

There are three options for calling the method.

### 1. By Attached Poll ID

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **attachId***
[`integer`](../data-types.md) | The ID of the attached poll. To retrieve it:
- for a poll in a chat, call this method using the second option, through the item that contains the poll, and take `attach.ID` from the response
- for a poll in the feed, call the [log.blogpost.get](../log/log-blogpost-get.md) method and take `VALUE` from the `UF_BLOG_POST_VOTE` field ||
|#

### 2. By Poll Element

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **moduleId***
[`string`](../data-types.md) | Module ID, possible values:
- `Im` for a poll in a chat
- `blog` for a poll in the feed ||
|| **entityType***
[`string`](../data-types.md) | The object type, possible values as written in JSON:
- `Bitrix\\Vote\\Attachment\\ImMessageConnector` for a poll in a chat
- `Bitrix\\Vote\\Attachment\\BlogPostConnector` for a poll in the feed ||
|| **entityId***
[`integer`](../data-types.md) | Element ID, possible values:
- the ID of the chat message with the poll. For a new poll, this is `messageId` from the response of the [vote.Integration.Im.send](./vote.integration.im.send.md) method. If the poll is already in the chat, find the message using the [im.dialog.messages.get](../chats/messages/im-dialog-messages-get.md) method: a message with a poll has `COMPONENT_ID` in `params` equal to `VoteMessage`
- the ID of the feed post with the poll: `ID` from the response of the [log.blogpost.get](../log/log-blogpost-get.md) method ||
|#

### 3. By Signed ID

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **signedAttachId***
[`string`](../data-types.md) | The signed ID of the attachment. This same method returns it in `attach.signedAttachId`.

With this ID, even a user without access to the chat or post can retrieve the poll data. Share it only with those who are allowed to see the poll ||
|#

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

Example of a call by attached poll ID.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"attachId":1}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/vote.AttachedVote.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"attachId":1,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/vote.AttachedVote.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type AttachedVoteGetResult = {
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
    }

    try {
      const response = await $b24.actions.v2.call.make<AttachedVoteGetResult>({
        method: 'vote.AttachedVote.get',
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
        console.info(result.attach.ID, result.attach.signedAttachId, result.attach.isVoted)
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
      async function getAttachedVote() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'vote.AttachedVote.get',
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
          console.info(result.attach.ID, result.attach.signedAttachId, result.attach.isVoted)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getAttachedVote)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.vote.attached_vote.get(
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
                'vote.AttachedVote.get',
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
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "vote.AttachedVote.get",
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
        'vote.AttachedVote.get',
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
    res, err := client.Core().Call(ctx, "vote.AttachedVote.get", b24.Params{
    	"attachId": 1,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("vote.AttachedVote.get: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"attachId": 1});
    let result: Value = client.call_json("vote.AttachedVote.get", &params).await?;
    ```

{% endlist %}

Example of a call through the item that contains the poll.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"moduleId":"Im","entityType":"Bitrix\\Vote\\Attachment\\ImMessageConnector","entityId":13}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/vote.AttachedVote.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"moduleId":"Im","entityType":"Bitrix\\Vote\\Attachment\\ImMessageConnector","entityId":13,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/vote.AttachedVote.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type AttachedVoteGetResult = {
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
    }

    try {
      const response = await $b24.actions.v2.call.make<AttachedVoteGetResult>({
        method: 'vote.AttachedVote.get',
        params: {
          moduleId: 'Im',
          entityType: 'Bitrix\\Vote\\Attachment\\ImMessageConnector',
          entityId: 13,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.attach.ID, result.attach.signedAttachId, result.attach.isVoted)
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
      async function getAttachedVoteByEntity() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'vote.AttachedVote.get',
            params: {
              moduleId: 'Im',
              entityType: 'Bitrix\\Vote\\Attachment\\ImMessageConnector',
              entityId: 13,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.attach.ID, result.attach.signedAttachId, result.attach.isVoted)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getAttachedVoteByEntity)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.vote.attached_vote.get(
            module_id="Im",
            entity_type="Bitrix\\Vote\\Attachment\\ImMessageConnector",
            entity_id=13,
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
                'vote.AttachedVote.get',
                [
                    'moduleId' => 'Im',
                    'entityType' => 'Bitrix\\Vote\\Attachment\\ImMessageConnector',
                    'entityId' => 13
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
        "vote.AttachedVote.get",
        {
            "moduleId": "Im",
            "entityType": "Bitrix\\Vote\\Attachment\\ImMessageConnector",
            "entityId": 13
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
        'vote.AttachedVote.get',
        [
            'moduleId' => 'Im',
            'entityType' => 'Bitrix\\Vote\\Attachment\\ImMessageConnector',
            'entityId' => 13
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "vote.AttachedVote.get", b24.Params{
    	"moduleId":   "Im",
    	"entityType": "Bitrix\\Vote\\Attachment\\ImMessageConnector",
    	"entityId":   13,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("vote.AttachedVote.get: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "moduleId": "Im",
        "entityType": "Bitrix\\Vote\\Attachment\\ImMessageConnector",
        "entityId": 13
    });
    let result: Value = client.call_json("vote.AttachedVote.get", &params).await?;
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
[`object`](../data-types.md) | The root element of the response. Contains the `attach` object with information about the attached poll [(detailed description)](#attach) ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

#### Response Element attach {#attach}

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
- `2` — in the interface, only the poll author can see the results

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
[`integer`](../data-types.md) | ID of the element to which the poll is attached ||
|| **isFinished**
[`boolean`](../data-types.md) | Is the poll finished ||
|#

#### Question Object {#question}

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

#### Answer Option Object {#answer}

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

#### User Answer Object {#user-answer}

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
- [{#T}](./vote.attachedvote.getAnswerVoted.md)
- [{#T}](./vote.attachedvote.getMany.md)
- [{#T}](./vote.attachedvote.getWithVoted.md)
- [{#T}](./vote.attachedvote.recall.md)
- [{#T}](./vote.attachedvote.resume.md)
- [{#T}](./vote.attachedvote.stop.md)
- [{#T}](./vote.attachedvote.vote.md)
- [{#T}](./vote.integration.im.send.md)
