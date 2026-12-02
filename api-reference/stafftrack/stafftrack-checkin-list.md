# Get Employee Check-in Markers stafftrack.checkin.list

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

The method `stafftrack.checkin.list` returns employees' check-in markers for a period: manual check-ins, stays recorded by the phone, and manual check-ins made during a stay.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **userId**
[`integer`](../data-types.md) | Identifier of the employee whose markers you need to retrieve.

If the parameter is not passed, the method returns the markers of all employees whose check-ins the user can see: first all markers of one employee, then the next one. Employees are listed in ascending order of their identifiers.

You can retrieve the identifier with the [user.get](../user/user-get.md) method ||
|| **dateFrom***
[`date`](../data-types.md) | First day of the period in the `YYYY-MM-DD` format, for example, `2026-11-09`. The day is determined in the employee's time zone ||
|| **dateTo***
[`date`](../data-types.md) | Last day of the period in the `YYYY-MM-DD` format, for example, `2026-11-13`. The day is determined in the employee's time zone.

The period cannot exceed 31 days, including the first and last days ||
|| **filter**
[`array`](../data-types.md) | Filter by the marker type `kind`. [Filter description](#filter) ||
|| **pagination**
[`object`](../data-types.md) | Pagination. [Object description](#pagination) ||
|| **pageToken**
[`string`](../data-types.md) | Next page token. Pass the `nextPageToken` value from the previous response unchanged.

Together with the token, pass the same `userId`, `dateFrom`, `dateTo`, and `filter` as in the first request. You cannot pass `pagination.offset` and `pagination.page` with the token ||
|#

The method ignores the `select` and `order` parameters: the response always contains all marker fields, ordered by employee and then by marker start time.

### Filter Parameter {#filter}

The filter accepts only the `kind` field with the `=` and `in` operators. Conditions are combined with AND: two `=` conditions with different values return an empty list. To select several types, use `in`, for example, `[["kind","in",["manual","merged"]]]`.

The `or` logic and conditions on other fields cause a validation error.

#|
|| **Field** | **Description** ||
|| **kind**
[`string`](../data-types.md) | Marker type.

Possible values:

- `manual` — manual check-in: the employee checked in from the mobile app or the browser
- `stay` — stay: the employee's phone recorded that the employee remained in one place
- `merged` — a manual check-in the employee made during a stay

Without a filter, the method returns markers of all types ||
|#

### Pagination Parameter {#pagination}

#|
|| **Name**
`type` | **Description** ||
|| **limit**
[`integer`](../data-types.md) | Number of markers per page, from `1`. Values greater than `1000` are reduced to `1000`.

Default: `50` ||
|| **offset**
[`integer`](../data-types.md) | How many markers to skip from the start of the list. No more than `1000` ||
|| **page**
[`integer`](../data-types.md) | Page number, starting from `1`. The `(page - 1) * limit` offset cannot exceed `1000` either ||
|#

{% note warning "" %}

To iterate through the list, use `pageToken` rather than `offset` and `page`. The offset is limited to 1000 markers. The list has ended when `nextPageToken` in the response is `null`.

{% endnote %}

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/stafftrack.checkin.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"userId":15,"dateFrom":"2026-11-09","dateTo":"2026-11-13","filter":[["kind","in",["manual","merged"]]],"pagination":{"limit":2}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/stafftrack.checkin.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"userId":15,"dateFrom":"2026-11-09","dateTo":"2026-11-13","filter":[["kind","in",["manual","merged"]]],"pagination":{"limit":2},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/stafftrack.checkin.list
    ```

- JS (TS)

    REST 3.0 `stafftrack.*` methods are not yet included in the list of methods known to `$b24.actions.v3.call.make`: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type CheckInListResult = {
      items: Array<{
        id: number
        userId: number
        kind: 'manual' | 'stay' | 'merged'
        time: string
        localDate: string
        localTime: string
        endTime: string | null
        durationSec: number | null
        observedDurationSec: number | null
        sources: Array<'mobile' | 'web'>
        description: string | null
        latitude: number | null
        longitude: number | null
        address: string | null
        addressPending: boolean
        geoRemoved: boolean
      }>
      nextPageToken: string | null
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<CheckInListResult>(
        'stafftrack.checkin.list',
        {
          userId: 15,
          dateFrom: '2026-11-09',
          dateTo: '2026-11-13',
          filter: [
            ['kind', 'in', ['manual', 'merged']],
          ],
          pagination: {
            limit: 2,
          },
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        result.items.forEach(mark => console.info(mark.localDate, mark.localTime, mark.kind, mark.address))
        console.info('Next page token:', result.nextPageToken)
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
      async function listCheckIns() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'stafftrack.checkin.list',
            {
              userId: 15,
              dateFrom: '2026-11-09',
              dateTo: '2026-11-13',
              filter: [
                ['kind', 'in', ['manual', 'merged']],
              ],
              pagination: {
                limit: 2,
              },
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          result.items.forEach(mark => console.info(mark.localDate, mark.localTime, mark.kind, mark.address))
          console.info('Next page token:', result.nextPageToken)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listCheckIns)
    </script>
    ```

- Python

    The SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list, and `stafftrack.*` methods are not in it yet. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "stafftrack.checkin.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "userId": 15,
                "dateFrom": "2026-11-09",
                "dateTo": "2026-11-13",
                "filter": [
                    ["kind", "in", ["manual", "merged"]],
                ],
                "pagination": {
                    "limit": 2,
                },
            },
            prefer_version=3,
        )
        result = response["result"]
        for mark in result["items"]:
            print(mark["localDate"], mark["localTime"], mark["kind"], mark["address"])
        print("Next page token:", result["nextPageToken"])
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
                'stafftrack.checkin.list',
                [
                    'userId' => 15,
                    'dateFrom' => '2026-11-09',
                    'dateTo' => '2026-11-13',
                    'filter' => [
                        ['kind', 'in', ['manual', 'merged']],
                    ],
                    'pagination' => [
                        'limit' => 2,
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
        'stafftrack.checkin.list',
        {
            userId: 15,
            dateFrom: '2026-11-09',
            dateTo: '2026-11-13',
            filter: [
                ['kind', 'in', ['manual', 'merged']],
            ],
            pagination: {
                limit: 2,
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
        'stafftrack.checkin.list',
        [
            'userId' => 15,
            'dateFrom' => '2026-11-09',
            'dateTo' => '2026-11-13',
            'filter' => [
                ['kind', 'in', ['manual', 'merged']],
            ],
            'pagination' => [
                'limit' => 2,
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
    res, err := client.Core().Call(ctx, "stafftrack.checkin.list", b24.Params{
    	"userId":   15,
    	"dateFrom": "2026-11-09",
    	"dateTo":   "2026-11-13",
    	"filter": []any{
    		[]any{"kind", "in", []string{"manual", "merged"}},
    	},
    	"pagination": b24.Params{
    		"limit": 2,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("stafftrack.checkin.list: %w", err)
    }

    var result struct {
    	Items []struct {
    		ID          int      `json:"id"`
    		UserID      int      `json:"userId"`
    		Kind        string   `json:"kind"`
    		LocalDate   string   `json:"localDate"`
    		LocalTime   string   `json:"localTime"`
    		DurationSec *int     `json:"durationSec"`
    		Description *string  `json:"description"`
    		Address     *string  `json:"address"`
    		Latitude    *float64 `json:"latitude"`
    		Longitude   *float64 `json:"longitude"`
    	} `json:"items"`
    	// The token is passed to pageToken of the next request; null means there are no more pages.
    	NextPageToken *string `json:"nextPageToken"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, mark := range result.Items {
    	fmt.Println(mark.LocalDate, mark.LocalTime, mark.Kind)
    }
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "nextPageToken": "q7Hf2nXk0bVd9sLw3PcYe5MtRa8GuJz1oKiN4vEyB6xD",
        "items": [
            {
                "id": 4821,
                "userId": 15,
                "kind": "manual",
                "time": "2026-11-10T06:12:40+00:00",
                "localDate": "2026-11-10",
                "localTime": "07:12:40",
                "endTime": null,
                "durationSec": null,
                "observedDurationSec": null,
                "sources": [
                    "mobile"
                ],
                "description": "Arrived at the customer's site",
                "latitude": 52.501920,
                "longitude": 13.398400,
                "address": "Lindenstraße 5, 10969 Berlin, Germany",
                "addressPending": false,
                "geoRemoved": false
            },
            {
                "id": 4836,
                "userId": 15,
                "kind": "merged",
                "time": "2026-11-10T09:40:05+00:00",
                "localDate": "2026-11-10",
                "localTime": "10:40:05",
                "endTime": "2026-11-10T11:05:30+00:00",
                "durationSec": 5125,
                "observedDurationSec": 4980,
                "sources": [
                    "mobile"
                ],
                "description": "Receiving goods at the warehouse",
                "latitude": 52.530510,
                "longitude": 13.392330,
                "address": "Gartenstraße 12, 10115 Berlin, Germany",
                "addressPending": false,
                "geoRemoved": false
            }
        ]
    },
    "time": {
        "start": 1796212990,
        "finish": 1796212990.836006,
        "duration": 0.8360059261322021,
        "processing": 0,
        "date_start": "2026-12-02T13:03:10+01:00",
        "date_finish": "2026-12-02T13:03:10+01:00",
        "operating_reset_at": 1796213580,
        "operating": 0.10865592956542969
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
[`array`](../data-types.md) | Array of [markers](#item). Empty if there are no markers for the period ||
|| **nextPageToken**
[`string`](../data-types.md) | Next page token. Pass it to the `pageToken` parameter of the next request. `null` means there are no more markers ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

#### Marker Object {#item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../data-types.md) | Identifier of the check-in the marker is built from ||
|| **userId**
[`integer`](../data-types.md) | Employee identifier ||
|| **kind**
[`string`](../data-types.md) | Marker type.

Possible values:

- `manual` — manual check-in
- `stay` — a stay recorded by the phone
- `merged` — a manual check-in during a stay ||
|| **time**
[`datetime`](../data-types.md) | Marker start time in UTC, for example, `2026-11-10T06:12:40+00:00` ||
|| **localDate**
[`date`](../data-types.md) | Marker day in the employee's time zone in the `YYYY-MM-DD` format ||
|| **localTime**
[`string`](../data-types.md) | Marker start time in the employee's time zone in the `HH:MM:SS` format ||
|| **endTime**
[`datetime`](../data-types.md) | Stay end time in UTC. `null` for a manual check-in ||
|| **durationSec**
[`integer`](../data-types.md) | Stay duration in seconds. `null` for a manual check-in.

If the stay has not ended yet, the duration is calculated up to the end of the employee's workday. If the workday is not closed, up to the end of the day in the employee's time zone or up to the current moment ||
|| **observedDurationSec**
[`integer`](../data-types.md) | Part of the stay, in seconds, confirmed by the points recorded by the phone. `null` for a manual check-in ||
|| **sources**
[`array`](../data-types.md) | Where the marker's check-ins came from.

Possible values:

- `mobile` — mobile app
- `web` — browser ||
|| **description**
[`string`](../data-types.md) | Employee's comment on a manual check-in. `null` for a stay and for an empty comment ||
|| **latitude**
[`double`](../data-types.md) | Latitude of the marker location. `null` if the coordinates were not recorded or were removed ||
|| **longitude**
[`double`](../data-types.md) | Longitude of the marker location. `null` if the coordinates were not recorded or were removed ||
|| **address**
[`string`](../data-types.md) | Address of the marker location. `null` if the address is still being determined or is unknown ||
|| **addressPending**
[`boolean`](../data-types.md) | Whether the address is being determined.

Possible values:

- `true` — the address is being determined in the background, `address` is `null`. Request the markers later
- `false` — address determination is complete ||
|| **geoRemoved**
[`boolean`](../data-types.md) | Whether the marker coordinates were removed after the retention period expired.

In some Bitrix24 regions, check-in location data is retained for three months, after which the coordinates are removed. The marker itself remains in the list, and `latitude` and `longitude` are returned as `null`.

Possible values:

- `true` — the coordinates were removed after the retention period expired
- `false` — the coordinates were not removed ||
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
                "message": "Specify a period of 31 days or less.",
                "field": "dateTo"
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
`dateTo` | Specify the date in YYYY-MM-DD format | Pass the date in the `YYYY-MM-DD` format, for example, `2026-11-09` ||
|| `dateTo` | The end date cannot be earlier than the start date | Make sure `dateTo` is not earlier than `dateFrom` ||
|| `dateTo` | Specify a period of 31 days or less | Shorten the period or split it into several requests ||
|| `userId` | This request requires data type "int" in field "userId" | Pass the employee identifier as a number ||
|| `filter` | In the filter, use only conditions on the "kind" field with the "=" or "in" operator, joined by AND | Remove the `or` logic and negation from the filter ||
|| `userId` | DTO "CheckInMarkerDto" in field "userId" requires attribute "Filterable" to perform this request | The filter accepts only `kind`. Pass the employee in the `userId` parameter ||
|| `kind` | This request requires data type "CheckInMarkerKind" in field "kind" | Pass `manual`, `stay`, or `merged` ||
|| `pagination` | The "pagination.offset" value, including one set via "pagination.page", cannot exceed 1000. For subsequent pages, pass the "nextPageToken" value from the previous response in "pageToken" | Iterate through the list using `pageToken` ||
|| `pageToken` | The "pageToken" value is not valid for this request. Pass the "nextPageToken" value from the previous response in "pageToken" without changing "userId", "dateFrom", "dateTo" or "filter", or request the first page without "pageToken" | Pass `nextPageToken` unchanged along with the same `userId`, `dateFrom`, `dateTo`, and `filter` as in the first request ||
|| `pageToken` | The "pageToken" parameter cannot be passed together with "pagination.offset" or "pagination.page". Pass only one of them | Remove `offset` and `page` from `pagination` ||
|#

#### Filter Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

HTTP Status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| — | Invalid filter "Operator ">" cannot be used for dto field "kind" with type CheckInMarkerKind." | Use the `=` or `in` operator for `kind` ||
|#

#### Pagination Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

HTTP Status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| — | Incorrect "pagination" parameter value: {"limit":0} | Pass a number from `1` in `limit` ||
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
|| — | Entity with ID 999999 was not found | There is no user with this `userId`. Check the identifier with the [user.get](../user/user-get.md) method ||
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
|| — | Method "stafftrack.checkin.list" was not found | Check-in methods appear only if check-in is enabled and available in the Bitrix24 region and on the Bitrix24 plan. Check the method name: it is written in lowercase ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./stafftrack-checkin-distance-get.md)
- [{#T}](./stafftrack-checkin-distance-list.md)
- [{#T}](./stafftrack-checkin-field-list.md)
- [{#T}](./stafftrack-checkin-field-get.md)
- [{#T}](./index.md)
