# Update a Booking v 3.0 booking.booking.update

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

The `booking.booking.update` method updates an online booking: time, resources, name, visit status, confirmation, and services. Fields that are not passed keep their previous values.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Booking identifier.

You can retrieve booking identifiers with the [booking.booking.list](./booking-booking-list-rest-v3.md) method ||
|| **fields***
[`object`](../../data-types.md) | New field values. [Parameter description](#fields) ||
|| **allowOverbooking**
[`boolean`](../../data-types.md) | Whether to allow an overlap with other bookings.

Possible values:

- `true` — the `isOverbookingAllowed` resource setting and the plan settings apply
- `false` — any overlap is prohibited, and the method returns the [BOOKING_1026](#overlap) error

Default: `true` ||
|| **select**
[`array`](../../data-types.md) | List of fields to return in the response. [Booking fields](./booking-booking-get-rest-v3.md#item).

By default, the method returns all fields ||
|#

### The fields Parameter {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **resourceIds**
[`array`](../../data-types.md) | Resource identifiers. They replace the previous list ||
|| **datePeriod**
[`object`](../../data-types.md) | New booking time. All four fields are required. [Object description](./booking-booking-add-rest-v3.md#date-period) ||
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
[`array`](../../data-types.md) | Catalog service identifiers. They replace the previous list; an empty array `[]` removes all services ||
|#

The method does not change clients and related objects. Use the [booking.booking.client.set](./client/booking-booking-client-set-rest-v3.md) and [booking.booking.externaldata.set](./external-data/booking-booking-externaldata-set-rest-v3.md) methods for them. You cannot pass `source`, `createdBy`, and other read-only fields. The method does not support the `filter` parameter.

You cannot change `visitStatus` and `isConfirmed` of an Online Booking group session with this method: the response contains the [BOOKING_GROUP_BOOKING_VISIT_REQUIRES_GROUP_API](#group-visit) and [BOOKING_1019](#booking-1019) errors.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/booking.booking.update`

{% endnote %}

The examples move booking `105` to 14:00–15:00, confirm it, and mark that the client showed up.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":105,"fields":{"datePeriod":{"from":"2027-01-13T14:00:00+01:00","to":"2027-01-13T15:00:00+01:00","timeZoneFrom":"Europe/Berlin","timeZoneTo":"Europe/Berlin"},"isConfirmed":true,"visitStatus":"visited"},"allowOverbooking":false,"select":["id","datePeriod","isConfirmed","visitStatus"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.booking.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":105,"fields":{"datePeriod":{"from":"2027-01-13T14:00:00+01:00","to":"2027-01-13T15:00:00+01:00","timeZoneFrom":"Europe/Berlin","timeZoneTo":"Europe/Berlin"},"isConfirmed":true,"visitStatus":"visited"},"allowOverbooking":false,"select":["id","datePeriod","isConfirmed","visitStatus"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.booking.update
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      item: {
        id: number
        datePeriod: {
          from: string
          to: string
          timeZoneFrom: string
          timeZoneTo: string
        }
        visitStatus: string
        isConfirmed: boolean
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.booking.update',
        params: {
          id: 105,
          fields: {
            datePeriod: {
              from: '2027-01-13T14:00:00+01:00',
              to: '2027-01-13T15:00:00+01:00',
              timeZoneFrom: 'Europe/Berlin',
              timeZoneTo: 'Europe/Berlin',
            },
            isConfirmed: true,
            visitStatus: 'visited',
          },
          allowOverbooking: false,
          select: ['id', 'datePeriod', 'isConfirmed', 'visitStatus'],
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
      async function callBookingUpdate() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.booking.update',
            params: {
              id: 105,
              fields: {
                datePeriod: {
                  from: '2027-01-13T14:00:00+01:00',
                  to: '2027-01-13T15:00:00+01:00',
                  timeZoneFrom: 'Europe/Berlin',
                  timeZoneTo: 'Europe/Berlin',
                },
                isConfirmed: true,
                visitStatus: 'visited',
              },
              allowOverbooking: false,
              select: ['id', 'datePeriod', 'isConfirmed', 'visitStatus'],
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

      document.addEventListener('DOMContentLoaded', callBookingUpdate)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.booking.update"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 105,
                "fields": {
                    "datePeriod": {
                        "from": "2027-01-13T14:00:00+01:00",
                        "to": "2027-01-13T15:00:00+01:00",
                        "timeZoneFrom": "Europe/Berlin",
                        "timeZoneTo": "Europe/Berlin",
                    },
                    "isConfirmed": True,
                    "visitStatus": "visited",
                },
                "allowOverbooking": False,
                "select": ["id", "datePeriod", "isConfirmed", "visitStatus"],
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
                'booking.booking.update',
                [
                    'id' => 105,
                    'fields' => [
                        'datePeriod' => [
                            'from' => '2027-01-13T14:00:00+01:00',
                            'to' => '2027-01-13T15:00:00+01:00',
                            'timeZoneFrom' => 'Europe/Berlin',
                            'timeZoneTo' => 'Europe/Berlin',
                        ],
                        'isConfirmed' => true,
                        'visitStatus' => 'visited',
                    ],
                    'allowOverbooking' => false,
                    'select' => ['id', 'datePeriod', 'isConfirmed', 'visitStatus'],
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
        'booking.booking.update',
        {
            id: 105,
            fields: {
                datePeriod: {
                    from: '2027-01-13T14:00:00+01:00',
                    to: '2027-01-13T15:00:00+01:00',
                    timeZoneFrom: 'Europe/Berlin',
                    timeZoneTo: 'Europe/Berlin',
                },
                isConfirmed: true,
                visitStatus: 'visited',
            },
            allowOverbooking: false,
            select: ['id', 'datePeriod', 'isConfirmed', 'visitStatus'],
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
        'booking.booking.update',
        [
            'id' => 105,
            'fields' => [
                'datePeriod' => [
                    'from' => '2027-01-13T14:00:00+01:00',
                    'to' => '2027-01-13T15:00:00+01:00',
                    'timeZoneFrom' => 'Europe/Berlin',
                    'timeZoneTo' => 'Europe/Berlin',
                ],
                'isConfirmed' => true,
                'visitStatus' => 'visited',
            ],
            'allowOverbooking' => false,
            'select' => ['id', 'datePeriod', 'isConfirmed', 'visitStatus'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "booking.booking.update", b24.Params{
    	"id":               105,
    	"fields":           b24.Params{
    		"datePeriod":  b24.Params{
    			"from":         "2027-01-13T14:00:00+01:00",
    			"to":           "2027-01-13T15:00:00+01:00",
    			"timeZoneFrom": "Europe/Berlin",
    			"timeZoneTo":   "Europe/Berlin",
    		},
    		"isConfirmed": true,
    		"visitStatus": "visited",
    	},
    	"allowOverbooking": false,
    	"select":           []string{"id", "datePeriod", "isConfirmed", "visitStatus"},
    })
    if err != nil {
    	return fmt.Errorf("booking.booking.update: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("the response has no item key")
    }

    var item struct {
    	ID          int      `json:"id"`
    	DatePeriod  struct {
    		From         string `json:"from"`
    		To           string `json:"to"`
    		TimeZoneFrom string `json:"timeZoneFrom"`
    		TimeZoneTo   string `json:"timeZoneTo"`
    	} `json:"datePeriod"`
    	VisitStatus string   `json:"visitStatus"`
    	IsConfirmed bool     `json:"isConfirmed"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Printf("%+v\n", item)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 105,
        "fields": {
            "datePeriod": {
                "from": "2027-01-13T14:00:00+01:00",
                "to": "2027-01-13T15:00:00+01:00",
                "timeZoneFrom": "Europe/Berlin",
                "timeZoneTo": "Europe/Berlin"
            },
            "isConfirmed": true,
            "visitStatus": "visited"
        },
        "allowOverbooking": false,
        "select": ["id", "datePeriod", "isConfirmed", "visitStatus"]
    });
    let result: Value = client.call_json("booking.booking.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "id": 105,
            "datePeriod": {
                "from": "2027-01-13T14:00:00+01:00",
                "to": "2027-01-13T15:00:00+01:00",
                "timeZoneFrom": "Europe/Berlin",
                "timeZoneTo": "Europe/Berlin"
            },
            "visitStatus": "visited",
            "isConfirmed": true
        }
    },
    "time": {
        "start": 1797328546.550009,
        "finish": 1797328546.72075,
        "duration": 0.17074108123779297,
        "processing": 0.15726208686828613,
        "date_start": "2026-12-15T12:55:46+01:00",
        "date_finish": "2026-12-15T12:55:46+01:00",
        "operating_reset_at": 1797329100,
        "operating": 0.15700197219848633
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
[`object`](../../data-types.md) | The booking after the update with the fields from `select`. [Booking fields](./booking-booking-get-rest-v3.md#item) ||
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
                "message": "A JSON boolean is required.",
                "field": "isConfirmed"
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
|| `-` | At least one of the required fields must be not empty: id, filter | Pass `id` ||
|| `id` | A positive integer identifier is required. | Pass `id` as a positive integer ||
|| `filter` | Filtering is not supported for this action. | Remove `filter` from the request: the method works with a single object by `id` ||
|| `fields` | Unsupported field. | Remove the read-only field from `fields`, for example, `source` ||
|| `isConfirmed` | A JSON boolean is required. | Pass `true` or `false` ||
|| `datePeriod.from` | An ISO 8601 moment with an offset is required. | Pass the time with an offset, for example, `2027-01-13T10:00:00+01:00` ||
|| `timeZoneFrom` | The timezone offset must match the moment. | Pass the offset that matches the time zone on this date ||
|| `timeZoneFrom` | An IANA timezone is required. | Pass all four fields in `datePeriod` ||
|| `datePeriod` | The end must be after the start. | Pass `to` later than `from` ||
|| `resourceIds` | A list of positive integer identifiers is required. | Pass a non-empty array of resource identifiers ||
|| `visitStatus` | Unknown visit status. | Pass `unknown`, `visited`, or `notVisited` ||
|| `name` | A string is required. | Pass a string. For an empty name, pass `""`, not `null` ||
|#

#### Overlap with Another Booking {#overlap}

Error Code: `BOOKING_1026`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `1026` | Booking overlaps with an existing booking. | Choose available time with the [booking.availability.slots](../booking-availability-slots-rest-v3.md) method, or pass `allowOverbooking: true` if the resource allows overlaps. The overlapping bookings are listed in `error.data.intersections` ||
|#

#### Resource Not Found or Group Action {#booking-1019}

Error Code: `BOOKING_1019`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `1019` | Booking operation failed. | There is no resource with this identifier, or the confirmation of a group session is changed by a different method. Check `resourceIds` with the [booking.resource.list](../resource/booking-resource-list-rest-v3.md) method ||
|#

#### Group Session Visit Status {#group-visit}

Error Code: `BOOKING_GROUP_BOOKING_VISIT_REQUIRES_GROUP_API`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `GROUP_BOOKING_VISIT_REQUIRES_GROUP_API` | Booking operation failed. | The visit status of a group session cannot be changed with this method ||
|#

#### Service Not Found

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **422**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `skuIds` | A booked service does not exist. | Check the service identifiers with the [catalog.product.service.list](../../catalog/product/service/catalog-product-service-list.md) method ||
|#

#### Booking Not Found {#not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Entity with ID `99999999` was not found | There is no booking with this `id`, or it was deleted. Check the identifier with the [booking.booking.list](./booking-booking-list-rest-v3.md) method ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `booking.booking.Update` was not found | Write the method name in lowercase: `booking.booking.update` ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./booking-booking-get-rest-v3.md)
- [{#T}](./booking-booking-add-rest-v3.md)
- [{#T}](./client/booking-booking-client-set-rest-v3.md)
- [{#T}](./external-data/booking-booking-externaldata-set-rest-v3.md)
- [{#T}](./index.md)
