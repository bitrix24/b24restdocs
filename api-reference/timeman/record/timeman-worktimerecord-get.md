# Get a Time Tracking Record timeman.worktimerecord.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Who can execute the method:
> - an administrator and a user with the "Read All Records" or "Edit All Records" permission — a record of any employee
> - a user with the "Subordination Controlled Read" permission — their own record and a subordinate's record, [more about access](../index.md#access)

The `timeman.worktimerecord.get` method returns a work time record by ID. REST 3.0 has no separate method for a single record.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Work time record ID, an integer greater than `0`.

You can retrieve the ID with the [timeman.worktimerecord.list](./timeman-worktimerecord-list.md) method. The ID of the employee's current workday is returned by the [timeman.status](../base/timeman-status.md) method in the `ID` field ||
|#

{% note info "" %}

If there is no record with this `id`, or it belongs to an employee whose records are not accessible to the user, the method returns an empty array `[]` without an error.

{% endnote %}

## Code Examples

{% include [Note on Examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":195}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/timeman.worktimerecord.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":195,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/timeman.worktimerecord.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type WorktimeRecord = {
      id: number
      userId: number
      currentStatus: 'OPENED' | 'PAUSED' | 'CLOSED'
      dateStart: ISODate
      dateFinish: ISODate | null
      duration: number
      timeLeaks: number
      approved: boolean
    }

    try {
      // The method returns an empty array if the record is not found or not accessible
      const response = await $b24.actions.v2.call.make<WorktimeRecord | []>({
        method: 'timeman.worktimerecord.get',
        params: {
          id: 195,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        if (Array.isArray(result)) {
          console.info('Record not found or not accessible')
        } else {
          console.info('Record:', result.id, result.dateStart, result.duration)
        }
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
      async function getWorktimeRecord() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'timeman.worktimerecord.get',
            params: {
              id: 195,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          // The method returns an empty array if the record is not found or not accessible
          if (Array.isArray(result)) {
            console.info('Record not found or not accessible')
            return
          }

          console.info('Record:', result.id, result.dateStart, result.duration)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getWorktimeRecord)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        # b24pysdk has no ready-made wrapper for timeman.worktimerecord.*, so the method
        # is called directly via bitrix_token.call_method()
        response = bitrix_token.call_method(
            api_method="timeman.worktimerecord.get",
            params={
                "id": 195,
            },
        )
        record = response["result"]
        # If the record is not found or not accessible, the method returns an empty array
        if not record:
            print("Record not found or not accessible")
        else:
            print(record["id"], record["dateStart"], record["duration"])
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
                'timeman.worktimerecord.get',
                [
                    'id' => 195,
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
        'timeman.worktimerecord.get',
        {
            id: 195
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
        'timeman.worktimerecord.get',
        [
            'id' => 195,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "timeman.worktimerecord.get", b24.Params{
    	"id": 195,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("timeman.worktimerecord.get: %w", err)
    }

    // If the record is not found or not accessible, the method returns an empty array
    if string(res.Result) == "[]" {
    	fmt.Println("record not found or not accessible")
    	return nil
    }

    var record struct {
    	ID            b24.ID `json:"id"`
    	UserID        b24.ID `json:"userId"`
    	CurrentStatus string `json:"currentStatus"`
    	DateStart     string `json:"dateStart"`
    	DateFinish    string `json:"dateFinish"`
    	Duration      int    `json:"duration"`
    	TimeLeaks     int    `json:"timeLeaks"`
    	Approved      bool   `json:"approved"`
    }
    if err := json.Unmarshal(res.Result, &record); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(record.ID, record.DateStart, record.Duration)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 195});
    let result: Value = client.call_json("timeman.worktimerecord.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "id": 195,
        "userId": 503,
        "recordedStartTimestamp": 1796796133,
        "startOffset": 10800,
        "actualStartTimestamp": 1796796133,
        "recordedStopTimestamp": 1796828741,
        "stopOffset": 10800,
        "actualStopTimestamp": 1796828741,
        "currentStatus": "CLOSED",
        "duration": 29008,
        "recordedDuration": 29008,
        "timeLeaks": 3600,
        "actualBreakLength": 3600,
        "scheduleId": 1,
        "shiftId": 0,
        "autoClosingAgentId": 0,
        "approved": true,
        "timestampX": "2026-12-09T16:05:41+01:00",
        "modifiedBy": 503,
        "approvedBy": 0,
        "active": true,
        "paused": false,
        "dateStart": "2026-12-09T07:02:13+01:00",
        "dateFinish": "2026-12-09T16:05:41+01:00",
        "timeStart": 32533,
        "timeFinish": 65141,
        "tasks": [],
        "ipOpen": "192.168.10.25",
        "ipClose": "192.168.10.25",
        "forumTopicId": 0,
        "latOpen": 0,
        "lonOpen": 0,
        "latClose": 0,
        "lonClose": 0
    },
    "time": {
        "start": 1796828800.123456,
        "finish": 1796828800.234567,
        "duration": 0.11111092567443848,
        "processing": 0.05234789848327637,
        "date_start": "2026-12-09T16:06:40+01:00",
        "date_finish": "2026-12-09T16:06:40+01:00",
        "operating_reset_at": 1796829400,
        "operating": 0
    }
}
```

For an unfinished workday, `dateFinish` is `null`, and `recordedStopTimestamp`, `stopOffset`, `actualStopTimestamp`, `timeFinish`, and `duration` are `0`.

If there is no record with the passed `id` or it is not accessible to the user, the method returns an empty array without an error:

```json
{
    "result": [],
    "time": {
        "start": 1796828800.123456,
        "finish": 1796828800.198765,
        "duration": 0.07530903816223145,
        "processing": 0.02134513854980469,
        "date_start": "2026-12-09T16:06:40+01:00",
        "date_finish": "2026-12-09T16:06:40+01:00",
        "operating_reset_at": 1796829400,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | [Work time record](#record) with all fields.

If there is no record with the passed `id` or it is not accessible to the user, `result` contains an empty array `[]` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Record Object {#record}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Record ID ||
|| **userId**
[`integer`](../../data-types.md) | Employee ID ||
|| **recordedStartTimestamp**
[`integer`](../../data-types.md) | Workday start time in Unix format. If the employee or a supervisor changed the start time, contains the changed value ||
|| **startOffset**
[`integer`](../../data-types.md) | The employee's time zone offset from UTC in seconds at the start of the day, for example `10800` for UTC+3 ||
|| **actualStartTimestamp**
[`integer`](../../data-types.md) | The time the employee actually started the workday, in Unix format ||
|| **recordedStopTimestamp**
[`integer`](../../data-types.md) | Workday end time in Unix format. For an unfinished day — `0` ||
|| **stopOffset**
[`integer`](../../data-types.md) | The employee's time zone offset from UTC in seconds at the end of the day. For an unfinished day — `0` ||
|| **actualStopTimestamp**
[`integer`](../../data-types.md) | The time the employee actually ended the workday, in Unix format. For an unfinished day — `0` ||
|| **currentStatus**
[`string`](../../data-types.md) | Workday status.

Possible values:
- `OPENED` — the day is open
- `PAUSED` — the day is paused
- `CLOSED` — the day is closed ||
|| **duration**
[`integer`](../../data-types.md) | Time worked in seconds, excluding breaks. For an unfinished day — `0` ||
|| **recordedDuration**
[`integer`](../../data-types.md) | Workday length in seconds based on the recorded start and end times. To calculate time worked, use `duration` ||
|| **timeLeaks**
[`integer`](../../data-types.md) | Break time in seconds counted in the workday. This value is subtracted when `duration` is calculated ||
|| **actualBreakLength**
[`integer`](../../data-types.md) | Actual break time in seconds based on clicks of the pause and resume buttons. May differ from `timeLeaks` if the day's times were changed manually ||
|| **scheduleId**
[`integer`](../../data-types.md) | Work schedule ID, `0` — a day without a schedule. You can retrieve the schedule with the [timeman.schedule.get](../schedule/timeman-schedule-get.md) method ||
|| **shiftId**
[`integer`](../../data-types.md) | Work schedule shift ID, `0` — a day without a shift ||
|| **autoClosingAgentId**
[`integer`](../../data-types.md) | ID of the agent that will close the workday automatically, `0` — no agent ||
|| **approved**
[`boolean`](../../data-types.md) | Whether the record is approved.

Possible values:
- `true` — the record is approved or does not require approval
- `false` — a change to the workday is awaiting approval by a supervisor ||
|| **timestampX**
[`datetime`](../../data-types.md) | Date and time of the last record change in ISO 8601 format, with the same offset as `dateStart` ||
|| **modifiedBy**
[`integer`](../../data-types.md) | ID of the user who last changed the record ||
|| **approvedBy**
[`integer`](../../data-types.md) | ID of the user who approved the record, `0` — the value is not set ||
|| **active**
[`boolean`](../../data-types.md) | Whether the workday is approved. The value matches `approved`: `false` means a change to the day is awaiting approval by a supervisor ||
|| **paused**
[`boolean`](../../data-types.md) | Whether the workday is paused ||
|| **dateStart**
[`datetime`](../../data-types.md) | Workday start date and time in ISO 8601 format. The offset in the value is the time zone of the user calling the method, not of the employee. The employee's offset is stored in `startOffset` ||
|| **dateFinish**
[`datetime`](../../data-types.md) | Workday end date and time in ISO 8601 format, with the same offset as `dateStart`. For an unfinished day — `null` ||
|| **timeStart**
[`integer`](../../data-types.md) | Day start time in seconds from midnight in the employee's time zone, for example `32400` — 09:00 ||
|| **timeFinish**
[`integer`](../../data-types.md) | Day end time in seconds from midnight in the employee's time zone. For an unfinished day — `0` ||
|| **tasks**
[`array`](../../data-types.md) | Tasks the employee specified in the workday report. If there are no tasks — an empty array ||
|| **ipOpen**
[`string`](../../data-types.md) | IP address from which the workday was started. An empty string if the address was not saved ||
|| **ipClose**
[`string`](../../data-types.md) | IP address from which the workday was ended. An empty string if the address was not saved ||
|| **forumTopicId**
[`integer`](../../data-types.md) | ID of the topic with workday comments, `0` — no comments ||
|| **latOpen**
[`double`](../../data-types.md) | Latitude of the point where the workday was started, `0` — coordinates were not saved ||
|| **lonOpen**
[`double`](../../data-types.md) | Longitude of the point where the workday was started, `0` — coordinates were not saved ||
|| **latClose**
[`double`](../../data-types.md) | Latitude of the point where the workday was ended, `0` — coordinates were not saved ||
|| **lonClose**
[`double`](../../data-types.md) | Longitude of the point where the workday was ended, `0` — coordinates were not saved ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "100",
    "error_description": "id must be integer, greater than 0"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `TIMEMAN_TOOL_DISABLED` | Time management is disabled. | The Time Tracking tool is disabled in Bitrix24 ||
|| `400` | `100` | Could not find value for parameter {id} | The required `id` parameter is not passed ||
|| `400` | `100` | id must be integer, greater than 0 | `id` is not an integer or is less than `1`, for example `0`, `195.5`, or `abc` ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./timeman-worktimerecord-list.md)
- [{#T}](./timeman-record-list.md)
- [{#T}](./index.md)
- [{#T}](../base/timeman-status.md)
