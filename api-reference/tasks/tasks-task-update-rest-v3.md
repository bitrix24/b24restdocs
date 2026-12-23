# Update Task v 3.0 tasks.task.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`tasks`](../scopes/permissions.md)
>
> Who can execute the method: task Creator or a user with access permission to edit the task

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../rest-v3.md).

{% endnote %}

The method `tasks.task.update` updates a task.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../data-types.md) | Task identifier.

The task identifier can be obtained when [creating a new task](./tasks-task-add-rest-v3.md) or by using the old method of [getting the task list](./tasks-task-list-rest-v3.md) ||
|| **fields***
[`object`](../data-types.md) | Values of the task fields to be updated. Pass only the fields you are changing. The main fields are described [below](#fields) ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **title**
[`string`](../data-types.md) | Task title ||
|| **description**
[`string`](../data-types.md) | Task description ||
|| **responsibleId**
[`integer`](../data-types.md) | Assignee identifier. You can retrieve the employee identifier using the [user.get](../user/user-get.md) method ||
|| **deadline**
[```datetime | null```](../data-types.md) | Deadline in ISO 8601 format, for example, `2025-12-31T23:59:59+02:00` ||
|| **startPlan**
[```datetime | null```](../data-types.md) | Planned start date in ISO 8601 format ||
|| **endPlan**
[```datetime | null```](../data-types.md) | Planned end date in ISO 8601 format. Must be later than `startPlan` ||
|| **priority**
[`string`](../data-types.md) | Task priority. Possible values:
- `high` — high
- `average` — average
- `low` — low ||
|| **status**
[`string`](../data-types.md) | Task status. Possible values:
- `pending` — waiting for execution
- `in_progress` — in progress
- `supposedly_completed` — awaiting control
- `completed` — completed
- `deferred` — deferred
- `declined` — declined ||
|| **needsControl**
[`boolean`](../data-types.md) | Task control by the creator:
- `true` — after the assignee completes the task, it waits for the creator's review
- `false` — the task is completed without review ||
|| **groupId**
[`integer`](../data-types.md) | Group/project identifier. `0` means the task has no group. You can retrieve the identifier using the [sonet_group.get](../sonet-group/sonet-group-get.md) method ||
|| **stageId**
[`integer`](../data-types.md) | Identifier of a Kanban stage of the task's group. The stage must belong to the task's group; otherwise, the method returns a [stage error](#stage-errors) ||
|| **parentId**
[```integer | null```](../data-types.md) | Parent task identifier. Cannot be the same as `id` ||
|| **crmItemIds**
[`array<string>`](../data-types.md) | Identifiers of related CRM objects, for example, `["L_1000959"]`. Element format:
- `L_XX` — lead
- `D_XX` — deal
- `C_XX` — contact
- `CO_XX` — company
- `SI_XX` — invoice
- `TXX_XX` — SPA ||
|| **mark**
[```string | null```](../data-types.md) | Task rating. Possible values:
- `P` or `positive` — positive
- `N` or `negative` — negative
- `none` or `null` — unrated

Without permission to rate the task, the method returns an [access error](#access-error) ||
|#

The `creatorId`, `accomplices`, and `auditors` fields cannot be changed with this method: the method returns an error. For the full list of task fields, see the [task fields description](./fields-rest-v3.md).

## Code Examples

{% include [Footnote about examples](../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/tasks.task.update`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":11,"fields":{"title":"Task Title","deadline":"2025-12-31T23:59:59+02:00","responsibleId":1,"crmItemIds":["L_1000959"]}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":11,"fields":{"title":"Task Title","deadline":"2025-12-31T23:59:59+02:00","responsibleId":1,"crmItemIds":["L_1000959"]},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/tasks.task.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TaskUpdateResult = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v3.call.make<TaskUpdateResult>({
        method: 'tasks.task.update',
        params: {
          id: 11,
          fields: {
            title: 'Task title',
            deadline: '2025-12-31T23:59:59+02:00',
            responsibleId: 1,
            crmItemIds: ['L_1000959'],
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Task updated:', result.result)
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
      async function updateTask() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'tasks.task.update',
            params: {
              id: 11,
              fields: {
                title: 'Task title',
                deadline: '2025-12-31T23:59:59+02:00',
                responsibleId: 1,
                crmItemIds: ['L_1000959'],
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
          console.info('Task updated:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateTask)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    # client = Client(bitrix_token, prefer_version=3)
    # without prefer_version=3, the call goes to the previous-version method

    fields = {
        "title": "Task title",
        "deadline": "2025-12-31T23:59:59+02:00",
        "responsibleId": 1,
        "crmItemIds": [
            "L_1000959",
        ],
    }

    try:
        bitrix_response = client.tasks.task.update(
            bitrix_id=11,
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
                'tasks.task.update',
                [
                    'id' => 11,
                    'fields' => [
                        'title' => 'Task Title',
                        'deadline' => '2025-12-31T23:59:59+02:00',
                        'responsibleId' => 1,
                        'crmItemIds' => ['L_1000959'],
                    ]
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating task: ' . $e->getMessage();
    }
    ```

- BX24.js

    The SDK does not yet support calls to the `/rest/api/` address. Use a direct HTTP request, for example, via cURL or fetch.

    ```js
    BX24.callMethod(
        'tasks.task.update',
        {
            id: 11,
            fields: {
                title: 'Task Title',
                deadline: '2025-12-31T23:59:59+02:00',
                responsibleId: 1,
                crmItemIds: ['L_1000959'],
            },
        },
        result => {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    The SDK does not yet support calls to the `/rest/api/` address. Use a direct HTTP request, for example, via cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'tasks.task.update',
        [
            'id' => 11,
            'fields' => [
                'title' => 'Task Title',
                'deadline' => '2025-12-31T23:59:59+02:00',
                'responsibleId' => 1,
                'crmItemIds' => ['L_1000959']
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
    res, err := client.Core().Call(ctx, "tasks.task.update", b24.Params{
    	"id": 11,
    	"fields": b24.Params{
    		"title":         "Task Title",
    		"deadline":      "2025-12-31T23:59:59+02:00",
    		"responsibleId": 1,
    		"crmItemIds":    []string{"L_1000959"},
    	},
    })
    if err != nil {
    	return fmt.Errorf("tasks.task.update: %w", err)
    }

    var item struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Result)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 11,
        "fields": {
            "title": "Task Title",
            "deadline": "2025-12-31T23:59:59+02:00",
            "responsibleId": 1,
            "crmItemIds": ["L_1000959"]
        }
    });
    let result: Value = client.call_json("tasks.task.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "result": true
    },
    "time": {
        "start": 1765452441,
        "finish": 1765452442.17818,
        "duration": 1.1781799793243408,
        "processing": 1,
        "date_start": "2025-12-11T14:27:21+01:00",
        "date_finish": "2025-12-11T14:27:22+01:00",
        "operating_reset_at": 1765453041,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../data-types.md) | Object with the operation result. The structure is described [below](#result) ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

#### Object result {#result}

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../data-types.md) | `true` if the task was updated. On error, the method returns an `error` object instead of `result` ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION",
        "message": "Error validating object.",
        "validation": [
            {
                "message": "Field \"creatorId\" is read-only.",
                "field": "creatorId"
            }
        ]
    }
}
```

{% include notitle [error handling](../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

HTTP Status: **400**

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `id` | Required field "id" is missing | Pass the task identifier in the `id` parameter ||
|| `fields` | Required field "fields" is missing | Pass the `fields` object with the fields to change ||
|| `mark` | This request requires data type "string" in field "mark" | Pass a string or `null` ||
|| `deadline`
`startPlan`
`endPlan` | This request requires data type "DateTime" in field "deadline" | Pass the date in ISO 8601 format, for example, `2025-12-31T23:59:59+02:00` ||
|| `title` | This request requires data type "string" in field "title" | Pass the task title as a string ||
|| `responsibleId` | This request requires data type "int" in field "responsibleId" | Pass the user identifier as a number ||
|| `needsControl` and other flags | This request requires data type "bool" in field "needsControl" | Pass `true` or `false` ||
|| `crmItemIds` | This request requires data type "array" in field "crmItemIds" | Pass an array, for example, `["L_1000959"]` ||
|#

If `id` is not passed, Bitrix24 returns two messages without the `field` key: `At least one of the required fields must be not empty: id, filter` and `Only one of the following values must be provided: id, filter`. The method does not support the `filter` parameter — pass `id`.

#### Field Value Errors

HTTP Status: **400**

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `creatorId` | Field "creatorId" is read-only | Remove `creatorId` from `fields`: the creator cannot be changed with this method ||
|| `accomplices`
`auditors` | Field "accomplices" is read-only | Remove `accomplices` and `auditors` from `fields`: participants and observers cannot be changed with this method ||
|| `responsibleId` | `User specified as assignee was not found` | Specify the identifier of an existing user in the `responsibleId` field ||
|| `parentId` | `A task specified in the field &quot;Subtask&quot; was not found` | Specify the identifier of an existing task in the `parentId` field ||
|| `parentId` | Cannot link node to itself | Specify the identifier of another task in `parentId`, different from `id` ||
|| `startPlan`
`endPlan` | The planned end date is earlier than the start date | Specify an `endPlan` date that is later than `startPlan` ||
|| `startPlan`
`endPlan` | The planned task duration period is too long | Reduce the date in the `endPlan` field ||
|| `mark` | `The mark must be one of: N, P, positive, negative, none or null.` | Pass `N`, `P`, `positive`, `negative`, `none`, or `null` ||
|#

Errors about the assignee, parent task, and planned dates have no `field` key in the response. The parent task message contains the HTML entity `&quot;` instead of quotation marks. In [tasks.task.add](./tasks-task-add-rest-v3.md), the same errors are returned with the `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION` code.

#### Unknown Field

HTTP Status: **400**

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Error Description** | **How to Fix** ||
|| `Unknown field "unknownField" found in entity "TaskDto"` | Check the field name against the [task fields description](./fields-rest-v3.md). Field names are written in camelCase ||
|#

#### Access Error {#access-error}

HTTP Status: **403**

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `id` | Access denied | No access to the task or the task does not exist ||
|| `mark` | Access denied | The user does not have permission to rate the task ||
|#

#### Stage Errors {#stage-errors}

HTTP Status: **400**

#|
|| **Code** | **Error Description** | **How to Fix** ||
|| `TASKS_STAGE_NOT_FOUND` | Stage was not found | The stage from `stageId` does not exist. Specify the ID of an existing stage ||
|| `TASKS_STAGE_DIFFERENT_STAGES` | Stage and task belong to different groups | The stage from `stageId` belongs to the Kanban board of another group. Specify a stage of the task's group ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./tasks-task-add-rest-v3.md)
- [{#T}](./tasks-task-get-rest-v3.md)
- [{#T}](./tasks-task-list-rest-v3.md)
- [{#T}](./tasks-task-delete-rest-v3.md)
- [{#T}](./tasks-task-access-get.md)
- [{#T}](./tasks-task-file-attach.md)
- [{#T}](./tasks-task-chat-message-send.md)
- [{#T}](./fields-rest-v3.md)
