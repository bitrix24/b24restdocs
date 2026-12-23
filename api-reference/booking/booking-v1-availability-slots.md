# Find Available Booking Time booking.v1.availability.slots

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../scopes/permissions.md)
>
> Who can execute the method: any user

The method `booking.v1.availability.slots` finds available booking time by resources or by catalog services. For example, an application can show a client a specialist's available time for the coming week and then create a booking for the selected slot using the [booking.v1.booking.add](./booking/booking-v1-booking-add.md) method.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **dateFrom***
[`string`](../data-types.md) | The first date of the period in the `YYYY-MM-DD` format, for example `2026-12-21` ||
|| **dateTo***
[`string`](../data-types.md) | The last date of the period, inclusive, in the `YYYY-MM-DD` format. Not earlier than `dateFrom`.

The period is from 1 to 7 calendar days. To search for a single day, pass the same date in `dateFrom` and `dateTo`.

To first find the days that have at least one available slot, use the [booking.v1.availability.dates](./booking-v1-availability-dates.md) method: it accepts a period of up to 62 days ||
|| **timezone***
[`string`](../data-types.md) | Time zone in the IANA format, for example `Europe/Berlin` or `UTC`. The method uses this time zone to calculate day boundaries and to return slot times.

The method does not accept deprecated time zone names, such as `Europe/Kiev`, or offsets such as `+03:00` ||
|| **resourceIds**
[`array`](../data-types.md) | Array of resource identifiers, from 1 to 50. The method searches for time when all the passed resources are available at once.

Resource identifiers are returned by the [booking.v1.resource.list](./resource/booking-v1-resource-list.md) method ||
|| **skuIds**
[`array`](../data-types.md) | Array of catalog service identifiers, from 1 to 50. The method selects resources that provide all the passed services and searches for time when at least one of them is available.

Service identifiers are returned by the [catalog.product.service.list](../catalog/product/service/catalog-product-service-list.md) method. Services are linked to a resource with the `skuIds` field of the [booking.v1.resource.update](./resource/booking-v1-resource-update.md) method ||
|#

Pass exactly one of the parameters: `resourceIds` or `skuIds`.

The method takes into account:

- the weekly template and the date-specific schedule of the resource
- the booking duration of the resource, `slotSize`
- existing bookings, including recurring ones
- resource pauses

The method does not return past time.

If the resources have different booking durations, the method uses the longest one: with 20 and 30 minutes, the common slot lasts 30 minutes.

By `skuIds`, the method selects no more than 50 resources. If more resources match, the method returns error `422` `Invalid value of the resourceIds field`.

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

The examples find available time of resource `15` on December 21, 2026, in Berlin time.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"dateFrom":"2026-12-21","dateTo":"2026-12-21","timezone":"Europe/Berlin","resourceIds":[15]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.availability.slots
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"dateFrom":"2026-12-21","dateTo":"2026-12-21","timezone":"Europe/Berlin","resourceIds":[15],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.availability.slots
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type AvailabilitySlotsResult = {
      slots: {
        from: { timestamp: number; timezone: string }
        to: { timestamp: number; timezone: string }
        resourceIds: number[]
      }[]
    }

    try {
      const response = await $b24.actions.v2.call.make<AvailabilitySlotsResult>({
        method: 'booking.v1.availability.slots',
        params: {
          dateFrom: '2026-12-21',
          dateTo: '2026-12-21',
          timezone: 'Europe/Berlin',
          resourceIds: [15],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Free slots:', result.slots.length, result.slots)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function availabilitySlots() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.availability.slots',
            params: {
              dateFrom: '2026-12-21',
              dateTo: '2026-12-21',
              timezone: 'Europe/Berlin',
              resourceIds: [15],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Free slots:', result.slots.length, result.slots)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', availabilitySlots)
    </script>
    ```

- Python

    The method does not have a dedicated wrapper in `b24pysdk` yet. Call it using `call_method`.

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method="booking.v1.availability.slots",
            params={
                "dateFrom": "2026-12-21",
                "dateTo": "2026-12-21",
                "timezone": "Europe/Berlin",
                "resourceIds": [15],
            },
        )
        result = response["result"]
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
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'booking.v1.availability.slots',
                [
                    'dateFrom'    => '2026-12-21',
                    'dateTo'      => '2026-12-21',
                    'timezone'    => 'Europe/Berlin',
                    'resourceIds' => [15],
                ]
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

    ```js
    BX24.callMethod(
        "booking.v1.availability.slots",
        {
            dateFrom: "2026-12-21",
            dateTo: "2026-12-21",
            timezone: "Europe/Berlin",
            resourceIds: [15]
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

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'booking.v1.availability.slots',
        [
            'dateFrom'    => '2026-12-21',
            'dateTo'      => '2026-12-21',
            'timezone'    => 'Europe/Berlin',
            'resourceIds' => [15],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "booking.v1.availability.slots", b24.Params{
    	"dateFrom":    "2026-12-21",
    	"dateTo":      "2026-12-21",
    	"timezone":    "Europe/Berlin",
    	"resourceIds": []int{15},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.v1.availability.slots: %w", err)
    }

    // The method wraps the response in an object with the "slots" key.
    raw, ok := b24.Unwrap(res.Result, "slots")
    if !ok {
    	return fmt.Errorf("no slots key in the response")
    }

    type moment struct {
    	Timestamp int64  `json:"timestamp"`
    	Timezone  string `json:"timezone"`
    }
    var slots []struct {
    	From        moment  `json:"from"`
    	To          moment  `json:"to"`
    	ResourceIDs []int64 `json:"resourceIds"`
    }
    if err := json.Unmarshal(raw, &slots); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, s := range slots {
    	fmt.Println(s.From.Timestamp, s.To.Timestamp, s.ResourceIDs)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "dateFrom": "2026-12-21",
        "dateTo": "2026-12-21",
        "timezone": "Europe/Berlin",
        "resourceIds": [15]
    });
    let result: Value = client.call_json("booking.v1.availability.slots", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "slots": [
            {
                "from": {
                    "timestamp": 1797836400,
                    "timezone": "Europe/Berlin"
                },
                "resourceIds": [
                    15
                ],
                "to": {
                    "timestamp": 1797838200,
                    "timezone": "Europe/Berlin"
                }
            },
            {
                "from": {
                    "timestamp": 1797838200,
                    "timezone": "Europe/Berlin"
                },
                "resourceIds": [
                    15
                ],
                "to": {
                    "timestamp": 1797840000,
                    "timezone": "Europe/Berlin"
                }
            }
        ]
    },
    "time": {
        "start": 1765800000.110214,
        "finish": 1765800000.204517,
        "duration": 0.09430289268493652,
        "processing": 0.05129098892211914,
        "date_start": "2026-12-15T15:00:00+01:00",
        "date_finish": "2026-12-15T15:00:00+01:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../data-types.md) | Root element of the response. Contains the `slots` field — an array of available slots [(detailed description)](#slots). If there is no available time or no resources are found for the services, the array is empty ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

#### Slot {#slots}

#|
|| **Name**
`type` | **Description** ||
|| **from**
[`object`](../data-types.md) | Slot start: `timestamp` is Unix time in seconds, `timezone` is the time zone from the request ||
|| **to**
[`object`](../data-types.md) | Slot end, with the same fields ||
|| **resourceIds**
[`array`](../data-types.md) | Identifiers of the resources available in this slot. When searching by `resourceIds`, these are all the passed resources; when searching by `skuIds`, these are the resources that provide the services and are available at this time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "422",
    "error_description": "Exactly one of resourceIds or skuIds is required"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `422` | `Invalid timezone` | `timezone` is not passed, or the time zone is not in the IANA format ||
|| `422` | `Dates must use YYYY-MM-DD` | The `dateFrom` or `dateTo` date is not passed, or the date is not in the `YYYY-MM-DD` format ||
|| `422` | `Invalid date range` | The `dateTo` date is earlier than `dateFrom`, or the period is longer than 7 days ||
|| `422` | `Exactly one of resourceIds or skuIds is required` | Neither `resourceIds` nor `skuIds` is passed, or both parameters are passed ||
|| `422` | `A list of 1 to 50 integer IDs is required` | An empty array, an array of more than 50 elements, or a non-array value is passed ||
|| `422` | `Invalid resource or SKU ID` | The array contains a value that is not a positive integer ||
|| `422` | `Invalid value of the resourceIds field` | The resource is not found or the user has no read access to it, or more than 50 resources are found by `skuIds` ||
|| `422` | `Invalid value of the skuIds field` | A service with this identifier is not found ||
|| `403` | `Permission denied` | `skuIds` is passed, but the user does not have permission to read the catalog ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./booking-v1-availability-dates.md)
- [{#T}](./booking/booking-v1-booking-add.md)
- [{#T}](./resource/slots/booking-v1-resource-slots-set.md)
- [{#T}](./resource/slots/booking-v1-resource-dateslots-set.md)
