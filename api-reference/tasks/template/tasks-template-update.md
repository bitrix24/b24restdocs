# Update Task Template tasks.template.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`task`](../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to save the template

The method `tasks.template.update` updates an existing task template. Permission to save is checked against the resulting state of the template, including the passed changes. Without permission to save, the method returns `false`.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#| 
|| **Name**
`type` | **Description** ||
|| **templateId*** 
[`integer`](../../data-types.md) | The identifier of the task template.

The task template identifier can be obtained when [creating a new template](./tasks-template-add.md) or by using the [template list method](./tasks-template-list.md) ||
|| **fields*** 
[`object`](../../data-types.md) | The fields of the template that need to be changed.

The fields and value types correspond to the description on the [Task Template Fields](./fields.md) page.

Pass only the fields that need to be changed. The template creator does not change: `CREATED_BY` from the request is ignored. Templates for new employees with `TPARAM_TYPE: 1` are an exception: in them, `CREATED_BY` changes the creator. An empty value or `0` in `CREATED_BY` returns the `TASKS_TEMPLATE_AUTHOR_CREATOR_INVALID` error. Only an administrator can specify another employee; otherwise, the method returns the `TASKS_TEMPLATE_AUTHOR_ASSIGN_OTHER_DENIED` error. The method also ignores an empty `TITLE` value.

The method ignores the `STATUS`, `STAGE_ID`, `ADD_IN_REPORT`, `XML_ID`, and `TEMPLATE_CHILDREN_COUNT` fields without an error.

`TASK_ID` can be changed only if the user can edit both the new and the previous task ||
|#

{% note warning "" %}

If you pass `REPLICATE: "Y"` without a schedule in `REPLICATE_PARAMS`, the method returns the `Internal server error.` error, but the recurrence flag is saved anyway. Pass `REPLICATE` together with `REPLICATE_PARAMS`.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "templateId": 139,
      "fields": {
        "TITLE": "Preparation of weekly project status and approval",
        "DESCRIPTION": "Updated task template for preparing weekly project status and final approval before sending",
        "PRIORITY": 1,
        "TASK_CONTROL": "Y",
        "UF_CRM_TASK": ["L_1179", "D_1833"]
      }
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/tasks.template.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "templateId": 139,
      "fields": {
        "TITLE": "Preparation of weekly project status and approval",
        "DESCRIPTION": "Updated task template for preparing weekly project status and final approval before sending",
        "PRIORITY": 1,
        "TASK_CONTROL": "Y",
        "UF_CRM_TASK": ["L_1179", "D_1833"]
      },
      "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/tasks.template.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TemplateUpdateResult = boolean

    try {
      const response = await $b24.actions.v2.call.make<TemplateUpdateResult>({
        method: 'tasks.template.update',
        params: {
          templateId: 139,
          fields: {
            TITLE: 'Preparation of weekly project status and approval',
            DESCRIPTION: 'Updated task template for preparing weekly project status and final approval before sending',
            PRIORITY: 1,
            TASK_CONTROL: 'Y',
            UF_CRM_TASK: ['L_1179', 'D_1833'],
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Template updated:', result)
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
      async function updateTemplate() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'tasks.template.update',
            params: {
              templateId: 139,
              fields: {
                TITLE: 'Preparation of weekly project status and approval',
                DESCRIPTION: 'Updated task template for preparing weekly project status and final approval before sending',
                PRIORITY: 1,
                TASK_CONTROL: 'Y',
                UF_CRM_TASK: ['L_1179', 'D_1833'],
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
          console.info('Template updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateTemplate)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "TITLE": "Preparing and approving the weekly project status",
        "DESCRIPTION": "An updated task template for preparing the weekly project status and the final approval before sending",
        "PRIORITY": 1,
        "TASK_CONTROL": "Y",
        "UF_CRM_TASK": [
            "L_1179",
            "D_1833",
        ],
    }

    try:
        bitrix_response = client.tasks.template.update(
            template_id=139,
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
                'tasks.template.update',
                [
                    'templateId' => 139,
                    'fields' => [
                        'TITLE' => 'Preparation of weekly project status and approval',
                        'DESCRIPTION' => 'Updated task template for preparing weekly project status and final approval before sending',
                        'PRIORITY' => 1,
                        'TASK_CONTROL' => 'Y',
                        'UF_CRM_TASK' => ['L_1179', 'D_1833']
                    ]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);

    } catch (Throwable $e) {
        echo 'Error updating template: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'tasks.template.update',
        {
            templateId: 139,
            fields: {
                TITLE: 'Preparation of weekly project status and approval',
                DESCRIPTION: 'Updated task template for preparing weekly project status and final approval before sending',
                PRIORITY: 1,
                TASK_CONTROL: 'Y',
                UF_CRM_TASK: ['L_1179', 'D_1833']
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
        'tasks.template.update',
        [
            'templateId' => 139,
            'fields' => [
                'TITLE' => 'Preparation of weekly project status and approval',
                'DESCRIPTION' => 'Updated task template for preparing weekly project status and final approval before sending',
                'PRIORITY' => 1,
                'TASK_CONTROL' => 'Y',
                'UF_CRM_TASK' => ['L_1179', 'D_1833']
            ]
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "tasks.template.update", b24.Params{
    	"templateId": 139,
    	"fields": b24.Params{
    		"TITLE":         "Preparation of weekly project status and approval",
    		"DESCRIPTION":   "Updated task template for preparing weekly project status and final approval before sending",
    		"PRIORITY":      1,
    		"TASK_CONTROL":  "Y",
    		"UF_CRM_TASK":   []string{"L_1179", "D_1833"},
    	},
    })
    if err != nil {
    	return fmt.Errorf("tasks.template.update: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("done:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "templateId": 139,
        "fields": {
            "TITLE": "Preparation of weekly project status and approval",
            "DESCRIPTION": "Updated task template for preparing weekly project status and final approval before sending",
            "PRIORITY": 1,
            "TASK_CONTROL": "Y",
            "UF_CRM_TASK": ["L_1179", "D_1833"]
        }
    });
    let result: Value = client.call_json("tasks.template.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1773221471,
        "finish": 1773221471.833299,
        "duration": 0.833298921585083,
        "processing": 0,
        "date_start": "2026-03-11T12:31:11+01:00",
        "date_finish": "2026-03-11T12:31:11+01:00",
        "operating_reset_at": 1773222071,
        "operating": 0
    }
}
```

### Returned Data

#| 
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../data-types.md) | Returns `true` if the template was successfully updated. If `fields` is passed as an empty object, the method changes nothing and also returns `true`.

Returns `false` without an error message if:
- a template with the specified `templateId` does not exist
- the user does not have permission to save the template based on its resulting state
- `RESPONSIBLE_ID` refers to a non-existent user ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "100",
    "error_description": "Could not find value for parameter {templateId}"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#| 
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Could not find value for parameter {templateId} | Required parameter `templateId` is missing ||
|| `400` | `100` | Invalid value {`value`} to match with parameter {templateId}. Should be value of type int. | `templateId` is not a number or is an empty string ||
|| `400` | `100` | Could not find value for parameter {fields} | Required parameter `fields` is missing ||
|| `400` | `TASKS_TEMPLATE_AUTHOR_CREATOR_INVALID` | Select an employee | In a template for new employees, `CREATED_BY` is empty or `0` ||
|| `400` | `TASKS_TEMPLATE_AUTHOR_ASSIGN_OTHER_DENIED` | Only a Bitrix24 administrator can assign another employee as the template task owner | In a template for new employees, a user without administrator permissions specified another employee in `CREATED_BY` ||
|| `400` | `0` | Internal server error. | `REPLICATE: "Y"` is passed without `REPLICATE_PARAMS`. The recurrence flag is saved anyway ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./tasks-template-update-rest-v3.md)
- [{#T}](./tasks-template-add.md)
- [{#T}](./tasks-template-get.md)
- [{#T}](./tasks-template-list.md)
- [{#T}](./tasks-template-delete.md)
- [{#T}](./tasks-template-fields.md)