# Pause the current workday timeman.pause

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Who can execute the method:
> - any user — for their own workday
> - a user with the "Anybody's Clock-in And Clock-out" or "Edit All Records" permission — for another employee's workday

The method `timeman.pause` pauses an open workday. To continue the day after a pause, use the [timeman.open](./timeman-open.md) method.

If the workday is already paused or closed, the method does not change it and returns the current state without an error. Check the `STATUS` value in the response.

## Method Parameters

#|
|| **Name**
`type` | **Description** ||
|| **USER_ID**


Defaults to the current user.

To pass the ID of another employee, the "Anybody's Clock-in And Clock-out" or "Edit All Records" permission is required ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"USER_ID":503}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/timeman.pause
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"USER_ID":503,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/timeman.pause
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TimemanPauseResult = {
      STATUS: string
      ID: number
      TIME_START: ISODate
      TIME_FINISH: ISODate | null
      DURATION: string
      TIME_LEAKS: string
      ACTIVE: boolean
      IP_OPEN: string
      IP_CLOSE: string
      LAT_OPEN: number
      LON_OPEN: number
      LAT_CLOSE: number
      LON_CLOSE: number
      TZ_OFFSET: number
      TIME_FINISH_DEFAULT?: ISODate
    }

    try {
      const response = await $b24.actions.v2.call.make<TimemanPauseResult>({
        method: 'timeman.pause',
        params: {
          USER_ID: 503,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Status:', result.STATUS, 'Start:', result.TIME_START)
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
      async function pauseWorkday() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'timeman.pause',
            params: {
              USER_ID: 503,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Status:', result.STATUS, 'Start:', result.TIME_START)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', pauseWorkday)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.timeman.pause(user_id=503).response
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
                'timeman.pause',
                [
                    'USER_ID' => 503
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Info: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error calling timeman.pause: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'timeman.pause',
        {
            'USER_ID' : 503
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
        'timeman.pause',
        [
            'USER_ID' => 503
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "timeman.pause", b24.Params{
    	"USER_ID": 503,
    })
    if err != nil {
    	return fmt.Errorf("timeman.pause: %w", err)
    }

    var item struct {
    	Status    string `json:"STATUS"`
    	TimeStart string `json:"TIME_START"`
    	Duration  string `json:"DURATION"`
    	TimeLeaks string `json:"TIME_LEAKS"`
    	Active    bool   `json:"ACTIVE"`
    	IPOpen    string `json:"IP_OPEN"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Status, item.TimeStart)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"USER_ID": 503});
    let result: Value = client.call_json("timeman.pause", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "STATUS": "PAUSED",
        "ID": 3474,
        "TIME_START": "2025-03-27T08:00:01+02:00",
        "TIME_FINISH": null,
        "DURATION": "00:00:00",
        "TIME_LEAKS": "00:00:00",
        "ACTIVE": false,
        "IP_OPEN": "",
        "IP_CLOSE": "",
        "LAT_OPEN": 53.548841000000003,
        "LON_OPEN": 9.9872739999999993,
        "LAT_CLOSE": 0,
        "LON_CLOSE": 0,
        "TZ_OFFSET": 7200
    },
    "time": {
        "start": 1743057425.9403241,
        "finish": 1743057426.0597129,
        "duration": 0.11938881874084473,
        "processing": 0.08620214462280273,
        "date_start": "2025-03-27T09:37:05+03:00",
        "date_finish": "2025-03-27T09:37:06+03:00",
        "operating_reset_at": 1743058025,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response.

Contains an object describing the workday ||
|| **STATUS**
 [`string`](../../data-types.md) | Status of the current workday.
 
 Possible values:
- `OPENED` — opened
- `CLOSED` — closed
- `PAUSED` — paused
- `EXPIRED` — expired, meaning opened before the start of the current calendar day and not closed ||
|| **ID**
[`integer`](../../data-types.md) | Workday record identifier ||
|| **TIME_START**
[`datetime`](../../data-types.md) | Date and time when the workday started.

The timezone corresponds to the timezone of the start of the workday ||
|| **TIME_FINISH**
[`datetime`](../../data-types.md) | Date and time the workday ended.

The timezone matches the employee's timezone at the moment the workday ends.

Returns `null` if the workday is not finished, including when it is paused ||
|| **DURATION**
[`string`](../../data-types.md) | Duration of the workday in the format `HH:MM:SS`.

Returns `00:00:00` for an unfinished workday ||
|| **TIME_LEAKS**
[`string`](../../data-types.md) | Total duration of breaks during the day in the format `HH:MM:SS` ||
|| **ACTIVE**
[`boolean`](../../data-types.md) | Confirmation of the workday.

A value of `false` means that the change to the workday is awaiting confirmation from the supervisor ||
|| **IP_OPEN**
[`string`](../../data-types.md) | IP address from which the workday started ||
|| **IP_CLOSE**
[`string`](../../data-types.md) | IP address from which the workday ended.

Returns `null` for an unfinished workday ||
|| **LAT_OPEN**
[`double`](../../data-types.md) | Geographical latitude of the point where the workday started ||
|| **LON_OPEN**
[`double`](../../data-types.md) | Geographical longitude of the point where the workday started ||
|| **LAT_CLOSE**
[`double`](../../data-types.md) | Geographical latitude of the point where the workday ended ||
|| **LON_CLOSE**
[`double`](../../data-types.md) | Geographical longitude of the point where the workday ended ||
|| **TZ_OFFSET**
[`integer`](../../data-types.md) | The employee's timezone offset from UTC in seconds at the moment the workday started.

Matches the offset in the `TIME_START` value ||
|| **TIME_FINISH_DEFAULT**
[`datetime`](../../data-types.md) | Recommended value for the end of the day, which can be displayed to the user as a default value.

Displayed only for workdays with the status expired `EXPIRED` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the time taken to process the request ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error":"",
    "error_description":"User does not have access to managing other users work time"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `TIMEMAN_TOOL_DISABLED` | Time management is disabled. | The time tracking tool is disabled ||
|| empty string | User not found | User with the specified `USER_ID` not found ||
|| empty string | User does not have access to managing other users work time | The user does not have permission to manage other employees' work time. The error occurs if the ID of another employee is passed in `USER_ID` ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./timeman-open.md)
- [{#T}](./timeman-close.md)
- [{#T}](./timeman-status.md)
- [{#T}](./timeman-settings.md)
