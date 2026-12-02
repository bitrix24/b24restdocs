# Get the Daily Distance of All Employees stafftrack.checkin.distance.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`stafftrack`](../scopes/permissions.md)
>
> Who can execute the method: a company employee. Every employee sees their own check-ins; the department head and their deputy see the check-ins of subordinates

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../rest-v3.md).

{% endnote %}

The method `stafftrack.checkin.distance.list` returns the daily distance for the period for all employees whose check-ins the user can see.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **dateFrom***
[`date`](../data-types.md) | First day of the period in the `YYYY-MM-DD` format, for example, `2026-11-10`. The day is determined in each employee's time zone ||
|| **dateTo***
[`date`](../data-types.md) | Last day of the period in the `YYYY-MM-DD` format, for example, `2026-11-11`. The day is determined in each employee's time zone.

The period cannot exceed 31 days, including the first and last days ||
|| **pagination**
[`object`](../data-types.md) | Pagination. [Object description](#pagination) ||
|#

The list includes the user and the employees whose check-ins the user can see. Employees are listed in ascending order of their identifiers. To retrieve the distance of a single employee, use the [stafftrack.checkin.distance.get](./stafftrack-checkin-distance-get.md) method.

### Pagination Parameter {#pagination}

#|
|| **Name**
`type` | **Description** ||
|| **limit**
[`integer`](../data-types.md) | Number of employees per page, from `1` to `10`.

Default: `10` ||
|| **offset**
[`integer`](../data-types.md) | How many employees to skip from the start of the list, from `0` ||
|| **page**
[`integer`](../data-types.md) | Page number, starting from `1`. If `page` is passed, `offset` is ignored ||
|#

The list has ended if a page contains fewer employees than `limit`.

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/stafftrack.checkin.distance.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"dateFrom":"2026-11-10","dateTo":"2026-11-11","pagination":{"limit":10,"offset":0}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/stafftrack.checkin.distance.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"dateFrom":"2026-11-10","dateTo":"2026-11-11","pagination":{"limit":10,"offset":0},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/stafftrack.checkin.distance.list
    ```

- JS (TS)

    REST 3.0 `stafftrack.*` methods are not yet included in the list of methods known to `$b24.actions.v3.call.make`: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type DistanceListResult = {
      items: Array<{
        userId: number
        dateFrom: string
        dateTo: string
        totalKm: number
        days: Array<{
          date: string
          distanceKm: number
          pointCount: number
          hasRemovedGeo: boolean
          isClosed: boolean
          longestGapSec: number
        }>
      }>
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<DistanceListResult>(
        'stafftrack.checkin.distance.list',
        {
          dateFrom: '2026-11-10',
          dateTo: '2026-11-11',
          pagination: {
            limit: 10,
            offset: 0,
          },
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        result.items.forEach(employee => console.info(employee.userId, employee.totalKm))
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    REST 3.0 `stafftrack.*` methods are not yet included in the list of methods known to `$b24.actions.v3.call.make`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(B24Js.ApiVersion.v3).call`.

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function listDistance() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'stafftrack.checkin.distance.list',
            {
              dateFrom: '2026-11-10',
              dateTo: '2026-11-11',
              pagination: {
                limit: 10,
                offset: 0,
              },
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          result.items.forEach(employee => console.info(employee.userId, employee.totalKm))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listDistance)
    </script>
    ```

- Python

    The SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list, and `stafftrack.*` methods are not in it yet. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "stafftrack.checkin.distance.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "dateFrom": "2026-11-10",
                "dateTo": "2026-11-11",
                "pagination": {
                    "limit": 10,
                    "offset": 0,
                },
            },
            prefer_version=3,
        )
        for employee in response["result"]["items"]:
            print(employee["userId"], employee["totalKm"])
    except BitrixAPIError as error:
        print(
            "Bitrix API error",
            f"code: {error.code}",
            f"message: {error.error.message}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK error: {error.message}")
    except Exception as error:
        print(f"Unexpected error: {error}")
    ```

- PHP

    The SDK does not yet support calls to the `/rest/api/` address. Use a direct HTTP request, for example, via cURL or fetch.

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'stafftrack.checkin.distance.list',
                [
                    'dateFrom' => '2026-11-10',
                    'dateTo' => '2026-11-11',
                    'pagination' => [
                        'limit' => 10,
                        'offset' => 0,
                    ],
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

    The SDK does not yet support calls to the `/rest/api/` address. Use a direct HTTP request, for example, via cURL or fetch.

    ```js
    BX24.callMethod(
        'stafftrack.checkin.distance.list',
        {
            dateFrom: '2026-11-10',
            dateTo: '2026-11-11',
            pagination: {
                limit: 10,
                offset: 0,
            },
        },
        result => {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    The SDK does not yet support calls to the `/rest/api/` address. Use a direct HTTP request, for example, via cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'stafftrack.checkin.distance.list',
        [
            'dateFrom' => '2026-11-10',
            'dateTo' => '2026-11-11',
            'pagination' => [
                'limit' => 10,
                'offset' => 0,
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "stafftrack.checkin.distance.list", b24.Params{
    	"dateFrom": "2026-11-10",
    	"dateTo":   "2026-11-11",
    	"pagination": b24.Params{
    		"limit":  10,
    		"offset": 0,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("stafftrack.checkin.distance.list: %w", err)
    }

    var result struct {
    	Items []struct {
    		UserID  int     `json:"userId"`
    		TotalKm float64 `json:"totalKm"`
    		Days    []struct {
    			Date       string  `json:"date"`
    			DistanceKm float64 `json:"distanceKm"`
    			IsClosed   bool    `json:"isClosed"`
    		} `json:"days"`
    	} `json:"items"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, employee := range result.Items {
    	fmt.Println(employee.UserID, employee.TotalKm)
    }
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "items": [
            {
                "userId": 15,
                "dateFrom": "2026-11-10",
                "dateTo": "2026-11-11",
                "totalKm": 18.905,
                "days": [
                    {
                        "date": "2026-11-10",
                        "distanceKm": 0,
                        "pointCount": 0,
                        "hasRemovedGeo": false,
                        "isClosed": true,
                        "longestGapSec": 0
                    },
                    {
                        "date": "2026-11-11",
                        "distanceKm": 18.905,
                        "pointCount": 24,
                        "hasRemovedGeo": false,
                        "isClosed": true,
                        "longestGapSec": 1845
                    }
                ]
            },
            {
                "userId": 27,
                "dateFrom": "2026-11-10",
                "dateTo": "2026-11-11",
                "totalKm": 73.462,
                "days": [
                    {
                        "date": "2026-11-10",
                        "distanceKm": 35.117,
                        "pointCount": 48,
                        "hasRemovedGeo": false,
                        "isClosed": true,
                        "longestGapSec": 2120
                    },
                    {
                        "date": "2026-11-11",
                        "distanceKm": 38.345,
                        "pointCount": 51,
                        "hasRemovedGeo": false,
                        "isClosed": true,
                        "longestGapSec": 1960
                    }
                ]
            }
        ]
    },
    "time": {
        "start": 1796212995,
        "finish": 1796212995.471232,
        "duration": 0.47123193740844727,
        "processing": 0,
        "date_start": "2026-12-02T13:03:15+01:00",
        "date_finish": "2026-12-02T13:03:15+01:00",
        "operating_reset_at": 1796213580,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../data-types.md) | Object with response data ||
|| **items**
[`array`](../data-types.md) | Array of [employee distances](#item). Empty if `offset` exceeds the number of accessible employees ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

#### Employee Distance Object {#item}

#|
|| **Name**
`type` | **Description** ||
|| **userId**
[`integer`](../data-types.md) | Employee identifier ||
|| **dateFrom**
[`date`](../data-types.md) | First day of the period in the employee's time zone ||
|| **dateTo**
[`date`](../data-types.md) | Last day of the period in the employee's time zone ||
|| **totalKm**
[`double`](../data-types.md) | Distance for the entire period in kilometers — the sum of the daily distances ||
|| **days**
[`array`](../data-types.md) | Array of [period days](#day). The array contains every day of the period; a day without points has a distance of `0` ||
|#

#### Day Object {#day}

#|
|| **Name**
`type` | **Description** ||
|| **date**
[`date`](../data-types.md) | Day in the employee's time zone in the `YYYY-MM-DD` format ||
|| **distanceKm**
[`double`](../data-types.md) | Distance for the day in kilometers, accurate to the meter. Calculated from the phone's points in the order they were recorded ||
|| **pointCount**
[`integer`](../data-types.md) | Number of points with coordinates used to calculate the distance. Check-ins from the browser are not counted ||
|| **hasRemovedGeo**
[`boolean`](../data-types.md) | Whether the day has points whose coordinates were removed after the retention period expired.

In some Bitrix24 regions, check-in location data is retained for three months. Points without coordinates are not included in the distance, so for such a day it may be less than the actual distance.

Possible values:

- `true` — some points of the day have no coordinates
- `false` — all points have their coordinates ||
|| **isClosed**
[`boolean`](../data-types.md) | Whether the day is closed to new points.

The phone can send points with a delay, so a day is closed about two days after it ends. Take the final distance for the day when `isClosed` is `true`.

Possible values:

- `true` — new points for this day are no longer accepted, the distance will not change
- `false` — points for the day may still arrive, the distance may increase ||
|| **longestGapSec**
[`integer`](../data-types.md) | The longest interval between adjacent points of the day, in seconds. A long interval means the phone may not have recorded part of the route ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating request object.",
        "validation": [
            {
                "message": "Set \"limit\" to an integer from 1 to 10, and \"offset\" and \"page\" to integers of 0 or greater.",
                "field": "pagination"
            }
        ]
    }
}
```

{% include notitle [error handling](../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

HTTP Status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `dateFrom`
`dateTo` | Required field "dateFrom" is missing | Pass `dateFrom` and `dateTo` ||
|| `dateFrom`
`dateTo` | Specify the date in YYYY-MM-DD format | Pass the date in the `YYYY-MM-DD` format, for example, `2026-11-10` ||
|| `dateTo` | The end date cannot be earlier than the start date | Make sure `dateTo` is not earlier than `dateFrom` ||
|| `dateTo` | Specify a period of 31 days or less | Shorten the period or split it into several requests ||
|| `pagination` | Set "limit" to an integer from 1 to 10, and "offset" and "page" to integers of 0 or greater | Pass `limit` from `1` to `10`, and `offset` and `page` from `0`. Pass `pagination` as an object ||
|#

#### Access Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

HTTP Status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| — | Check-ins are available to company employees only | The method was called by an extranet user. Call the method on behalf of a company employee ||
|#

#### Check-in Unavailable

HTTP Status: **409**

#|
|| **Code** | **Error Description** | **How to Fix** ||
|| `STAFFTRACK_CHECK_IN_UNAVAILABLE` | Check-ins are not available in your Bitrix24 | Check-in is disabled in the settings or is not available in the Bitrix24 region or on the Bitrix24 plan ||
|| `STAFFTRACK_CHECK_IN_GEO_ENCRYPTION_UNAVAILABLE` | Check-ins are not available until location data encryption is set up in your Bitrix24. Please contact your administrator | Contact your Bitrix24 administrator ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`

HTTP Status: **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| — | Method "stafftrack.checkin.distance.list" was not found | Check-in methods appear only if check-in is enabled and available in the Bitrix24 region and on the Bitrix24 plan. Check the method name: it is written in lowercase ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./stafftrack-checkin-distance-get.md)
- [{#T}](./stafftrack-checkin-list.md)
- [{#T}](./stafftrack-checkin-distance-field-list.md)
- [{#T}](./stafftrack-checkin-distance-field-get.md)
- [{#T}](./index.md)
