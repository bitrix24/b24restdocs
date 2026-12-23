# Check Access Permissions v 3.0 tasks.task.access.get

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

The method `tasks.task.access.get` returns which actions on a task are available to the user, such as viewing, editing, completing, or delegating.

The method checks the permissions of the user on whose behalf it is called: the webhook owner or the application user. You cannot use this method to check another user's permissions — use the [tasks.task.getaccess](./tasks-task-get-access.md) method with the `users` parameter instead.

If the user has no access to the task, the method returns `false` in all fields except `automate` and `admin`: these depend on the user's permissions, not on the task.

The method does not check whether the task exists: a nonexistent `id` does not cause an error.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../data-types.md) | Task identifier.

The task identifier can be obtained when [creating a new task](./tasks-task-add-rest-v3.md) or by using the method for [getting the task list](./tasks-task-list-rest-v3.md) ||
|#

## Code Examples

{% include [Footnote on examples](../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/tasks.task.access.get`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":8017}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.access.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":8017,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/tasks.task.access.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TaskAccessResult = {
      read: boolean
      watch: boolean
      mute: boolean
      createSubtask: boolean
      createResult: boolean
      edit: boolean
      remove: boolean
      complete: boolean
      approve: boolean
      disapprove: boolean
      start: boolean
      take: boolean
      delegate: boolean
      defer: boolean
      renew: boolean
      deadline: boolean
      datePlan: boolean
      changeDirector: boolean
      changeResponsible: boolean
      changeAccomplices: boolean
      pause: boolean
      timeTracking: boolean
      mark: boolean
      changeStatus: boolean
      reminder: boolean
      addAuditors: boolean
      elapsedTime: boolean
      favorite: boolean
      checklistAdd: boolean
      checklistEdit: boolean
      checklistSave: boolean
      checklistToggle: boolean
      automate: boolean
      resultEdit: boolean
      completeResult: boolean
      removeResult: boolean
      resultRead: boolean
      admin: boolean
      copy: boolean
      saveAsTemplate: boolean
      attachFile: boolean
      detachFile: boolean
      detachParent: boolean
      createGanttDependence: boolean
      sort: boolean
    }

    try {
      const response = await $b24.actions.v3.call.make<TaskAccessResult>({
        method: 'tasks.task.access.get',
        params: {
          id: 8017,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Task access rights — edit:', result.edit, 'complete:', result.complete, 'remove:', result.remove)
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
      async function getTaskAccess() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'tasks.task.access.get',
            params: {
              id: 8017,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Task access rights — edit:', result.edit, 'complete:', result.complete, 'remove:', result.remove)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getTaskAccess)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.tasks.task.access.get(
            bitrix_id=8017,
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
                'tasks.task.access.get',
                [
                    'id' => 8017,
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'tasks.task.access.get',
        {
            id: 8017,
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
        'tasks.task.access.get',
        [
            'id' => 8017,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "tasks.task.access.get", b24.Params{
    	"id": 8017,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("tasks.task.access.get: %w", err)
    }

    var item struct {
    	Read          bool `json:"read"`
    	Watch         bool `json:"watch"`
    	Mute          bool `json:"mute"`
    	CreateSubtask bool `json:"createSubtask"`
    	CreateResult  bool `json:"createResult"`
    	Edit          bool `json:"edit"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Read, item.Watch)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"id": 8017});
    let result: Value = client.call_json("tasks.task.access.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "read": true,
        "watch": true,
        "mute": true,
        "createSubtask": true,
        "createResult": true,
        "edit": true,
        "remove": true,
        "complete": true,
        "approve": false,
        "disapprove": false,
        "start": false,
        "take": false,
        "delegate": true,
        "defer": false,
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
        "copy": true,
        "saveAsTemplate": true,
        "attachFile": true,
        "detachFile": true,
        "detachParent": true,
        "createGanttDependence": true,
        "sort": false
    },
    "time": {
        "start": 1764849882,
        "finish": 1764849882.731575,
        "duration": 0.7315750122070312,
        "processing": 0,
        "date_start": "2025-12-04T15:04:42+01:00",
        "date_finish": "2025-12-04T15:04:42+01:00",
        "operating_reset_at": 1764850482,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../data-types.md) | Permissions of the current user for the task [(detailed description)](#result) ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

#### Object result {#result}

Each field is a permission for an action: `true` means allowed, `false` means denied. The exceptions are `changeDirector`, `resultEdit`, `removeResult`, and `resultRead`: the method always returns `false` in them.

#|
|| **Name**
`type` | **Description** ||
|| **read**
[`boolean`](../data-types.md) | View the task ||
|| **watch**
[`boolean`](../data-types.md) | Follow the task as an observer. The value matches `read` ||
|| **mute**
[`boolean`](../data-types.md) | Mute notifications for the task. The value matches `read` ||
|| **createSubtask**
[`boolean`](../data-types.md) | Create subtasks ||
|| **createResult**
[`boolean`](../data-types.md) | Add a task result. The value matches `read` ||
|| **edit**
[`boolean`](../data-types.md) | Edit the task ||
|| **remove**
[`boolean`](../data-types.md) | Delete the task ||
|| **complete**
[`boolean`](../data-types.md) | Complete the task ||
|| **approve**
[`boolean`](../data-types.md) | Accept work on a task awaiting control ||
|| **disapprove**
[`boolean`](../data-types.md) | Return a task awaiting control for revision ||
|| **start**
[`boolean`](../data-types.md) | Start working on the task ||
|| **take**
[`boolean`](../data-types.md) | Take a task from a flow with self-assignment ||
|| **delegate**
[`boolean`](../data-types.md) | Delegate the task ||
|| **defer**
[`boolean`](../data-types.md) | Defer the task ||
|| **renew**
[`boolean`](../data-types.md) | Resume a completed or deferred task ||
|| **deadline**
[`boolean`](../data-types.md) | Change the deadline ||
|| **datePlan**
[`boolean`](../data-types.md) | Change the planned start and end dates ||
|| **changeDirector**
[`boolean`](../data-types.md) | Change the creator. The method always returns `false`, even if the permission is granted ||
|| **changeResponsible**
[`boolean`](../data-types.md) | Change the responsible person ||
|| **changeAccomplices**
[`boolean`](../data-types.md) | Change participants ||
|| **pause**
[`boolean`](../data-types.md) | Pause work on the task ||
|| **timeTracking**
[`boolean`](../data-types.md) | Start time tracking for the task ||
|| **mark**
[`boolean`](../data-types.md) | Rate the task ||
|| **changeStatus**
[`boolean`](../data-types.md) | Change the task status ||
|| **reminder**
[`boolean`](../data-types.md) | Create reminders ||
|| **addAuditors**
[`boolean`](../data-types.md) | Add observers ||
|| **elapsedTime**
[`boolean`](../data-types.md) | Add time spent ||
|| **favorite**
[`boolean`](../data-types.md) | Add the task to favorites. The value matches `read` ||
|| **checklistAdd**
[`boolean`](../data-types.md) | Add checklist items ||
|| **checklistEdit**
[`boolean`](../data-types.md) | Edit checklist items ||
|| **checklistSave**
[`boolean`](../data-types.md) | Save the checklist ||
|| **checklistToggle**
[`boolean`](../data-types.md) | Mark checklist items as completed ||
|| **automate**
[`boolean`](../data-types.md) | Configure task automation rules. A user permission that does not depend on the task ||
|| **resultEdit**
[`boolean`](../data-types.md) | Edit the task result. The method always returns `false`, even if the permission is granted ||
|| **completeResult**
[`boolean`](../data-types.md) | Complete a task that requires a result ||
|| **removeResult**
[`boolean`](../data-types.md) | Delete the task result. The method always returns `false`, even if the permission is granted ||
|| **resultRead**
[`boolean`](../data-types.md) | Read the task result. The method always returns `false`, even if the permission is granted ||
|| **admin**
[`boolean`](../data-types.md) | Manage access permissions for tasks. A user permission that does not depend on the task ||
|| **copy**
[`boolean`](../data-types.md) | Copy the task ||
|| **saveAsTemplate**
[`boolean`](../data-types.md) | Save the task as a template ||
|| **attachFile**
[`boolean`](../data-types.md) | Attach files to the task ||
|| **detachFile**
[`boolean`](../data-types.md) | Detach files from the task ||
|| **detachParent**
[`boolean`](../data-types.md) | Unlink the task from its parent task ||
|| **createGanttDependence**
[`boolean`](../data-types.md) | Create task dependencies on the Gantt chart ||
|| **sort**
[`boolean`](../data-types.md) | Change the task order in a group. Can be `true` only for a task in a group ||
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
                "message": "Required field `id` is missing",
                "field": "id"
            }
        ]
    }
}
```

{% include notitle [error handling](../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `id` | Required field `id` is missing | Add `id` to the request body ||
|| `id` | Field `id` requires data type `int` for this request | Ensure the value is a number, not a string ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./tasks-task-get-access.md)
- [{#T}](./tasks-task-update-rest-v3.md)
- [{#T}](./tasks-task-chat-message-send.md)
- [{#T}](./tasks-task-delete-rest-v3.md)
