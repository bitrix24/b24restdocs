# Get a List of Follow-up Calls call.followup.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`call`](../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note info "" %}

The method belongs to REST 3.0. Details regarding call specifics and the response format of the new API version are described in the [REST 3.0 Overview](../../rest-v3.md).

{% endnote %}

The `call.followup.list` method returns a list of follow-up calls for the specified period. A Follow-up is the AI-generated summary of a call, such as the meeting topic and the action items that came out of it. The list includes Bitrix24 calls and [Bitrix24 Sync](./index.md#sync) calls. You can tell them apart by the `source` field if you pass it in `select`, or by `callId`: for Sync calls it equals `10000000000` plus the identifier of the detailed analysis page.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **filter***
[`object`](../../data-types.md) | Selection criteria [(detailed description)](#filter) ||
|| **select**
[`array`](../../data-types.md) | Fields to be returned in the list items.

Without `select` or with an empty array, the method returns only `callId`, `callType`, `initiatorId`, `startDate`, `endDate`, `durationSeconds`. The `source` field is returned only if you specify it in `select`.

You can pass a root Follow-up field, an AI block, or a nested path in dot notation, for example `overview.topic`. All fields and paths are listed in the article [Call Follow-up Fields](./fields.md#select-paths).

The full `transcription`, `overview`, and `insights` blocks and the `transcription.segments` path are heavy: if they are present in `select`, the server reduces the passed `pagination.limit` to `20`. Other dot-notation paths, for example `overview.topic`, do not reduce the limit ||
|| **order**
[`object`](../../data-types.md) | Sorting parameters [(detailed description)](#order).

Default: `{ "startDate": "desc" }` ||
|| **pagination**
[`object`](../../data-types.md) | Cursor pagination parameters [(detailed description)](#pagination) ||
|| **mentionFormat**
[`string`](../../data-types.md) | Format of user mentions in text AI fields.

Possible values:

- `bb` — BBCode format
- `html` — HTML format
- `none` — plain text without mention markup

Default: `bb` ||
|#

### Parameter filter {#filter}

#|
|| **Name**
`type` | **Description** ||
|| **startDate***
[`object`](../../data-types.md) | Call start period [(detailed description)](#startdate) ||
|| **participantId**
[`integer`](../../data-types.md) | Employee identifier. With this parameter, an administrator receives the Follow-ups of the specified employee's calls and of Sync meetings where the employee spoke or is a member of the meeting chat. Without the parameter, an administrator receives all Follow-ups for the specified period. For a regular user, the filter always equals their own identifier: they receive only their own Follow-ups ||
|| **chatId**
[`integer`](../../data-types.md) | Call chat identifier. The method returns Follow-ups only for calls and Sync meetings from this chat.

Pass the value as a number: the string `"123"` returns a validation error. If you pass `0` or a negative number, the method returns an empty list.

The filter works together with `startDate` and `participantId` ||
|#

#### Parameter filter.startDate {#startdate}

#|
|| **Name**
`type` | **Description** ||
|| **from***
[`string`](../../data-types.md) | Period start in ISO 8601 format. For example: `2026-01-01T00:00:00Z` ||
|| **to***
[`string`](../../data-types.md) | Period end in ISO 8601 format. The value must be greater than or equal to `from` ||
|#

### Parameter order {#order}

#|
|| **Name**
`type` | **Description** ||
|| **startDate**
[`string`](../../data-types.md) | Sort direction by call start date.

Possible values:

- `asc` — ascending
- `desc` — descending

Default: `desc` ||
|#

### Parameter pagination {#pagination}

#|
|| **Name**
`type` | **Description** ||
|| **limit**
[`integer`](../../data-types.md) | Page size.

If the parameter is not passed — `50`. If it is passed, the maximum is `200`, or `20` with heavy AI fields in `select`. If you pass a larger value, the server applies the maximum ||
|| **afterCursor**
[`object`](../../data-types.md) | Next page cursor. Pass the `afterCursor` object from the previous response as is, without changes [(detailed description)](#aftercursor) ||
|#

#### Parameter pagination.afterCursor {#aftercursor}

To retrieve all pages:

1. Send the first request without `pagination.afterCursor`
2. If `hasMore` in the response equals `true`, copy the `afterCursor` object from the response into the `pagination.afterCursor` of the next request
3. Repeat requests until `hasMore` equals `false`

A page may be shorter than `limit` or empty even if `hasMore` is `true`: the method builds it from Bitrix24 calls and Sync calls. Do not stop at such a page.

#|
|| **Name**
`type` | **Description** ||
|| **startDate***
[`string`](../../data-types.md) | Start date of the last item of the previous page ||
|| **id***
[`integer`](../../data-types.md) | Identifier of the last item of the previous page ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

Calling the new API differs by adding the `/api/` parameter to the request:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/call.followup.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":{"startDate":{"from":"2026-01-01T00:00:00Z","to":"2026-01-31T23:59:59Z"}},"select":["callId","startDate","participants","overview.topic","overview.actionItems"],"order":{"startDate":"desc"},"pagination":{"limit":20},"mentionFormat":"html"}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/call.followup.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":{"startDate":{"from":"2026-01-01T00:00:00Z","to":"2026-01-31T23:59:59Z"}},"select":["callId","startDate","participants","overview.topic","overview.actionItems"],"order":{"startDate":"desc"},"pagination":{"limit":20},"mentionFormat":"html","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/call.followup.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type FollowUpListResult = {
      items: Array<{
        callId: number
        startDate: string
        participants?: unknown[]
        overview?: { topic?: string, actionItems?: unknown[] }
      }>
      hasMore: boolean
      afterCursor: { startDate: string, id: number } | null
    }

    try {
      const response = await $b24.actions.v3.call.make<FollowUpListResult>({
        method: 'call.followup.list',
        params: {
          filter: {
            startDate: {
              from: '2026-01-01T00:00:00Z',
              to: '2026-01-31T23:59:59Z',
            },
          },
          select: ['callId', 'startDate', 'participants', 'overview.topic', 'overview.actionItems'],
          order: { startDate: 'desc' },
          pagination: { limit: 20 },
          mentionFormat: 'html',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.items, result.afterCursor)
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
      async function getFollowUpList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'call.followup.list',
            params: {
              filter: {
                startDate: {
                  from: '2026-01-01T00:00:00Z',
                  to: '2026-01-31T23:59:59Z',
                },
              },
              select: ['callId', 'startDate', 'participants', 'overview.topic', 'overview.actionItems'],
              order: { startDate: 'desc' },
              pagination: { limit: 20 },
              mentionFormat: 'html',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Follow-ups found:', result.items.length, result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getFollowUpList)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "call.followup.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "filter": {
                    "startDate": {
                        "from": "2026-01-01T00:00:00Z",
                        "to": "2026-01-31T23:59:59Z",
                    },
                },
                "select": [
                    "callId",
                    "startDate",
                    "participants",
                    "overview.topic",
                    "overview.actionItems",
                ],
                "order": {
                    "startDate": "desc",
                },
                "pagination": {
                    "limit": 20,
                },
                "mentionFormat": "html",
            },
            prefer_version=3,
        )
        result = response["result"]
        print(result)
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

    ```php
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'call.followup.list',
                [
                    'filter' => [
                        'startDate' => [
                            'from' => '2026-01-01T00:00:00Z',
                            'to' => '2026-01-31T23:59:59Z',
                        ],
                    ],
                    'select' => ['callId', 'startDate', 'participants', 'overview.topic', 'overview.actionItems'],
                    'order' => ['startDate' => 'desc'],
                    'pagination' => ['limit' => 20],
                    'mentionFormat' => 'html',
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
        'call.followup.list',
        {
            filter: {
                startDate: {
                    from: '2026-01-01T00:00:00Z',
                    to: '2026-01-31T23:59:59Z'
                }
            },
            select: ['callId', 'startDate', 'participants', 'overview.topic', 'overview.actionItems'],
            order: { startDate: 'desc' },
            pagination: { limit: 20 },
            mentionFormat: 'html'
        },
        function(result) {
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
        'call.followup.list',
        [
            'filter' => [
                'startDate' => [
                    'from' => '2026-01-01T00:00:00Z',
                    'to' => '2026-01-31T23:59:59Z',
                ],
            ],
            'select' => ['callId', 'startDate', 'participants', 'overview.topic', 'overview.actionItems'],
            'order' => ['startDate' => 'desc'],
            'pagination' => ['limit' => 20],
            'mentionFormat' => 'html',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "call.followup.list", b24.Params{
    	"filter": b24.Params{
    		"startDate": b24.Params{
    			"from": "2026-01-01T00:00:00Z",
    			"to":   "2026-01-31T23:59:59Z",
    		},
    	},
    	"select": []string{"callId", "startDate", "participants", "overview.topic", "overview.actionItems"},
    	"order": b24.Params{
    		"startDate": "desc",
    	},
    	"pagination": b24.Params{
    		"limit": 20,
    	},
    	"mentionFormat": "html",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("call.followup.list: %w", err)
    }

    var item struct {
    	HasMore bool `json:"hasMore"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.HasMore)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "filter": {
            "startDate": {
                "from": "2026-01-01T00:00:00Z",
                "to": "2026-01-31T23:59:59Z"
            }
        },
        "select": [
            "callId",
            "startDate",
            "participants",
            "overview.topic",
            "overview.actionItems"
        ],
        "order": {"startDate": "desc"},
        "pagination": {"limit": 20},
        "mentionFormat": "html"
    });
    let result: Value = client.call_json("call.followup.list", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "items": [
            {
                "callId": 12345,
                "startDate": "2026-01-15T10:00:00+00:00",
                "participants": [
                    { "userId": 7, "name": "Klaus Weber", "avatar": "https://...", "talkedSeconds": 600 },
                    { "userId": 42, "name": "Maria Schmidt", "talkedSeconds": 1200 }
                ],
                "overview": {
                    "topic": "Sprint planning",
                    "actionItems": [
                        { "actionItem": "Deploy MVP by Friday", "quote": "...", "quoteAuthorId": 7, "quoteAuthorName": "Klaus Weber", "quoteStart": "00:12:41" }
                    ]
                }
            }
        ],
        "hasMore": true,
        "afterCursor": { "startDate": "2026-01-12T14:30:00.000000+00:00", "id": 12330 }
    },
    "time": {
        "start": 1784017027,
        "finish": 1784017027.356922,
        "duration": 0.356921911239624,
        "processing": 0,
        "date_start": "2026-07-14T09:17:07+01:00",
        "date_finish": "2026-07-14T09:17:07+01:00",
        "operating_reset_at": 1784017627,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object with response data ||
|| **items**
[`array`](../../data-types.md) | Array of Follow-up objects. The composition of fields depends on `select`.

If no matching Follow-ups are found, an empty array `[]` will be returned ||
|| **hasMore**
[`boolean`](../../data-types.md) | Presence indicator for the next page ||
|| **afterCursor**
[`object`](../../data-types.md) | Cursor to retrieve the next page.

If there is no next page, `null` is returned ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "invalid_date_range",
        "message": "Incorrect date range: both from and to are required"
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Insufficient permissions: required scope is missing | Check that the application or webhook has the scope `call` ||
|#

#### Filter Errors

Error Code: `invalid_date_range`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `filter.startDate` | Incorrect date range | Pass `from` and `to` in ISO 8601 format. The value of `from` must be less than or equal to `to` ||
|#

#### Errors in the `select` Parameter

Error Code: `invalid_select_field`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `select` | Invalid field in `select` | Pass a field from the list of available values `select` ||
|#

#### Sorting Errors

Error Code: `invalid_order`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `order` | Incorrect parameter `order` | Pass `{ "startDate": "asc" }` or `{ "startDate": "desc" }` ||
|#

#### Pagination Errors

Error Code: `invalid_pagination`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `pagination` | Incorrect parameter `pagination` | Pass a positive integer `limit` and the cursor from the previous response ||
|#

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `filter.participantId` | An invalid participant identifier type was passed | Pass `filter.participantId` as an integer ||
|| `filter.chatId` | An invalid chat identifier type was passed | Pass `filter.chatId` as an integer ||
|| `mentionFormat` | A value not from the list of allowed formats was passed | Provide `bb`, `html`, or `none` ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./call-followup-get.md)
- [{#T}](./fields.md)
- [{#T}](./call-followup-field-list.md)
- [{#T}](./call-followup-field-get.md)
- [{#T}](./index.md)

<!-- Generated by skill-1-gen-docs from source: api-reference/telephony/doc.md, C:\Users\g.m.tagirova\original-bitrix\modules\call\lib\Controller\FollowUp.php -->
<!-- Generated: 2026-07-14 -->
<!-- Requires verification: no -->
