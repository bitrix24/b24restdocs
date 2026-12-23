# Get Task Result List v 3.0 tasks.task.result.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`tasks`](../../scopes/permissions.md)
>
> Who can execute the method: any user with access to the task

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The method `tasks.task.result.list` returns a list of task results.

A method with the same name exists in the previous API version: [tasks.task.result.list](./tasks-task-result-list.md) returns the same results in a different format and without pagination.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **order**
[`object`](../../data-types.md) | An object for sorting the list of results in the format `{"field_1": "value_1", ... "field_N": "value_N"}`.

The sorting direction can take the following values:

- `ASC` — ascending
- `DESC` — descending

The field for sorting can take the following values:
- `id` — result identifier
- `authorId` — author identifier of the result
- `createdAt` — creation date of the result
- `updatedAt` — update date of the result
- `status` — status of the result
- `messageId` — chat message identifier ||
|| **filter***
[`array`](../../data-types.md) | An array of conditions for filtering the list of results. Be sure to pass the condition for `taskId`, for example, `["taskId", 51]`.

Each condition is an array with the field name, operator, and value. For the operator `=`, you can only pass the field name and value.

Condition formats:
- `["taskId", 51]`
- `["id", ">=", 17]`
- `["id", "in", [17, 18, 19]]`

Operators:

- `=` — equals
- `>` — greater than
- `<` — less than
- `<=` — less than or equal to
- `>=` — greater than or equal to
- `!=` — not equal
- `in` — is in the list of values
- `between` — is within the range of values

The filterable field can take the following values:
- `taskId` — task identifier, only with the `=` operator: for `in`, `>`, and other operators, the method returns the `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION` error
- `id` — result identifier
- `authorId` — author identifier of the result
- `status` — status of the result: `open` or `closed`
- `messageId` — chat message identifier from which the result was created ||
|| **select**
[`array`](../../data-types.md) | An array of fields to select.

If the parameter is not passed, the method returns all fields except `author`.

The field can take the following values:
- `id` — result identifier
- `taskId` — task identifier
- `text` — result text
- `authorId` — author identifier of the result
- `author` — author data
- `createdAt` — creation date of the result
- `updatedAt` — update date of the result
- `status` — status of the result
- `fileIds` — identifiers of result files
- `rights` — current user's rights on the result
- `messageId` — chat message identifier ||
|| **pagination**
[`object`](../../data-types.md) | An object for managing pagination.

Pagination parameters:
- `page` — page number, starting from `1`
- `limit` — number of items per page, `50` by default. The method reduces a value greater than `1000` to `1000`, and for `0` or a negative value returns the `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION` error
- `offset` — offset from the beginning of the list. If you pass `page` and `limit`, the method calculates the offset itself ||
|#

{% note warning "" %}

The `status` filter accepts only `open` and `closed`. The method ignores any other value without an error and returns results with any status.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/tasks.task.result.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["taskId",51]],"select":["id","taskId","text","authorId","createdAt","status","messageId"],"order":{"createdAt":"DESC"},"pagination":{"limit":10,"offset":0}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.result.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["taskId",51]],"select":["id","taskId","text","authorId","createdAt","status","messageId"],"order":{"createdAt":"DESC"},"pagination":{"limit":10,"offset":0},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/tasks.task.result.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TaskResultListResult = {
      items: {
        id: number
        taskId: number
        text: string
        authorId: number
        createdAt: ISODate
        status: string
        messageId: number | null
      }[]
    }

    try {
      const response = await $b24.actions.v3.call.make<TaskResultListResult>({
        method: 'tasks.task.result.list',
        params: {
          filter: [
            ['taskId', 51],
          ],
          select: ['id', 'taskId', 'text', 'authorId', 'createdAt', 'status', 'messageId'],
          order: {
            createdAt: 'DESC',
          },
          pagination: {
            limit: 10,
            offset: 0,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.items)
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
      async function fetchTaskResults() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'tasks.task.result.list',
            params: {
              filter: [
                ['taskId', 51],
              ],
              select: ['id', 'taskId', 'text', 'authorId', 'createdAt', 'status', 'messageId'],
              order: {
                createdAt: 'DESC',
              },
              pagination: {
                limit: 10,
                offset: 0,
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
          console.info(result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchTaskResults)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    filter = [
        [
            "taskId",
            51,
        ],
    ]

    select = [
        "id",
        "taskId",
        "text",
        "authorId",
        "createdAt",
        "status",
        "messageId",
    ]

    order = {
        "createdAt": "DESC",
    }

    pagination = {
        "limit": 10,
        "offset": 0,
    }

    try:
        bitrix_response = client.tasks.task.result.list(
            filter=filter,
            select=select,
            order=order,
            pagination=pagination,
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
                'tasks.task.result.list',
                [
                    'filter' => [
                        ['taskId', 51],
                    ],
                    'select' => ['id', 'taskId', 'text', 'authorId', 'createdAt', 'status', 'messageId'],
                    'order' => [
                        'createdAt' => 'DESC',
                    ],
                    'pagination' => [
                        'limit' => 10,
                        'offset' => 0,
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
        'tasks.task.result.list',
        {
            filter: [
                ['taskId', 51]
            ],
            select: ['id', 'taskId', 'text', 'authorId', 'createdAt', 'status', 'messageId'],
            order: {
                createdAt: 'DESC'
            },
            pagination: {
                limit: 10,
                offset: 0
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
        'tasks.task.result.list',
        [
            'filter' => [
                ['taskId', 51],
            ],
            'select' => ['id', 'taskId', 'text', 'authorId', 'createdAt', 'status', 'messageId'],
            'order' => [
                'createdAt' => 'DESC',
            ],
            'pagination' => [
                'limit' => 10,
                'offset' => 0,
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
    res, err := client.Core().Call(ctx, "tasks.task.result.list", b24.Params{
    	"filter": []any{
    		[]any{"taskId", 51},
    	},
    	"select": []string{"id", "taskId", "text", "authorId", "createdAt", "status", "messageId"},
    	"order": b24.Params{
    		"createdAt": "DESC",
    	},
    	"pagination": b24.Params{
    		"limit":  10,
    		"offset": 0,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("tasks.task.result.list: %w", err)
    }

    // The method wraps the response in an object with the "items" key.
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("no items key in the response")
    }

    var items []struct {
    	ID        b24.ID `json:"id"`
    	TaskID    b24.ID `json:"taskId"`
    	Text      string `json:"text"`
    	AuthorID  b24.ID `json:"authorId"`
    	CreatedAt string `json:"createdAt"`
    	Status    string `json:"status"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "filter": [["taskId", 51]],
        "select": [
            "id",
            "taskId",
            "text",
            "authorId",
            "createdAt",
            "status",
            "messageId"
        ],
        "order": {"createdAt": "DESC"},
        "pagination": {"limit": 10, "offset": 0}
    });
    let result: Value = client.call_json("tasks.task.result.list", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 17,
                "taskId": 51,
                "text": "Task work completed",
                "authorId": 1,
                "createdAt": "2026-04-30T10:15:00+02:00",
                "status": "open",
                "messageId": null
            }
        ]
    },
    "time": {
        "start": 1777533300,
        "finish": 1777533300.123456,
        "duration": 0.123456,
        "processing": 0.1,
        "date_start": "2026-04-30T10:15:00+02:00",
        "date_finish": "2026-04-30T10:15:00+02:00",
        "operating_reset_at": 1777533900,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | An object with response data [(detailed description)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **items**
[`array`](../../data-types.md) | An array of task results [(detailed description)](#item). The set of fields depends on the `select` parameter ||
|#

#### Element items {#item}

The `id` field is always returned, even if it is not in `select`.

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Result identifier ||
|| **taskId**
[`integer`](../../data-types.md) | Task identifier ||
|| **text**
[`string`](../../data-types.md) | Result text ||
|| **authorId**
[`integer`](../../data-types.md) | Result author identifier ||
|| **author**
[`object`](../../data-types.md) | Author data [(detailed description)](#author). The method returns the field only if you specify it in `select` ||
|| **createdAt**
[`datetime`](../../data-types.md) | Date and time the result was created in ISO 8601 format ||
|| **updatedAt**
[`datetime`](../../data-types.md) | Date and time the result was last modified in ISO 8601 format ||
|| **status**
[`string`](../../data-types.md) | Result status: `open` — open, `closed` — closed ||
|| **fileIds**
[`array`](../../data-types.md) | Result file identifiers. If there are no files, the method returns `null` or an empty array, so check for both values ||
|| **rights**
[`object`](../../data-types.md) | Current user's rights on the result [(detailed description)](#rights) ||
|| **messageId**
[`integer`](../../data-types.md) | Identifier of the chat message the result was created from. `null` if the result was not created from a message ||
|#

#### Object author {#author}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | User identifier ||
|| **name**
[`string`](../../data-types.md) | User's first and last name ||
|| **role**
[`string`](../../data-types.md) | User role. Can be `null` ||
|| **gender**
[`string`](../../data-types.md) | Gender: `M` or `F` ||
|| **email**
[`string`](../../data-types.md) | User's email ||
|| **externalAuthId**
[`string`](../../data-types.md) | External authentication code. `null` for regular employees ||
|| **rights**
[`array`](../../data-types.md) | User rights. In the response of this method, it is an empty array ||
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

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating the request object",
        "validation": [
            {
                "field": "filter",
                "message": "The field value cannot be empty"
            }
        ]
    }
}
```

{% include notitle [error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `filter` | The field value cannot be empty | Pass the filter as an array of conditions ||
|| `taskId` | The `taskId` field requires an `int` data type for this request | Pass `taskId` as a number ||
|| `#FIELD#` | DTO "ResultDto" in field "#FIELD#" requires attribute "Filterable" to perform this request | Filter only by the `taskId`, `id`, `authorId`, `status`, and `messageId` fields ||
|| `#FIELD#` | DTO "ResultDto" in field "#FIELD#" requires attribute "Sortable" to perform this request | Sort only by the `id`, `authorId`, `createdAt`, `updatedAt`, `status`, and `messageId` fields ||
|#

Error code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `filter.taskId` | A filter for the required field `taskId` must be specified | Pass a condition for `taskId` in the `filter` parameter ||
|#

Error code: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `filter` | Unable to recognize the filter expression | Pass the filter as an array of conditions ||
|#

Error code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNFILTEROPERATOREXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `filter` | Unknown filter operator | Use operators `=`, `>`, `<`, `<=`, `>=`, `!=`, `in`, `between` ||
|#

Error code: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `pagination` | Unable to recognize the pagination parameter | Pass `page`, `limit`, or `offset` as numbers ||
|#

Error code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `filter`
`select`
`order` | Unknown field `#FIELD#` for entity `ResultDto` | Pass only fields from the list: `id`, `taskId`, `text`, `authorId`, `author`, `createdAt`, `updatedAt`, `status`, `fileIds`, `rights`, `messageId` ||
|#

Error code: `BITRIX_REST_V3_EXCEPTION_INVALIDORDEREXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `order` | Unable to recognize the sorting expression | Pass the sorting direction `ASC` or `DESC` ||
|#

#### Access Error

Error code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

HTTP status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `taskId` | Access denied | Check the user's rights to read the task ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./tasks-task-result-add.md)
- [{#T}](./tasks-task-result-addfromchatmessage.md)
- [{#T}](./tasks-task-result-update.md)
- [{#T}](./tasks-task-result-delete.md)
