# Update Task Result tasks.task.result.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`tasks`](../../scopes/permissions.md)
>
> Who can execute the method: author of the result

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The method `tasks.task.result.update` updates the text of the task result.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Identifier of the result. It is returned by the [tasks.task.result.add](./tasks-task-result-add.md), [tasks.task.result.addfromchatmessage](./tasks-task-result-addfromchatmessage.md), and [tasks.task.result.list](./tasks-task-result-list-rest-v3.md) methods ||
|| **fields***
[`object`](../../data-types.md) | Object with [result fields](#fields) ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **text***
[`string`](../../data-types.md) | New text of the result ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/tasks.task.result.update`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":17,"fields":{"text":"Task has been completed and verified"}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.result.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":17,"fields":{"text":"Task has been completed and verified"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/tasks.task.result.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TaskResultUpdateResult = {
      item: {
        id: number
        taskId: number
        text: string
        authorId: number
        createdAt: ISODate | null
        updatedAt: ISODate | null
        status: string
        fileIds: number[] | null
        rights: {
          edit: boolean
          remove: boolean
        }
        messageId: number | null
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<TaskResultUpdateResult>({
        method: 'tasks.task.result.update',
        params: {
          id: 17,
          fields: {
            text: 'Task has been completed and verified',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.item)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function updateTaskResult() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'tasks.task.result.update',
            params: {
              id: 17,
              fields: {
                text: 'Task has been completed and verified',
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
          console.info(result.item)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateTaskResult)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "text": "Task has been completed and verified",
    }

    try:
        bitrix_response = client.tasks.task.result.update(
            bitrix_id=17,
            fields=fields,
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
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'tasks.task.result.update',
                [
                    'id' => 17,
                    'fields' => [
                        'text' => 'Task has been completed and verified',
                    ],
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
    }
    ```

- BX24.js

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'tasks.task.result.update',
        {
            id: 17,
            fields: {
                text: 'Task has been completed and verified'
            }
        },
        function(result){
            console.info(result.data());
        }
    );
    ```

- PHP CRest

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'tasks.task.result.update',
        [
            'id' => 17,
            'fields' => [
                'text' => 'Task has been completed and verified',
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "tasks.task.result.update", b24.Params{
    	"id": 17,
    	"fields": b24.Params{
    		"text": "Task has been completed and verified",
    	},
    })
    if err != nil {
    	return fmt.Errorf("tasks.task.result.update: %w", err)
    }

    // The method wraps the response in an object with the "item" key.
    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("no item key in the response")
    }

    var item struct {
    	ID        b24.ID `json:"id"`
    	TaskID    b24.ID `json:"taskId"`
    	Text      string `json:"text"`
    	AuthorID  b24.ID `json:"authorId"`
    	CreatedAt string `json:"createdAt"`
    	UpdatedAt string `json:"updatedAt"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.TaskID)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 17,
        "fields": {"text": "Task has been completed and verified"}
    });
    let result: Value = client.call_json("tasks.task.result.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "item": {
            "id": 17,
            "taskId": 51,
            "text": "Task has been completed and verified",
            "authorId": 1,
            "createdAt": "2026-04-30T10:15:00+02:00",
            "updatedAt": "2026-04-30T10:20:00+02:00",
            "status": "open",
            "fileIds": [],
            "rights": {
                "edit": true,
                "remove": true
            },
            "messageId": null
        }
    },
    "time": {
        "start": 1777533600,
        "finish": 1777533600.123456,
        "duration": 0.123456,
        "processing": 0.1,
        "date_start": "2026-04-30T10:20:00+02:00",
        "date_finish": "2026-04-30T10:20:00+02:00",
        "operating_reset_at": 1777534200,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object with response data ||
|| **item**
[`object`](../../data-types.md) | Object of the task result [(detailed description)](#item) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Object item {#item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Result identifier ||
|| **taskId**
[`integer`](../../data-types.md) | Task identifier ||
|| **text**
[`string`](../../data-types.md) | New result text ||
|| **authorId**
[`integer`](../../data-types.md) | Result author identifier ||
|| **createdAt**
[`datetime`](../../data-types.md) | Result creation date ||
|| **updatedAt**
[`datetime`](../../data-types.md) | Result update date ||
|| **status**
[`string`](../../data-types.md) | Result status. Possible values: `open`, `closed` ||
|| **fileIds**
[`array`](../../data-types.md) | Result file identifiers. If there are no files, the method returns `null` or an empty array ||
|| **rights**
[`object`](../../data-types.md) | Current user's rights on the result [(detailed description)](#rights) ||
|| **messageId**
[`integer`](../../data-types.md) | Identifier of the chat message the result was created from. The method retains it when the text is updated. `null` if the result was not created from a message ||
|#

#### Object rights {#rights}

#|
|| **Name**
`type` | **Description** ||
|| **edit**
[`boolean`](../../data-types.md) | Returns `true` if the current user can edit the result ||
|| **remove**
[`boolean`](../../data-types.md) | Returns `true` if the current user can delete the result ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating the request object",
        "validation": [
            {
                "field": "fields",
                "message": "Required field `fields` is missing"
            }
        ]
    }
}
```

{% include notitle [error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `id`
`filter` | At least one required field is not filled: `id`, `filter` | Provide the result identifier in the `id` parameter ||
|| `id`
`filter` | Only one of the values must be provided: `id`, `filter` | Provide only the `id` parameter. The method does not support the `filter` parameter ||
|| `id` | Required field `id` is missing | The request contains `filter` but no `id`. Provide the result identifier in the `id` parameter ||
|| `fields` | Required field `fields` is missing | Provide a `fields` object with the `text` field ||
|#

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `text` | Required field "text" is empty | Provide the new result text in `fields.text` ||
|| — | Add text or a file to the task status summary | An empty string was passed in `fields.text`. Provide non-empty text ||
|| `fileIds`, `status`, and other response fields | Field "#FIELD#" is read-only | Provide only `text` in `fields` ||
|#

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `fields` | Unknown field "#FIELD#" found in entity "ResultDto" | Only provide the `text` field in `fields` ||
|#

#### Access Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

HTTP Status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `id` | Access denied | Call the method on behalf of the result author ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./tasks-task-result-add.md)
- [{#T}](./tasks-task-result-addfromchatmessage.md)
- [{#T}](./tasks-task-result-list-rest-v3.md)
- [{#T}](./tasks-task-result-delete.md)
