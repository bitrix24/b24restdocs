# Get Time Control Settings timeman.timecontrol.settings.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Who can execute the method: administrator, and in cloud Bitrix24 also an integrator

The method `timeman.timecontrol.settings.get` retrieves the time control configurations. You can change them using the [timeman.timecontrol.settings.set](./timeman-timecontrol-settings-set.md) method.

## Method Parameters

No parameters.

## Code Examples

{% include [Examples Note](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/timeman.timecontrol.settings.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/timeman.timecontrol.settings.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TimecontrolSettingsGetResult = {
      active: boolean
      minimum_idle_for_report: number
      register_offline: boolean
      register_idle: boolean
      register_desktop: boolean
      report_request_type: string
      report_request_users: Array<number | string>
      report_simple_type: string
      report_simple_users: Array<number | string>
      report_full_type: string
      report_full_users: Array<number | string>
    }

    try {
      const response = await $b24.actions.v2.call.make<TimecontrolSettingsGetResult>({
        method: 'timeman.timecontrol.settings.get',
        params: {},
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('active:', result.active, 'report_request_type:', result.report_request_type)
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
      async function getTimecontrolSettings() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'timeman.timecontrol.settings.get',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('active:', result.active, 'report_request_type:', result.report_request_type)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getTimecontrolSettings)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.timeman.timecontrol.settings.get().response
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
                'timeman.timecontrol.settings.get',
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
        'timeman.timecontrol.settings.get',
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
        'timeman.timecontrol.settings.get',
        []
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "timeman.timecontrol.settings.get", nil, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("timeman.timecontrol.settings.get: %w", err)
    }

    var item struct {
    	Active               bool   `json:"active"`
    	MinimumIdleForReport int    `json:"minimum_idle_for_report"`
    	RegisterOffline      bool   `json:"register_offline"`
    	RegisterIdle         bool   `json:"register_idle"`
    	RegisterDesktop      bool   `json:"register_desktop"`
    	ReportRequestType    string `json:"report_request_type"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Active, item.MinimumIdleForReport)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let result: Value = client.call_json("timeman.timecontrol.settings.get", &()).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "active": true,
        "minimum_idle_for_report": 15,
        "register_offline": true,
        "register_idle": true,
        "register_desktop": true,
        "report_request_type": "all",
        "report_request_users": [],
        "report_simple_type": "all",
        "report_simple_users": [],
        "report_full_type": "all",
        "report_full_users": []
    },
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
[`object`](../../data-types.md) | Root element of the response ||
|| **active**
[`boolean`](../../data-types.md) | Whether time control is enabled ||
|| **minimum_idle_for_report**
[`integer`](../../data-types.md) | Minimum idle time in minutes after which a report is required ||
|| **register_offline**
[`boolean`](../../data-types.md) | Register offline status ||
|| **register_idle**
[`boolean`](../../data-types.md) | Register away status ||
|| **register_desktop**
[`boolean`](../../data-types.md) | Register desktop application status ||
|| **report_request_type**
[`string`](../../data-types.md) | Type of report requests. Possible values:
- `all` — for everyone
- `user` — for specific users
- `none` — for no one ||
|| **report_request_users**
[`array`](../../data-types.md) | Array of user IDs for whom report requests are required. The IDs can be returned as numbers or strings, for example, `["1"]`.

Filled if `report_request_type` is set to `user` ||
|| **report_simple_type**
[`string`](../../data-types.md) | Type of simple report. Possible values:
- `all` — for everyone
- `user` — for specific users

The method does not return the `none` value: if the simple report is not available to anyone, `user` and an empty `report_simple_users` are returned ||
|| **report_simple_users**
[`array`](../../data-types.md) | Array of user IDs with access to the simple report.

Filled if `report_simple_type` is set to `user` ||
|| **report_full_type**
[`string`](../../data-types.md) | Type of full report. Possible values:
- `all` — for everyone
- `user` — for specific users

The method does not return the `none` value: if the full report is not available to anyone, `user` and an empty `report_full_users` are returned ||
|| **report_full_users**
[`array`](../../data-types.md) | Array of user IDs with access to the full report.

Filled if `report_full_type` is set to `user`. Until the full report has been configured, `[0]` is returned: the report is not available to anyone ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "ACCESS_ERROR",
    "error_description": "You don't have access to user this method"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `TIMEMAN_TOOL_DISABLED` | Time management is disabled. | The time tracking tool is disabled ||
|| `ACCESS_ERROR` | You don't have access to user this method | The method was called by a user who is not an administrator. In cloud Bitrix24, the method is also available to an integrator ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning 

- [{#T}](./index.md)
- [{#T}](./timeman-timecontrol-report-add.md)
- [{#T}](./timeman-timecontrol-reports-get.md)
- [{#T}](./timeman-timecontrol-reports-users-get.md)
