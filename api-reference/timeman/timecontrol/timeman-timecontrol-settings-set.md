# Set Time Control Settings timeman.timecontrol.settings.set

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Who can execute the method: administrator, and in cloud Bitrix24 also an integrator

The method `timeman.timecontrol.settings.set` sets the time control configurations. Pass only the settings you want to change: the method leaves the rest as they are. The current values are returned by the [timeman.timecontrol.settings.get](./timeman-timecontrol-settings-get.md) method.

Pass the report type and the user list together: if you pass only the type, the method clears the user list. This applies to the following pairs:

- `REPORT_REQUEST_TYPE` and `REPORT_REQUEST_USERS`
- `REPORT_SIMPLE_TYPE` and `REPORT_SIMPLE_USERS`
- `REPORT_FULL_TYPE` and `REPORT_FULL_USERS`

{% note warning "" %}

Bitrix24 collects time control data only after you enable status registration. There will be no data for the period before that.

{% endnote %}

## Method Parameters

All parameters are optional.

#| 
|| **Name**
`type` | **Description** ||
|| **ACTIVE**
[`boolean`](../../data-types.md) | Enables and disables time control. Possible values:
- `true` or `1` — enable
- `false` or `0` — disable ||
|| **MINIMUM_IDLE_FOR_REPORT**
[`integer`](../../data-types.md) | Minimum idle time in minutes after which a report is required. The method stores a value of `0` or less as `1` ||
|| **REGISTER_OFFLINE**
[`boolean`](../../data-types.md) | Register offline status ||
|| **REGISTER_IDLE**
[`boolean`](../../data-types.md) | Register idle status ||
|| **REGISTER_DESKTOP**
[`boolean`](../../data-types.md) | Register desktop application status ||
|| **REPORT_REQUEST_TYPE**
[`string`](../../data-types.md) | Type of report requests. Possible values:
- `all` — for everyone
- `user` — for specific users
- `none` — for no one ||
|| **REPORT_REQUEST_USERS**
[`array`](../../data-types.md) | Array of user IDs for whom report requests are required.

Pass it if `REPORT_REQUEST_TYPE` is set to `user` ||
|| **REPORT_SIMPLE_TYPE**
[`string`](../../data-types.md) | Type of simple report. Possible values:
- `all` — for everyone
- `user` — for specific users
- `none` — for no one. The method stores the `user` value with an empty user list ||
|| **REPORT_SIMPLE_USERS**
[`array`](../../data-types.md) | Array of user IDs with access to the simple report.

Pass it if `REPORT_SIMPLE_TYPE` is set to `user` ||
|| **REPORT_FULL_TYPE**
[`string`](../../data-types.md) | Type of full report. Possible values:
- `all` — for everyone
- `user` — for specific users
- `none` — for no one. The method stores the `user` value with an empty user list ||
|| **REPORT_FULL_USERS**
[`array`](../../data-types.md) | Array of user IDs with access to the full report.

Pass it if `REPORT_FULL_TYPE` is set to `user` ||
|#

{% note warning "" %}

If you pass parameters as form data rather than in a JSON body, the `false` value of the `ACTIVE`, `REGISTER_OFFLINE`, `REGISTER_IDLE`, and `REGISTER_DESKTOP` flags arrives as a string, and the method treats it as enabling the flag. To disable a flag, pass `0`.

{% endnote %}

## Code Examples

{% include [Examples Note](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ACTIVE":true,"MINIMUM_IDLE_FOR_REPORT":15,"REGISTER_OFFLINE":true,"REGISTER_IDLE":true,"REGISTER_DESKTOP":true,"REPORT_REQUEST_TYPE":"all","REPORT_SIMPLE_TYPE":"all","REPORT_FULL_TYPE":"all"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/timeman.timecontrol.settings.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ACTIVE":true,"MINIMUM_IDLE_FOR_REPORT":15,"REGISTER_OFFLINE":true,"REGISTER_IDLE":true,"REGISTER_DESKTOP":true,"REPORT_REQUEST_TYPE":"all","REPORT_SIMPLE_TYPE":"all","REPORT_FULL_TYPE":"all","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/timeman.timecontrol.settings.set
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'timeman.timecontrol.settings.set',
        params: {
          ACTIVE: true,
          MINIMUM_IDLE_FOR_REPORT: 15,
          REGISTER_OFFLINE: true,
          REGISTER_IDLE: true,
          REGISTER_DESKTOP: true,
          REPORT_REQUEST_TYPE: 'all',
          REPORT_SIMPLE_TYPE: 'all',
          REPORT_FULL_TYPE: 'all',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Settings saved:', result)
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
      async function setTimeControlSettings() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'timeman.timecontrol.settings.set',
            params: {
              ACTIVE: true,
              MINIMUM_IDLE_FOR_REPORT: 15,
              REGISTER_OFFLINE: true,
              REGISTER_IDLE: true,
              REGISTER_DESKTOP: true,
              REPORT_REQUEST_TYPE: 'all',
              REPORT_SIMPLE_TYPE: 'all',
              REPORT_FULL_TYPE: 'all',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Settings saved:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', setTimeControlSettings)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.timeman.timecontrol.settings.set(
            active=True,
            minimum_idle_for_report=15,
            register_offline=True,
            register_idle=True,
            register_desktop=True,
            report_request_type="all",
            report_simple_type="all",
            report_full_type="all",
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
                'timeman.timecontrol.settings.set',
                [
                    'ACTIVE'                 => true,
                    'MINIMUM_IDLE_FOR_REPORT' => 15,
                    'REGISTER_OFFLINE'        => true,
                    'REGISTER_IDLE'           => true,
                    'REGISTER_DESKTOP'        => true,
                    'REPORT_REQUEST_TYPE'     => 'all',
                    'REPORT_SIMPLE_TYPE'      => 'all',
                    'REPORT_FULL_TYPE'        => 'all',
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
        echo 'Error setting time control settings: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'timeman.timecontrol.settings.set',
        {
            'ACTIVE': true,
            'MINIMUM_IDLE_FOR_REPORT': 15,
            'REGISTER_OFFLINE': true,
            'REGISTER_IDLE': true,
            'REGISTER_DESKTOP': true,
            'REPORT_REQUEST_TYPE': 'all',
            'REPORT_SIMPLE_TYPE': 'all',
            'REPORT_FULL_TYPE': 'all'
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
        'timeman.timecontrol.settings.set',
        [
            'ACTIVE' => true,
            'MINIMUM_IDLE_FOR_REPORT' => 15,
            'REGISTER_OFFLINE' => true,
            'REGISTER_IDLE' => true,
            'REGISTER_DESKTOP' => true,
            'REPORT_REQUEST_TYPE' => 'all',
            'REPORT_SIMPLE_TYPE' => 'all',
            'REPORT_FULL_TYPE' => 'all'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "timeman.timecontrol.settings.set", b24.Params{
    	"ACTIVE":                  true,
    	"MINIMUM_IDLE_FOR_REPORT": 15,
    	"REGISTER_OFFLINE":        true,
    	"REGISTER_IDLE":           true,
    	"REGISTER_DESKTOP":        true,
    	"REPORT_REQUEST_TYPE":     "all",
    	"REPORT_SIMPLE_TYPE":      "all",
    	"REPORT_FULL_TYPE":        "all",
    })
    if err != nil {
    	return fmt.Errorf("timeman.timecontrol.settings.set: %w", err)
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
        "ACTIVE": true,
        "MINIMUM_IDLE_FOR_REPORT": 15,
        "REGISTER_OFFLINE": true,
        "REGISTER_IDLE": true,
        "REGISTER_DESKTOP": true,
        "REPORT_REQUEST_TYPE": "all",
        "REPORT_SIMPLE_TYPE": "all",
        "REPORT_FULL_TYPE": "all"
    });
    let result: Value = client.call_json("timeman.timecontrol.settings.set", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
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
[`boolean`](../../data-types.md) | Execution result.

Returns `true` if the settings were successfully saved ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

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
