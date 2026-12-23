# Get the list of users who voted for the answer vote.AttachedVote.getAnswerVoted

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`vote`](../scopes/permissions.md)
>
> Who can execute the method: a user who has access to the chat or post with the poll. With the `signedAttachId` parameter, access is not required

The method `vote.AttachedVote.getAnswerVoted` returns a list of users who voted for the specified answer option. In an anonymous poll, the list is empty and `total` is `0`.

## Method Parameters

There are three ways to call the method.

### 1. By the attached poll ID

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **attachId***
[`integer`](../data-types.md) | The ID of the attached poll: `attach.ID` in the response of the [vote.AttachedVote.get](./vote.attachedvote.get.md) method or the `ID` of an `items` element in the response of the [vote.AttachedVote.getMany](./vote.attachedvote.getMany.md) method ||
|| **answerId***
[`integer`](../data-types.md) | The answer option ID: a key of the `ANSWERS` object in the response of the [vote.AttachedVote.get](./vote.attachedvote.get.md) and [vote.AttachedVote.getMany](./vote.attachedvote.getMany.md) methods ||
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
[`integer`](../data-types.md) | The ID of the element, possible values:
- the ID of the chat message with the poll. For a new poll, this is `messageId` from the response of the [vote.Integration.Im.send](./vote.integration.im.send.md) method. If the poll is already in the chat, find the message using the [im.dialog.messages.get](../chats/messages/im-dialog-messages-get.md) method: a message with a poll has `COMPONENT_ID` in `params` equal to `VoteMessage`
- the ID of the feed post with the poll: `ID` from the response of the [log.blogpost.get](../log/log-blogpost-get.md) method ||
|| **answerId***
[`integer`](../data-types.md) | The answer option ID: a key of the `ANSWERS` object in the response of the [vote.AttachedVote.get](./vote.attachedvote.get.md) and [vote.AttachedVote.getMany](./vote.attachedvote.getMany.md) methods ||
|#

### 3. By the signed ID

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **signedAttachId***
[`string`](../data-types.md) | The signed ID of the attachment: `attach.signedAttachId` in the response of the [vote.AttachedVote.get](./vote.attachedvote.get.md) method.

With this ID, even a user without access to the chat or post can retrieve the poll data. Share it only with those who are allowed to see the poll ||
|| **answerId***
[`integer`](../data-types.md) | The answer option ID: a key of the `ANSWERS` object in the response of the [vote.AttachedVote.get](./vote.attachedvote.get.md) and [vote.AttachedVote.getMany](./vote.attachedvote.getMany.md) methods ||
|#

### Common Optional Parameters

#|
|| **Name**
`type` | **Description** ||
|| **userForMobileFormat**
[`boolean`](../data-types.md) | The format of the voter data, possible values:
- `false` — the fields `ID`, `NAME`, `IMAGE`, `WORK_POSITION`
- `true` — the fields for the mobile app, for example `id`, `fullName`, `email`, `workPosition`, `avatarSize100`

By default, `false` ||
|| **start**
[`integer`](../data-types.md) | This parameter is used to manage pagination.

The page size is 50 records. To retrieve the second page, pass `50`, the third — `100`, and so on.

The formula for calculating the `start` parameter value:

`start = (N - 1) * 50`, where `N` is the page number

Request the next page only if the response contains `next`. If the requested page does not exist, the method returns the first one ||
|#

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"attachId":1,"answerId":1}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/vote.AttachedVote.getAnswerVoted
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"attachId":1,"answerId":1,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/vote.AttachedVote.getAnswerVoted
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type GetAnswerVotedResult = {
      items: {
        ID: number
        NAME: string
        IMAGE: string | null
        WORK_POSITION: string | null
      }[]
    }

    try {
      const response = await $b24.actions.v2.call.make<GetAnswerVotedResult>({
        method: 'vote.AttachedVote.getAnswerVoted',
        params: {
          attachId: 1,
          answerId: 1,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Voted users:', result.items.length, result.items)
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
      async function getAnswerVoted() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'vote.AttachedVote.getAnswerVoted',
            params: {
              attachId: 1,
              answerId: 1,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Voted users:', result.items.length, result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getAnswerVoted)
    </script>
    ```

- Python

    Example

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.vote.attached_vote.get_answer_voted(
            attach_id=1,
            answer_id=1,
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

    Example `as_list`: retrieving all pages as a single list

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.vote.attached_vote.get_answer_voted(
            attach_id=1,
            answer_id=1,
        ).as_list().response
        result = bitrix_response.result
        for item in result:
            print(item)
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
                'vote.AttachedVote.getAnswerVoted',
                [
                    'attachId' => 1,
                    'answerId' => 1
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
        "vote.AttachedVote.getAnswerVoted",
        {
            "attachId": 1,
            "answerId": 1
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
        'vote.AttachedVote.getAnswerVoted',
        [
            'attachId' => 1,
            'answerId' => 1
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "vote.AttachedVote.getAnswerVoted", b24.Params{
    	"attachId": 1,
    	"answerId": 1,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("vote.AttachedVote.getAnswerVoted: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"attachId": 1, "answerId": 1});
    let result: Value = client.call_json("vote.AttachedVote.getAnswerVoted", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "items": [
            {
                "ID": 1,
                "NAME": "Alex",
                "IMAGE": "https:\/\/your-domain.bitrix24.com\/b13743910\/resize_cache\/2267\/cec8d72046af30148f6f5b573a3a0aa8\/main\/c7b\/c7bd44b1babaa54438ce1b\/d5fb56b94dc2c3c2c595a4895.jpg",
                "WORK_POSITION": ""
            }
        ]
    },
    "total": 1,
    "time": {
        "start": 1755076703.233388,
        "finish": 1755076703.264925,
        "duration": 0.03153705596923828,
        "processing": 0.029319047927856445,
        "date_start": "2025-08-13T12:18:23+02:00",
        "date_finish": "2025-08-13T12:18:23+02:00",
        "operating_reset_at": 1755077303,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../data-types.md) | The root element of the response ||
|| **items**
[`object[]`](../data-types.md) | An array of users who voted, contained in `result`. The fields returned when `userForMobileFormat` = `false` are described in the table below [(detailed description)](#items) ||
|| **total**
[`integer`](../data-types.md) | The total number of users who voted for the answer option ||
|| **next**
[`integer`](../data-types.md) | The `start` value for the next page. Not returned on the last page ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

#### Element of the items Array {#items}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../data-types.md) | The user ID ||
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
|| `400` | `403` | Internal server error. | The poll has no answer option `answerId`. This is not a server failure ||
|| `400` | `0` | Attach read access denied | The user does not have access to the chat or post with the poll ||
|| `400` | `ATTACH_NOT_FOUND` | Attach not found | The poll was not found ||
|| `400` | `100` | Could not find value for parameter {moduleId} | The poll is not specified. Pass `attachId`, `signedAttachId`, or the `moduleId` + `entityType` + `entityId` combination ||
|| `400` | `100` | Could not find value for parameter {answerId} | The required parameter `answerId` is not passed ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./vote.attachedvote.download.md)
- [{#T}](./vote.attachedvote.get.md)
- [{#T}](./vote.attachedvote.getMany.md)
- [{#T}](./vote.attachedvote.getWithVoted.md)
- [{#T}](./vote.attachedvote.recall.md)
- [{#T}](./vote.attachedvote.resume.md)
- [{#T}](./vote.attachedvote.stop.md)
- [{#T}](./vote.attachedvote.vote.md)
- [{#T}](./vote.integration.im.send.md)
