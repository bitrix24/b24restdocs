# Create a Booking from the Waitlist v 3.0 booking.booking.createfromwaitlist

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

The `booking.booking.createfromwaitlist` method moves a waitlist entry to a booking: it creates a booking and deletes the entry from the waitlist. The comment, clients, and related objects, for example, a deal, are carried over to the booking.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **waitListId***
[`integer`](../../data-types.md) | Waitlist entry identifier.

You can retrieve entry identifiers with the [booking.waitlist.list](../waitlist/booking-waitlist-list-rest-v3.md) method ||
|| **fields***
[`object`](../../data-types.md) | Booking resources, time, and services. [Parameter description](#fields) ||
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
|| **resourceIds***
[`array`](../../data-types.md) | Resource identifiers. You can retrieve resource identifiers with the [booking.resource.list](../resource/booking-resource-list-rest-v3.md) method ||
|| **datePeriod***
[`object`](../../data-types.md) | Booking time. All four fields are required. [Object description](./booking-booking-add-rest-v3.md#date-period) ||
|| **skuIds**
[`array`](../../data-types.md) | Catalog service identifiers. You can retrieve the list of services with the [catalog.product.service.list](../../catalog/product/service/catalog-product-service-list.md) method ||
|#

If the move fails, the entry stays in the waitlist. After a successful move, a repeated call with the same `waitListId` returns the ["Waitlist Entry Not Found"](#not-found) error: the entry has already been moved.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/booking.booking.createfromwaitlist`

{% endnote %}

The examples move waitlist entry `597` to a booking of resource `99` on January 14, 2027, from 10:00 to 11:00.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"waitListId":597,"fields":{"resourceIds":[99],"datePeriod":{"from":"2027-01-14T10:00:00+01:00","to":"2027-01-14T11:00:00+01:00","timeZoneFrom":"Europe/Berlin","timeZoneTo":"Europe/Berlin"}},"allowOverbooking":false,"select":["id","name","resourceIds","datePeriod","source"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.booking.createfromwaitlist
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"waitListId":597,"fields":{"resourceIds":[99],"datePeriod":{"from":"2027-01-14T10:00:00+01:00","to":"2027-01-14T11:00:00+01:00","timeZoneFrom":"Europe/Berlin","timeZoneTo":"Europe/Berlin"}},"allowOverbooking":false,"select":["id","name","resourceIds","datePeriod","source"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.booking.createfromwaitlist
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
        datePeriod: {
          from: string
          to: string
          timeZoneFrom: string
          timeZoneTo: string
        }
        name: string
        source: string
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.booking.createfromwaitlist',
        params: {
          waitListId: 597,
          fields: {
            resourceIds: [99],
            datePeriod: {
              from: '2027-01-14T10:00:00+01:00',
              to: '2027-01-14T11:00:00+01:00',
              timeZoneFrom: 'Europe/Berlin',
              timeZoneTo: 'Europe/Berlin',
            },
          },
          allowOverbooking: false,
          select: ['id', 'name', 'resourceIds', 'datePeriod', 'source'],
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
      async function callBookingCreatefromwaitlist() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.booking.createfromwaitlist',
            params: {
              waitListId: 597,
              fields: {
                resourceIds: [99],
                datePeriod: {
                  from: '2027-01-14T10:00:00+01:00',
                  to: '2027-01-14T11:00:00+01:00',
                  timeZoneFrom: 'Europe/Berlin',
                  timeZoneTo: 'Europe/Berlin',
                },
              },
              allowOverbooking: false,
              select: ['id', 'name', 'resourceIds', 'datePeriod', 'source'],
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

      document.addEventListener('DOMContentLoaded', callBookingCreatefromwaitlist)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.booking.createfromwaitlist"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "waitListId": 597,
                "fields": {
                    "resourceIds": [99],
                    "datePeriod": {
                        "from": "2027-01-14T10:00:00+01:00",
                        "to": "2027-01-14T11:00:00+01:00",
                        "timeZoneFrom": "Europe/Berlin",
                        "timeZoneTo": "Europe/Berlin",
                    },
                },
                "allowOverbooking": False,
                "select": ["id", "name", "resourceIds", "datePeriod", "source"],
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
                'booking.booking.createfromwaitlist',
                [
                    'waitListId' => 597,
                    'fields' => [
                        'resourceIds' => [99],
                        'datePeriod' => [
                            'from' => '2027-01-14T10:00:00+01:00',
                            'to' => '2027-01-14T11:00:00+01:00',
                            'timeZoneFrom' => 'Europe/Berlin',
                            'timeZoneTo' => 'Europe/Berlin',
                        ],
                    ],
                    'allowOverbooking' => false,
                    'select' => ['id', 'name', 'resourceIds', 'datePeriod', 'source'],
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
        'booking.booking.createfromwaitlist',
        {
            waitListId: 597,
            fields: {
                resourceIds: [99],
                datePeriod: {
                    from: '2027-01-14T10:00:00+01:00',
                    to: '2027-01-14T11:00:00+01:00',
                    timeZoneFrom: 'Europe/Berlin',
                    timeZoneTo: 'Europe/Berlin',
                },
            },
            allowOverbooking: false,
            select: ['id', 'name', 'resourceIds', 'datePeriod', 'source'],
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
        'booking.booking.createfromwaitlist',
        [
            'waitListId' => 597,
            'fields' => [
                'resourceIds' => [99],
                'datePeriod' => [
                    'from' => '2027-01-14T10:00:00+01:00',
                    'to' => '2027-01-14T11:00:00+01:00',
                    'timeZoneFrom' => 'Europe/Berlin',
                    'timeZoneTo' => 'Europe/Berlin',
                ],
            ],
            'allowOverbooking' => false,
            'select' => ['id', 'name', 'resourceIds', 'datePeriod', 'source'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "booking.booking.createfromwaitlist", b24.Params{
    	"waitListId":       597,
    	"fields":           b24.Params{
    		"resourceIds": []int{99},
    		"datePeriod":  b24.Params{
    			"from":         "2027-01-14T10:00:00+01:00",
    			"to":           "2027-01-14T11:00:00+01:00",
    			"timeZoneFrom": "Europe/Berlin",
    			"timeZoneTo":   "Europe/Berlin",
    		},
    	},
    	"allowOverbooking": false,
    	"select":           []string{"id", "name", "resourceIds", "datePeriod", "source"},
    })
    if err != nil {
    	return fmt.Errorf("booking.booking.createfromwaitlist: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("the response has no item key")
    }

    var item struct {
    	ID          int      `json:"id"`
    	ResourceIDs []int    `json:"resourceIds"`
    	DatePeriod  struct {
    		From         string `json:"from"`
    		To           string `json:"to"`
    		TimeZoneFrom string `json:"timeZoneFrom"`
    		TimeZoneTo   string `json:"timeZoneTo"`
    	} `json:"datePeriod"`
    	Name        string   `json:"name"`
    	Source      string   `json:"source"`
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
        "waitListId": 597,
        "fields": {
            "resourceIds": [99],
            "datePeriod": {
                "from": "2027-01-14T10:00:00+01:00",
                "to": "2027-01-14T11:00:00+01:00",
                "timeZoneFrom": "Europe/Berlin",
                "timeZoneTo": "Europe/Berlin"
            }
        },
        "allowOverbooking": false,
        "select": ["id", "name", "resourceIds", "datePeriod", "source"]
    });
    let result: Value = client.call_json("booking.booking.createfromwaitlist", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "id": 109,
            "resourceIds": [
                99
            ],
            "datePeriod": {
                "from": "2027-01-14T10:00:00+01:00",
                "to": "2027-01-14T11:00:00+01:00",
                "timeZoneFrom": "Europe/Berlin",
                "timeZoneTo": "Europe/Berlin"
            },
            "name": "",
            "source": "rest"
        }
    },
    "time": {
        "start": 1797328608.499976,
        "finish": 1797328608.905785,
        "duration": 0.4058091640472412,
        "processing": 0.3907811641693115,
        "date_start": "2026-12-15T12:56:48+01:00",
        "date_finish": "2026-12-15T12:56:48+01:00",
        "operating_reset_at": 1797329160,
        "operating": 0.39052796363830566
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
[`object`](../../data-types.md) | The created booking with the fields from `select`. [Booking fields](./booking-booking-get-rest-v3.md#item) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Entity with ID 597 was not found."
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `fields` | An object is required. | Pass the `fields` object with `resourceIds` and `datePeriod` ||
|| `waitListId` | Required field `waitListId` is missing | Pass `waitListId` ||
|| `datePeriod.from` | An ISO 8601 moment with an offset is required. | Pass the time with an offset, for example, `2027-01-13T10:00:00+01:00` ||
|| `timeZoneFrom` | The timezone offset must match the moment. | Pass the offset that matches the time zone on this date ||
|| `timeZoneFrom` | An IANA timezone is required. | Pass all four fields in `datePeriod` ||
|| `datePeriod` | The end must be after the start. | Pass `to` later than `from` ||
|| `resourceIds` | A list of positive integer identifiers is required. | Pass a non-empty array of resource identifiers ||
|#

#### Overlap with Another Booking {#overlap}

Error Code: `BOOKING_1026`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `1026` | Booking overlaps with an existing booking. | Choose available time with the [booking.availability.slots](../booking-availability-slots-rest-v3.md) method, or pass `allowOverbooking: true` if the resource allows overlaps. The overlapping bookings are listed in `error.data.intersections` ||
|#

#### Waitlist Entry Not Found {#not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Entity with ID `597` was not found | There is no entry with this `waitListId`, or it has already been moved. Check the identifier with the [booking.waitlist.list](../waitlist/booking-waitlist-list-rest-v3.md) method ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `booking.booking.Createfromwaitlist` was not found | Write the method name in lowercase: `booking.booking.createfromwaitlist` ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](../waitlist/booking-waitlist-createfrombooking-rest-v3.md)
- [{#T}](./booking-booking-get-rest-v3.md)
- [{#T}](../waitlist/booking-waitlist-list-rest-v3.md)
- [{#T}](./index.md)
