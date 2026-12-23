# Add Comment to Result tasks.task.result.addFromComment

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`task`](../../scopes/permissions.md)
>
> Who can execute the method: the comment author or an administrator with access to the task

The method `tasks.task.result.addFromComment` pins a comment as the result of task execution.

A user can pin only their own comment as a result. An administrator can pin any user's comment and becomes the author of the result.

{% note warning " " %}

Starting from module version `tasks 25.700.0`, the method does not work in the [new task card](../tasks-new.md) with chat. In the new card, a result is created from a chat message using the REST 3.0 method [tasks.task.result.addfromchatmessage](./tasks-task-result-addfromchatmessage.md).

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **commentId***
[`integer`](../../data-types.md) | The identifier of the comment to be pinned as a result.

You can retrieve it when [adding a new comment](../comment-item/task-comment-item-add.md) or by using the [method to get the list of comments](../comment-item/task-comment-item-get-list.md) ||
|| **params**
[`object`](../../data-types.md) | Response settings. To make the method return information about attached files, pass `{"WITH_FILE_INFO": "Y"}`: the response will contain the `files` field with file identifiers and the `fileInfo` field with their description ||
|#

## Code Examples

{% include [Examples Note](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"commentId":3199}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.result.addFromComment
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"commentId":3199,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/tasks.task.result.addFromComment
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TaskResultAddResult = {
      id: number
      taskId: number
      commentId: number
      createdBy: number
      createdAt: ISODate
      updatedAt: ISODate
      status: number
      text: string
      formattedText: string
      files: null
    }

    try {
      const response = await $b24.actions.v2.call.make<TaskResultAddResult>({
        method: 'tasks.task.result.addFromComment',
        params: {
          commentId: 3199,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.id, result.taskId, result.text)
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
      async function addTaskResultFromComment() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'tasks.task.result.addFromComment',
            params: {
              commentId: 3199,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.id, result.taskId, result.text)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addTaskResultFromComment)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.tasks.task.result.add_from_comment(
            comment_id=3199,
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
                'tasks.task.result.addFromComment',
                [
                    'commentId' => 3199
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding task result from comment: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'tasks.task.result.addFromComment',
        {
            "commentId": 3199
        },
        function(result){
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'tasks.task.result.addFromComment',
        [
            'commentId' => 3199
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "tasks.task.result.addFromComment", b24.Params{
    	"commentId": 3199,
    })
    if err != nil {
    	return fmt.Errorf("tasks.task.result.addFromComment: %w", err)
    }

    var item struct {
    	ID        b24.ID `json:"id"`
    	TaskID    b24.ID `json:"taskId"`
    	CommentID b24.ID `json:"commentId"`
    	CreatedBy int    `json:"createdBy"`
    	CreatedAt string `json:"createdAt"`
    	UpdatedAt string `json:"updatedAt"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.TaskID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"commentId": 3199});
    let result: Value = client.call_json("tasks.task.result.addFromComment", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "id": 21,
        "taskId": 8017,
        "commentId": 3199,
        "createdBy": 503,
        "createdAt": "2025-07-13T14:30:00+02:00",
        "updatedAt": "2025-07-13T14:30:00+02:00",
        "status": 0,
        "text": "Sent documents to the client. The client promises to respond on [B]Monday[\/B].",
        "formattedText": "Sent documents to the client. The client promises to respond on \u003Cb\u003EMonday\u003C\/b\u003E.",
        "files": null
    },
    "time": {
        "start": 1755597246.027815,
        "finish": 1755597246.115861,
        "duration": 0.08804583549499512,
        "processing": 0.05956697463989258,
        "date_start": "2025-08-19T12:54:06+02:00",
        "date_finish": "2025-08-19T12:54:06+02:00",
        "operating_reset_at": 1755597846,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | An object describing the pinned result ||
|| **id**
[`integer`](../../data-types.md) | The identifier of the result ||
|| **taskId**
[`integer`](../../data-types.md) | The identifier of the task ||
|| **commentId**
[`integer`](../../data-types.md) | The identifier of the comment pinned as a result ||
|| **createdBy**
[`integer`](../../data-types.md) | The identifier of the user who pinned the result ||
|| **createdAt**
[`string`](../../data-types.md) | The date and time the original comment was created in ISO 8601 format, not the moment the result was pinned ||
|| **updatedAt**
[`string`](../../data-types.md) | The date and time of the last modification of the result in ISO 8601 format ||
|| **status**
[`integer`](../../data-types.md) | The status of the result. Possible values:
- `0` — result is open
- `1` — result is closed

Bitrix24 closes results when the task is completed, and they remain closed after the task is resumed.

A comment with an open result cannot be pinned again. If the result is closed, the comment can be pinned again
 ||
|| **text**
[`string`](../../data-types.md) | The text of the result ||
|| **formattedText**
[`string`](../../data-types.md) | The formatted text of the result ||
|| **files**
`null` \| [`array`](../../data-types.md) | Identifiers of files attached to the result. If you do not pass `{"WITH_FILE_INFO": "Y"}` in `params`, the field is `null`.

You can also retrieve the list of files using the [tasks.task.result.list](./tasks-task-result-list.md) method ||
|| **fileInfo**
[`object`](../../data-types.md) \| [`array`](../../data-types.md) | Description of attached files: the key is the file identifier, and the value is an object with file data.

The field is returned only if you pass `{"WITH_FILE_INFO": "Y"}` in `params` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error":"0",
    "error_description":"Comment not found."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `0` | Access denied. | The user does not have permission to access the task or the comment does not belong to the user ||
|| `0` | Result already exists. | The comment is already pinned as a result ||
|| `100` | Invalid value {value} to match with parameter {commentId}. Should be value of type int. | The parameter `commentId` has an invalid type value. It should be of type `integer` ||
|| `0` | Comment not found. | A comment with such an identifier does not exist, or the [new task card](../tasks-new.md) is enabled in Bitrix24, where comments became chat messages ||
|| `100` | Could not find value for parameter {commentId} | The required parameter `commentId` is not passed ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./tasks-task-result-list.md)
- [{#T}](./tasks-task-result-delete-from-comment.md)