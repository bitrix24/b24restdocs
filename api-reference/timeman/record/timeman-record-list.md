# Get a List of Time Records timeman.record.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "Read according to subordination settings" or "Read all records" access permission.

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The method `timeman.record.list` returns a list of time records for an employee.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **filter***
[`array`](../../data-types.md) | Conditions for filtering records in the format:
- `["field", "operator", value]`
- `["field", value]`, default operator is `=`

A condition on `userId` is required, for example, `["userId", 1]`. Only the `=` operator works for `userId`: for `in`, `>`, and other operators, the method returns the `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION` error.

Available fields:
- `userId` — employee identifier
- `startTime` — start time of the work interval

For `startTime`, the following operators are supported: `=`, `>`, `>=`, `<`, `<=`, `between`.

[More about filtering in REST 3.0](../../rest-v3.md#filter) ||
|| **select**
[`array`](../../data-types.md) | List of fields to return in the response.

Available fields:
- `id` — record identifier
- `userId` — employee identifier
- `startTime` — start time of the work interval
- `endTime` — end time of the work interval
- `duration` — duration of the work interval in seconds
- `breakLength` — duration of breaks in seconds
- `isApproved` — approval status of the record

The record state `state` cannot be retrieved through `select`: it is returned only if `select` is not passed ||
|| **order**
[`object`](../../data-types.md) | Sorting results in the format `{ "field": "value" }`. Without this parameter, the method returns records from newest to oldest.

Available values:
- `ASC` — ascending
- `DESC` — descending

Available fields for sorting:
- `id` — record identifier
- `userId` — employee identifier
- `startTime` — start time of the work interval
- `endTime` — end time of the work interval
- `duration` — duration of the work interval in seconds ||
|| **pagination**
[`object`](../../data-types.md) | Pagination parameters:
- `page` — page number
- `limit` — number of records per page, default is `50`, maximum is `1000`
- `offset` — record offset. If `page` and `limit` are provided, the offset is calculated automatically ||
|#

## Code Examples

{% include [Note on Examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/timeman.record.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["userId",1],["startTime","between",["2026-06-01T00:00:00+02:00","2026-06-30T23:59:59+02:00"]]],"select":["id","startTime","endTime","duration"],"order":{"startTime":"DESC"},"pagination":{"page":1,"limit":50,"offset":0}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/timeman.record.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["userId",1],["startTime","between",["2026-06-01T00:00:00+02:00","2026-06-30T23:59:59+02:00"]]],"select":["id","startTime","endTime","duration"],"order":{"startTime":"DESC"},"pagination":{"page":1,"limit":50,"offset":0},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/timeman.record.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type TimemanRecordItem = {
      id: number
      startTime: ISODate
      endTime: ISODate | null
      duration: number
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type TimemanRecordListResult = {
      items: TimemanRecordItem[]
    }

    try {
      const response = await $b24.actions.v3.call.make<TimemanRecordListResult>({
        method: 'timeman.record.list',
        params: {
          filter: [
            ['userId', 1],
            ['startTime', 'between', ['2026-06-01T00:00:00+03:00', '2026-06-30T23:59:59+03:00']],
          ],
          select: [
            'id',
            'startTime',
            'endTime',
            'duration',
          ],
          order: {
            startTime: 'DESC',
          },
          pagination: {
            page: 1,
            limit: 50,
            offset: 0,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Records fetched:', result.items.length, result.items)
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
      async function fetchTimemanRecordList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'timeman.record.list',
            params: {
              filter: [
                ['userId', 1],
                ['startTime', 'between', ['2026-06-01T00:00:00+03:00', '2026-06-30T23:59:59+03:00']],
              ],
              select: [
                'id',
                'startTime',
                'endTime',
                'duration',
              ],
              order: {
                startTime: 'DESC',
              },
              pagination: {
                page: 1,
                limit: 50,
                offset: 0,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Records fetched:', result.items.length, result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchTimemanRecordList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    filter = [
        [
            "userId",
            1,
        ],
        [
            "startTime",
            "between",
            [
                "2026-06-01T00:00:00+03:00",
                "2026-06-30T23:59:59+03:00",
            ],
        ],
    ]

    select = [
        "id",
        "startTime",
        "endTime",
        "duration",
    ]

    order = {
        "startTime": "DESC",
    }

    pagination = {
        "page": 1,
        "limit": 50,
        "offset": 0,
    }

    try:
        bitrix_response = client.timeman.record.list(
            filter=filter,
            select=select,
            order=order,
            pagination=pagination,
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'timeman.record.list',
                [
                    'filter' => [
                        ['userId', 1],
                        ['startTime', 'between', ['2026-06-01T00:00:00+02:00', '2026-06-30T23:59:59+02:00']],
                    ],
                    'select' => [
                        'id',
                        'startTime',
                        'endTime',
                        'duration'
                    ],
                    'order' => [
                        'startTime' => 'DESC'
                    ],
                    'pagination' => [
                        'page' => 1, 
                        'limit' => 50, 
                        'offset' => 0
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'timeman.record.list',
        {
            filter: [
                ['userId', 1],
                ['startTime', 'between', ['2026-06-01T00:00:00+02:00', '2026-06-30T23:59:59+02:00']]
            ],
            select: [
                'id',
                'startTime', 
                'endTime',
                'duration'
                ],
            order: {
                 startTime: 'DESC'
                },
            pagination: { 
                page: 1,
                limit: 50, 
                offset: 0 
            }
        },
        function(result){
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'timeman.record.list',
        [
            'filter' => [
                ['userId', 1],
                ['startTime', 'between', ['2026-06-01T00:00:00+02:00', '2026-06-30T23:59:59+02:00']]
            ],
            'select' => [
                'id',
                'startTime',
                'endTime',
                'duration'
            ],
            'order' => [
                'startTime' => 'DESC'
            ],
            'pagination' => [
                'page' => 1, 
                'limit' => 50, 
                'offset' => 0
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
    res, err := client.Core().Call(ctx, "timeman.record.list", b24.Params{
    	"filter": []any{
    		[]any{"userId", 1},
    		[]any{
    			"startTime",
    			"between",
    			[]string{"2026-06-01T00:00:00+03:00", "2026-06-30T23:59:59+03:00"},
    		},
    	},
    	"select": []string{"id", "startTime", "endTime", "duration"},
    	"order": b24.Params{
    		"startTime": "DESC",
    	},
    	"pagination": b24.Params{
    		"page":   1,
    		"limit":  50,
    		"offset": 0,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("timeman.record.list: %w", err)
    }

    // The method wraps the response in an object with the "items" key.
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("no items key in the response")
    }

    var items []struct {
    	ID        b24.ID `json:"id"`
    	StartTime string `json:"startTime"`
    	EndTime   string `json:"endTime"`
    	Duration  int    `json:"duration"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID)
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
                "id": 177,
                "startTime": "2026-06-02T17:38:24+02:00",
                "endTime": "2026-06-02T17:39:06+02:00",
                "duration": 28
            }
        ]
    },
    "time": {
        "start": 1780411219,
        "finish": 1780411219.167315,
        "duration": 0.16731500625610352,
        "processing": 0,
        "date_start": "2026-06-02T17:40:19+02:00",
        "date_finish": "2026-06-02T17:40:19+02:00",
        "operating_reset_at": 1780411819,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object containing response data ||
|| **items**
[`array`](../../data-types.md) | Array of [work time records](#item). The set of fields depends on `select` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Record Object {#item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Record identifier ||
|| **userId**
[`integer`](../../data-types.md) | Employee identifier ||
|| **startTime**
[`string`](../../data-types.md) | Start time of the work interval in ISO 8601 format ||
|| **endTime**
[`string`](../../data-types.md) | End time of the work interval in ISO 8601 format. `null` if the interval has not ended yet ||
|| **duration**
[`integer`](../../data-types.md) | Duration of the work interval in seconds ||
|| **breakLength**
[`integer`](../../data-types.md) | Duration of breaks in seconds ||
|| **state**
[`object`](../../data-types.md) | Record state [(detailed description)](#state). Returned only if `select` is not passed ||
|| **isApproved**
[`boolean`](../../data-types.md) | Whether the record is approved ||
|#

#### Object state {#state}

#|
|| **Name**
`type` | **Description** ||
|| **status**
[`string`](../../data-types.md) | Record status. Possible values:
- `opened` — the interval is open
- `paused` — paused
- `closed` — the interval is closed
- `unknown` — the status is not defined ||
|| **recommendedCloseTime**
[`integer`](../../data-types.md) | Recommended time to close the interval. Always `null` in the response of this method ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION",
        "message": "Error validating request object filters.",
        "validation": [
            {
                "message": "Filter for required field \"userId\" is required.",
                "field": "filter.userId"
            }
        ]
    }
}
```

{% include notitle [error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Tool Disabled

Error Code: `TIMEMAN_TOOL_DISABLED`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Time management is disabled. | Enable the time tracking tool in the Bitrix24 settings ||
|#

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

HTTP Status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| — | Access denied | The user does not have permission to read this employee's records. Check the time tracking permissions ||
|#

Error Code: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`

HTTP Status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| — | Insufficient access permissions: required scope is missing. | Add the `timeman` scope to the webhook or app ||
|#

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `filter` | Field value must not be empty | Pass the `filter` parameter with a condition on `userId` ||
|| `filter.userId` | Required field "filter.userId" is missing | `0` was passed in `userId`. Provide the employee identifier ||
|#

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `filter.userId` | Filter for required field "userId" is required | Add the `["userId", ID]` condition with the `=` operator to `filter` ||
|#

#### Filter Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| — | Invalid filter "Multiple different values for filter.userId are not allowed." | Pass one employee identifier in the filter ||
|#

#### Pagination Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `limit`
`offset`
`page` | Unable to recognize pagination parameter `#PAGE#` | Provide numeric values. `limit` must not be equal to `0` ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./timeman-record-field-list.md)
- [{#T}](./timeman-record-field-get.md)
- [{#T}](./index.md)
