# Add Attachments from Drive to Checklist Item tasks.template.checklist.addAttachmentsFromDisk

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`task`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permissions to modify the task template

The method `tasks.template.checklist.addAttachmentsFromDisk` adds files from Drive to a checklist item.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **templateId***
[`integer`](../../../data-types.md) | Identifier of the task template.

The task template identifier can be obtained when [creating a new template](../tasks-template-add.md) or by using the [template list method](../tasks-template-list.md) ||
|| **checkListItemId***
[`integer`](../../../data-types.md) | Identifier of the checklist item.

The checklist item identifier can be obtained when [creating a new item](./tasks-template-checklist-add.md) or by using the [method to get the list of items](./tasks-template-checklist-list.md) ||
|| **filesIds***
[`array`](../../../data-types.md) | An array of file identifiers from Drive. Prefix each identifier with `n`, for example, `["n5065", "n5067"]`. The method skips values without the prefix without an error and does not attach the file.

You can obtain file identifiers in two ways.

Use one of the file upload methods:
  - [disk.storage.uploadfile](../../../disk/storage/disk-storage-upload-file.md)
  - [disk.folder.uploadfile](../../../disk/folder/disk-folder-upload-file.md)

Use one of the methods to get the list of files:
  - [disk.storage.getchildren](../../../disk/storage/disk-storage-get-children.md)
  - [disk.folder.getchildren ](../../../disk/folder/disk-folder-get-children.md) ||
|#

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "templateId": 139,
      "checkListItemId": 37,
      "filesIds": [
        "n5065",
        "n5067"
      ]
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/tasks.template.checklist.addAttachmentsFromDisk
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "templateId": 139,
      "checkListItemId": 37,
      "filesIds": [
        "n5065",
        "n5067"
      ],
      "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/tasks.template.checklist.addAttachmentsFromDisk
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type AddAttachmentsResult = {
      checkListItem: {
        id: number
        copiedId: number | null
        userId: number
        createdBy: number | null
        parentId: number
        title: string
        sortIndex: number
        displaySortIndex: string
        isComplete: boolean
        isImportant: boolean
        completedCount: number
        members: Array<{
          id: string
          type: string
          name: string
          personalPhoto: string
          personalGender: string
          image: string
          isCollaber: boolean
        }>
        // Key is the attachment id, value is the Disk file id with the "n" prefix; [] when there are no files
        attachments: Record<string, string> | []
        nodeId: number | null
        templateId: number
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<AddAttachmentsResult>({
        method: 'tasks.template.checklist.addAttachmentsFromDisk',
        params: {
          templateId: 139,
          checkListItemId: 37,
          filesIds: ['n5065', 'n5067'],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.checkListItem.id, result.checkListItem.attachments)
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
      async function addAttachmentsFromDisk() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'tasks.template.checklist.addAttachmentsFromDisk',
            params: {
              templateId: 139,
              checkListItemId: 37,
              filesIds: ['n5065', 'n5067'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.checkListItem.id, result.checkListItem.attachments)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addAttachmentsFromDisk)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.tasks.template.checklist.add_attachments_from_disk(
            template_id=139,
            check_list_item_id=37,
            files_ids=[
                "n5065",
                "n5067",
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
    try {
        $response = $b24Service
            ->core
            ->call(
                'tasks.template.checklist.addAttachmentsFromDisk',
                [
                    'templateId' => 139,
                    'checkListItemId' => 37,
                    'filesIds' => ['n5065', 'n5067']
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'tasks.template.checklist.addAttachmentsFromDisk',
        {
            templateId: 139,
            checkListItemId: 37,
            filesIds: ['n5065', 'n5067']
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error());
            }
            else
            {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'tasks.template.checklist.addAttachmentsFromDisk',
        [
            'templateId' => 139,
            'checkListItemId' => 37,
            'filesIds' => ['n5065', 'n5067']
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "tasks.template.checklist.addAttachmentsFromDisk", b24.Params{
    	"templateId":      139,
    	"checkListItemId": 37,
    	"filesIds":        []string{"n5065", "n5067"},
    })
    if err != nil {
    	return fmt.Errorf("tasks.template.checklist.addAttachmentsFromDisk: %w", err)
    }

    // The method wraps the response in an object with the "checkListItem" key.
    raw, ok := b24.Unwrap(res.Result, "checkListItem")
    if !ok {
    	return fmt.Errorf("no checkListItem key in the response")
    }

    var item struct {
    	ID               b24.ID `json:"id"`
    	UserID           b24.ID `json:"userId"`
    	ParentID         b24.ID `json:"parentId"`
    	Title            string `json:"title"`
    	SortIndex        int    `json:"sortIndex"`
    	DisplaySortIndex string `json:"displaySortIndex"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.UserID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "templateId": 139,
        "checkListItemId": 37,
        "filesIds": ["n5065", "n5067"]
    });
    let result: Value = client.call_json("tasks.template.checklist.addAttachmentsFromDisk", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "checkListItem": {
            "id": 37,
            "copiedId": null,
            "userId": 503,
            "createdBy": null,
            "parentId": 23,
            "title": "4. Prepare the dashboard and send the link",
            "sortIndex": 3,
            "displaySortIndex": "",
            "isComplete": false,
            "isImportant": true,
            "completedCount": 0,
            "members": [
                {
                    "id": "547",
                    "type": "A",
                    "name": "Anna Peterson",
                    "personalPhoto": "57129",
                    "personalGender": "",
                    "image": "https://mysite.com/b17053/resize_cache/57129/c0120a8d7c10d63c83e32398d1ec4d9e/main/137/137bfa78b877be117e75f1ac8652834a/anna.png",
                    "isCollaber": false
                }
            ],
            "attachments": {
                "1417": "n5065",
                "1419": "n5067"
            },
            "nodeId": null,
            "templateId": 139
        }
    },
    "time": {
        "start": 1773238932,
        "finish": 1773238932.539085,
        "duration": 0.5390849113464355,
        "processing": 0,
        "date_start": "2026-03-11T17:22:12+01:00",
        "date_finish": "2026-03-11T17:22:12+01:00",
        "operating_reset_at": 1773239532,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Object containing the response data [(detailed description)](#result) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### Object result {#result}

#|
|| **Name**
`type` | **Description** ||
|| **checkListItem**
[`object`](../../../data-types.md) | Checklist item after attachments have been added [(detailed description)](#checklistitem).

The `attachments` field returns all attachments of the item, including those added by this call. The key is the attachment identifier, which is passed in `attachmentsIds` of the [tasks.template.checklist.removeAttachments](./tasks-template-checklist-remove-attachments.md) method. The value is the identifier of the file on Drive with the `n` prefix, the same one that was passed in `filesIds` ||
|#

{% include [Decoding the checkListItem Object](./_includes/checklist-item-response.md) %}

## Error Handling

HTTP Status: **400**

```json
{
    "error": "100",
    "error_description": "Could not find value for parameter {templateId}"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Could not find value for parameter {templateId} | Required parameter `templateId` is missing ||
|| `400` | `100` | Could not find value for parameter {checkListItemId} | Required parameter `checkListItemId` is missing ||
|| `400` | `100` | Invalid value {abc} to match with parameter {templateId}. Should be value of type int. | `templateId` contains a value of a different type instead of a number ||
|| `400` | `100` | Invalid value {abc} to match with parameter {checkListItemId}. Should be value of type int. | `checkListItemId` contains a value of a different type instead of a number ||
|| `400` | `0` | Access to task template was denied | No permission to read the template, `templateId` is less than or equal to `0`, or the `checkListItemId` item is not in the template or has been deleted ||
|| `400` | `100` | Could not find value for parameter {filesIds} | Required parameter `filesIds` is missing ||
|| `400` | `100` | Invalid value {abc} to match with parameter {filesIds}. Should be value of type array. | `filesIds` contains a value of a different type instead of an array ||
|| `400` | `ERROR_CORE` | File could not be found.<br> | `filesIds` contains the identifier of a file that does not exist on Drive ||
|| `400` | `0` | Edit item: action unavailable | No permission to modify the task template ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./tasks-template-checklist-item-attachment-attach-rest-v3.md)
- [{#T}](./index.md)
- [{#T}](./tasks-template-checklist-add.md)
- [{#T}](./tasks-template-checklist-update.md)
- [{#T}](./tasks-template-checklist-get.md)
- [{#T}](./tasks-template-checklist-list.md)
- [{#T}](./tasks-template-checklist-delete.md)
- [{#T}](./tasks-template-checklist-move-after.md)
- [{#T}](./tasks-template-checklist-move-before.md)
- [{#T}](./tasks-template-checklist-complete.md)
- [{#T}](./tasks-template-checklist-renew.md)
- [{#T}](./tasks-template-checklist-add-attachment-by-content.md)
- [{#T}](./tasks-template-checklist-remove-attachments.md)