# Add Absence Report timeman.timecontrol.report.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `timeman.timecontrol.report.add` sends an absence report. If you pass `CALENDAR: Y`, the method also adds an event to the employee's calendar.

By default, a user can only send a report for themselves. An administrator can send a report on behalf of another employee: pass their identifier in `USER_ID`. In cloud Bitrix24, an integrator can do this too.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **REPORT_ID*** \| **ID***
[`integer`](../../data-types.md) | Identifier of the absence record.

You can obtain record identifiers using the [timeman.timecontrol.reports.get](./timeman-timecontrol-reports-get.md#reports) method ||
|| **USER_ID**
[`integer`](../../data-types.md) | User identifier. The method takes the parameter into account only if it is called by an administrator, and in cloud Bitrix24 also by an integrator. For other users, the method sends the report on their own behalf.

You can obtain the user identifier using the [user.get](../../user/user-get.md) method ||
|| **TEXT***
[`string`](../../data-types.md) | Report text ||
|| **TYPE**
[`string`](../../data-types.md) | Absence type:
- `WORK` — for work-related matters
- `PRIVATE` — for personal matters

Default value is `PRIVATE` ||
|| **CALENDAR**
[`string`](../../data-types.md) | Add event to calendar:
- `Y` — yes
- `N` — no

Default value is `N` ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"REPORT_ID":123,"TEXT":"Worked on the project","TYPE":"WORK","CALENDAR":"Y"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/timeman.timecontrol.report.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"REPORT_ID":123,"TEXT":"Worked on the project","TYPE":"WORK","CALENDAR":"Y","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/timeman.timecontrol.report.add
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
        method: 'timeman.timecontrol.report.add',
        params: {
          REPORT_ID: 123,
          TEXT: 'Worked on the project',
          TYPE: 'WORK',
          CALENDAR: 'Y',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Report added:', result)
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
      async function addTimecontrolReport() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'timeman.timecontrol.report.add',
            params: {
              REPORT_ID: 123,
              TEXT: 'Worked on the project',
              TYPE: 'WORK',
              CALENDAR: 'Y',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Report added:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addTimecontrolReport)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.timeman.timecontrol.report.add(
            report_id=123,
            text="Worked on the project",
            type="WORK",
            calendar="Y",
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
                'timeman.timecontrol.report.add',
                [
                    'REPORT_ID' => 123,
                    'TEXT'      => 'Worked on the project',
                    'TYPE'      => 'WORK',
                    'CALENDAR'  => 'Y',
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
        echo 'Error adding time control report: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'timeman.timecontrol.report.add',
        {
            'REPORT_ID': 123,
            'TEXT': 'Worked on the project',
            'TYPE': 'WORK',
            'CALENDAR': 'Y'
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
        'timeman.timecontrol.report.add',
        [
            'REPORT_ID' => 123,
            'TEXT' => 'Worked on the project',
            'TYPE' => 'WORK',
            'CALENDAR' => 'Y'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "timeman.timecontrol.report.add", b24.Params{
    	"REPORT_ID": 123,
    	"TEXT":      "Worked on the project",
    	"TYPE":      "WORK",
    	"CALENDAR":  "Y",
    })
    if err != nil {
    	return fmt.Errorf("timeman.timecontrol.report.add: %w", err)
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
        "REPORT_ID": 123,
        "TEXT": "Worked on the project",
        "TYPE": "WORK",
        "CALENDAR": "Y"
    });
    let result: Value = client.call_json("timeman.timecontrol.report.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1743056587.6559751,
        "finish": 1743056587.8529301,
        "duration": 0.19695496559143066,
        "processing": 0.16714906692504883,
        "date_start": "2025-03-27T09:23:07+02:00",
        "date_finish": "2025-03-27T09:23:07+02:00",
        "operating_reset_at": 1743057187,
        "operating": 0.1671299934387207
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../data-types.md) | Execution result. Returns `true` if the method completed without errors ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

{% note warning "" %}

If `USER_ID` is not passed, the method returns `true` but does not store the report when:

- there is no record with the passed `REPORT_ID`
- the record belongs to another employee

To make sure the report was added, check the `report_text` field of the record using [timeman.timecontrol.reports.get](./timeman-timecontrol-reports-get.md). This requires access to reports. See [Access Permissions](../index.md#access) for details.

{% endnote %}

## Error Handling

HTTP status: **400**

```json
{
    "error": "TEXT_EMPTY",
    "error_description": "Text can't be empty"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `TIMEMAN_TOOL_DISABLED` | Time management is disabled. | The time tracking tool is disabled ||
|| `ACCESS_ERROR` | You don't have access for this report | The administrator passed `USER_ID`, but there is no record with `REPORT_ID` or it belongs to another employee ||
|| `TEXT_EMPTY` | Text can't be empty | The report text cannot be empty ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./timeman-timecontrol-reports-get.md)
- [{#T}](./timeman-timecontrol-reports-users-get.md)
- [{#T}](./timeman-timecontrol-settings-get.md)
