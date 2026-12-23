# Get Task List v 3.0 tasks.task.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`tasks`](../scopes/permissions.md)
>
> Who can execute the method: any user

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../rest-v3.md).

{% endnote %}

The `tasks.task.list` method returns a list of tasks based on the specified conditions.

Access to the data depends on permissions:
- An administrator sees all tasks
- A manager sees the tasks of their employees
- Others see only the tasks available to them

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../data-types.md) | List of fields to be returned in the response. If `select` is not specified, the method returns only the `id` of the task.

Field names for `select` match the keys of the task object from the [Task object](./fields-rest-v3.md#taskdto) block.

The method returns the nested objects `creator`, `responsible`, `accomplices`, `auditors`, `changedBy`, `statusChangedBy`, `group`, `stage`, `flow`, `tags`, `userFields`, `crmItems`, and `elapsedTimes`. You can request individual fields of an object, for example, `["group.id", "group.name"]`. The method does not return the `parent`, `chat`, `email`, `source`, and `forkedByTemplate` objects; request them in [tasks.task.get](./tasks-task-get-rest-v3.md).

When related objects are requested, the method takes the user's access into account:
- a group the user has no access to is returned with only the `id`, `name`, `image`, and `type` fields, and `isVisible` is `null`
- a flow the user has no access to is returned as `null`
- for a Scrum task outside the active sprint — in the backlog, a planned sprint, or a completed sprint — `stage.id` is `0` ||
|| **filter**
[`array`](../data-types.md) | Task filtering conditions in the format:
- `["field", "operator", value]`
- `["field", value]`, default operator `=`

In REST 3.0, filtering by the `id` field is supported for tasks.

[More details about filtering in REST 3.0](../rest-v3.md#filter) ||
|| **order**
[`object`](../data-types.md) | Sorting of results in the `{ "field": "value" }` format.

Available values:
- `ASC` — ascending
- `DESC` — descending

Available fields for sorting: `id`, `title`, `creatorId`, `created`, `responsibleId`, `deadline`, `startPlan`, `endPlan`, `groupId`, `priority`, `status`, `started`, `estimatedTime`, `changed`, `closed`, `activity`, `mark`, `allowsChangeDeadline`, `allowsTimeTracking`.

See the field descriptions in the [Task object](./fields-rest-v3.md#taskdto) block

By default, tasks are sorted by `id` in ascending order ||
|| **pagination**
[`object`](../data-types.md) | Pagination parameters:
- `page` — page number
- `limit` — number of tasks per page, default `50`, maximum `1000`
- `offset` — task offset. If `page` and `limit` are provided, the offset is calculated automatically ||
|#

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/tasks.task.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","title","responsibleId","deadline","status"],"filter":[["id",">",1000]],"order":{"id":"ASC"},"pagination":{"page":1,"limit":20,"offset":0}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","title","responsibleId","deadline","status"],"filter":[["id",">",1000]],"order":{"id":"ASC"},"pagination":{"page":1,"limit":20,"offset":0},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/tasks.task.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type TaskListItem = {
      id: number
      title: string
      responsibleId: number
      deadline: ISODate | null
      status: string
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TaskListResult = {
      items: TaskListItem[]
    }

    try {
      // tasks.task.list returns a single page. For the whole result set
      // use a list helper: $b24.actions.v3.callList.make() returns every record as one
      // array, $b24.actions.v3.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `pagination` variant when sort matters.
      const response = await $b24.actions.v3.call.make<TaskListResult>({
        method: 'tasks.task.list',
        params: {
          select: [
            'id',
            'title',
            'responsibleId',
            'deadline',
            'status',
          ],
          filter: [
            ['id', '>', 1000],
          ],
          order: {
            id: 'ASC',
          },
          pagination: {
            page: 1,
            limit: 20,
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
        console.info('Tasks:', result.items)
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
      async function listTasks() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'tasks.task.list',
            params: {
              select: [
                'id',
                'title',
                'responsibleId',
                'deadline',
                'status',
              ],
              filter: [
                ['id', '>', 1000],
              ],
              order: {
                id: 'ASC',
              },
              pagination: {
                page: 1,
                limit: 20,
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
          console.info('Tasks:', result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listTasks)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    select = [
        "id",
        "title",
        "responsibleId",
        "deadline",
        "status",
    ]

    filter = [
        [
            "id",
            ">",
            1000,
        ],
    ]

    order = {
        "id": "ASC",
    }

    pagination = {
        "page": 1,
        "limit": 20,
        "offset": 0,
    }

    try:
        bitrix_response = client.tasks.task.list(
            select=select,
            filter=filter,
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
                'tasks.task.list',
                [
                    'select' => [
                        'id',
                        'title',
                        'responsibleId',
                        'deadline',
                        'status',
                    ],
                    'filter' => [
                        ['id', '>', 1000],
                    ],
                    'order' => [
                        'id' => 'ASC',
                    ],
                    'pagination' => [
                        'page' => 1,
                        'limit' => 20,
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
        echo 'Error fetching tasks: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'tasks.task.list',
        {
            select: [
                'id',
                'title',
                'responsibleId',
                'deadline',
                'status'
            ],
            filter: [
                ['id', '>', 1000]
            ],
            order: {
                id: 'ASC'
            },
            pagination: {
                page: 1,
                limit: 20,
                offset: 0
            }
        },
        function(result){
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'tasks.task.list',
        [
            'select' => [
                'id',
                'title',
                'responsibleId',
                'deadline',
                'status'
            ],
            'filter' => [
                ['id', '>', 1000]
            ],
            'order' => [
                'id' => 'ASC'
            ],
            'pagination' => [
                'page' => 1,
                'limit' => 20,
                'offset' => 0
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "tasks.task.list", b24.Params{
    	"select": []string{"id", "title", "responsibleId", "deadline", "status"},
    	"filter": []any{
    		[]any{"id", ">", 1000},
    	},
    	"order": b24.Params{
    		"id": "ASC",
    	},
    	"pagination": b24.Params{
    		"page":   1,
    		"limit":  20,
    		"offset": 0,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("tasks.task.list: %w", err)
    }

    // The method wraps the response in an object with the "items" key.
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("no items key in the response")
    }

    var items []struct {
    	ID            b24.ID `json:"id"`
    	Title         string `json:"title"`
    	ResponsibleID b24.ID `json:"responsibleId"`
    	Deadline      string `json:"deadline"`
    	Status        string `json:"status"`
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
        "select": ["id", "title", "responsibleId", "deadline", "status"],
        "filter": [["id", ">", 1000]],
        "order": {"id": "ASC"},
        "pagination": {"page": 1, "limit": 20, "offset": 0}
    });
    let result: Value = client.call_json("tasks.task.list", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 3835,
                "title": "Collect feedback",
                "responsibleId": 93,
                "deadline": "2026-12-25T23:00:00+03:00",
                "status": "pending"
            },
            {
                "id": 3836,
                "title": "Prepare the contract",
                "responsibleId": 29,
                "deadline": null,
                "status": "in_progress"
            },
            {
                "id": 3837,
                "title": "Approve the estimate",
                "responsibleId": 171,
                "deadline": "2025-12-27T18:00:00+03:00",
                "status": "completed"
            }
        ]
    },
    "time": {
        "start": 1765445133,
        "finish": 1765445134.139558,
        "duration": 1.1395580768585205,
        "processing": 1,
        "date_start": "2026-06-17T12:25:33+03:00",
        "date_finish": "2026-06-17T12:25:34+03:00",
        "operating_reset_at": 1765445733,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../data-types.md) | Object with response data ||
|| **items**
[`array`](../data-types.md) | Array of task objects ||
|| **items[]**
[`object`](../data-types.md) | Task object. The set of fields depends on the `select` parameter. If `select` is not specified, the method returns only `id`.

See the field descriptions in the [Task object](./fields-rest-v3.md#taskdto) block ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION",
        "message": "Unable to recognize the pagination parameter `{\"limit\":\"abc\"}`"
    }
}
```

{% include notitle [Error handling](../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Access denied | Check user permissions and scope `tasks` ||
|#

#### Time Tracking Errors

Error Code: `ELAPSED_TIMES_LIMIT_EXCEEDED`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | The elapsed-time history exceeds 50 records. Use task.elapseditem.getlist to read it with pagination | The method returns the error if at least one task in the selection has more than 50 records. Remove `elapsedTimes` from `select` and retrieve the records with the [task.elapseditem.getlist](./elapsed-item/task-elapsed-item-get-list.md) method ||
|#

#### Filtering Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `#FIELD#` | In DTO `TaskDto`, the `#FIELD#` field requires the `Filterable` attribute for such a request | Use only the `id` field in the filter ||
|#

#### Sorting Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDORDEREXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `order` | Unable to recognize sorting parameter `#ORDER#` | Provide direction `ASC` or `DESC` and a field available for sorting ||
|#

#### Pagination Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `limit`
`offset`
`page` | Unable to recognize pagination parameter `#PAGE#` | Provide numeric values. `limit` must not be equal to `0` ||
|#

{% include [System errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./tasks-task-get-rest-v3.md)
- [{#T}](./tasks-task-update-rest-v3.md)
- [{#T}](./tasks-task-delete-rest-v3.md)
- [{#T}](./tasks-task-field-list.md)
- [{#T}](./fields-rest-v3.md)
