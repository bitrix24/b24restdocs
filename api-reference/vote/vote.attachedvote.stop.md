# Stop voting vote.AttachedVote.stop

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`vote`](../scopes/permissions.md)
>
> Who can execute the method: for a poll in a chat — the poll author, for a poll in the feed — the post author or an administrator

The method `vote.AttachedVote.stop` stops a poll. After that, users cannot vote, change their vote, or revoke it. You can resume the poll using the [vote.AttachedVote.resume](./vote.attachedvote.resume.md) method.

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

### 2. By the entity with the poll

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
[`integer`](../data-types.md) | The ID of the entity, possible values:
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
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/vote.AttachedVote.stop
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"attachId":1,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/vote.AttachedVote.stop
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type StopVoteResult = unknown[]

    try {
      const response = await $b24.actions.v2.call.make<StopVoteResult>({
        method: 'vote.AttachedVote.stop',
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
        console.info('Vote stopped successfully, result:', result)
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
      async function stopVote() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'vote.AttachedVote.stop',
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
          console.info('Vote stopped successfully, result:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', stopVote)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.vote.attached_vote.stop(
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
                'vote.AttachedVote.stop',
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
        echo 'Error stopping attached vote: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "vote.AttachedVote.stop",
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
        'vote.AttachedVote.stop',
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
    res, err := client.Core().Call(ctx, "vote.AttachedVote.stop", b24.Params{
    	"attachId": 1,
    })
    if err != nil {
    	return fmt.Errorf("vote.AttachedVote.stop: %w", err)
    }
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"attachId": 1});
    let result: Value = client.call_json("vote.AttachedVote.stop", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": [],
    "time": {
        "start": 1797939209.884966,
        "finish": 1797939209.963945,
        "duration": 0.0789790153503418,
        "processing": 0.07181596755981445,
        "date_start": "2026-12-22T14:33:29+02:00",
        "date_finish": "2026-12-22T14:33:29+02:00",
        "operating_reset_at": 1797939780,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`array`](../data-types.md) | An empty array: the poll is stopped. The same response is returned if the poll was stopped earlier ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "403",
    "error_description": "Internal server error."
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `403` | Internal server error. | The user does not have permission to stop the poll. This is not a server failure ||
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
- [{#T}](./vote.attachedvote.recall.md)
- [{#T}](./vote.attachedvote.resume.md)
- [{#T}](./vote.attachedvote.vote.md)
- [{#T}](./vote.integration.im.send.md)
