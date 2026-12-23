# Move Task to Completed Status tasks.task.complete

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`task`](../../scopes/permissions.md)
>
> Who can execute the method:
> - an administrator
> - the task creator, assignee, or participant
> - a supervisor of the creator, assignee, or participant
> - a user with permission to edit tasks in the task's group or project

The method `tasks.task.complete` completes a task: it moves the task to the Completed or Awaiting Control status.

{% note info "" %}

The method works for a task in any status except `5` — completed. A task in status `4` — awaiting control — can be completed only by the creator, an administrator, or a supervisor of a task member. You can check whether the action is available to the current user in the `action.complete` field of the [tasks.task.get](../tasks-task-get.md) method response.

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#| 
|| **Name**
`type` | **Description** ||
|| **taskId*** 
[`integer`](../../data-types.md) | Task identifier, an integer greater than `0`.

The task identifier can be obtained when [creating a new task](../tasks-task-add.md) or by using the [get task list method](../tasks-task-list.md) ||
|| **params**
[`object`](../../data-types.md) | Additional call parameters [(detailed description)](#params) ||
|#

### Parameter params {#params}

#|
|| **Name**
`type` | **Description** ||
|| **PLATFORM**
[`string`](../../data-types.md) | Platform on whose behalf the task is completed. Possible values:
- `web` — web version
- `mobile` — mobile app

If you pass one of these values, the method checks whether the task has a work result when the creator requires one ||
|#

{% note warning "" %}

Without `params.PLATFORM`, the method does not check the result requirement and completes the task even if the creator requested a work result and the task has none. With `params.PLATFORM`, the check applies to any user, including the creator. You can add a result using the methods in the [Task Results](../result/index.md) section.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"taskId":1}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.complete
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"taskId":1,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/tasks.task.complete
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result.task
    type CompleteTaskResult = {
      task: {
        id: string
        title: string
        status: string
        [key: string]: unknown
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<CompleteTaskResult>({
        method: 'tasks.task.complete',
        params: {
          taskId: 1,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Completed task:', result.task.id, result.task.title, result.task.status)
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
      async function completeTask() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'tasks.task.complete',
            params: {
              taskId: 1,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Completed task:', result.task.id, result.task.title, result.task.status)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', completeTask)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.tasks.task.complete(
            task_id=1,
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
                'tasks.task.complete',
                [
                    'taskId' => 1
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        processData($result);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error completing task: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'tasks.task.complete',
        {
            'taskId': 1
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
        'tasks.task.complete',
        [
            'taskId' => 1
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "tasks.task.complete", b24.Params{
    	"taskId": 1,
    })
    if err != nil {
    	return fmt.Errorf("tasks.task.complete: %w", err)
    }

    // The method wraps the response in an object with the "task" key.
    raw, ok := b24.Unwrap(res.Result, "task")
    if !ok {
    	return fmt.Errorf("no task key in the response")
    }

    var item struct {
    	ID     b24.ID `json:"id"`
    	Title  string `json:"title"`
    	Status string `json:"status"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    // New task status: 2 — waiting for execution, 3 — in progress, 4 — awaiting control, 5 — completed, 6 — deferred
    fmt.Println(item.ID, item.Title, "status:", item.Status)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"taskId": 1});
    let result: Value = client.call_json("tasks.task.complete", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "task": {
            "id": "8017",
            "parentId": "7817",
            "title": "Task Example",
            "description": "Task description with [B]formatting[/B]",
            "mark": "P",
            "priority": "2",
            "multitask": "N",
            "notViewed": "N",
            "replicate": "Y",
            "stageId": "351",
            "sprintId": null,
            "backlogId": "5",
            "createdBy": "503",
            "createdDate": "2025-06-04T16:15:55+02:00",
            "responsibleId": "503",
            "changedBy": "503",
            "changedDate": "2025-09-09T12:11:30+02:00",
            "statusChangedBy": "503",
            "closedBy": "503",
            "closedDate": "2025-09-09T12:11:30+02:00",
            "activityDate": "2025-09-09T12:11:30+02:00",
            "dateStart": "2025-09-08T16:45:28+02:00",
            "deadline": "2025-09-19T17:00:00+02:00",
            "startDatePlan": null,
            "endDatePlan": null,
            "guid": "{21e7b78d-498e-4c84-a896-2dbeb26861b8}",
            "xmlId": null,
            "commentsCount": "39",
            "serviceCommentsCount": "23",
            "allowChangeDeadline": "Y",
            "allowTimeTracking": "Y",
            "taskControl": "Y",
            "addInReport": "N",
            "forkedByTemplateId": null,
            "timeEstimate": "101580",
            "timeSpentInLogs": "69963",
            "matchWorkTime": "N",
            "forumTopicId": "1273",
            "forumId": "11",
            "siteId": "s1",
            "subordinate": "Y",
            "exchangeModified": null,
            "exchangeId": null,
            "outlookVersion": "41",
            "viewedDate": "2025-09-09T12:11:30+02:00",
            "sorting": null,
            "durationFact": "1166",
            "isMuted": "Y",
            "isPinned": "N",
            "isPinnedInGroup": "N",
            "flowId": null,
            "descriptionInBbcode": "Y",
            "status": "5",
            "statusChangedDate": "2025-09-09T12:11:30+02:00",
            "durationPlan": "0",
            "durationType": "days",
            "favorite": "Y",
            "groupId": "125",
            "auditors": ["61", "103", "547"],
            "accomplices": ["3", "11"],
            "checklist": {
                "433": {
                    "id": "433",
                    "taskId": "8017",
                    "createdBy": "503",
                    "parentId": "431",
                    "title": "First",
                    "sortIndex": "0",
                    "isComplete": "N",
                    "isImportant": "N",
                    "toggledBy": null,
                    "toggledDate": null,
                    "ufChecklistFiles": false,
                    "members": [],
                    "attachments": [],
                    "entityId": "8017",
                    "action": {
                        "modify": true,
                        "remove": true,
                        "toggle": true,
                        "add": true,
                        "addAccomplice": true
                    }
                },
                "431": {
                    "id": "431",
                    "taskId": "8017",
                    "createdBy": "503",
                    "parentId": 0,
                    "title": "Checklist 1",
                    "sortIndex": "0",
                    "isComplete": "N",
                    "isImportant": "N",
                    "toggledBy": null,
                    "toggledDate": null,
                    "ufChecklistFiles": false,
                    "members": [],
                    "attachments": [],
                    "entityId": "8017",
                    "action": {
                        "modify": true,
                        "remove": true,
                        "toggle": true,
                        "add": true,
                        "addAccomplice": true
                    }
                },
                "435": {
                    "id": "435",
                    "taskId": "8017",
                    "createdBy": "503",
                    "parentId": "431",
                    "title": "Second",
                    "sortIndex": "1",
                    "isComplete": "N",
                    "isImportant": "N",
                    "toggledBy": null,
                    "toggledDate": null,
                    "ufChecklistFiles": false,
                    "members": [],
                    "attachments": [],
                    "entityId": "8017",
                    "action": {
                        "modify": true,
                        "remove": true,
                        "toggle": true,
                        "add": true,
                        "addAccomplice": true
                    }
                }
            },
            "group": {
                "id": "125",
                "name": "Working Group",
                "opened": false,
                "membersCount": 1,
                "image": "\/bitrix\/images\/socialnetwork\/workgroup\/bag.png",
                "additionalData": []
            },
            "creator": {
                "id": "503",
                "name": "Maria Johnson",
                "link": "\/company\/personal\/user\/503\/",
                "icon": "https:\/\/mysite.com\/b17053\/resize_cache\/45749\/c0120a8d7c10d63c83e32398d1ec4d9e\/main\/c89\/c89c6b7301880958ea704b5a8470635c\/4R5A1256.png",
                "workPosition": "Administrator"
            },
            "responsible": {
                "id": "503",
                "name": "Maria Johnson",
                "link": "\/company\/personal\/user\/503\/",
                "icon": "https:\/\/mysite.com\/b17053\/resize_cache\/45749\/c0120a8d7c10d63c83e32398d1ec4d9e\/main\/c89\/c89c6b7301880958ea704b5a8470635c\/4R5A1256.png",
                "workPosition": "Administrator"
            },
            "accomplicesData": {
                "3": {
                    "id": "3",
                    "name": "Andrew Karpov",
                    "link": "\/company\/personal\/user\/3\/",
                    "icon": "https:\/\/mysite.com\/b17053\/resize_cache\/249\/c0120a8d7c10d63c83e32398d1ec4d9e\/main\/cd526b0644e7ff4d794ea41cb36bc423\/odmin.png",
                    "workPosition": "System Administrator"
                },
                "11": {
                    "id": "11",
                    "name": "Andrew Sergeev",
                    "link": "\/company\/personal\/user\/11\/",
                    "icon": "https:\/\/mysite.com\/b17053\/resize_cache\/231\/c0120a8d7c10d63c83e32398d1ec4d9e\/main\/026bf59e161a0bd50f401d3796800651\/66b.jpg",
                    "workPosition": "Specialist"
                }
            },
            "auditorsData": {
                "61": {
                    "id": "61",
                    "name": "Ivan Petrov",
                    "link": "\/company\/personal\/user\/61\/",
                    "icon": "https:\/\/mysite.com\/b17053\/resize_cache\/8674\/c0120a8d7c10d63c83e32398d1ec4d9e\/main\/7b5\/7b52e4c2304ec0520dab3d4261e9ca1f\/sp.jpg",
                    "workPosition": "Marketer"
                },
                "103": {
                    "id": "103",
                    "name": "Svetlana Ivanova",
                    "link": "\/company\/personal\/user\/103\/",
                    "icon": "https:\/\/mysite.com\/b17053\/resize_cache\/8644\/c0120a8d7c10d63c83e32398d1ec4d9e\/main\/45f\/45fff10d17d398a5583184c8350cd197\/buh.jpg",
                    "workPosition": "Accountant"
                },
                "547": {
                    "id": "547",
                    "name": "Maria",
                    "link": "\/company\/personal\/user\/547\/",
                    "icon": "\/bitrix\/images\/tasks\/default_avatar.png",
                    "workPosition": "Tester"
                }
            },
            "newCommentsCount": 0,
            "action": {
                "accept": false,
                "decline": false,
                "complete": false,
                "approve": false,
                "disapprove": false,
                "start": false,
                "pause": false,
                "delegate": false,
                "remove": true,
                "edit": true,
                "defer": false,
                "renew": true,
                "create": true,
                "changeDeadline": true,
                "checklistAddItems": true,
                "addFavorite": false,
                "deleteFavorite": true,
                "rate": true,
                "take": false,
                "edit.originator": false,
                "checklist.reorder": true,
                "elapsedtime.add": true,
                "dayplan.timer.toggle": false,
                "edit.plan": true,
                "checklist.add": true,
                "favorite.add": false,
                "favorite.delete": true
            },
            "checkListTree": {
                "nodeId": 0,
                "fields": {
                    "id": null,
                    "copiedId": null,
                    "entityId": null,
                    "userId": 503,
                    "createdBy": null,
                    "parentId": null,
                    "title": "",
                    "sortIndex": null,
                    "displaySortIndex": "",
                    "isComplete": false,
                    "isImportant": false,
                    "completedCount": 0,
                    "members": [],
                    "attachments": [],
                    "nodeId": null
                },
                "action": [],
                "descendants": [
                {
                    "nodeId": 1,
                    "fields": {
                        "id": 431,
                        "copiedId": null,
                        "entityId": 8017,
                        "userId": 503,
                        "createdBy": 503,
                        "parentId": 0,
                        "title": "Checklist 1",
                        "sortIndex": 0,
                        "displaySortIndex": "",
                        "isComplete": false,
                        "isImportant": false,
                        "completedCount": 0,
                        "members": [],
                        "attachments": [],
                        "nodeId": null
                    },
                    "action": {
                        "modify": true,
                        "remove": true,
                        "toggle": true,
                        "add": true,
                        "addAccomplice": true
                    },
                    "descendants": [
                    {
                        "nodeId": 2,
                        "fields": {
                            "id": 433,
                            "copiedId": null,
                            "entityId": 8017,
                            "userId": 503,
                            "createdBy": 503,
                            "parentId": 431,
                            "title": "First",
                            "sortIndex": 0,
                            "displaySortIndex": "1",
                            "isComplete": false,
                            "isImportant": false,
                            "completedCount": 0,
                            "members": [],
                            "attachments": [],
                            "nodeId": null
                        },
                        "action": {
                            "modify": true,
                            "remove": true,
                            "toggle": true,
                            "add": true,
                            "addAccomplice": true
                        },
                        "descendants": []
                    },
                    {
                        "nodeId": 3,
                        "fields": {
                            "id": 435,
                            "copiedId": null,
                            "entityId": 8017,
                            "userId": 503,
                            "createdBy": 503,
                            "parentId": 431,
                            "title": "Second",
                            "sortIndex": 1,
                            "displaySortIndex": "2",
                            "isComplete": false,
                            "isImportant": false,
                            "completedCount": 0,
                            "members": [],
                            "attachments": [],
                            "nodeId": null
                        },
                        "action": {
                            "modify": true,
                            "remove": true,
                            "toggle": true,
                            "add": true,
                            "addAccomplice": true
                        },
                        "descendants": []
                    }
                    ]
                }
                ]
            },
            "checkListCanAdd": true
        }
    },
    "time": {
        "start": 1757409090.066585,
        "finish": 1757409090.537629,
        "duration": 0.47104382514953613,
        "processing": 0.4461088180541992,
        "date_start": "2025-09-09T12:11:30+02:00",
        "date_finish": "2025-09-09T12:11:30+02:00",
        "operating_reset_at": 1757409690,
        "operating": 0.4460930824279785
    }
}
```

### Returned Data

#| 
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response [(detailed description)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Object result {#result}

#|
|| **Name**
`type` | **Description** ||
|| **task**
[`object`](../../data-types.md) | Task data after the status change. The `status` field contains `5` — completed or `4` — awaiting control

The `action` object shows which actions on the task are now available to the current user. For a description of all fields, see [Task Fields](../fields.md) ||
|#

#### Which Status the Task Receives

The task moves to status `5` — completed — if one of the following conditions is met:
- task control `taskControl` is disabled in the task
- the creator and the assignee are the same user
- the method is called by the creator
- the creator has been deleted and the method is called by an administrator
- the task is in status `4` — awaiting control — and the method is called by an administrator or a supervisor of the creator

Otherwise, the task moves to status `4` — awaiting control. The creator accepts the work using [tasks.task.approve](../tasks-task-approve.md) or returns the task for revision using [tasks.task.disapprove](../tasks-task-disapprove.md).

## Error Handling

HTTP Status: **400**

```json
{
    "error": "0",
    "error_description": "This task action is not allowed."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#| 
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Could not find value for {taskId} | The required parameter `taskId` is not passed ||
|| `400` | `0` | wrong task id | The `taskId` parameter contains a value that cannot be converted to an integer greater than `0` ||
|| `400` | `0` | Action unavailable | This error is returned in cases:
- the task with the specified `taskId` does not exist
- the user does not have access to the task ||
|| `400` | `0` | This task action is not allowed | This error is returned in cases:
- the task is already in status `5` — completed
- the user does not have permission to complete the task ||
|| `400` | `0` | `Task creator requires that you provide a task report.<br> Leave a comment to the task and mark it as a task status summary.` | `params.PLATFORM` is passed with the value `web` or `mobile`, the creator requires a work result, and the task has no result ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./tasks-task-start.md)
- [{#T}](./tasks-task-pause.md)
- [{#T}](./tasks-task-defer.md)
- [{#T}](./tasks-task-renew.md)
- [{#T}](../tasks-task-get.md)
- [{#T}](../tasks-task-approve.md)
- [{#T}](../tasks-task-disapprove.md)