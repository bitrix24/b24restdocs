# Get a List of Resource Types v 3.0 booking.resourcetype.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `booking.resourcetype.list` method returns a list of Online Booking resource types with filtering, search by name, sorting, and pagination.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../../data-types.md) | List of fields to return for each resource type, for example, `["id", "name", "code"]`. [Resource type fields](./booking-resourcetype-get-rest-v3.md#item).

By default, the method returns all fields ||
|| **filter**
[`array`](../../../data-types.md) | Filter conditions in the REST 3.0 format. [Parameter description](#filter) ||
|| **order**
[`object`](../../../data-types.md) | Sorting in the `{"field": "direction"}` format. [Parameter description](#order).

Default: ascending by `id` ||
|| **pagination**
[`object`](../../../data-types.md) | Pagination parameters. [Parameter description](#pagination).

If the parameter is not passed, the method returns the first 50 resource types ||
|| **count**
[`boolean`](../../../data-types.md) | Whether to return the total number of resource types in `total`.

Possible values:

- `true` — the response contains `total`
- `false` — the response does not contain `total`

Default: `true` ||
|| **searchQuery**
[`string`](../../../data-types.md) | Search string for the type name. The method treats the `%` and `_` characters as regular characters ||
|| **moduleId**
[`string`](../../../data-types.md) | Module the type belongs to. Online Booking types belong to the `booking` module. For a module that has no types, the method returns an empty list ||
|#

### The filter Parameter {#filter}

The filter is an array of conditions. The method combines the conditions of the array with AND logic. A condition is written in the `["field", "operator", value]` format, for example, `["code", "=", "room"]`.

You can filter by the `id`, `name`, and `code` fields. The `=`, `!=`, `>`, `>=`, `<`, `<=`, `in`, and `between` operators are described in the [REST 3.0 overview](../../../rest-v3.md#operators). There is no `like` operator: you cannot search by part of the name.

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

You can sort by the `id`, `name`, and `code` fields. If `order` does not contain `id`, the method adds ascending sorting by `id`. Sorting by another field causes a validation error.

### The pagination Parameter {#pagination}

#|
|| **Name**
`type` | **Description** ||
|| **limit**
[`integer`](../../../data-types.md) | Number of resource types per page. Zero causes an [error](#pagination-error).

Default: `50` ||
|| **page**
[`integer`](../../../data-types.md) | Page number, starting from `1`. The offset is calculated as `(page - 1) × limit` ||
|| **offset**
[`integer`](../../../data-types.md) | Number of resource types to skip from the beginning of the list. A negative value causes an error.

Default: `0` ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/booking.resourcetype.list`

{% endnote %}

The examples search for types whose name contains "W-test v3" and sort them by `id` in descending order.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"searchQuery":"W-test v3","select":["id","name","code"],"order":{"id":"DESC"},"pagination":{"limit":10}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.resourcetype.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"searchQuery":"W-test v3","select":["id","name","code"],"order":{"id":"DESC"},"pagination":{"limit":10},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.resourcetype.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      items: Array<{
        id: number
        name: string
        code: string
      }>
      total?: number
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.resourcetype.list',
        params: {
          searchQuery: 'W-test v3',
          select: ['id', 'name', 'code'],
          order: {
            id: 'DESC',
          },
          pagination: {
            limit: 10,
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
      async function callResourcetypeList() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.resourcetype.list',
            params: {
              searchQuery: 'W-test v3',
              select: ['id', 'name', 'code'],
              order: {
                id: 'DESC',
              },
              pagination: {
                limit: 10,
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

      document.addEventListener('DOMContentLoaded', callResourcetypeList)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.resourcetype.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "searchQuery": "W-test v3",
                "select": ["id", "name", "code"],
                "order": {
                    "id": "DESC",
                },
                "pagination": {
                    "limit": 10,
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
                'booking.resourcetype.list',
                [
                    'searchQuery' => 'W-test v3',
                    'select' => ['id', 'name', 'code'],
                    'order' => [
                        'id' => 'DESC',
                    ],
                    'pagination' => [
                        'limit' => 10,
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
        'booking.resourcetype.list',
        {
            searchQuery: 'W-test v3',
            select: ['id', 'name', 'code'],
            order: {
                id: 'DESC',
            },
            pagination: {
                limit: 10,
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
        'booking.resourcetype.list',
        [
            'searchQuery' => 'W-test v3',
            'select' => ['id', 'name', 'code'],
            'order' => [
                'id' => 'DESC',
            ],
            'pagination' => [
                'limit' => 10,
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
    res, err := client.Core().Call(ctx, "booking.resourcetype.list", b24.Params{
    	"searchQuery": "W-test v3",
    	"select":      []string{"id", "name", "code"},
    	"order":       b24.Params{
    		"id": "DESC",
    	},
    	"pagination":  b24.Params{
    		"limit": 10,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.resourcetype.list: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("the response has no items key")
    }

    var items []struct {
    	ID   int    `json:"id"`
    	Name string `json:"name"`
    	Code string `json:"code"`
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
        "searchQuery": "W-test v3",
        "select": ["id", "name", "code"],
        "order": {"id": "DESC"},
        "pagination": {"limit": 10}
    });
    let result: Value = client.call_json("booking.resourcetype.list", &params).await?;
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
                "id": 59,
                "name": "W-test v3 Room",
                "code": "w-test-v3-room"
            }
        ]
    },
    "time": {
        "start": 1797328405.34071,
        "finish": 1797328405.360878,
        "duration": 0.020168066024780273,
        "processing": 0.00662994384765625,
        "date_start": "2026-12-15T12:53:25+01:00",
        "date_finish": "2026-12-15T12:53:25+01:00",
        "operating_reset_at": 1797328980,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Object with response data ||
|| **result.items**
[`array`](../../../data-types.md) | Array of resource types. [Resource type fields](./booking-resourcetype-get-rest-v3.md#item) ||
|| **result.total**
[`integer`](../../../data-types.md) | Number of types that match the conditions, regardless of `pagination`. Not included in the response if `count: false` is passed ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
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
                "message": "DTO \"ResourceTypeDto\" in field \"senderCode\" requires attribute \"Sortable\" to perform this request.",
                "field": "senderCode"
            }
        ]
    }
}
```

{% include notitle [Error handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `senderCode` | DTO `ResourceTypeDto` in field `senderCode` requires attribute `Sortable` to perform this request | Sort only by the fields from the [order](#order) parameter description ||
|| `senderCode` | DTO `ResourceTypeDto` in field `senderCode` requires attribute `Filterable` to perform this request | Filter only by the fields from the [filter](#filter) parameter description ||
|| `count` | A boolean is required. | Pass `count` as `true` or `false` ||
|#

#### Filter Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Invalid filter `Operator "like" is not enabled for dto field "name".` | Remove the `like` operator. To search by name, use the `searchQuery` parameter ||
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
|| `-` | Unknown field `foo` found in entity `ResourceTypeDto` | Check the names in `select` against the [fields table](./booking-resourcetype-get-rest-v3.md#item) ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `booking.resourcetype.List` was not found | Write the method name in lowercase: `booking.resourcetype.list` ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./booking-resourcetype-get-rest-v3.md)
- [{#T}](./booking-resourcetype-add-rest-v3.md)
- [{#T}](./booking-resourcetype-field-list-rest-v3.md)
- [{#T}](./index.md)
