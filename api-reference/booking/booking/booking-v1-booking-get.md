# Get Information About Booking booking.v1.booking.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `booking.v1.booking.get` returns information about a booking by its identifier.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Booking identifier ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.booking.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.booking.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type BookingGetResult = {
      booking: {
        datePeriod: {
          from: { timestamp: number; timezone: string }
          to: { timestamp: number; timezone: string }
        }
        description: string | null
        groupId: number | null
        id: number
        name: string
        resourceIds: number[]
        visitStatus: 'unknown' | 'visited' | 'notVisited'
        isConfirmed: 'Y' | 'N'
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<BookingGetResult>({
        method: 'booking.v1.booking.get',
        params: {
          id: 15,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.booking.id, result.booking.name, result.booking.resourceIds)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function getBooking() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.booking.get',
            params: {
              id: 15,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.booking.id, result.booking.name, result.booking.resourceIds)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getBooking)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.booking.v1.booking.get(
            bitrix_id=123,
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
    try {
        $response = $b24Service
            ->core
            ->call(
                'booking.v1.booking.get',
                [
                    'id' => 15,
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
        "booking.v1.booking.get",
        {
            id: 15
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
        'booking.v1.booking.get',
        [
            'id' => 15
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "booking.v1.booking.get", b24.Params{
    	"id": 15,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.v1.booking.get: %w", err)
    }

    // The method wraps the response in an object with the "booking" key.
    raw, ok := b24.Unwrap(res.Result, "booking")
    if !ok {
    	return fmt.Errorf("no booking key in the response")
    }

    var item struct {
    	ID   b24.ID `json:"id"`
    	Name string `json:"name"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.Name)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 15});
    let result: Value = client.call_json("booking.v1.booking.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
"result": {
    "booking": {
     "datePeriod": {
        "from": {
         "timestamp": 1723446900,
         "timezone": "Europe/Berlin"
        },
        "to": {
         "timestamp": 1723447800,
         "timezone": "Europe/Berlin"
        }
     },
     "description": null,
     "groupId": null,
     "id": 15,
     "isConfirmed": "Y",
     "name": "booking 1",
     "resourceIds": [
        1,
        2
     ],
     "visitStatus": "unknown"
    }
},
"time": {
    "start": 1741002780.099604,
    "finish": 1741002780.381558,
    "duration": 0.2819540500640869,
    "processing": 0.14896297454833984,
    "date_start": "2025-03-03T11:53:00+00:00",
    "date_finish": "2025-03-03T11:53:00+00:00",
    "operating": 0.14890098571777344
}
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response. Contains information about the booking fields. The structure is described [below](#booking) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Booking {#booking}

#|
|| **datePeriod**
[`object`](../../data-types.md) | Booking time period. The structure is described [below](#date-period) ||
|| **description**
[`string`](../../data-types.md) | Description of the booking. Can be `null` ||
|| **groupId**
[`integer`](../../data-types.md) | Identifier of the group session the booking belongs to. `null` means the booking does not belong to a group session ||
|| **id**
[`integer`](../../data-types.md) | Booking identifier ||
|| **isConfirmed**
[`string`](../../data-types.md) | Whether the booking is confirmed. Possible values:
- `Y` — confirmed
- `N` — not confirmed ||
|| **name**
[`string`](../../data-types.md) | Name of the booking ||
|| **resourceIds**
[`array`](../../data-types.md) | Array of resource identifiers associated with the booking. Resource descriptions can be obtained using the method [booking.v1.resource.get](../resource/booking-v1-resource-get.md) ||
|| **visitStatus**
[`string`](../../data-types.md) | Visit status. Possible values:
- `unknown` — it is unknown whether the client came
- `visited` — the client came
- `notVisited` — the client did not come ||
|#

#### datePeriod Fields {#date-period}

#|
|| **Name**
`type` | **Description** ||
|| **from.timestamp**
[`integer`](../../data-types.md) | Booking start date and time as a Unix timestamp ||
|| **from.timezone**
[`string`](../../data-types.md) | Start time zone as an IANA identifier ||
|| **to.timestamp**
[`integer`](../../data-types.md) | Booking end date and time as a Unix timestamp ||
|| **to.timezone**
[`string`](../../data-types.md) | End time zone as an IANA identifier ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": 1021,
    "error_description": "Booking not found"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `1021` | `Booking not found` | Booking with such `id` not found ||
|| `100` | `Could not find value for parameter ` | Required parameter not provided ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./booking-v1-booking-createfromwaitlist.md)
- [{#T}](./booking-v1-booking-update.md)
- [{#T}](./booking-v1-booking-add.md)
- [{#T}](./booking-v1-booking-list.md)
- [{#T}](./booking-v1-booking-delete.md)
