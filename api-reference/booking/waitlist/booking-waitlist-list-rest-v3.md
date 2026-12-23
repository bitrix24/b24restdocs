# Get a List of Waitlist Entries v 3.0 booking.waitlist.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The `booking.waitlist.list` method returns waitlist entries with selection by creation time and pagination.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../data-types.md) | List of fields to return for each entry, for example, `["id", "note"]`. [Entry fields](./booking-waitlist-get-rest-v3.md#item).

By default, the method returns all fields ||
|| **filter**
[`array`](../../data-types.md) | Filter conditions in the REST 3.0 format. [Parameter description](#filter) ||
|| **order**
[`object`](../../data-types.md) | Sorting in the `{"field": "direction"}` format. [Parameter description](#order).

Default: ascending by `id` ||
|| **pagination**
[`object`](../../data-types.md) | Pagination parameters. [Parameter description](#pagination).

If the parameter is not passed, the method returns the first 50 entries ||
|| **count**
[`boolean`](../../data-types.md) | Whether to return the total number of entries in `total`.

Possible values:

- `true` — the response contains `total`
- `false` — the response does not contain `total`

Default: `true` ||
|| **createdFrom**
[`datetime`](../../data-types.md) | Entries created at this moment or later. ISO 8601 format with an offset, for example, `2026-12-15T00:00:00+01:00` ||
|| **createdTo**
[`datetime`](../../data-types.md) | Entries created before this moment. ISO 8601 format with an offset ||
|#

### The filter Parameter {#filter}

The filter is an array of conditions. The method combines the conditions of the array with AND logic. A condition is written in the `["field", "operator", value]` format, for example, `["id", "=", 597]`.

You can filter only by the `id` field. The `=`, `!=`, `>`, `>=`, `<`, `<=`, `in`, and `between` operators are described in the [REST 3.0 overview](../../rest-v3.md#operators). There is no `like` operator.

To combine conditions with OR logic, pass a group — an object with the `type` key set to `filter`, the `logic` key set to `or`, and the `conditions` key set to an array of conditions:

```json
{
    "filter": [
        {
            "type": "filter",
            "logic": "or",
            "conditions": [
                ["id", "=", 1],
                ["id", "=", 5]
            ]
        }
    ]
}
```

### The order Parameter {#order}

An object where the key is a field name and the value is the sort direction:

- `ASC` — ascending
- `DESC` — descending

You can sort only by the `id` field. If `order` does not contain `id`, the method adds ascending sorting by `id`. Sorting by another field causes a validation error.

### The pagination Parameter {#pagination}

#|
|| **Name**
`type` | **Description** ||
|| **limit**
[`integer`](../../data-types.md) | Number of entries per page. Zero causes an [error](#pagination-error).

Default: `50` ||
|| **page**
[`integer`](../../data-types.md) | Page number, starting from `1`. The offset is calculated as `(page - 1) × limit` ||
|| **offset**
[`integer`](../../data-types.md) | The number of records to skip from the beginning of the list. A negative value causes an error.

Default: `0` ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/booking.waitlist.list`

{% endnote %}

The examples retrieve the entries created on December 15, 2026, or later, in descending order of `id`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"createdFrom":"2026-12-15T00:00:00+01:00","select":["id","note"],"order":{"id":"DESC"}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.waitlist.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"createdFrom":"2026-12-15T00:00:00+01:00","select":["id","note"],"order":{"id":"DESC"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.waitlist.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      items: Array<{
        id: number
        note: string
      }>
      total?: number
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.waitlist.list',
        params: {
          createdFrom: '2026-12-15T00:00:00+01:00',
          select: ['id', 'note'],
          order: {
            id: 'DESC',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const { items, total } = response.getData()!.result
        console.info(items, total)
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
      async function callWaitlistList() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.waitlist.list',
            params: {
              createdFrom: '2026-12-15T00:00:00+01:00',
              select: ['id', 'note'],
              order: {
                id: 'DESC',
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const { items, total } = response.getData().result
          console.info(items, total)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', callWaitlistList)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.waitlist.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "createdFrom": "2026-12-15T00:00:00+01:00",
                "select": ["id", "note"],
                "order": {
                    "id": "DESC",
                },
            },
            prefer_version=3,
        )
        print(response["result"]["items"])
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
                'booking.waitlist.list',
                [
                    'createdFrom' => '2026-12-15T00:00:00+01:00',
                    'select' => ['id', 'note'],
                    'order' => [
                        'id' => 'DESC',
                    ],
                ],
                ApiVersion::v3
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via cURL or fetch.

    ```js
    BX24.callMethod(
        'booking.waitlist.list',
        {
            createdFrom: '2026-12-15T00:00:00+01:00',
            select: ['id', 'note'],
            order: {
                id: 'DESC',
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'booking.waitlist.list',
        [
            'createdFrom' => '2026-12-15T00:00:00+01:00',
            'select' => ['id', 'note'],
            'order' => [
                'id' => 'DESC',
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "booking.waitlist.list", b24.Params{
    	"createdFrom": "2026-12-15T00:00:00+01:00",
    	"select":      []string{"id", "note"},
    	"order":       b24.Params{
    		"id": "DESC",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.waitlist.list: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("the response has no items key")
    }

    var items []struct {
    	ID   int    `json:"id"`
    	Note string `json:"note"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Printf("%+v\n", it)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "createdFrom": "2026-12-15T00:00:00+01:00",
        "select": ["id", "note"],
        "order": {"id": "DESC"}
    });
    let result: Value = client.call_json("booking.waitlist.list", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "total": 1,
        "items": [
            {
                "id": 597,
                "note": "W-test v3 Call back after 15:00"
            }
        ]
    },
    "time": {
        "start": 1797328592.535235,
        "finish": 1797328592.556029,
        "duration": 0.020794153213500977,
        "processing": 0.006952047348022461,
        "date_start": "2026-12-15T12:56:32+01:00",
        "date_finish": "2026-12-15T12:56:32+01:00",
        "operating_reset_at": 1797329160,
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
|| **result.items**
[`array`](../../data-types.md) | Array of entries. [Entry fields](./booking-waitlist-get-rest-v3.md#item) ||
|| **result.total**
[`integer`](../../data-types.md) | Number of entries that match the conditions, regardless of `pagination`. Not included in the response if `count: false` is passed ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating request object.",
        "validation": [
            {
                "message": "DTO \"WaitListDto\" in field \"note\" requires attribute \"Filterable\" to perform this request.",
                "field": "note"
            }
        ]
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `note` | DTO `WaitListDto` in field `note` requires attribute `Sortable` to perform this request | Sort only by the fields from the [order](#order) parameter description ||
|| `note` | DTO `WaitListDto` in field `note` requires attribute `Filterable` to perform this request | Filter only by the fields from the [filter](#filter) parameter description ||
|| `count` | A boolean is required. | Pass `count` as `true` or `false` ||
|| `createdFrom` | An ISO 8601 moment with an offset is required. | Pass the time with an offset, for example, `2026-12-15T00:00:00+01:00` ||
|#

#### Pagination Error {#pagination-error}

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Incorrect `pagination` parameter value: `{"limit":0}` | Pass `limit` greater than zero and a non-negative `offset` ||
|#

#### Unknown Field Error {#unknown-field}

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown field `foo` found in entity `WaitListDto` | Pass only `id` and `note` in `select` ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `booking.waitlist.List` was not found | Write the method name in lowercase: `booking.waitlist.list` ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./booking-waitlist-get-rest-v3.md)
- [{#T}](./booking-waitlist-add-rest-v3.md)
- [{#T}](./booking-waitlist-field-list-rest-v3.md)
- [{#T}](./index.md)
