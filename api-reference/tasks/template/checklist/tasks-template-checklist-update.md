# Update Checklist Item of Task Template tasks.template.checklist.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`task`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permissions to modify the task template.

The method `tasks.template.checklist.update` updates a checklist item of the task template.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **templateId***
[`integer`](../../../data-types.md) | Identifier of the task template.

The identifier of the task template can be obtained when [creating a new template](../tasks-template-add.md) or by using the [template list method](../tasks-template-list.md) ||
|| **checkListItemId***
[`integer`](../../../data-types.md) | Identifier of the checklist item.

The identifier of the checklist item can be obtained when [creating a new item](./tasks-template-checklist-add.md) or by using the [method to get the list of items](./tasks-template-checklist-list.md) ||
|| **fields***
[`object`](../../../data-types.md) | Fields to update the checklist item [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **TITLE**
[`string`](../../../data-types.md) | Text of the checklist item. An empty string is ignored, and the item text does not change.

If the item's `PARENT_ID` is `0`, then `TITLE` is the name of the checklist ||
|| **PARENT_ID**
[`integer`](../../../data-types.md) | Identifier of the new parent item. You can retrieve it using the [tasks.template.checklist.list](./tasks-template-checklist-list.md) method.

- If you pass `0`, the item becomes a root item, a separate checklist of the template
- The item with the specified `PARENT_ID` must be in the same template. Otherwise, the method returns the `Edit item: action unavailable` error
- The item moves together with its sub-items while maintaining the hierarchy. If you move a root item under an item of another checklist, the checklists merge into one

To place an item next to a specific item, it is more convenient to use the [tasks.template.checklist.moveAfter](./tasks-template-checklist-move-after.md) and [tasks.template.checklist.moveBefore](./tasks-template-checklist-move-before.md) methods ||
|| **SORT_INDEX**
[`integer`](../../../data-types.md) | Sort index among items at the same level. The lower the value, the higher the item ||
|| **IS_COMPLETE**
[`boolean`](../../../data-types.md) | Completion status of the item. Possible values:
- `Y` or `true` — completed
- `N` or `false` — not completed

You can also change the status using the [tasks.template.checklist.complete](./tasks-template-checklist-complete.md) and [tasks.template.checklist.renew](./tasks-template-checklist-renew.md) methods ||
|| **IS_IMPORTANT**
[`boolean`](../../../data-types.md) | Mark indicating that the item is important. Possible values:
- `Y` or `true` — important
- `N` or `false` — ordinary ||
|| **MEMBERS**
[`object`](../../../data-types.md) | Object describing the participants of the checklist item. Key — user identifier, value — object with the participant type parameter `TYPE`. Possible participant type values:
- `'TYPE': 'A'` — Participant
- `'TYPE': 'U'` — Observer

The `MEMBERS` field is completely replaced. To retain current participants, pass them along with new values.

The system will add the checklist item participants to the task in the same roles. ||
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
      "fields": {
        "TITLE": "4. Prepare dashboard and send the link"
      }
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/tasks.template.checklist.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "templateId": 139,
      "checkListItemId": 37,
      "fields": {
        "TITLE": "4. Prepare dashboard and send the link"
      },
      "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/tasks.template.checklist.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CheckListItemResult = {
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
      const response = await $b24.actions.v2.call.make<CheckListItemResult>({
        method: 'tasks.template.checklist.update',
        params: {
          templateId: 139,
          checkListItemId: 37,
          fields: {
            TITLE: '4. Prepare dashboard and send the link',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.checkListItem)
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
      async function updateChecklistItem() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'tasks.template.checklist.update',
            params: {
              templateId: 139,
              checkListItemId: 37,
              fields: {
                TITLE: '4. Prepare dashboard and send the link',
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
          console.info(result.checkListItem)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateChecklistItem)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "TITLE": "4. Prepare the dashboard and send the link",
    }

    try:
        bitrix_response = client.tasks.template.checklist.update(
            template_id=139,
            check_list_item_id=37,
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
    try {
        $response = $b24Service
            ->core
            ->call(
                'tasks.template.checklist.update',
                [
                    'templateId' => 139,
                    'checkListItemId' => 37,
                    'fields' => [
                        'TITLE' => '4. Prepare dashboard and send the link'
                    ]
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
        'tasks.template.checklist.update',
        {
            templateId: 139,
            checkListItemId: 37,
            fields: {
                TITLE: '4. Prepare dashboard and send the link'
            }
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
        'tasks.template.checklist.update',
        [
            'templateId' => 139,
            'checkListItemId' => 37,
            'fields' => [
                'TITLE' => '4. Prepare dashboard and send the link'
            ]
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "tasks.template.checklist.update", b24.Params{
    	"templateId":      139,
    	"checkListItemId": 37,
    	"fields": b24.Params{
    		"TITLE": "4. Prepare dashboard and send the link",
    	},
    })
    if err != nil {
    	return fmt.Errorf("tasks.template.checklist.update: %w", err)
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
        "fields": {"TITLE": "4. Prepare dashboard and send the link"}
    });
    let result: Value = client.call_json("tasks.template.checklist.update", &params).await?;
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
            "title": "4. Prepare dashboard and send the link",
            "sortIndex": 3,
            "displaySortIndex": "",
            "isComplete": false,
            "isImportant": true,
            "completedCount": 0,
            "members": [
                {
                    "id": "547",
                    "type": "A",
                    "name": "Anna Smith",
                    "personalPhoto": "57129",
                    "personalGender": "",
                    "image": "https://mysite.com/b17053/resize_cache/57129/c0120a8d7c10d63c83e32398d1ec4d9e/main/137/137bfa78b877be117e75f1ac8652834a/anna.png",
                    "isCollaber": false
                }
            ],
            "attachments": [],
            "nodeId": null,
            "templateId": 139
        }
    },
    "time": {
        "start": 1773238088,
        "finish": 1773238088.917228,
        "duration": 0.9172279834747314,
        "processing": 0,
        "date_start": "2026-03-11T17:08:08+01:00",
        "date_finish": "2026-03-11T17:08:08+01:00",
        "operating_reset_at": 1773238688,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Object with response data [(detailed description)](#result) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### Object result {#result}

#|
|| **Name**
`type` | **Description** ||
|| **checkListItem**
[`object`](../../../data-types.md) | Updated checklist item [(detailed description)](#checklistitem) ||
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
|| `400` | `100` | Invalid value {abc} to match with parameter {templateId}. Should be value of type int. | `templateId` contains a non-numeric value ||
|| `400` | `100` | Invalid value {abc} to match with parameter {checkListItemId}. Should be value of type int. | `checkListItemId` contains a non-numeric value ||
|| `400` | `0` | Access to task template was denied | No permission to read the template, `templateId` is less than or equal to `0`, or the `checkListItemId` item is not in the template or has been deleted ||
|| `400` | `100` | Could not find value for parameter {fields} | Required parameter `fields` is missing ||
|| `400` | `0` | Editable fields are not specified | `fields` is empty ||
|| `400` | `0` | Edit item: action unavailable | No permission to modify the task template, or `fields.PARENT_ID` contains an item that is not in the template ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./tasks-template-checklist-item-update-rest-v3.md)
- [{#T}](./index.md)
- [{#T}](./tasks-template-checklist-add.md)
- [{#T}](./tasks-template-checklist-get.md)
- [{#T}](./tasks-template-checklist-list.md)
- [{#T}](./tasks-template-checklist-delete.md)
- [{#T}](./tasks-template-checklist-move-after.md)
- [{#T}](./tasks-template-checklist-move-before.md)
- [{#T}](./tasks-template-checklist-complete.md)
- [{#T}](./tasks-template-checklist-renew.md)
- [{#T}](./tasks-template-checklist-add-attachment-by-content.md)
- [{#T}](./tasks-template-checklist-add-attachments-from-disk.md)
- [{#T}](./tasks-template-checklist-remove-attachments.md)