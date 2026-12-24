# Attach Files to a Task v 3.0 tasks.task.file.attach

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`tasks`](../scopes/permissions.md)
>
> Who can execute the method: task Creator or a user with edit access to the task

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../rest-v3.md).

{% endnote %}

The method `tasks.task.file.attach` adds files from Drive to a task. The user must have read access to the file or higher.

The method of the previous version [tasks.task.files.attach](./tasks-task-files-attach.md) attaches one file `fileId` per call, while this method attaches several files from the `fileIds` array.

The method does not check whether the file was attached earlier: a repeated call with the same identifier attaches the file to the task again.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **taskId***
[`integer`](../data-types.md) | The identifier of the task to which files need to be attached.

The task identifier can be obtained when [creating a new task](./tasks-task-add-rest-v3.md) or by using the method of [getting the task list](./tasks-task-list-rest-v3.md) ||
|| **fileIds***
[`integer[]`](../data-types.md) | An array of file identifiers from Drive, for example `[1065, 1077]`. Pass numbers, not strings. You need the Drive object identifier `ID`, not the file identifier `FILE_ID`.

With an empty array, the method returns `true` and attaches nothing.

File identifiers can be obtained in two ways.

Use one of the file upload methods:
  - [disk.storage.uploadfile](../disk/storage/disk-storage-upload-file.md)
  - [disk.folder.uploadfile](../disk/folder/disk-folder-upload-file.md)

Use one of the methods to get the list of files:
  - [disk.storage.getchildren](../disk/storage/disk-storage-get-children.md)
  - [disk.folder.getchildren](../disk/folder/disk-folder-get-children.md) ||
|#

## Code Examples

{% include [Footnote on examples](../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/tasks.task.file.attach`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"taskId":8017,"fileIds":[1065,1077]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.file.attach
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"taskId":8017,"fileIds":[1065,1077],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/tasks.task.file.attach
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type AttachFileResult = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v3.call.make<AttachFileResult>({
        method: 'tasks.task.file.attach',
        params: {
          taskId: 8017,
          fileIds: [1065, 1077],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Files attached successfully:', result.result)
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
      async function attachTaskFiles() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'tasks.task.file.attach',
            params: {
              taskId: 8017,
              fileIds: [1065, 1077],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Files attached successfully:', result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', attachTaskFiles)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.tasks.task.file.attach(
            task_id=8017,
            file_ids=[
                1065,
                1077,
            ],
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
                'tasks.task.file.attach',
                [
                    'taskId' => 8017,
                    'fileIds' => [1065, 1077]
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error attaching file: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'tasks.task.file.attach',
        {
            taskId: 8017,
            fileIds: [1065, 1077]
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
        'tasks.task.file.attach',
        [
            'taskId' => 8017,
            'fileIds' => [1065, 1077]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "tasks.task.file.attach", b24.Params{
    	"taskId":  8017,
    	"fileIds": []int{1065, 1077},
    })
    if err != nil {
    	return fmt.Errorf("tasks.task.file.attach: %w", err)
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
    let params = json!({"taskId": 8017, "fileIds": [1065, 1077]});
    let result: Value = client.call_json("tasks.task.file.attach", &params).await?;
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
        "start": 1765357239,
        "finish": 1765357239.724951,
        "duration": 0.7249510288238525,
        "processing": 0,
        "date_start": "2025-12-10T12:00:39+01:00",
        "date_finish": "2025-12-10T12:00:39+01:00",
        "operating_reset_at": 1765357839,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../data-types.md) | The root element of the response. Contains an object with the operation result ||
|| **result.result**
[`boolean`](../data-types.md) | `true` if the files are attached. On failure, the method returns an error, not `false`.

The method does not return attachment identifiers. You can retrieve them using the method of the previous version [tasks.task.get](./tasks-task-get.md) in the `ufTaskWebdavFiles` field ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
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
                "message": "The required field `taskId` is missing",
                "field": "taskId"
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
|| `taskId` | Required field "taskId" is missing | Add `taskId` to the request body ||
|| `fileIds` | Required field "fileIds" is missing | Add `fileIds` to the request body ||
|| `taskId` | This request requires data type "int" in field "taskId" | Pass the task identifier as a number ||
|| `fileIds` | This request requires data type "array" in field "fileIds" | Pass the file identifiers as an array ||
|| `fileIds` | This request requires data type "integer" in field "fileIds" | Pass the array elements as numbers, not strings ||
|| — | `File could not be found.` | There is no file with this identifier on Drive, or `FILE_ID` is passed instead of the Drive object `ID` ||
|| — | `Insufficient permission.` | No access to the specified file ||
|| — | Empty message `""` | There is no task with this `taskId`. Check the identifier using the [tasks.task.get](./tasks-task-get-rest-v3.md) method ||
|#

#### Access Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| — | Access denied | No permission to attach files to the task. Check the permission using the [tasks.task.access.get](./tasks-task-access-get.md) method ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./tasks-task-update-rest-v3.md)
- [{#T}](./tasks-task-chat-message-send.md)
- [{#T}](./tasks-task-delete-rest-v3.md)
- [{#T}](./tasks-task-files-attach.md)
