# Get Report on Identified Absences timeman.timecontrol.reports.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Who can execute the method:
> - a department head — for their subordinates
> - an administrator and a user who has access to the full report in the time control settings — for any employee
> - a user who has access to the simple report — for themselves

The method `timeman.timecontrol.reports.get` retrieves a report on identified absences.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **USER_ID***
[`integer`](../../data-types.md) | User ID for whom the reports are requested.

You can obtain the user ID using the [user.get](../../user/user-get.md) method. ||
|| **MONTH**
[`integer`](../../data-types.md) | Month number from `1` to `12`.

If the parameter is not passed or the value is out of range, the method uses the current month ||
|| **YEAR**
[`integer`](../../data-types.md) | Year.

If the parameter is not passed, the method uses the current year ||
|| **IDLE_MINUTES**
[`integer`](../../data-types.md) | Threshold in minutes: the method does not include absences of this duration or shorter in the report.

This parameter is available to the manager and administrator.

If not specified, the time from the module settings is used. ||
|| **WORKDAY_HOURS**
[`integer`](../../data-types.md) | Duration of the workday in hours. The method uses it to calculate the working time shortfall for the day ||
|#

{% note warning "" %}

- If you do not pass `USER_ID`, the method does not return an error: an administrator receives `result: false`. For a user that does not exist, the response contains `user: false`
- If you do not pass `WORKDAY_HOURS`, the method assumes a one-hour workday: the `workday_duration_config` field equals `3600`. Pass the duration explicitly, for example, `8`

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"USER_ID":3,"MONTH":5,"YEAR":2025,"IDLE_MINUTES":15,"WORKDAY_HOURS":8}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/timeman.timecontrol.reports.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"USER_ID":3,"MONTH":5,"YEAR":2025,"IDLE_MINUTES":15,"WORKDAY_HOURS":8,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/timeman.timecontrol.reports.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TimecontrolReportResult = {
      report: {
        month_title: string
        date_start: ISODate
        date_finish: ISODate
        days: {
          index: string
          day_title: string
          workday_date_start: ISODate
          workday_date_finish: ISODate
          workday_complete: boolean
          workday_time_leaks_user: number
          workday_time_leaks_final: number
          workday_duration: number
          workday_duration_final: number
          workday_duration_config: number
          reports: {
            id: string
            user_id: string
            type: string
            date_start: ISODate
            date_finish: ISODate
            duration: number
            active: boolean
            entry_id: string
            report_type: string
            report_text: string | null
            system_text: string | null
            source_start: string
            source_finish: string
            ip_start: string
            ip_finish: string
            ip_start_network: boolean | object
            ip_finish_network: boolean | object
          }[]
          workday_time_leaks_real: number
        }[]
      }
      user: {
        id: number
        active: boolean
        name: string
        first_name: string
        last_name: string
        work_position: string
        avatar: string | null
        personal_gender: string
        last_activity_date: ISODate
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<TimecontrolReportResult>({
        method: 'timeman.timecontrol.reports.get',
        params: {
          USER_ID: 3,
          MONTH: 5,
          YEAR: 2025,
          IDLE_MINUTES: 15,
          WORKDAY_HOURS: 8,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.report.month_title, result.report.days.length, result.user.name)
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
      async function getTimecontrolReport() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'timeman.timecontrol.reports.get',
            params: {
              USER_ID: 3,
              MONTH: 5,
              YEAR: 2025,
              IDLE_MINUTES: 15,
              WORKDAY_HOURS: 8,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.report.month_title, result.report.days.length, result.user.name)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getTimecontrolReport)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.timeman.timecontrol.reports.get(
            user_id=3,
            month=5,
            year=2025,
            idle_minutes=15,
            workday_hours=8,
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
                'timeman.timecontrol.reports.get',
                [
                    'USER_ID'       => 3,
                    'MONTH'         => 5,
                    'YEAR'          => 2025,
                    'IDLE_MINUTES'  => 15,
                    'WORKDAY_HOURS' => 8
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        echo 'Info: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting time control reports: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'timeman.timecontrol.reports.get',
        {
            'USER_ID': 3,
            'MONTH': 5,
            'YEAR': 2025,
            'IDLE_MINUTES': 15,
            'WORKDAY_HOURS': 8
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
        'timeman.timecontrol.reports.get',
        [
            'USER_ID' => 3,
            'MONTH' => 5,
            'YEAR' => 2025,
            'IDLE_MINUTES' => 15,
            'WORKDAY_HOURS' => 8
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "timeman.timecontrol.reports.get", b24.Params{
    	"USER_ID":       3,
    	"MONTH":         5,
    	"YEAR":          2025,
    	"IDLE_MINUTES":  15,
    	"WORKDAY_HOURS": 8,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("timeman.timecontrol.reports.get: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "USER_ID": 3,
        "MONTH": 5,
        "YEAR": 2025,
        "IDLE_MINUTES": 15,
        "WORKDAY_HOURS": 8
    });
    let result: Value = client.call_json("timeman.timecontrol.reports.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "report": {
            "month_title": "May",
            "date_start": "2025-05-01T00:00:00+02:00",
            "date_finish": "2025-05-31T23:59:59+02:00",
            "days": [
                {
                    "index": "20250526",
                    "day_title": "05/26/2025",
                    "workday_date_start": "2025-05-26T14:44:47+02:00",
                    "workday_date_finish": "2025-05-26T14:45:29+02:00",
                    "workday_complete": true,
                    "workday_time_leaks_user": 0,
                    "workday_time_leaks_final": 28758,
                    "workday_duration": 42,
                    "workday_duration_final": 42,
                    "workday_duration_config": 28800,
                    "reports": [
                        {
                            "id": "27",
                            "user_id": "3",
                            "type": "TM_START",
                            "date_start": "2025-05-26T14:44:47+02:00",
                            "date_finish": "2025-05-26T14:44:47+02:00",
                            "duration": 0,
                            "active": false,
                            "entry_id": "2237",
                            "report_type": "WORK",
                            "report_text": "Worked on the project",
                            "system_text": null,
                            "source_start": "TM_EVENT",
                            "source_finish": "TM_EVENT",
                            "ip_start": "83.219.151.30",
                            "ip_finish": "83.219.151.30",
                            "ip_start_network": false,
                            "ip_finish_network": false
                        },
                        {
                            "id": "29",
                            "user_id": "3",
                            "type": "TM_PAUSE",
                            "date_start": "2025-05-26T14:45:05+02:00",
                            "date_finish": "2025-05-26T14:45:05+02:00",
                            "duration": 0,
                            "active": false,
                            "entry_id": "2237",
                            "report_type": "PRIVATE",
                            "report_text": "Lunch",
                            "system_text": null,
                            "source_start": "TM_EVENT",
                            "source_finish": "TM_EVENT",
                            "ip_start": "192.168.1.15",
                            "ip_finish": "192.168.1.15",
                            "ip_start_network": {
                                "ip": "192.168.1.15",
                                "range": "192.168.0.0-192.168.255.255",
                                "name": "Office"
                            },
                            "ip_finish_network": {
                                "ip": "192.168.1.15",
                                "range": "192.168.0.0-192.168.255.255",
                                "name": "Office"
                            }
                        }
                    ],
                    "workday_time_leaks_real": 0
                }
            ]
        },
        "user": {
            "id": 3,
            "active": true,
            "name": "Natalie Brooks",
            "first_name": "Natalie",
            "last_name": "Brooks",
            "work_position": "IT Specialist",
            "avatar": "http://test.bitrix24.com/upload/resize_cache/45749/7acf4ca766af5d8/main/c89/c89c6b73470635c/4R5A1256.png",
            "personal_gender": "F",
            "last_activity_date": "2025-05-29T17:15:56+02:00"
        }
    },
    "time": {
        "start": 1748528193.688745,
        "finish": 1748528193.730104,
        "duration": 0.04135894775390625,
        "processing": 0.014277935028076172,
        "date_start": "2025-05-29T17:16:33+02:00",
        "date_finish": "2025-05-29T17:16:33+02:00",
        "operating_reset_at": 1748528793,
        "operating": 0
    }
}
```

### If the response has empty days

If the method returns an empty array `days`, configure the time control tool.
1. Execute the method [timeman.timecontrol.settings.set](./timeman-timecontrol-settings-set.md) under an administrator with the following parameters:

    ```js
    BX24.callMethod(
        'timeman.timecontrol.settings.set',
        {
            active: true,
            REPORT_SIMPLE_TYPE: 'all',
            REPORT_FULL_TYPE: 'all',
            report_request_type: 'user',
            report_request_users: [3],
        },
        function(result){
            if(result.error())
            {
                console.error(result.error().ex);
            }
            else
            {
                console.log(result.data());
            }
        }
    );
    ```

2. Open the user's workday using the [timeman.open](../base/timeman-open.md) method or close it using the [timeman.close](../base/timeman-close.md) method
3. Call `timeman.timecontrol.reports.get` for the month in which you opened the day and check `days`

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response ||
|| **report**
[`object`](../../data-types.md) | Report information ||
|| **month_title**
[`string`](../../data-types.md) | Month name ||
|| **date_start**
[`datetime`](../../data-types.md) | Start date of the sampling period in [ATOM](https://www.php.net/manual/en/class.datetimeinterface.php#datetimeinterface.constants.atom) format ||
|| **date_finish**
[`datetime`](../../data-types.md) | End date of the sampling period in [ATOM](https://www.php.net/manual/en/class.datetimeinterface.php#datetimeinterface.constants.atom) format ||
|| **days**
[`array`](../../data-types.md) | List of objects describing [worked days](#days) ||
|| **user**
[`object`](../../data-types.md) | Object with information about the [user](#user) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

### Objects days {#days}

#|
|| **Name**
`type` | **Description** ||
|| **index**
[`string`](../../data-types.md) | Date in the format `YYYYMMDD`, for example, `20250526` for May 26, 2025 ||
|| **day_title**
[`string`](../../data-types.md) | Date in site format ||
|| **workday_date_start**
[`datetime`](../../data-types.md) | Start date of the workday in [ATOM](https://www.php.net/manual/en/class.datetimeinterface.php#datetimeinterface.constants.atom) format ||
|| **workday_date_finish**
[`datetime`](../../data-types.md) | End date of the workday in [ATOM](https://www.php.net/manual/en/class.datetimeinterface.php#datetimeinterface.constants.atom) format.

If `workday_complete = false`, the date is indicated at the moment of report generation. ||
|| **workday_complete**
[`boolean`](../../data-types.md) | Workday completed ||
|| **workday_time_leaks_user**
[`integer`](../../data-types.md) | Duration of break in seconds ||
|| **workday_time_leaks_final**
[`integer`](../../data-types.md) | Duration of time in seconds that the user underworked or overworked.
- Positive number — amount of underworked time in seconds
- Negative number — amount of time worked beyond the required time, i.e., overtime. ||
|| **workday_duration**
[`integer`](../../data-types.md) | Duration of the workday according to the schedule in seconds, including breaks ||
|| **workday_duration_final**
[`integer`](../../data-types.md) | Duration of the workday according to actual output in seconds. Includes:
- breaks
- unconfirmed absences
- absences for personal matters. ||
|| **workday_duration_config**
[`integer`](../../data-types.md) | Required duration of the workday in seconds ||
|| **reports**
[`array`](../../data-types.md) | List of objects with records of [identified absences](#reports).

Values are displayed in full detail of the report and for the manager. ||
|| **workday_time_leaks_real**
[`integer`](../../data-types.md) | Duration of break established by the automatic recording system. Contains unconfirmed absences and absences for personal matters. ||
|#

#### Objects reports {#reports}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`string`](../../data-types.md) | Record ID ||
|| **user_id**
[`string`](../../data-types.md) | User ID ||
|| **type**
[`string`](../../data-types.md) | Record type. Possible values:

- `IDLE` — stepped away, recorded using the desktop application
- `OFFLINE` — offline
- `DESKTOP_ONLINE` — launched the application. For manager only
- `DESKTOP_OFFLINE` — turned off the application. For manager only
- `DESKTOP_START` — launched the application. For manager only
- `TM_START` — started the workday
- `TM_PAUSE` — went on break
- `TM_CONTINUE` — continued the day
- `TM_END` — finished the workday ||
|| **date_start**
[`datetime`](../../data-types.md) | Start date of the recording in [ATOM](https://www.php.net/manual/en/class.datetimeinterface.php#datetimeinterface.constants.atom) format ||
|| **date_finish**
[`datetime`](../../data-types.md) | End date of the recording in [ATOM](https://www.php.net/manual/en/class.datetimeinterface.php#datetimeinterface.constants.atom) format.

If `active = true`, the field contains the date at the moment of report generation. ||
|| **duration**
[`integer`](../../data-types.md) | Duration ||
|| **active**
[`boolean`](../../data-types.md) | Activity of the record ||
|| **entry_id**
[`string`](../../data-types.md) | Time record ID ||
|| **report_type**
[`string`](../../data-types.md) | Absence type from the employee's report. Possible values:
- `WORK` — for work matters
- `PRIVATE` — for personal matters
- `0` — the employee has not submitted a report yet ||
|| **report_text**
[`string`](../../data-types.md) | Description of the reason for absence. `null` if the employee has not submitted a report yet ||
|| **system_text**
[`string`](../../data-types.md) | System description of the reason for absence, or `null`. For manager only ||
|| **source_start**
[`string`](../../data-types.md) | Data source for the start of the record. Possible values:

- `ONLINE_EVENT` — user authorization event
- `OFFLINE_AGENT` — agent that sets the Offline status
- `DESKTOP_OFFLINE_AGENT` — agent that sets the application off status
- `DESKTOP_ONLINE_EVENT` — event that sets the application on status
- `DESKTOP_START_EVENT` — event that sets the application on status
- `IDLE_EVENT` — event changing the status to Stepped Away. Recorded by the application
- `TM_EVENT` — event changing the workday: start, break, end. ||
|| **source_finish**
[`string`](../../data-types.md) | Data source for the end of the record. Possible values:

- `ONLINE_EVENT` — user authorization event
- `OFFLINE_AGENT` — agent that sets the Offline status
- `DESKTOP_OFFLINE_AGENT` — agent that sets the application off status
- `DESKTOP_ONLINE_EVENT` — event that sets the application on status
- `DESKTOP_START_EVENT` — event that sets the application on status
- `IDLE_EVENT` — event changing the status to Stepped Away. Recorded by the application
- `TM_EVENT` — event changing the workday: start, break, end. ||
|| **ip_start**
[`string`](../../data-types.md) | IP address at the start of the record. For manager only ||
|| **ip_finish**
[`string`](../../data-types.md) | IP address at the end of the record. For manager only ||
|| **ip_start_network**
[`boolean`](../../data-types.md) \| [`object`](../../data-types.md) | Object with the [office network range](#ip_network) for the start of the record, if the IP address is within the office network. If the address is not within the office network, the field is `false`.

For manager only ||
|| **ip_finish_network**
[`boolean`](../../data-types.md) \| [`object`](../../data-types.md) | Object with the [office network range](#ip_network) for the end of the record, if the IP address is within the office network. If the address is not within the office network, the field is `false`.

For manager only ||
|#

#### Object ip_network {#ip_network}

#|
|| **Name**
`type` | **Description** ||
|| **ip**
[`string`](../../data-types.md) | IP address ||
|| **range**
[`string`](../../data-types.md) | Range that includes the specified IP address ||
|| **name**
[`string`](../../data-types.md) | Name of the range that includes the specified IP address ||
|#

#### Object user {#user}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | User ID ||
|| **active**
[`boolean`](../../data-types.md) | Activity ||
|| **name**
[`string`](../../data-types.md) | User's full name ||
|| **first_name**
[`string`](../../data-types.md) | User's first name ||
|| **last_name**
[`string`](../../data-types.md) | User's last name ||
|| **work_position**
[`string`](../../data-types.md) | Position ||
|| **avatar**
[`string`](../../data-types.md) | User's avatar URL.

If the value is empty, the user has no avatar. ||
|| **personal_gender**
[`string`](../../data-types.md) | User's gender ||
|| **last_activity_date**
[`datetime`](../../data-types.md) | Date of the user's last action in [ATOM](https://www.php.net/manual/en/class.datetimeinterface.php#datetimeinterface.constants.atom) format ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "USER_ACCESS_ERROR",
    "error_description": "You don't have access to report for this user"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `TIMEMAN_TOOL_DISABLED` | Time management is disabled. | The time tracking tool is disabled ||
|| `ACCESS_ERROR` | You don't have access to this method | The user is neither a department head nor an administrator, and neither the simple nor the full report is available to them in the time control settings. If time control is disabled, any employee except a department head and an administrator receives this error ||
|| `USER_ACCESS_ERROR` | You don't have access to report for this user | No access to this employee's reports: for example, a department head requests a report on an employee from another department ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./timeman-timecontrol-report-add.md)
- [{#T}](./timeman-timecontrol-reports-users-get.md)
- [{#T}](./timeman-timecontrol-settings-set.md)
