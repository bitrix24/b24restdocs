# Get Report Settings timeman.timecontrol.reports.settings.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The `timeman.timecontrol.reports.settings.get` method returns the current user's time control report settings: whether time control is enabled, which reports are available, and for which departments.

## Method Parameters

No parameters.

## Code Examples

{% include [Footnote on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/timeman.timecontrol.reports.settings.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/timeman.timecontrol.reports.settings.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TimeControlReportsSettingsResult = {
      active: boolean
      user_id: number
      user_admin: boolean
      user_head: boolean
      departments: { id: string; name: string }[]
      minimum_idle_for_report: number
      report_view_type: 'none' | 'head' | 'full' | 'simple'
    }

    try {
      const response = await $b24.actions.v2.call.make<TimeControlReportsSettingsResult>({
        method: 'timeman.timecontrol.reports.settings.get',
        params: {},
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(
          'active:', result.active,
          'user_id:', result.user_id,
          'report_view_type:', result.report_view_type,
          'departments:', result.departments
        )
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
      async function getTimeControlReportsSettings() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'timeman.timecontrol.reports.settings.get',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(
            'active:', result.active,
            'user_id:', result.user_id,
            'report_view_type:', result.report_view_type,
            'departments:', result.departments
          )
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getTimeControlReportsSettings)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.timeman.timecontrol.reports.settings.get().response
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
                'timeman.timecontrol.reports.settings.get',
                []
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
        'timeman.timecontrol.reports.settings.get',
        {},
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
        'timeman.timecontrol.reports.settings.get',
        []
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "timeman.timecontrol.reports.settings.get", nil, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("timeman.timecontrol.reports.settings.get: %w", err)
    }

    var item struct {
    	Active               bool   `json:"active"`
    	UserID               int    `json:"user_id"`
    	UserAdmin            bool   `json:"user_admin"`
    	UserHead             bool   `json:"user_head"`
    	MinimumIdleForReport int    `json:"minimum_idle_for_report"`
    	ReportViewType       string `json:"report_view_type"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Active, item.UserID)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let result: Value = client.call_json("timeman.timecontrol.reports.settings.get", &()).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "active": true,
        "user_id": 547,
        "user_admin": false,
        "user_head": true,
        "departments": [
            {
                "id": "9",
                "name": "Marketing and Advertising Department"
            }
        ],
        "minimum_idle_for_report": 15,
        "report_view_type": "head"
    },
    "time": {
        "start": 1749211142.210397,
        "finish": 1749211142.280698,
        "duration": 0.07030105590820312,
        "processing": 0.03640604019165039,
        "date_start": "2025-06-06T14:59:02+02:00",
        "date_finish": "2025-06-06T14:59:02+02:00",
        "operating_reset_at": 1749211742,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Report settings of the current user [(detailed description)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **active**
[`boolean`](../../data-types.md) | Whether time control is enabled ||
|| **user_id**
[`integer`](../../data-types.md) | Identifier of the current user ||
|| **user_admin**
[`boolean`](../../data-types.md) | Whether the user is an administrator. In cloud Bitrix24, this value is also `true` for an integrator ||
|| **user_head**
[`boolean`](../../data-types.md) | Whether the user can view reports as a department head. The value is `true` for a department head and for an administrator, even if the administrator does not head any department ||
|| **departments**
[`array`](../../data-types.md) | Departments for which the user views reports as a department head [(detailed description)](#departments). The content depends on the role:

- administrator — all departments
- department head — the departments they head and the departments nested in them
- other users — an empty array

An empty array does not mean that reports are unavailable: the reports available to the user are shown in `report_view_type` ||
|| **minimum_idle_for_report**
[`integer`](../../data-types.md) | Minimum absence time in minutes after which Bitrix24 asks the employee to specify the reason ||
|| **report_view_type**
[`string`](../../data-types.md) | Which reports are available to the user in the [timeman.timecontrol.reports.get](./timeman-timecontrol-reports-get.md) method. Possible values:

- `head` — a department head receives reports on employees of their departments, an administrator receives reports on any employee. If a department head also has access to the full report, the value is `head`, not `full`, but they can request the report of any employee
- `full` — reports on any employee: the user has access to the full report in the time control settings
- `simple` — only their own report: the user has access to the simple report in the time control settings
- `none` — reports are unavailable

If time control is disabled, `none` is returned instead of `full` and `simple`. A department head and an administrator receive `head` even when time control is disabled ||
|#

#### departments Array Element {#departments}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`string`](../../data-types.md) | Department identifier, for example `"9"`. You can pass it to the `DEPARTMENT_ID` parameter of the [timeman.timecontrol.reports.users.get](./timeman-timecontrol-reports-users-get.md) method as is ||
|| **name**
[`string`](../../data-types.md) | Name of the department ||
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
- [{#T}](./timeman-timecontrol-reports-users-get.md)
- [{#T}](./timeman-timecontrol-reports-get.md)
- [{#T}](./timeman-timecontrol-report-add.md)
