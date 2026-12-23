# Get a Booking by ID v 3.0 booking.booking.get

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

The `booking.booking.get` method returns an online booking by its identifier: resources, time, statuses, services, and source.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Booking identifier.

You can retrieve booking identifiers with the [booking.booking.list](./booking-booking-list-rest-v3.md) method ||
|| **select**
[`array`](../../data-types.md) | List of fields to return, for example, `["id", "name", "datePeriod.from"]`. From `datePeriod` and `skus`, you can select some of the fields using dot notation. [Booking fields](#item).

By default, the method returns all fields ||
|#

The method does not return clients and related objects, for example, a deal. They are returned by the [booking.booking.client.list](./client/booking-booking-client-list-rest-v3.md) and [booking.booking.externaldata.list](./external-data/booking-booking-externaldata-list-rest-v3.md) methods.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/booking.booking.get`

{% endnote %}

The examples retrieve booking `105`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":105}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.booking.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":105,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.booking.get
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      item: {
        id: number
        resourceIds: number[]
        name: string
        visitStatus: string
        isConfirmed: boolean
        dateFrom: string
        dateTo: string
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.booking.get',
        params: {
          id: 105,
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const { item } = response.getData()!.result
        console.info(item)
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
      async function callBookingGet() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.booking.get',
            params: {
              id: 105,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const { item } = response.getData().result
          console.info(item)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', callBookingGet)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.booking.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 105,
            },
            prefer_version=3,
        )
        print(response["result"]["item"])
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
                'booking.booking.get',
                [
                    'id' => 105,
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
        'booking.booking.get',
        {
            id: 105,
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
        'booking.booking.get',
        [
            'id' => 105,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "booking.booking.get", b24.Params{
    	"id": 105,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.booking.get: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("the response has no item key")
    }

    var item struct {
    	ID          int    `json:"id"`
    	ResourceIDs []int  `json:"resourceIds"`
    	Name        string `json:"name"`
    	VisitStatus string `json:"visitStatus"`
    	IsConfirmed bool   `json:"isConfirmed"`
    	DateFrom    string `json:"dateFrom"`
    	DateTo      string `json:"dateTo"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Printf("%+v\n", item)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"id": 105});
    let result: Value = client.call_json("booking.booking.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "id": 105,
            "resourceIds": [
                99
            ],
            "datePeriod": {
                "from": "2027-01-13T10:00:00+01:00",
                "to": "2027-01-13T11:00:00+01:00",
                "timeZoneFrom": "Europe/Berlin",
                "timeZoneTo": "Europe/Berlin"
            },
            "name": "W-test v3 Consultation",
            "description": "Initial appointment",
            "visitStatus": "unknown",
            "isConfirmed": false,
            "skuIds": [],
            "skus": [],
            "source": "rest",
            "createdBy": 1295,
            "updatedAt": "2026-12-15T12:55:04+01:00",
            "dateFrom": "2027-01-13T10:00:00+01:00",
            "dateTo": "2027-01-13T11:00:00+01:00"
        }
    },
    "time": {
        "start": 1797328526.745325,
        "finish": 1797328526.809279,
        "duration": 0.06395387649536133,
        "processing": 0.045104026794433594,
        "date_start": "2026-12-15T12:55:26+01:00",
        "date_finish": "2026-12-15T12:55:26+01:00",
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
|| **result.item**
[`object`](../../data-types.md) | Booking. [Booking fields](#item) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Booking Fields {#item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Booking identifier ||
|| **resourceIds**
[`array`](../../data-types.md) | Identifiers of the booked resources. The first one in the list is the main resource ||
|| **datePeriod**
[`object`](../../data-types.md) | Booking time. [Object description](#date-period) ||
|| **name**
[`string`](../../data-types.md) | Booking name ||
|| **description**
[`string`](../../data-types.md) | Booking description ||
|| **visitStatus**
[`string`](../../data-types.md) | Client visit status.

Possible values:

- `unknown` — the visit status is not specified
- `visited` — the client showed up
- `notVisited` — the client did not show up ||
|| **isConfirmed**
[`boolean`](../../data-types.md) | Whether the booking is confirmed.

Possible values:

- `true` — confirmed
- `false` — not confirmed ||
|| **skuIds**
[`array`](../../data-types.md) | Identifiers of the booked catalog services ||
|| **skus**
[`array`](../../data-types.md) | Booked services: `id`, the name in `name`, the price in `price`, and the currency in `currencyId`. Without permission to read the catalog, the array is empty ||
|| **source**
[`string`](../../data-types.md) | Where the booking was created.

Possible values:

- `internal` — in the Bitrix24 interface
- `crm_form` — from a CRM form
- `yandex` — from Yandex
- `rest` — via REST
- `mcp_tools` — via the MCP server ||
|| **createdBy**
[`integer`](../../data-types.md) | Identifier of the user who created the booking ||
|| **updatedAt**
[`datetime`](../../data-types.md) | Date and time of the last modification in ISO 8601 format ||
|| **dateFrom**
[`datetime`](../../data-types.md) | Start of the booking in the ISO 8601 format. Matches `datePeriod.from`; you can filter and sort by this field ||
|| **dateTo**
[`datetime`](../../data-types.md) | End of the booking in the ISO 8601 format. Matches `datePeriod.to`; you can filter and sort by this field ||
|#

#### datePeriod Object {#date-period}

#|
|| **Name**
`type` | **Description** ||
|| **from**
[`datetime`](../../data-types.md) | Start of the booking in the ISO 8601 format with seconds and an offset, for example, `2027-01-13T10:00:00+01:00` ||
|| **to**
[`datetime`](../../data-types.md) | End of the booking in the same format. Later than `from` ||
|| **timeZoneFrom**
[`string`](../../data-types.md) | Time zone of the start in the IANA format, for example, `Europe/Berlin`. The offset in `from` must match it ||
|| **timeZoneTo**
[`string`](../../data-types.md) | Time zone of the end in the IANA format. The offset in `to` must match it ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Entity with ID 99999999 was not found."
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `id` | Required field `id` is missing | Pass `id` ||
|| `id` | A positive integer identifier is required. | Pass `id` as a positive integer ||
|#

#### Booking Not Found {#not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Entity with ID `99999999` was not found | There is no booking with this `id`, or it was deleted. Check the identifier with the [booking.booking.list](./booking-booking-list-rest-v3.md) method ||
|#

#### Unknown Field Error {#unknown-field}

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown field `foo` found in entity `BookingDto` | Check the names in `select` against the [fields table](#item) ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `booking.booking.Get` was not found | Write the method name in lowercase: `booking.booking.get` ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./booking-booking-list-rest-v3.md)
- [{#T}](./booking-booking-update-rest-v3.md)
- [{#T}](./client/booking-booking-client-list-rest-v3.md)
- [{#T}](./index.md)
