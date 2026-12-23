# Get a List of Bookings v 3.0 booking.booking.list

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

The `booking.booking.list` method returns a list of online bookings. You can select bookings by resources, time, clients, a linked deal, and booking fields.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../data-types.md) | List of fields to return for each booking, for example, `["id", "name", "dateFrom"]`. [Booking fields](./booking-booking-get-rest-v3.md#item).

By default, the method returns all fields ||
|| **filter**
[`array`](../../data-types.md) | Filter conditions in the REST 3.0 format. [Parameter description](#filter) ||
|| **order**
[`object`](../../data-types.md) | Sorting in the `{"field": "direction"}` format. [Parameter description](#order).

Default: ascending by `id` ||
|| **pagination**
[`object`](../../data-types.md) | Pagination parameters. [Parameter description](#pagination).

If the parameter is not passed, the method returns the first 50 bookings ||
|| **count**
[`boolean`](../../data-types.md) | Whether to return the total number of bookings in `total`.

Possible values:

- `true` — the response contains `total`
- `false` — the response does not contain `total`

Default: `true` ||
|| **resourceIds**
[`array`](../../data-types.md) | Resource identifiers. The method returns bookings of at least one of them. An empty array does not restrict the selection. You can retrieve resource identifiers with the [booking.resource.list](../resource/booking-resource-list-rest-v3.md) method ||
|| **withinFrom**
[`datetime`](../../data-types.md) | Start of the interval in the ISO 8601 format with an offset. Without `withinTo`, the method returns bookings that start at or after this moment. With `withinTo`, it returns bookings that overlap the interval ||
|| **withinTo**
[`datetime`](../../data-types.md) | End of the interval in the ISO 8601 format with an offset. Passed together with `withinFrom` ||
|| **createdFrom**
[`datetime`](../../data-types.md) | Bookings created at this moment or later. ISO 8601 format with an offset ||
|| **createdTo**
[`datetime`](../../data-types.md) | Bookings created before this moment. ISO 8601 format with an offset ||
|| **updatedFrom**
[`datetime`](../../data-types.md) | Bookings modified at this moment or later. ISO 8601 format with an offset ||
|| **updatedTo**
[`datetime`](../../data-types.md) | Bookings modified before this moment. ISO 8601 format with an offset ||
|| **clients**
[`array`](../../data-types.md) | Clients in the `[{"id": 5049, "type": {"module": "crm", "code": "CONTACT"}}]` format. The method combines clients of the same type with OR logic and clients of different types with AND logic. An empty array does not restrict the selection ||
|| **externalData**
[`object`](../../data-types.md) | Related object in the `{"moduleId": "crm", "entityTypeId": "DEAL", "value": "10207"}` format. The method returns bookings linked to it. For a deal, you need permission to read it ||
|#

### The filter Parameter {#filter}

The filter is an array of conditions. The method combines the conditions of the array with AND logic. A condition is written in the `["field", "operator", value]` format, for example, `["dateFrom", ">=", "2027-01-13T00:00:00+01:00"]`.

You can filter by the `id`, `name`, `visitStatus`, `isConfirmed`, `source`, `createdBy`, `dateFrom`, and `dateTo` fields. The `=`, `!=`, `>`, `>=`, `<`, `<=`, `in`, and `between` operators are described in the [REST 3.0 overview](../../rest-v3.md#operators). There is no `like` operator: you cannot search by part of the name. Pass date values in the ISO 8601 format with an offset.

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

You can sort by the `id`, `dateFrom`, and `dateTo` fields. If `order` does not contain `id`, the method adds ascending sorting by `id`. Sorting by another field causes a validation error.

### The pagination Parameter {#pagination}

#|
|| **Name**
`type` | **Description** ||
|| **limit**
[`integer`](../../data-types.md) | Number of bookings per page. Zero causes an [error](#pagination-error).

Default: `50` ||
|| **page**
[`integer`](../../data-types.md) | Page number, starting from `1`. The offset is calculated as `(page - 1) × limit` ||
|| **offset**
[`integer`](../../data-types.md) | Number of bookings to skip from the beginning of the list. A negative value causes an error.

Default: `0` ||
|#

The method combines the additional parameters `resourceIds`, `withinFrom`, `createdFrom`, `clients`, and others with `filter` using AND logic.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/booking.booking.list`

{% endnote %}

The examples retrieve the bookings of resource `99` that overlap January 13, 2027, and sort them by start time.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"resourceIds":[99],"withinFrom":"2027-01-13T00:00:00+01:00","withinTo":"2027-01-14T00:00:00+01:00","select":["id","name","dateFrom","dateTo","isConfirmed"],"order":{"dateFrom":"ASC"},"pagination":{"limit":20}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.booking.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"resourceIds":[99],"withinFrom":"2027-01-13T00:00:00+01:00","withinTo":"2027-01-14T00:00:00+01:00","select":["id","name","dateFrom","dateTo","isConfirmed"],"order":{"dateFrom":"ASC"},"pagination":{"limit":20},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.booking.list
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
        isConfirmed: boolean
        dateFrom: string
        dateTo: string
      }>
      total?: number
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.booking.list',
        params: {
          resourceIds: [99],
          withinFrom: '2027-01-13T00:00:00+01:00',
          withinTo: '2027-01-14T00:00:00+01:00',
          select: ['id', 'name', 'dateFrom', 'dateTo', 'isConfirmed'],
          order: {
            dateFrom: 'ASC',
          },
          pagination: {
            limit: 20,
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
      async function callBookingList() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.booking.list',
            params: {
              resourceIds: [99],
              withinFrom: '2027-01-13T00:00:00+01:00',
              withinTo: '2027-01-14T00:00:00+01:00',
              select: ['id', 'name', 'dateFrom', 'dateTo', 'isConfirmed'],
              order: {
                dateFrom: 'ASC',
              },
              pagination: {
                limit: 20,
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

      document.addEventListener('DOMContentLoaded', callBookingList)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.booking.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "resourceIds": [99],
                "withinFrom": "2027-01-13T00:00:00+01:00",
                "withinTo": "2027-01-14T00:00:00+01:00",
                "select": ["id", "name", "dateFrom", "dateTo", "isConfirmed"],
                "order": {
                    "dateFrom": "ASC",
                },
                "pagination": {
                    "limit": 20,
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
                'booking.booking.list',
                [
                    'resourceIds' => [99],
                    'withinFrom' => '2027-01-13T00:00:00+01:00',
                    'withinTo' => '2027-01-14T00:00:00+01:00',
                    'select' => ['id', 'name', 'dateFrom', 'dateTo', 'isConfirmed'],
                    'order' => [
                        'dateFrom' => 'ASC',
                    ],
                    'pagination' => [
                        'limit' => 20,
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
        'booking.booking.list',
        {
            resourceIds: [99],
            withinFrom: '2027-01-13T00:00:00+01:00',
            withinTo: '2027-01-14T00:00:00+01:00',
            select: ['id', 'name', 'dateFrom', 'dateTo', 'isConfirmed'],
            order: {
                dateFrom: 'ASC',
            },
            pagination: {
                limit: 20,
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
        'booking.booking.list',
        [
            'resourceIds' => [99],
            'withinFrom' => '2027-01-13T00:00:00+01:00',
            'withinTo' => '2027-01-14T00:00:00+01:00',
            'select' => ['id', 'name', 'dateFrom', 'dateTo', 'isConfirmed'],
            'order' => [
                'dateFrom' => 'ASC',
            ],
            'pagination' => [
                'limit' => 20,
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
    res, err := client.Core().Call(ctx, "booking.booking.list", b24.Params{
    	"resourceIds": []int{99},
    	"withinFrom":  "2027-01-13T00:00:00+01:00",
    	"withinTo":    "2027-01-14T00:00:00+01:00",
    	"select":      []string{"id", "name", "dateFrom", "dateTo", "isConfirmed"},
    	"order":       b24.Params{
    		"dateFrom": "ASC",
    	},
    	"pagination":  b24.Params{
    		"limit": 20,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.booking.list: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("the response has no items key")
    }

    var items []struct {
    	ID          int    `json:"id"`
    	Name        string `json:"name"`
    	IsConfirmed bool   `json:"isConfirmed"`
    	DateFrom    string `json:"dateFrom"`
    	DateTo      string `json:"dateTo"`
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
        "resourceIds": [99],
        "withinFrom": "2027-01-13T00:00:00+01:00",
        "withinTo": "2027-01-14T00:00:00+01:00",
        "select": ["id", "name", "dateFrom", "dateTo", "isConfirmed"],
        "order": {"dateFrom": "ASC"},
        "pagination": {"limit": 20}
    });
    let result: Value = client.call_json("booking.booking.list", &params).await?;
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
                "id": 105,
                "name": "W-test v3 Consultation",
                "isConfirmed": false,
                "dateFrom": "2027-01-13T10:00:00+01:00",
                "dateTo": "2027-01-13T11:00:00+01:00"
            }
        ]
    },
    "time": {
        "start": 1797328528.462567,
        "finish": 1797328528.487789,
        "duration": 0.025221824645996094,
        "processing": 0.010570049285888672,
        "date_start": "2026-12-15T12:55:28+01:00",
        "date_finish": "2026-12-15T12:55:28+01:00",
        "operating_reset_at": 1797329100,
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
[`array`](../../data-types.md) | Array of bookings. [Booking fields](./booking-booking-get-rest-v3.md#item) ||
|| **result.total**
[`integer`](../../data-types.md) | Number of bookings that match the conditions, regardless of `pagination`. Not included in the response if `count: false` is passed ||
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
                "message": "An ISO 8601 moment with an offset is required.",
                "field": "createdFrom"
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
|| `name` | DTO `BookingDto` in field `name` requires attribute `Sortable` to perform this request | Sort only by the fields from the [order](#order) parameter description ||
|| `description` | DTO `BookingDto` in field `description` requires attribute `Filterable` to perform this request | Filter only by the fields from the [filter](#filter) parameter description ||
|| `count` | A boolean is required. | Pass `count` as `true` or `false` ||
|| `createdFrom` | An ISO 8601 moment with an offset is required. | Pass the time with an offset, for example, `2026-12-15T00:00:00+01:00` ||
|| `withinTo` | The interval must have an end after its start. | Pass `withinFrom` together with `withinTo`, with `withinTo` later than `withinFrom` ||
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
|| `-` | Unknown field `foo` found in entity `BookingDto` | Check the names in `select` against the [fields table](./booking-booking-get-rest-v3.md#item) ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `booking.booking.List` was not found | Write the method name in lowercase: `booking.booking.list` ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./booking-booking-get-rest-v3.md)
- [{#T}](./booking-booking-add-rest-v3.md)
- [{#T}](./booking-booking-field-list-rest-v3.md)
- [{#T}](./index.md)
