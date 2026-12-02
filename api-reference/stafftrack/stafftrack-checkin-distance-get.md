# Get an Employee's Daily Distance stafftrack.checkin.distance.get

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

The method `stafftrack.checkin.distance.get` returns the distance an employee traveled by vehicle or on foot for each day of the period, for example, for fuel accounting.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **userId***
[`integer`](../data-types.md) | Employee identifier.

You can retrieve the identifier with the [user.get](../user/user-get.md) method ||
|| **dateFrom***
[`date`](../data-types.md) | First day of the period in the `YYYY-MM-DD` format, for example, `2026-11-09`. The day is determined in the employee's time zone ||
|| **dateTo***
[`date`](../data-types.md) | Last day of the period in the `YYYY-MM-DD` format, for example, `2026-11-11`. The day is determined in the employee's time zone.

The period cannot exceed 31 days, including the first and last days ||
|#

The distance is calculated in a straight line between adjacent points recorded by the employee's phone. Manual check-ins from the browser are not included in the calculation. To retrieve the distance of all accessible employees for a period, use the [stafftrack.checkin.distance.list](./stafftrack-checkin-distance-list.md) method.

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/stafftrack.checkin.distance.get`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"userId":15,"dateFrom":"2026-11-09","dateTo":"2026-11-11"}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/stafftrack.checkin.distance.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"userId":15,"dateFrom":"2026-11-09","dateTo":"2026-11-11","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/stafftrack.checkin.distance.get
    ```

- JS (TS)

    REST 3.0 `stafftrack.*` methods are not yet included in the list of methods known to `$b24.actions.v3.call.make`: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type DistanceGetResult = {
      item: {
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
      }
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<DistanceGetResult>(
        'stafftrack.checkin.distance.get',
        {
          userId: 15,
          dateFrom: '2026-11-09',
          dateTo: '2026-11-11',
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const item = response.getData()!.result.item
        console.info('Total, km:', item.totalKm)
        item.days.forEach(day => console.info(day.date, day.distanceKm, day.isClosed))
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
      async function getDistance() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'stafftrack.checkin.distance.get',
            {
              userId: 15,
              dateFrom: '2026-11-09',
              dateTo: '2026-11-11',
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const item = response.getData().result.item
          console.info('Total, km:', item.totalKm)
          item.days.forEach(day => console.info(day.date, day.distanceKm, day.isClosed))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getDistance)
    </script>
    ```

- Python

    The SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list, and `stafftrack.*` methods are not in it yet. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "stafftrack.checkin.distance.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "userId": 15,
                "dateFrom": "2026-11-09",
                "dateTo": "2026-11-11",
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
        print("Total, km:", item["totalKm"])
        for day in item["days"]:
            print(day["date"], day["distanceKm"], day["isClosed"])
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
                'stafftrack.checkin.distance.get',
                [
                    'userId' => 15,
                    'dateFrom' => '2026-11-09',
                    'dateTo' => '2026-11-11',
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
        'stafftrack.checkin.distance.get',
        {
            userId: 15,
            dateFrom: '2026-11-09',
            dateTo: '2026-11-11',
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
        'stafftrack.checkin.distance.get',
        [
            'userId' => 15,
            'dateFrom' => '2026-11-09',
            'dateTo' => '2026-11-11',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "stafftrack.checkin.distance.get", b24.Params{
    	"userId":   15,
    	"dateFrom": "2026-11-09",
    	"dateTo":   "2026-11-11",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("stafftrack.checkin.distance.get: %w", err)
    }

    var result struct {
    	Item struct {
    		UserID  int     `json:"userId"`
    		TotalKm float64 `json:"totalKm"`
    		Days    []struct {
    			Date       string  `json:"date"`
    			DistanceKm float64 `json:"distanceKm"`
    			PointCount int     `json:"pointCount"`
    			IsClosed   bool    `json:"isClosed"`
    		} `json:"days"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, day := range result.Item.Days {
    	fmt.Println(day.Date, day.DistanceKm, day.IsClosed)
    }
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "item": {
            "userId": 15,
            "dateFrom": "2026-11-09",
            "dateTo": "2026-11-11",
            "totalKm": 61.223,
            "days": [
                {
                    "date": "2026-11-09",
                    "distanceKm": 42.318,
                    "pointCount": 57,
                    "hasRemovedGeo": false,
                    "isClosed": true,
                    "longestGapSec": 2710
                },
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
        }
    },
    "time": {
        "start": 1796212993,
        "finish": 1796212993.948597,
        "duration": 0.9485969543457031,
        "processing": 0,
        "date_start": "2026-12-02T13:03:13+01:00",
        "date_finish": "2026-12-02T13:03:13+01:00",
        "operating_reset_at": 1796213580,
        "operating": 0.39759087562561035
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../data-types.md) | Object with response data ||
|| **item**
[`object`](../data-types.md) | [Employee distance for the period](#item) ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

#### Item Object {#item}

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

HTTP Status: **403**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION",
        "message": "Insufficient permissions to view this employee's check-ins."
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
|| `userId` | Required field "userId" is missing | Pass the employee identifier ||
|| `userId` | This request requires data type "int" in field "userId" | Pass the employee identifier as a number ||
|| `dateFrom`
`dateTo` | Required field "dateFrom" is missing | Pass `dateFrom` and `dateTo` ||
|| `dateFrom`
`dateTo` | Specify the date in YYYY-MM-DD format | Pass the date in the `YYYY-MM-DD` format, for example, `2026-11-09` ||
|| `dateTo` | The end date cannot be earlier than the start date | Make sure `dateTo` is not earlier than `dateFrom` ||
|| `dateTo` | Specify a period of 31 days or less | Shorten the period or split it into several requests ||
|#

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

HTTP Status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| — | Insufficient permissions to view this employee's check-ins | Another employee's check-ins are visible to the head of the employee's department and their deputy. [Who sees check-ins](./index.md#access) ||
|| — | Check-ins are available to company employees only | The method was called by an extranet user. Call the method on behalf of a company employee ||
|#

#### Employee Not Found

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

HTTP Status: **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| — | Entity with ID 999999 was not found | There is no user with this `userId`, or `0` was passed. Check the identifier with the [user.get](../user/user-get.md) method ||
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
|| — | Method "stafftrack.checkin.distance.get" was not found | Check-in methods appear only if check-in is enabled and available in the Bitrix24 region and on the Bitrix24 plan. Check the method name: it is written in lowercase ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./stafftrack-checkin-distance-list.md)
- [{#T}](./stafftrack-checkin-list.md)
- [{#T}](./stafftrack-checkin-distance-field-list.md)
- [{#T}](./stafftrack-checkin-distance-field-get.md)
- [{#T}](./index.md)
