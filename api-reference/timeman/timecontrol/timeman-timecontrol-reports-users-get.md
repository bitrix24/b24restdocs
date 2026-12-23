# Get the list of users for the timeman.timecontrol.reports.users.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Who can execute the method: any user. What the method returns depends on the role:
> - administrator — employees of any department
> - department head — employees of any of their departments or a department nested in one
> - employee without subordinates — only themselves, [more about access](../index.md#access)

The `timeman.timecontrol.reports.users.get` method returns a department's employees for time control reports. The report of an employee from the list may still be unavailable: report permissions are checked by the [timeman.timecontrol.reports.get](./timeman-timecontrol-reports-get.md) method.

## Method Parameters

#|
|| **Name**
`type` | **Description** ||
|| **DEPARTMENT_ID**
[`integer`](../../data-types.md) | Department ID. The method returns only active employees of this department, without nested departments.

The departments available to the current user are returned by the [timeman.timecontrol.reports.settings.get](./timeman-timecontrol-reports-settings-get.md) method in the `departments` field. The IDs of all departments are returned by the [department.get](../../departments/department-get.md) method.

If the parameter is not passed, an administrator receives only themselves ||
|#

{% note info "" %}

The method does not return an access error. If a department head does not pass `DEPARTMENT_ID` or passes a department that is neither theirs nor nested in theirs, the method returns an empty array `[]`.

{% endnote %}

## Code Examples

{% include [Footnote on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"DEPARTMENT_ID":15}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/timeman.timecontrol.reports.users.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"DEPARTMENT_ID":15,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/timeman.timecontrol.reports.users.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each UserItem returned in result[]
    type UserItem = {
      id: number
      active?: boolean
      name: string
      first_name: string
      last_name: string
      work_position: string | null
      avatar: string | null
      personal_gender: string
      last_activity_date: ISODate | null
    }

    try {
      const response = await $b24.actions.v2.call.make<UserItem[]>({
        method: 'timeman.timecontrol.reports.users.get',
        params: {
          DEPARTMENT_ID: 15,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Users count:', result.length, 'First user:', result[0])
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
      async function getDepartmentUsers() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'timeman.timecontrol.reports.users.get',
            params: {
              DEPARTMENT_ID: 15,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Users count:', result.length, 'First user:', result[0])
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getDepartmentUsers)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.timeman.timecontrol.reports.users.get(
            department_id=15,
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
                'timeman.timecontrol.reports.users.get',
                [
                    'DEPARTMENT_ID' => 15
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        // Your logic for processing data
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting time control reports: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'timeman.timecontrol.reports.users.get',
        {
            'DEPARTMENT_ID': 15
        },
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'timeman.timecontrol.reports.users.get',
        [
            'DEPARTMENT_ID' => 15
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "timeman.timecontrol.reports.users.get", b24.Params{
    	"DEPARTMENT_ID": 15,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("timeman.timecontrol.reports.users.get: %w", err)
    }

    var items []struct {
    	ID           b24.ID `json:"id"`
    	Name         string `json:"name"`
    	FirstName    string `json:"first_name"`
    	LastName     string `json:"last_name"`
    	WorkPosition string `json:"work_position"`
    	Avatar       string `json:"avatar"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Name)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"DEPARTMENT_ID": 15});
    let result: Value = client.call_json("timeman.timecontrol.reports.users.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": [
        {
            "id": 3,
            "name": "Natalie Brooks",
            "first_name": "Natalie",
            "last_name": "Brooks",
            "work_position": "IT Specialist",
            "avatar": "https://example.bitrix24.com/upload/resize_cache/45749/7acf4ca766af5d8/main/c89/c89c6b73470635c/photo.png",
            "personal_gender": "F",
            "last_activity_date": "2025-05-29T16:41:00+02:00"
        },
        {
            "id": 17,
            "name": "Lukas Becker",
            "first_name": "Lukas",
            "last_name": "Becker",
            "work_position": null,
            "avatar": null,
            "personal_gender": "M",
            "last_activity_date": null
        }
    ],
    "time": {
        "start": 1748526089.625516,
        "finish": 1748526089.656787,
        "duration": 0.03127098083496094,
        "processing": 0.008746147155761719,
        "date_start": "2025-05-29T16:41:29+02:00",
        "date_finish": "2025-05-29T16:41:29+02:00",
        "operating_reset_at": 1748526689,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`array`](../../data-types.md) | List of employees [(detailed description)](#result). If there are no active employees, an empty array `[]` is returned ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### result Array Element {#result}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | User identifier ||
|| **active**
[`boolean`](../../data-types.md) | Whether the user is active.

The field is present only when the method returns the current user alone, for example to an administrator without `DEPARTMENT_ID`. A list of department employees does not include this field, even if the current user is on it ||
|| **name**
[`string`](../../data-types.md) | Full name in the format from the Bitrix24 settings, for example `Natalie Brooks` ||
|| **first_name**
[`string`](../../data-types.md) | User's first name ||
|| **last_name**
[`string`](../../data-types.md) | User's last name ||
|| **work_position**
[`string`](../../data-types.md) | Job title. If no job title is specified, `null` or an empty string is returned ||
|| **avatar**
[`string`](../../data-types.md) | URL of the user's avatar. If the user has no avatar, `null` is returned ||
|| **personal_gender**
[`string`](../../data-types.md) | User's gender. Possible values:

- `M` — male
- `F` — female or not specified ||
|| **last_activity_date**
[`datetime`](../../data-types.md) | Date and time of the user's last activity in Bitrix24. If there is no activity data, `null` is returned ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "TIMEMAN_TOOL_DISABLED",
    "error_description": "Time management is disabled."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `TIMEMAN_TOOL_DISABLED` | Time management is disabled. | The Time Tracking tool is disabled in Bitrix24 ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./timeman-timecontrol-reports-settings-get.md)
- [{#T}](./timeman-timecontrol-reports-get.md)
- [{#T}](./timeman-timecontrol-report-add.md)
