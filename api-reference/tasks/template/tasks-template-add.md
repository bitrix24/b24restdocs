# Add Task Template tasks.template.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`task`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the permission to create a template

The method `tasks.template.add` creates a new task template.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | An object with the fields of the new task template. [Field description](#parameter-fields) ||
|#

### Parameter fields

#|
|| **Name**
`type` | **Description** ||
|| **TITLE***
[`string`](../../data-types.md) | Template title ||
|| **RESPONSIBLE_ID***
[`integer`](../../data-types.md) | Responsible person identifier. You can retrieve the identifier using the [user.get](../../user/user-get.md) method ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Template description ||
|| **PRIORITY**
[`enum`](../../data-types.md) | Priority. Possible values:
- `2` — high
- `1` — medium
- `0` — low

Default is `1` ||
|| **CREATED_BY**
[`integer`](../../data-types.md) | Creator identifier.

If a user without administrator permissions calls the method, this user becomes the creator, and `CREATED_BY` is ignored. An administrator can specify a different creator. For templates for new employees with `TPARAM_TYPE: 1`, `CREATED_BY` is not ignored:
- an empty value or `0` returns the `TASKS_TEMPLATE_AUTHOR_CREATOR_INVALID` error
- another employee, if the method is called by a non-administrator, returns the `TASKS_TEMPLATE_AUTHOR_ASSIGN_OTHER_DENIED` error ||
|| **ACCOMPLICES**
[`integer[]`](../../data-types.md) | Participant identifiers ||
|| **AUDITORS**
[`integer[]`](../../data-types.md) | Auditor identifiers ||
|| **MULTITASK**
[`enum`](../../data-types.md) | Multitasking indicator: a separate task is created from the template for each responsible person in `RESPONSIBLES`. Possible values:
- `Y` — yes
- `N` — no

Default is `N` ||
|| **RESPONSIBLES**
[`integer[]`](../../data-types.md) | Identifiers of the responsible persons of a multitask. Used together with `MULTITASK: "Y"` ||
|| **GROUP_ID**
[`integer`](../../data-types.md) | Project identifier. You can retrieve the identifier using the [sonet_group.get](../../sonet-group/sonet-group-get.md) method. Default is `null` ||
|| **PARENT_ID**
[`integer`](../../data-types.md) | Parent task identifier for tasks created from the template. You can retrieve the identifier using the [tasks.task.list](../tasks-task-list.md) method. If no task with this identifier exists, `0` is saved. Default is `null` ||
|| **DEPENDS_ON**
[`integer[]`](../../data-types.md) | Identifiers of the templates that the new template depends on. You can retrieve the identifiers using the [tasks.template.list](./tasks-template-list.md) method ||
|| **BASE_TEMPLATE_ID**
[`integer`](../../data-types.md) | Parent template identifier: the new template becomes its child template. Default is `0` ||
|| **SITE_ID**
[`string`](../../data-types.md) | Site identifier. Default is `s1` ||
|| **DEADLINE_AFTER**
[`integer`](../../data-types.md) | Task deadline in seconds from the moment the task is created from the template, for example, `86400` — one day later ||
|| **START_DATE_PLAN_AFTER**
[`integer`](../../data-types.md) | Planned task start in seconds from the moment the task is created from the template ||
|| **END_DATE_PLAN_AFTER**
[`integer`](../../data-types.md) | Planned task completion in seconds from the moment the task is created from the template ||
|| **TASK_CONTROL**
[`enum`](../../data-types.md) | Accept work after completion: `Y` — yes, `N` — no. Default is `N` ||
|| **REPLICATE**
[`enum`](../../data-types.md) | Recurring task indicator: `Y` — yes, `N` — no. Default is `N`. With `Y`, a schedule in `REPLICATE_PARAMS` is required ||
|| **REPLICATE_PARAMS**
[`object`](../../data-types.md) | Recurrence schedule: `PERIOD` — `daily`, `weekly`, `monthly`, or `yearly`, `TIME` — start time `HH:MI`, `START_DATE` — start of recurrence in the date and time format of your Bitrix24, for example `03/16/2026 00:00:00`, `REPEAT_TILL` — `endless`, `times`, or `date`. For `PERIOD: weekly`, pass `EVERY_WEEK` — the interval in weeks, and `WEEK_DAYS` — an array of weekdays from `1` to `7`, where `1` is Monday. Parameters for each period are described in [REPLICATE_PARAMS Parameter](./fields.md#replicate_params) ||
|| **TPARAM_TYPE**
[`integer`](../../data-types.md) | Template type. Possible values:
- `1` — template for new employees
- not passed — regular template, `null` is saved ||
|| **UF_CRM_TASK**
[`string[]`](../../data-types.md) | Link to CRM items. IDs are passed with a type prefix, for example, `L_15` for a lead or `D_27` for a deal ||
|| **UF_TASK_WEBDAV_FILES**
[`array`](../../data-types.md) | Drive files ||
|| **UF_\***
[`any`](../../data-types.md) | Custom template fields. The list of fields in your Bitrix24 is returned by the [tasks.template.fields](./tasks-template-fields.md) method ||
|#

The method ignores the `ID`, `STATUS`, `STAGE_ID`, `ADD_IN_REPORT`, `XML_ID`, and `TEMPLATE_CHILDREN_COUNT` fields without an error. A template's `STATUS` is always `1`. The method saves the service recurrence fields `REPLICATE_TYPE` and `TPARAM_REPLICATION_COUNT` as is, there is no need to pass them.

If `fields` does not contain `TITLE` or `RESPONSIBLE_ID`, or `RESPONSIBLE_ID` refers to a non-existent user, the method does not create a template and returns `"result": 0` without an error message.

The method saves a `PRIORITY` value outside the `0`, `1`, `2` list as `1`.

{% note warning "" %}

If you pass `REPLICATE: "Y"`, also pass the schedule in `REPLICATE_PARAMS`. Without a schedule, the method returns the `Internal server error.` error.

{% endnote %}

## Code Examples

{% include [Note on Examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "fields": {
        "PARENT_ID": 8131,
        "TITLE": "Weekly project status preparation",
        "DESCRIPTION": "Task template for preparing and approving weekly project status with the team and manager",
        "PRIORITY": 2,
        "RESPONSIBLE_ID": 102,
        "REPLICATE": "Y",
        "START_DATE_PLAN_AFTER": "32400",
        "END_DATE_PLAN_AFTER": "97200",
        "REPLICATE_PARAMS": {
          "PERIOD": "weekly",
          "EVERY_WEEK": 1,
          "WEEK_DAYS": [2],
          "TIME": "11:00",
          "REPEAT_TILL": "endless",
          "START_DATE": "03/16/2026 00:00:00"
        },
        "UF_CRM_TASK": ["L_1179", "D_1833"]
      }
    }' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/tasks.template.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{
      "fields": {
        "PARENT_ID": 8131,
        "TITLE": "Weekly project status preparation",
        "DESCRIPTION": "Task template for preparing and approving weekly project status with the team and manager",
        "PRIORITY": 2,
        "RESPONSIBLE_ID": 102,
        "REPLICATE": "Y",
        "START_DATE_PLAN_AFTER": "32400",
        "END_DATE_PLAN_AFTER": "97200",
        "REPLICATE_PARAMS": {
          "PERIOD": "weekly",
          "EVERY_WEEK": 1,
          "WEEK_DAYS": [2],
          "TIME": "11:00",
          "REPEAT_TILL": "endless",
          "START_DATE": "03/16/2026 00:00:00"
        },
        "UF_CRM_TASK": ["L_1179", "D_1833"]
      },
      "auth": "**put_access_token_here**"
    }' \
    https://**put_your_bitrix24_address**/rest/tasks.template.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // The result field contains the ID of the created template
    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TemplateAddResult = number

    try {
      const response = await $b24.actions.v2.call.make<TemplateAddResult>({
        method: 'tasks.template.add',
        params: {
          fields: {
            PARENT_ID: 8131,
            TITLE: 'Weekly project status preparation',
            DESCRIPTION: 'Task template for preparing and approving weekly project status with the team and manager',
            PRIORITY: 2,            RESPONSIBLE_ID: 102,
            REPLICATE: 'Y',
            START_DATE_PLAN_AFTER: '32400',
            END_DATE_PLAN_AFTER: '97200',
            REPLICATE_PARAMS: {
              PERIOD: 'weekly',
              EVERY_WEEK: 1,
              WEEK_DAYS: [2],
              TIME: '11:00',
              REPEAT_TILL: 'endless',
              START_DATE: '03/16/2026 00:00:00',
            },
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
        console.info('Created template ID:', result)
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
      async function addTemplate() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'tasks.template.add',
            params: {
              fields: {
                PARENT_ID: 8131,
                TITLE: 'Weekly project status preparation',
                DESCRIPTION: 'Task template for preparing and approving weekly project status with the team and manager',
                PRIORITY: 2,                RESPONSIBLE_ID: 102,
                REPLICATE: 'Y',
                START_DATE_PLAN_AFTER: '32400',
                END_DATE_PLAN_AFTER: '97200',
                REPLICATE_PARAMS: {
                  PERIOD: 'weekly',
                  EVERY_WEEK: 1,
                  WEEK_DAYS: [2],
                  TIME: '11:00',
                  REPEAT_TILL: 'endless',
                  START_DATE: '03/16/2026 00:00:00',
                },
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
          console.info('Created template ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addTemplate)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "PARENT_ID": 8131,
        "TITLE": "Preparing the weekly project status",
        "DESCRIPTION": "A task template for preparing and approving the weekly project status with the team and the manager",
        "PRIORITY": 2,
        "RESPONSIBLE_ID": 102,
        "REPLICATE": "Y",
        "START_DATE_PLAN_AFTER": "32400",
        "END_DATE_PLAN_AFTER": "97200",
        "REPLICATE_PARAMS": {
            "PERIOD": "weekly",
            "EVERY_WEEK": 1,
            "WEEK_DAYS": [
                2,
            ],
            "TIME": "11:00",
            "REPEAT_TILL": "endless",
            "START_DATE": "03/16/2026 00:00:00",
        },
        "UF_CRM_TASK": [
            "L_1179",
            "D_1833",
        ],
    }

    try:
        bitrix_response = client.tasks.template.add(fields=fields).response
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
                'tasks.template.add',
                [
                    'fields' => [
                        'PARENT_ID' => 8131,
                        'TITLE' => 'Weekly project status preparation',
                        'DESCRIPTION' => 'Task template for preparing and approving weekly project status with the team and manager',
                        'PRIORITY' => 2,                        'RESPONSIBLE_ID' => 102,
                        'REPLICATE' => 'Y',
                        'START_DATE_PLAN_AFTER' => '32400',
                        'END_DATE_PLAN_AFTER' => '97200',
                        'REPLICATE_PARAMS' => [
                            'PERIOD' => 'weekly',
                            'EVERY_WEEK' => 1,
                            'WEEK_DAYS' => [2],
                            'TIME' => '11:00',
                            'REPEAT_TILL' => 'endless',
                            'START_DATE' => '03/16/2026 00:00:00',
                        ],
                        'UF_CRM_TASK' => ['L_1179', 'D_1833'],
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Template ID: ' . $result;

    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'tasks.template.add',
        {
            fields: {
                PARENT_ID: 8131,
                TITLE: 'Weekly project status preparation',
                DESCRIPTION: 'Task template for preparing and approving weekly project status with the team and manager',
                PRIORITY: 2,                RESPONSIBLE_ID: 102,
                REPLICATE: 'Y',
                START_DATE_PLAN_AFTER: '32400',
                END_DATE_PLAN_AFTER: '97200',
                REPLICATE_PARAMS: {
                    PERIOD: 'weekly',
                    EVERY_WEEK: 1,
                    WEEK_DAYS: [2], // Tuesday
                    TIME: '11:00',
                    REPEAT_TILL: 'endless',
                    START_DATE: '03/16/2026 00:00:00'
                },
                UF_CRM_TASK: ['L_1179', 'D_1833']
            },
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
        'tasks.template.add',
        [
            'fields' => [
                'PARENT_ID' => 8131,
                'TITLE' => 'Weekly project status preparation',
                'DESCRIPTION' => 'Task template for preparing and approving weekly project status with the team and manager',
                'PRIORITY' => 2,                'RESPONSIBLE_ID' => 102,
                'REPLICATE' => 'Y',
                'START_DATE_PLAN_AFTER' => '32400',
                'END_DATE_PLAN_AFTER' => '97200',
                'REPLICATE_PARAMS' => [
                    'PERIOD' => 'weekly',
                    'EVERY_WEEK' => 1,
                    'WEEK_DAYS' => [2],
                    'TIME' => '11:00',
                    'REPEAT_TILL' => 'endless',
                    'START_DATE' => '03/16/2026 00:00:00',
                ],
                'UF_CRM_TASK' => ['L_1179', 'D_1833'],
            ],
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "tasks.template.add", b24.Params{
    	"fields": b24.Params{
    		"PARENT_ID":             8131,
    		"TITLE":                 "Weekly project status preparation",
    		"DESCRIPTION":           "Task template for preparing and approving weekly project status with the team and manager",
    		"PRIORITY":              2,    		"RESPONSIBLE_ID":        102,
    		"REPLICATE":             "Y",
    		"START_DATE_PLAN_AFTER": "32400",
    		"END_DATE_PLAN_AFTER":   "97200",
    		"REPLICATE_PARAMS": b24.Params{
    			"PERIOD":      "weekly",
    			"EVERY_WEEK":  1,
    			"WEEK_DAYS":   []int{2},
    			"TIME":        "11:00",
    			"REPEAT_TILL": "endless",
    			"START_DATE":  "03/16/2026 00:00:00",
    		},
    		"UF_CRM_TASK": []string{"L_1179", "D_1833"},
    	},
    })
    if err != nil {
    	return fmt.Errorf("tasks.template.add: %w", err)
    }

    var newID b24.ID
    if err := json.Unmarshal(res.Result, &newID); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("id:", newID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "PARENT_ID": 8131,
            "TITLE": "Weekly project status preparation",
            "DESCRIPTION": "Task template for preparing and approving weekly project status with the team and manager",
            "PRIORITY": 2,
            "RESPONSIBLE_ID": 102,
            "REPLICATE": "Y",
            "START_DATE_PLAN_AFTER": "32400",
            "END_DATE_PLAN_AFTER": "97200",
            "REPLICATE_PARAMS": {
                "PERIOD": "weekly",
                "EVERY_WEEK": 1,
                "WEEK_DAYS": [2],
                "TIME": "11:00",
                "REPEAT_TILL": "endless",
                "START_DATE": "03/16/2026 00:00:00"
            },
            "UF_CRM_TASK": ["L_1179", "D_1833"]
        }
    });
    let result: Value = client.call_json("tasks.template.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": 109,
    "time": {
        "start": 1771937035,
        "finish": 1771937035.427759,
        "duration": 0.42775893211364746,
        "processing": 0,
        "date_start": "2026-02-24T15:43:55+01:00",
        "date_finish": "2026-02-24T15:43:55+01:00",
        "operating_reset_at": 1771937635,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[```integer | null```](../../data-types.md) | Identifier of the created task template.

The method returns `0` if the template is not created: `TITLE` or `RESPONSIBLE_ID` is missing, or the assignee does not exist.

If assigning the creator fails, the method returns an error and `null` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "0",
    "error_description": "Access denied"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

If saving the template is denied, the method returns `TEMPLATE_SAVE_ACCESS_DENIED`; if assigning members is denied, it returns `TEMPLATE_ASSIGN_MEMBERS_DENIED`. Other denials to create a template are returned with the `Access denied` text.

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Could not find value for parameter {fields} | Required parameter `fields` is missing or empty ||
|| `400` | `TASKS_TEMPLATE_AUTHOR_CREATOR_INVALID` | Select an employee | In a template for new employees, `CREATED_BY` is empty or `0` ||
|| `400` | `TASKS_TEMPLATE_AUTHOR_ASSIGN_OTHER_DENIED` | Only a Bitrix24 administrator can assign another employee as the template task owner | In a template for new employees, a user without administrator permissions specified another employee in `CREATED_BY` ||
|| `400` | `0` | Access denied | Insufficient permissions to create a template ||
|| `400` | `0` | Internal server error. | `REPLICATE: "Y"` is passed without `REPLICATE_PARAMS` ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./tasks-template-add-rest-v3.md)
- [{#T}](./tasks-template-fields.md)
- [{#T}](./tasks-template-get.md)
- [{#T}](./tasks-template-list.md)
- [{#T}](./tasks-template-update.md)
- [{#T}](./tasks-template-delete.md)