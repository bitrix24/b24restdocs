# Add Task v 3.0 tasks.task.add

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

The method `tasks.task.add` adds a new task.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../data-types.md) | Task fields. To create a task, fill in the [required fields](#fields); without them, the creation operation will not be executed ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **title***
[`string`](../data-types.md) | Task title ||
|| **creatorId***
[`integer`](../data-types.md) | Creator's identifier.
You can obtain the employee identifier using the [user.get](../user/user-get.md) method. ||
|| **responsibleId***
[`integer`](../data-types.md) | Assignee's identifier.
You can obtain the employee identifier using the [user.get](../user/user-get.md) method. ||
|| **description**
[`string`](../data-types.md) | Task description ||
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
- `low` — low

Default is `average` ||
|| **needsControl**
[`boolean`](../data-types.md) | Task control by the creator:
- `true` — after the assignee completes the task, it waits for the creator's review
- `false` — the task is completed without review

Default is `false` ||
|| **groupId**
[`integer`](../data-types.md) | Group/project identifier. `0` means the task has no group. You can retrieve the identifier using the [sonet_group.get](../sonet-group/sonet-group-get.md) method ||
|| **stageId**
[`integer`](../data-types.md) | Identifier of a Kanban stage of the group from `groupId`. The stage must belong to this group; otherwise, the method returns a [stage error](#stage-errors) ||
|| **parentId**
[```integer | null```](../data-types.md) | Parent task identifier ||
|| **crmItemIds**
[`array<string>`](../data-types.md) | Identifiers of related CRM objects, for example, `["L_1000959"]`. Element format:
- `L_XX` — lead
- `D_XX` — deal
- `C_XX` — contact
- `CO_XX` — company
- `SI_XX` — invoice
- `TXX_XX` — SPA ||
|#

You cannot set participants and observers with this method: the `accomplices` and `auditors` fields cause the `Field "accomplices" is read-only` error. For the full list of fields, see the [task fields description](./fields-rest-v3.md).

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/tasks.task.add`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"title":"Task Title","deadline":"2025-12-31T23:59:59+02:00","creatorId":29,"responsibleId":1,"crmItemIds":["L_1000959"]}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"title":"Task Title","deadline":"2025-12-31T23:59:59+02:00","creatorId":29,"responsibleId":1,"crmItemIds":["L_1000959"]},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/tasks.task.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TaskAddResult = {
      item: {
        id: number
        title: string
        description: string
        deadline: ISODate | null
        priority: string
        status: string
        parentId: number | null
        crmItemIds: string[]
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<TaskAddResult>({
        method: 'tasks.task.add',
        params: {
          fields: {
            title: 'Task title',
            deadline: '2025-12-31T23:59:59+02:00',
            creatorId: 29,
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
        console.info('Task created:', result.item.id, result.item.title, result.item.status)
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
      async function addTask() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'tasks.task.add',
            params: {
              fields: {
                title: 'Task title',
                deadline: '2025-12-31T23:59:59+02:00',
                creatorId: 29,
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
          console.info('Task created:', result.item.id, result.item.title, result.item.status)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addTask)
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
        "creatorId": 29,
        "responsibleId": 1,
        "crmItemIds": [
            "L_1000959",
        ],
    }

    try:
        bitrix_response = client.tasks.task.add(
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
                'tasks.task.add',
                [
                    'fields' => [
                        'title' => 'Task Title',
                        'deadline' => '2025-12-31T23:59:59+02:00',
                        'creatorId' => 29,
                        'responsibleId' => 1,
                        'crmItemIds' => ['L_1000959'],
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
        echo 'Error creating task: ' . $e->getMessage();
    }
    ```

- BX24.js

    The SDK does not yet support calls to the `/rest/api/` address. Use a direct HTTP request, for example, via cURL or fetch.

    ```js
    BX24.callMethod(
        'tasks.task.add',
        {
            fields: {
                title: 'Task Title',
                deadline: '2025-12-31T23:59:59+02:00',
                creatorId: 29,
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
        'tasks.task.add',
        [
            'fields' => [
                'title' => 'Task Title',
                'deadline' => '2025-12-31T23:59:59+02:00',
                'creatorId' => 29,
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
    res, err := client.Core().Call(ctx, "tasks.task.add", b24.Params{
    	"fields": b24.Params{
    		"title":         "Task Title",
    		"deadline":      "2025-12-31T23:59:59+02:00",
    		"creatorId":     29,
    		"responsibleId": 1,
    		"crmItemIds":    []string{"L_1000959"},
    	},
    })
    if err != nil {
    	return fmt.Errorf("tasks.task.add: %w", err)
    }

    // The method wraps the response in an object with the "item" key.
    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("no item key in the response")
    }

    var item struct {
    	ID           b24.ID `json:"id"`
    	Title        string `json:"title"`
    	Description  string `json:"description"`
    	Deadline     string `json:"deadline"`
    	NeedsControl bool   `json:"needsControl"`
    	Priority     string `json:"priority"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.Title)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "fields": {
            "title": "Task Title",
            "deadline": "2025-12-31T23:59:59+02:00",
            "creatorId": 29,
            "responsibleId": 1,
            "crmItemIds": ["L_1000959"]
        }
    });
    let result: Value = client.call_json("tasks.task.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "item": {
            "id": 3839,
            "title": "Task Title",
            "description": "",
            "creatorId": 29,
            "responsibleId": 1,
            "deadline": "2025-12-31T22:59:59+01:00",
            "needsControl": false,
            "startPlan": null,
            "endPlan": null,
            "fileIds": null,
            "checklist": [],
            "epicId": null,
            "storyPoints": null,
            "priority": "average",
            "status": "pending",
            "statusChanged": null,
            "parentId": null,
            "containsChecklist": false,
            "containsSubTasks": false,
            "containsRelatedTasks": false,
            "containsGanttLinks": false,
            "containsPlacements": true,
            "containsResults": false,
            "numberOfReminders": 0,
            "chatId": 2603,
            "plannedDuration": 0,
            "actualDuration": 0,
            "durationType": "days",
            "started": null,
            "estimatedTime": 0,
            "replicate": false,
            "changed": "2025-12-11T10:25:33+01:00",
            "closed": null,
            "activity": "2025-12-11T10:25:33+01:00",
            "guid": "{13d2c44c-730e-45dd-b99c-fdaad4e3c1fa}",
            "xmlId": null,
            "exchangeId": null,
            "exchangeModified": null,
            "outlookVersion": 1,
            "mark": "none",
            "allowsChangeDeadline": false,
            "allowsTimeTracking": false,
            "matchesWorkTime": false,
            "addInReport": null,
            "isMultitask": false,
            "siteId": "s1",
            "deadlineCount": null,
            "declineReason": null,
            "forumTopicId": null,
            "link": "\/company\/personal\/user\/1\/tasks\/task\/view\/3839\/",
            "rights": {
                "read": true,
                "watch": true,
                "mute": true,
                "createResult": true,
                "edit": true,
                "remove": true,
                "complete": true,
                "approve": false,
                "disapprove": false,
                "start": true,
                "take": false,
                "delegate": true,
                "defer": true,
                "renew": false,
                "deadline": true,
                "datePlan": true,
                "changeDirector": false,
                "changeResponsible": true,
                "changeAccomplices": true,
                "pause": false,
                "timeTracking": false,
                "mark": true,
                "changeStatus": true,
                "reminder": true,
                "addAuditors": true,
                "elapsedTime": true,
                "favorite": true,
                "checklistAdd": true,
                "checklistEdit": true,
                "checklistSave": true,
                "checklistToggle": true,
                "automate": true,
                "resultEdit": false,
                "completeResult": true,
                "removeResult": false,
                "resultRead": false,
                "admin": true,
                "createSubtask": true,
                "copy": true,
                "saveAsTemplate": true,
                "attachFile": true,
                "detachFile": true,
                "detachParent": true,
                "createGanttDependence": true,
                "sort": false
            },
            "archiveLink": "\/bitrix\/tools\/disk\/uf.php?entityId=3839\u0026entity=TASKS_TASK\u0026fieldName=UF_TASK_WEBDAV_FILES\u0026signature=89f4f46e33905bcb0899c8cb9613a62cf8e104b182824e799d2aeb9d1e5bf526\u0026action=downloadArchiveByEntity\u0026ncc=1",
            "crmItemIds": [
                "L_1000959"
            ],
            "requireResult": false,
            "matchesSubTasksTime": false,
            "autocompleteSubTasks": false,
            "allowsChangeDatePlan": false,
            "maxDeadlineChangeDate": null,
            "maxDeadlineChanges": null,
            "requireDeadlineChangeReason": false,
            "inFavorite": [],
            "inPin": [],
            "inGroupPin": [],
            "inMute": [],
            "dependsOn": [],
            "scenarios": [
                "default"
            ]
        }
    },
    "time": {
        "start": 1765445133,
        "finish": 1765445134.139558,
        "duration": 1.1395580768585205,
        "processing": 1,
        "date_start": "2025-12-11T10:25:33+01:00",
        "date_finish": "2025-12-11T10:25:34+01:00",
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
[`object`](../data-types.md) | Object with response data. The structure is described [below](#result) ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

#### Object result {#result}

#|
|| **Name**
`type` | **Description** ||
|| **item**
[`object`](../data-types.md) | The created task with the values of all fields, including the `id` identifier. [Description of task fields with related objects](./fields-rest-v3.md) ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error during request object validation",
        "validation": [
            {
                "message": "Field `deadline` requires data type `DateTime` for this request",
                "field": "deadline"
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
|| `fields` | Required field "fields" is missing | Pass the `fields` object with the task fields ||
|| `title` | This request requires data type "string" in field "title" | Pass the task title as a string ||
|| `creatorId`
`responsibleId` | This request requires data type "int" in field "creatorId" | Pass the user identifier as a number ||
|| `deadline`
`startPlan`
`endPlan` | This request requires data type "DateTime" in field "deadline" | Pass the date in ISO 8601 format, for example, `2025-12-31T23:59:59+02:00` ||
|| `needsControl` and other flags | This request requires data type "bool" in field "needsControl" | Pass `true` or `false` ||
|| `crmItemIds` | This request requires data type "array" in field "crmItemIds" | Pass an array, for example, `["L_1000959"]` ||
|| `creatorId` | `Creator not found` | Provide the identifier of an existing user in the `creatorId` field ||
|| `responsibleId` | `User specified as assignee was not found` | Provide the identifier of an existing user in the `responsibleId` field ||
|| `parentId` | `A task specified in the field &quot;Subtask&quot; was not found` | Provide the identifier of an existing task in the `parentId` field ||
|| `startPlan`
`endPlan` | The planned end date is earlier than the start date | Provide an `endPlan` date later than `startPlan` ||
|| `startPlan`
`endPlan` | The planned task duration period is too long | Reduce the date in the `endPlan` field ||
|#

Errors about a nonexistent creator, assignee, or parent task and about planned dates have no `field` key in the response. The parent task message contains the HTML entity `&quot;` instead of quotation marks. In [tasks.task.update](./tasks-task-update-rest-v3.md), the same errors are returned with the `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION` code.

#### Field Value Errors

HTTP Status: **400**

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `title` | Required field "title" is empty | Add `title` to `fields` ||
|| `creatorId` | Required field "creatorId" is empty | Add `creatorId` to `fields` ||
|| `responsibleId` | Required field "responsibleId" is empty | Add `responsibleId` to `fields` ||
|| `accomplices`
`auditors` | Field "accomplices" is read-only | Remove `accomplices` and `auditors` from `fields`: you cannot set participants and observers with this method ||
|#

#### Unknown Field

HTTP Status: **400**

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Error Description** | **How to Fix** ||
|| `Unknown field "unknownField" found in entity "TaskDto"` | Check the field name against the [task fields description](./fields-rest-v3.md). Field names are written in camelCase ||
|#

#### Stage Errors {#stage-errors}

HTTP status: **400**

#|
|| **Code** | **Error Description** | **How to Fix** ||
|| `TASKS_STAGE_NOT_FOUND` | Stage was not found | The stage from `stageId` does not exist or, in Scrum, does not belong to the Kanban of the active sprint. Specify the ID of an existing stage ||
|| `TASKS_STAGE_DIFFERENT_STAGES` | Stage and task belong to different groups | The stage from `stageId` belongs to the Kanban board of another group. Specify a stage of the group from `groupId` ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./tasks-task-update-rest-v3.md)
- [{#T}](./tasks-task-get-rest-v3.md)
- [{#T}](./tasks-task-list-rest-v3.md)
- [{#T}](./tasks-task-delete-rest-v3.md)
- [{#T}](./tasks-task-access-get.md)
- [{#T}](./tasks-task-file-attach.md)
- [{#T}](./tasks-task-chat-message-send.md)
- [{#T}](./fields-rest-v3.md)
