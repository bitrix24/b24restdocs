# Get Event Log Entry main.eventlog.get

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

The method `main.eventlog.get` returns an event log entry by its identifier.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../data-types.md) | Identifier of the log entry ||
|| **select**
[`array`](../data-types.md) | List of fields to return in the response.

Available fields:
- `id` — identifier of the log entry
- `timestampX` — date and time of the event
- `severity` — importance level of the event
- `auditTypeId` — type of event
- `moduleId` — module identifier
- `itemId` — object identifier
- `remoteAddr` — IP address
- `userAgent` — User-Agent of the request
- `requestUri` — request URI
- `siteId` — site identifier
- `userId` — user identifier
- `guestId` — guest identifier
- `description` — event description ||
|#

## Code Examples

{% include [Footnote about examples](../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/main.eventlog.get`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1250}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/main.eventlog.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1250,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/main.eventlog.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type EventLogItemResult = {
      item: {
        id: number
        timestampX: ISODate | null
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
    }

    try {
      const response = await $b24.actions.v3.call.make<EventLogItemResult>({
        method: 'main.eventlog.get',
        params: {
          id: 1250,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Event log item:', result.item.id, result.item.severity, result.item.auditTypeId)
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
      async function getEventLogItem() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'main.eventlog.get',
            params: {
              id: 1250,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Event log item:', result.item.id, result.item.severity, result.item.auditTypeId)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getEventLogItem)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.main.eventlog.get(
            bitrix_id=1250,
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
                'main.eventlog.get',
                [
                    'id' => 1250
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
        'main.eventlog.get',
        {
            id: 1250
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
        'main.eventlog.get',
        [
            'id' => 1250
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "main.eventlog.get", b24.Params{
    	"id": 1250,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("main.eventlog.get: %w", err)
    }

    // The method wraps the response in an object with the "item" key.
    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("no item key in the response")
    }

    var item struct {
    	ID          b24.ID `json:"id"`
    	TimestampX  string `json:"timestampX"`
    	Severity    string `json:"severity"`
    	AuditTypeID string `json:"auditTypeId"`
    	ModuleID    string `json:"moduleId"`
    	ItemID      b24.ID `json:"itemId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.TimestampX)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"id": 1250});
    let result: Value = client.call_json("main.eventlog.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "item": {
            "id": 1250,
            "timestampX": "2026-01-30T15:50:24+03:00",
            "severity": "SECURITY",
            "auditTypeId": "USER_AUTHORIZE",
            "moduleId": "main",
            "itemId": "1",
            "remoteAddr": "3.75.32.66",
            "userAgent": "Mozilla\/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit\/537.36 (KHTML, like Gecko) Chrome\/144.0.0.0 Safari\/537.36",
            "requestUri": "\/bitrix\/tools\/oauth\/bitrix24net.php?code=2da97c6900ddfdfd01b8d0b200000000000000eda156e035f598dcc2f2927de6c527dc\u0026state=s1.0.79b6f9ab2822c2482d1b15948602b656e8a1722ce4a4ff265297d59d\u0026domain=www.bitrix24.net\u0026user_lang=en\u0026analytics_session_id=pru9c9jdehq31u2v",
            "siteId": "s1",
            "userId": 1,
            "guestId": 0,
            "description": "{\u0022userId\u0022:1,\u0022requestId\u0022:\u00220fbda8a91117ccbb8e2205446c18cac9\\\u0022-\\\u00220\u0022,\u0022method\u0022:\u0022external\u0022,\u0022externalAuthId\u0022:\u0022Bitrix24Net\u0022,\u0022externalId\u0022:\u002228889266\u0022}"
        }
    },
    "time": {
        "start": 1769777553,
        "finish": 1769777553.749127,
        "duration": 0.7491269111633301,
        "processing": 0,
        "date_start": "2026-01-30T15:52:33+03:00",
        "date_finish": "2026-01-30T15:52:33+03:00",
        "operating_reset_at": 1769778153,
        "operating": 0
    }
}
```

### Returned Data

The fields from `id` to `description` describe a log entry object in `result.item`. The response contains only the fields listed in `select`.

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../data-types.md) | Object with response data ||
|| **item**
[`object`](../data-types.md) | Log entry object ||
|| **id**
[`integer`](../data-types.md) | Identifier of the log entry ||
|| **timestampX**
[`datetime`](../data-types.md#standart-types) | Date and time of the event ||
|| **severity**
[`string`](../data-types.md) | Importance level of the event ||
|| **auditTypeId**
[`string`](../data-types.md) | Type of event ||
|| **moduleId**
[`string`](../data-types.md) | Module identifier ||
|| **itemId**
[`string`](../data-types.md) | Object identifier ||
|| **remoteAddr**
[`string`](../data-types.md) | IP address ||
|| **userAgent**
[`string`](../data-types.md) | User-Agent of the request ||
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
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Entry with ID = `999999` not found"
    }
}
```

{% include notitle [error handling](../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `id` | Required field "id" is missing | Add `id` to the request body ||
|| `id` | This request requires data type "#TYPE#" in field "id" | Pass the numeric identifier of a log entry ||
|#

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Access denied | No permission to view the event log or missing scope `main` ||
|#

#### Data Not Found Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `id` | Entry with ID = `#ID#` not found | Specify `id` of an existing log entry ||
|#

#### Select Parameter Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `select` | Unknown field "#FIELD#" found in entity "EventLogDto" | Pass only the fields listed in the `select` parameter description ||
|#

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `select` | Unable to recognize select expression `#SELECT#` | Pass `select` as an array of strings, for example `["id","severity"]` ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./main-eventlog-list.md)
- [{#T}](./main-eventlog-tail.md)
- [{#T}](./index.md)
