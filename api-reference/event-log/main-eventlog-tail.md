# Get New Log Entries main.eventlog.tail

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`main`](../scopes/permissions.md)
>
> Who can execute the method: administrator

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../rest-v3.md).

{% endnote %}

The method `main.eventlog.tail` returns new log entries that appeared after the specified `cursor` reference point, considering the filter.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../data-types.md) | List of fields to return in the response.

Available fields:
- `id` — log entry identifier
- `timestampX` — date and time of the event
- `severity` — importance level of the event
- `auditTypeId` — event type
- `moduleId` — module identifier
- `itemId` — object identifier
- `remoteAddr` — IP address
- `userAgent` — request User-Agent
- `requestUri` — request URI
- `siteId` — site identifier
- `userId` — user identifier
- `guestId` — guest identifier
- `description` — event description ||
|| **filter**
[`array`](../data-types.md) | Conditions for filtering records in the format: 
- `["field", "operator", value]`
- `["field", value]`, default operator `=`

Available fields are similar to those in `select`.
  
[More about filtering in REST 3.0](../rest-v3.md#filter) ||
|| **cursor**
[`object`](../data-types.md) | Reference point for retrieving new records: 

- `field` — sorting field, default `id`
- `order` — sorting direction `ASC` or `DESC`, default `ASC`
- `value` — starting value, default `0`
- `limit` — record limit, default `50`, maximum value `1000`
||
|#

### Polling Loop

The method returns not a stream but a single batch of records, and it does not return a cursor for the next batch in the response. To get the next batch, call the method again and pass the value of the `cursor.field` field from the last retrieved record to `cursor.value`.

1. Send the first request with `cursor.value` set to a known boundary: `0` for `ASC` or the maximum `id` for `DESC`
2. Take `result.items` from the response. If the array is empty, there are no new records yet — repeat the request with the same `cursor.value` later
3. If records arrived, take the value of the `cursor.field` field in the last record of `result.items` and pass it to `cursor.value` of the next request
4. Repeat steps 2–3. Records retrieved in previous batches do not come back: the method selects records strictly greater than `cursor.value` when `order = ASC` and strictly less when `order = DESC`

Loop limitations:

- `cursor.limit` — from `1` to `1000` records per request, `50` by default
- the field from `cursor.field` cannot be passed in `filter` at the same time, otherwise the method returns `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`
- `cursor.field` must support sorting (the `sortable` flag): `id`, `timestampX`, `auditTypeId`, `userId`, `guestId`. The full list with flags is returned by [main.eventlog.field.list](./main-eventlog-field-list.md)
- pass other selection conditions in `filter`; they are applied together with the cursor condition

## Code Examples

{% include [Footnote about examples](../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/main.eventlog.tail`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","timestampX","severity","auditTypeId","moduleId","itemId","userId","description"],"filter":[],"cursor":{"field":"id","value":446313,"order":"ASC"}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/main.eventlog.tail
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","timestampX","severity","auditTypeId","moduleId","itemId","userId","description"],"filter":[],"cursor":{"field":"id","value":446313,"order":"ASC"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/main.eventlog.tail
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type EventLogEntry = {
      id: number
      timestampX: ISODate
      severity: string
      auditTypeId: string
      moduleId: string
      itemId: string
      remoteAddr: string
      userAgent: string
      requestUri: string
      siteId: string
      userId: number
      guestId: number
      description: string
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type EventLogTailResult = {
      items: EventLogEntry[]
    }

    try {
      const response = await $b24.actions.v3.call.make<EventLogTailResult>({
        method: 'main.eventlog.tail',
        params: {
          select: [
            'id',
            'timestampX',
            'severity',
            'auditTypeId',
            'moduleId',
            'itemId',
            'userId',
            'description',
          ],
          filter: [],
          cursor: {
            field: 'id',
            value: 446313,
            order: 'ASC',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Received entries:', result.items.length, result.items[0]?.id)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function fetchEventLogTail() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'main.eventlog.tail',
            params: {
              select: [
                'id',
                'timestampX',
                'severity',
                'auditTypeId',
                'moduleId',
                'itemId',
                'userId',
                'description',
              ],
              filter: [],
              cursor: {
                field: 'id',
                value: 446313,
                order: 'ASC',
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
          console.info('Received entries:', result.items.length, result.items[0]?.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchEventLogTail)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    select = [
        "id",
        "timestampX",
        "severity",
        "auditTypeId",
        "moduleId",
        "itemId",
        "userId",
        "description",
    ]

    filter = []

    cursor = {
        "field": "id",
        "value": 446313,
        "order": "ASC",
    }

    try:
        bitrix_response = client.main.eventlog.tail(
            select=select,
            filter=filter,
            cursor=cursor,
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
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'main.eventlog.tail',
                [
                    'select' => [
                        'id',
                        'timestampX',
                        'severity',
                        'auditTypeId',
                        'moduleId',
                        'itemId',
                        'userId',
                        'description'
                    ],
                    'filter' => [],
                    'cursor' => [
                        'field' => 'id',
                        'value' => 446313,
                        'order' => 'ASC'
                    ]
                ],
                ApiVersion::v3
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
        'main.eventlog.tail',
        {
            select: [
                'id',
                'timestampX',
                'severity',
                'auditTypeId',
                'moduleId',
                'itemId',
                'userId',
                'description'
            ],
            filter: [],
            cursor: {
                field: 'id',
                value: 446313,
                order: 'ASC'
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
        'main.eventlog.tail',
        [
            'select' => [
                'id',
                'timestampX',
                'severity',
                'auditTypeId',
                'moduleId',
                'itemId',
                'userId',
                'description'
            ],
            'filter' => [],
            'cursor' => [
                'field' => 'id',
                'value' => 446313,
                'order' => 'ASC'
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "main.eventlog.tail", b24.Params{
    	"select": []string{"id", "timestampX", "severity", "auditTypeId", "moduleId", "itemId", "userId", "description"},
    	"filter": []any{},
    	"cursor": b24.Params{
    		"field": "id",
    		"value": 446313,
    		"order": "ASC",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("main.eventlog.tail: %w", err)
    }

    // The method wraps the response in an object with the "items" key.
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("no items key in the response")
    }

    var items []struct {
    	ID          b24.ID `json:"id"`
    	TimestampX  string `json:"timestampX"`
    	Severity    string `json:"severity"`
    	AuditTypeID string `json:"auditTypeId"`
    	ModuleID    string `json:"moduleId"`
    	ItemID      b24.ID `json:"itemId"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "select": [
            "id",
            "timestampX",
            "severity",
            "auditTypeId",
            "moduleId",
            "itemId",
            "userId",
            "description"
        ],
        "filter": [],
        "cursor": {"field": "id", "value": 446313, "order": "ASC"}
    });
    let result: Value = client.call_json("main.eventlog.tail", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 446315,
                "timestampX": "2026-01-30T14:05:38+02:00",
                "severity": "SECURITY",
                "auditTypeId": "USER_AUTHORIZE",
                "moduleId": "main",
                "itemId": "1463",
                "userId": 1463,
                "description": "{\"userId\":1463,\"applicationId\":\"mobile\",\"applicationPasswordId\":977,\"requestId\":\"1649cc2c8540e12c1f3aeb1e670c13f8-0\",\"method\":\"appPassword\"}"
            },
            {
                "id": 446325,
                "timestampX": "2026-01-30T15:03:02+02:00",
                "severity": "SECURITY",
                "auditTypeId": "USER_AUTHORIZE",
                "moduleId": "rest",
                "itemId": "971",
                "userId": 971,
                "description": "{\"userId\":971,\"method\":\"rest\",\"applicationType\":\"apauth\",\"applicationId\":383,\"timePeriod\":\"2026-01-30 15\"}"
            }
        ]
    },
    "time": {
        "start": 1769774582,
        "finish": 1769774583.014603,
        "duration": 1.0146028995513916,
        "processing": 0,
        "date_start": "2026-01-30T15:03:02+02:00",
        "date_finish": "2026-01-30T15:03:03+02:00",
        "operating_reset_at": 1769775183,
        "operating": 0
    }
}
```

### Returned Data

Records in `items` contain the same fields as the records of the [main.eventlog.list](./main-eventlog-list.md) method.

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../data-types.md) | Object with response data ||
|| **items**
[`array`](../data-types.md) | Array of log entry objects ||
|| **items[]**
[`object`](../data-types.md) | Log entry object ||
|| **id**
[`integer`](../data-types.md) | Log entry identifier ||
|| **timestampX**
[`datetime`](../data-types.md#standart-types) | Date and time of the event ||
|| **severity**
[`string`](../data-types.md) | Importance level of the event ||
|| **auditTypeId**
[`string`](../data-types.md) | Event type ||
|| **moduleId**
[`string`](../data-types.md) | Module identifier ||
|| **itemId**
[`string`](../data-types.md) | Object identifier ||
|| **remoteAddr**
[`string`](../data-types.md) | IP address ||
|| **userAgent**
[`string`](../data-types.md) | Request User-Agent ||
|| **requestUri**
[`string`](../data-types.md) | Request URI ||
|| **siteId**
[`string`](../data-types.md) | Site identifier ||
|| **userId**
[`integer`](../data-types.md) | User identifier ||
|| **guestId**
[`integer`](../data-types.md) | Guest identifier ||
|| **description**
[`string`](../data-types.md) | Event description ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION",
        "message": "Unable to recognize filter expression `Cursor field id cannot be used at filter.`"
    }
}
```

{% include notitle [error handling](../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Access denied | No permission to view the event log or missing scope `main` ||
|#

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `filter` | This request requires the "Filterable" attribute in field "#FIELD#" of the "EventLogDto" DTO | Filter only by fields with the `filterable` flag ||
|| `cursor.field` | This request requires the "Sortable" attribute in field "#FIELD#" of the "EventLogDto" DTO | Use only fields with the `sortable` flag for `cursor.field` ||
|#

#### Select and Filter Parameter Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `select` | Unknown field "#FIELD#" found in entity "EventLogDto" | Pass only the fields listed in the `select` parameter description ||
|| `filter` | Unknown field "#FIELD#" found in entity "EventLogDto" | Remove the field that does not exist in a log entry from `filter` ||
|#

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `select` | Unable to recognize select expression `#SELECT#` | Pass `select` as an array of strings, for example `["id","timestampX"]` ||
|#

#### Filtering Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `filter` | Unable to recognize filter expression `#FILTER#` | Pass conditions in the `["field", "operator", value]` format and remove the field specified in `cursor.field` from `filter` ||
|#

#### Pagination Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `cursor.limit` | Unable to recognize pagination parameter `#PAGE#` | Provide a numeric `limit` greater than `0` ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./main-eventlog-list.md)
- [{#T}](./main-eventlog-get.md)
- [{#T}](./index.md)
