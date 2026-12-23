# Get a List of Time Tracking Records timeman.worktimerecord.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Who can execute the method:
> - an administrator and a user with the "Read All Records" or "Edit All Records" permission — records of any employee
> - a user with the "Subordination Controlled Read" permission — their own records and their subordinates' records, [more about access](../index.md#access)

The `timeman.worktimerecord.list` method returns a paginated list of employee work time records.

{% note info "" %}

Records of a single employee together with workday comments are returned by the REST 3.0 method [timeman.record.list](./timeman-record-list.md) v 3.0.

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../data-types.md) | List of record fields to return. Pass field codes in uppercase. If the parameter is not passed, the method returns all fields. The `ID` field is always returned.

Available fields:
- `ID` — record ID
- `USER_ID` — employee ID
- `CURRENT_STATUS` — workday status
- `DATE_START` — workday start date and time
- `DATE_FINISH` — workday end date and time
- `TIME_START` — day start time in seconds from midnight in the employee's time zone
- `TIME_FINISH` — day end time in seconds from midnight in the employee's time zone
- `RECORDED_START_TIMESTAMP` — day start time in Unix format
- `ACTUAL_START_TIMESTAMP` — actual day start time in Unix format
- `START_OFFSET` — the employee's time zone offset from UTC in seconds at the start of the day
- `RECORDED_STOP_TIMESTAMP` — day end time in Unix format
- `ACTUAL_STOP_TIMESTAMP` — actual day end time in Unix format
- `STOP_OFFSET` — the employee's time zone offset from UTC in seconds at the end of the day
- `DURATION` — time worked in seconds
- `RECORDED_DURATION` — recorded workday length in seconds
- `TIME_LEAKS` — break time in seconds
- `ACTUAL_BREAK_LENGTH` — actual break time in seconds
- `PAUSED` — pause flag
- `ACTIVE` — approved workday flag, matches `APPROVED`
- `APPROVED` — flag of record approval by a supervisor
- `APPROVED_BY` — ID of the user who approved the record
- `MODIFIED_BY` — ID of the user who last changed the record
- `TIMESTAMP_X` — date and time of the last record change
- `SCHEDULE_ID` — work schedule ID
- `SHIFT_ID` — shift ID
- `AUTO_CLOSING_AGENT_ID` — ID of the agent that closes the day automatically
- `TASKS` — workday tasks
- `IP_OPEN` — IP address from which the day was started
- `IP_CLOSE` — IP address from which the day was ended
- `LAT_OPEN` — latitude of the day start point
- `LON_OPEN` — longitude of the day start point
- `LAT_CLOSE` — latitude of the day end point
- `LON_CLOSE` — longitude of the day end point
- `FORUM_TOPIC_ID` — ID of the topic with workday comments

Field values are described in [Record Object](#record).

Instead of an array, you can pass an object `{"alias": "FIELD_CODE"}`. The alias can be used in `filter` and `order`. In the response, the field comes under its camelCase field code, not under the alias: with `{"DUR": "DURATION"}`, the response key is `duration`. The alias must not match the code of another record field ||
|| **filter**
[`object`](../../data-types.md) | Filter by record fields in the format `{"field": "value"}`. You can use any field from the `select` list. Without a filter, the method returns records of all employees accessible to the user.

You can specify an operator before the field code:
- no operator or `=` — equal to
- `!` — not equal to
- `>`, `>=`, `<`, `<=` — greater than, greater than or equal to, less than, less than or equal to
- `@` — equal to one of the array values, for example `{"@USER_ID": [1, 503]}`
- `!@` — not equal to any of the array values
- `><` — within a range, the value is an array of two boundaries, both included in the range
- `%` — contains a substring, for string fields

Conditions are combined with `AND`. To combine top-level conditions with `OR`, add the `"LOGIC": "OR"` key, for example `{"LOGIC": "OR", "USER_ID": 503, "CURRENT_STATUS": "OPENED"}` returns records of employee `503` and all open days of other employees.

To filter by period, use the `RECORDED_START_TIMESTAMP` field with a value in Unix format. Do not use the `DATE_START`, `DATE_FINISH`, and `TIMESTAMP_X` fields in the filter: the method accepts them only in the date format from the settings of the specific Bitrix24, and for a value in another format, such as ISO 8601, it returns the `Internal server error.` error.

You can retrieve the employee ID for `USER_ID` with the [user.get](../../user/user-get.md) method ||
|| **order**
[`object`](../../data-types.md) | Sorting in the format `{"field": "direction"}`. You can sort by any field from the `select` list.

Possible directions:
- `ASC` — ascending
- `DESC` — descending

You can pass a field code as a string, for example `"DURATION"`, and the records are sorted in ascending order.

Default — `{"ID": "DESC"}`, newest records first ||
|| **start**
[`integer`](../../data-types.md) | Offset for pagination. The method returns 50 records per page. To retrieve the next page, pass the `next` value from the previous response.

The value is rounded down to a multiple of 50: with `start` = `99`, the method returns records 51 through 100. The method treats a negative or non-numeric value as `0` and does not return an error.

Default — `0` ||
|#

{% note info "" %}

If the user has no permission to read work time records, the method returns an empty array `[]` without the `WORKTIME_RECORDS` and `total` keys. Records of employees that are not accessible to the user are skipped without an error.

{% endnote %}

## Code Examples

{% include [Note on Examples](../../../_includes/examples.md) %}

The example retrieves records of the employee with ID `503` started in December 2026, Berlin time: `1796079600` — December 1, 2026, 00:00, `1798758000` — January 1, 2027, 00:00.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["ID","USER_ID","DATE_START","DATE_FINISH","DURATION","TIME_LEAKS","CURRENT_STATUS","APPROVED"],"filter":{"USER_ID":503,">=RECORDED_START_TIMESTAMP":1796079600,"<RECORDED_START_TIMESTAMP":1798758000},"order":{"ID":"ASC"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/timeman.worktimerecord.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["ID","USER_ID","DATE_START","DATE_FINISH","DURATION","TIME_LEAKS","CURRENT_STATUS","APPROVED"],"filter":{"USER_ID":503,">=RECORDED_START_TIMESTAMP":1796079600,"<RECORDED_START_TIMESTAMP":1798758000},"order":{"ID":"ASC"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/timeman.worktimerecord.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type WorktimeRecord = {
      id: number
      userId: number
      dateStart: ISODate
      dateFinish: ISODate | null
      duration: number
      timeLeaks: number
      currentStatus: 'OPENED' | 'PAUSED' | 'CLOSED'
      approved: boolean
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type WorktimeRecordListResult = {
      WORKTIME_RECORDS: WorktimeRecord[]
    }

    try {
      const response = await $b24.actions.v2.call.make<WorktimeRecordListResult | []>({
        method: 'timeman.worktimerecord.list',
        params: {
          select: ['ID', 'USER_ID', 'DATE_START', 'DATE_FINISH', 'DURATION', 'TIME_LEAKS', 'CURRENT_STATUS', 'APPROVED'],
          filter: {
            'USER_ID': 503,
            '>=RECORDED_START_TIMESTAMP': 1796079600,
            '<RECORDED_START_TIMESTAMP': 1798758000,
          },
          order: {
            ID: 'ASC',
          },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        // Without read access the method returns an empty array
        const records = Array.isArray(result) ? [] : result.WORKTIME_RECORDS
        console.info('Records fetched:', records.length, records)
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
      async function getWorktimeRecords() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'timeman.worktimerecord.list',
            params: {
              select: ['ID', 'USER_ID', 'DATE_START', 'DATE_FINISH', 'DURATION', 'TIME_LEAKS', 'CURRENT_STATUS', 'APPROVED'],
              filter: {
                'USER_ID': 503,
                '>=RECORDED_START_TIMESTAMP': 1796079600,
                '<RECORDED_START_TIMESTAMP': 1798758000,
              },
              order: {
                ID: 'ASC',
              },
              start: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          // Without read access the method returns an empty array
          const records = Array.isArray(result) ? [] : result.WORKTIME_RECORDS
          console.info('Records fetched:', records.length, records)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getWorktimeRecords)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        # b24pysdk has no ready-made wrapper for timeman.worktimerecord.*, so the method
        # is called directly via bitrix_token.call_method()
        response = bitrix_token.call_method(
            api_method="timeman.worktimerecord.list",
            params={
                "select": [
                    "ID",
                    "USER_ID",
                    "DATE_START",
                    "DATE_FINISH",
                    "DURATION",
                    "TIME_LEAKS",
                    "CURRENT_STATUS",
                    "APPROVED",
                ],
                "filter": {
                    "USER_ID": 503,
                    ">=RECORDED_START_TIMESTAMP": 1796079600,
                    "<RECORDED_START_TIMESTAMP": 1798758000,
                },
                "order": {
                    "ID": "ASC",
                },
                "start": 0,
            },
        )
        result = response["result"]
        # Without read access to records, the method returns an empty array
        records = result.get("WORKTIME_RECORDS", []) if isinstance(result, dict) else []
        for record in records:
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
                'timeman.worktimerecord.list',
                [
                    'select' => ['ID', 'USER_ID', 'DATE_START', 'DATE_FINISH', 'DURATION', 'TIME_LEAKS', 'CURRENT_STATUS', 'APPROVED'],
                    'filter' => [
                        'USER_ID' => 503,
                        '>=RECORDED_START_TIMESTAMP' => 1796079600,
                        '<RECORDED_START_TIMESTAMP' => 1798758000,
                    ],
                    'order' => [
                        'ID' => 'ASC',
                    ],
                    'start' => 0,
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
        'timeman.worktimerecord.list',
        {
            select: ['ID', 'USER_ID', 'DATE_START', 'DATE_FINISH', 'DURATION', 'TIME_LEAKS', 'CURRENT_STATUS', 'APPROVED'],
            filter: {
                'USER_ID': 503,
                '>=RECORDED_START_TIMESTAMP': 1796079600,
                '<RECORDED_START_TIMESTAMP': 1798758000,
            },
            order: {
                ID: 'ASC',
            },
            start: 0,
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
        'timeman.worktimerecord.list',
        [
            'select' => ['ID', 'USER_ID', 'DATE_START', 'DATE_FINISH', 'DURATION', 'TIME_LEAKS', 'CURRENT_STATUS', 'APPROVED'],
            'filter' => [
                'USER_ID' => 503,
                '>=RECORDED_START_TIMESTAMP' => 1796079600,
                '<RECORDED_START_TIMESTAMP' => 1798758000,
            ],
            'order' => [
                'ID' => 'ASC',
            ],
            'start' => 0,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "timeman.worktimerecord.list", b24.Params{
    	"select": []string{"ID", "USER_ID", "DATE_START", "DATE_FINISH", "DURATION", "TIME_LEAKS", "CURRENT_STATUS", "APPROVED"},
    	"filter": b24.Params{
    		"USER_ID":                    503,
    		">=RECORDED_START_TIMESTAMP": 1796079600,
    		"<RECORDED_START_TIMESTAMP":  1798758000,
    	},
    	"order": b24.Params{
    		"ID": "ASC",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("timeman.worktimerecord.list: %w", err)
    }

    // Records are in the WORKTIME_RECORDS key. Without read access to records,
    // the method returns an empty array, and the key is missing
    raw, ok := b24.Unwrap(res.Result, "WORKTIME_RECORDS")
    if !ok {
    	fmt.Println("no records")
    	return nil
    }

    var records []struct {
    	ID            b24.ID `json:"id"`
    	UserID        b24.ID `json:"userId"`
    	DateStart     string `json:"dateStart"`
    	DateFinish    string `json:"dateFinish"`
    	Duration      int    `json:"duration"`
    	TimeLeaks     int    `json:"timeLeaks"`
    	CurrentStatus string `json:"currentStatus"`
    	Approved      bool   `json:"approved"`
    }
    if err := json.Unmarshal(raw, &records); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, r := range records {
    	fmt.Println(r.ID, r.DateStart, r.Duration)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "select": [
            "ID",
            "USER_ID",
            "DATE_START",
            "DATE_FINISH",
            "DURATION",
            "TIME_LEAKS",
            "CURRENT_STATUS",
            "APPROVED"
        ],
        "filter": {
            "USER_ID": 503,
            ">=RECORDED_START_TIMESTAMP": 1796079600,
            "<RECORDED_START_TIMESTAMP": 1798758000
        },
        "order": {"ID": "ASC"},
        "start": 0
    });
    let page = client.call("timeman.worktimerecord.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "WORKTIME_RECORDS": [
            {
                "id": 195,
                "userId": 503,
                "dateStart": "2026-12-09T07:02:13+01:00",
                "dateFinish": "2026-12-09T16:05:41+01:00",
                "duration": 29008,
                "timeLeaks": 3600,
                "currentStatus": "CLOSED",
                "approved": true
            },
            {
                "id": 197,
                "userId": 503,
                "dateStart": "2026-12-14T06:57:40+01:00",
                "dateFinish": null,
                "duration": 0,
                "timeLeaks": 0,
                "currentStatus": "OPENED",
                "approved": true
            }
        ]
    },
    "total": 2,
    "time": {
        "start": 1797250055.123456,
        "finish": 1797250055.234567,
        "duration": 0.11111092567443848,
        "processing": 0.05234789848327637,
        "date_start": "2026-12-14T13:07:35+01:00",
        "date_finish": "2026-12-14T13:07:35+01:00",
        "operating_reset_at": 1797250655,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response. Contains the `WORKTIME_RECORDS` key.

If the user has no permission to read work time records, `result` contains an empty array `[]`, and the response has no `total` and `next` keys ||
|| **WORKTIME_RECORDS**
[`array`](../../data-types.md) | Array of [work time records](#record). The set of fields depends on `select`, field keys come in camelCase. If there are no records, the array is empty ||
|| **next**
[`integer`](../../data-types.md) | The `start` value for the next page. Returned only if there is a next page ||
|| **total**
[`integer`](../../data-types.md) | Total number of records matching the filter ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Record Object {#record}

The `id` field is always present in a record, the others — if they are specified in `select` or `select` is not passed.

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
    "error_description": "WorktimeRecord requires a scalar field."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `TIMEMAN_TOOL_DISABLED` | Time management is disabled. | The Time Tracking tool is disabled in Bitrix24 ||
|| `400` | `100` | WorktimeRecord requires a scalar field. | `select`, `filter`, or `order` contains a field that the record does not have, or a relation field, for example `USER` or `USER.NAME` ||
|| `400` | `100` | Select must be an array. | The `select` parameter is not an array ||
|| `400` | `100` | Filter must be an array. | The `filter` parameter is not an object ||
|| `400` | `100` | Order must be an array or a field name. | The `order` parameter is neither an object nor a string ||
|| `400` | `100` | Invalid order "FOO" | `order` contains a sort direction other than `ASC` and `DESC` ||
|| `400` | `100` | A select alias cannot match another WorktimeRecord field. | An object key in `select` is the code of another record field ||
|| `400` | `400` | Internal server error. | A date field value in `filter` is not in the date format set in the Bitrix24 settings, for example it is in ISO 8601 format ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./timeman-worktimerecord-get.md)
- [{#T}](./timeman-record-list.md)
- [{#T}](./index.md)
- [{#T}](../base/timeman-status.md)
