# Update Booking booking.v1.booking.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `booking.v1.booking.update` updates the booking information.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Booking identifier ||
|| **fields***
[`object`](../../data-types.md) | Object containing field values for updating the booking [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **resourceIds**
[`array`](../../data-types.md#standart-types) | Array of resource identifiers. 
Resource IDs can be obtained using the method [booking.v1.resource.list](../resource/booking-v1-resource-list.md) ||
|| **name**
[`string`](../../data-types.md) | Booking name ||
|| **description**
[`string`](../../data-types.md) | Booking description ||
|| **datePeriod**
[`object`](../../data-types.md#standart-types) | Object containing the booking time [(detailed description)](#datePeriod) ||
|| **visitStatus**
[`string`](../../data-types.md) | Visit status. Possible values:
- `unknown` — it is unknown whether the client came
- `visited` — the client came
- `notVisited` — the client did not come ||
|| **isConfirmed**
[`string`](../../data-types.md) | Whether the booking is confirmed. Possible values:
- `Y` — confirmed
- `N` — not confirmed

Pass the value as a string: the method does not accept `true` or other values.

You can pass the field together with other fields: the method applies all changes in a single update. The exception is a change of `datePeriod`, described below ||
|#

If the request changes the `datePeriod` time, the method ignores `isConfirmed`: Bitrix24 recalculates the confirmation itself, as when a booking is rescheduled in the interface. To confirm a rescheduled booking, call the method again with only `isConfirmed`.

For a group session booking — one with `groupId` set — you cannot change `visitStatus` and `isConfirmed`. You can change the time, name, and description.

### Parameter datePeriod {#datePeriod}

#|
|| **Name**
`type` | **Description** ||
|| **from***
[`object`](../../data-types.md#standart-types) | Booking start time. The structure is described [below](#date) ||
|| **to***
[`object`](../../data-types.md#standart-types) | Booking end time. The structure is described [below](#date) ||
|#

#### from and to Fields {#date}

#|
|| **Name**
`type` | **Description** ||
|| **timestamp***
[`integer`](../../data-types.md) | Date and time as a Unix timestamp. For example, `1723446900` ||
|| **timezone***
[`string`](../../data-types.md) | Time zone as an IANA identifier. For example, `Europe/Berlin` ||
|#

## Code Examples

{% include [Footnote about examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":10,"fields":{"name":"Name","description":"Description","resourceIds":[1,2,3],"datePeriod":{"from":{"timestamp":1723446900,"timezone":"Europe/Berlin"},"to":{"timestamp":1723447800,"timezone":"Europe/Berlin"}}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.booking.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":10,"fields":{"name":"Name","description":"Description","resourceIds":[1,2,3],"datePeriod":{"from":{"timestamp":1723446900,"timezone":"Europe/Berlin"},"to":{"timestamp":1723447800,"timezone":"Europe/Berlin"}}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.booking.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'booking.v1.booking.update',
        params: {
          id: 10,
          fields: {
            name: 'Name',
            description: 'Description',
            resourceIds: [1, 2, 3],
            datePeriod: {
              from: {
                timestamp: 1723446900,
                timezone: 'Europe/Berlin',
              },
              to: {
                timestamp: 1723447800,
                timezone: 'Europe/Berlin',
              },
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Booking updated:', result)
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
      async function updateBooking() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.booking.update',
            params: {
              id: 10,
              fields: {
                name: 'Name',
                description: 'Description',
                resourceIds: [1, 2, 3],
                datePeriod: {
                  from: {
                    timestamp: 1723446900,
                    timezone: 'Europe/Berlin',
                  },
                  to: {
                    timestamp: 1723447800,
                    timezone: 'Europe/Berlin',
                  },
                },
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Booking updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateBooking)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.booking.v1.booking.update(
            bitrix_id=123,
            fields={
                "name": "Updated name",
                "description": "Updated description",
                "resourceIds": [
                    1,
                    2,
                    3,
                ],
                "datePeriod": {
                    "from": {
                        "timestamp": 1723446900,
                        "timezone": "Europe/Berlin",
                    },
                    "to": {
                        "timestamp": 1723447800,
                        "timezone": "Europe/Berlin",
                    },
                },
            },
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
                'booking.v1.booking.update',
                [
                    'id' => 10,
                    'fields' => [
                        'name' => 'Name',
                        'description' => 'Description',
                        'resourceIds' => [1, 2, 3],
                        'datePeriod' => [
                            'from' => [
                                'timestamp' => 1723446900,
                                'timezone' => 'Europe/Berlin'
                            ],
                            'to' => [
                                'timestamp' => 1723447800,
                                'timezone' => 'Europe/Berlin'
                            ]
                        ]
                    ]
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
        "booking.v1.booking.update",
        {
            id: 10,
            fields: {
                name: "Name",
                description: "Description",
                resourceIds: [1, 2, 3],
                datePeriod: {
                    from: {
                        timestamp: 1723446900,
                        timezone: "Europe/Berlin"
                    },
                    to: {
                        timestamp: 1723447800,
                        timezone: "Europe/Berlin"
                    }
                }
            }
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
        'booking.v1.booking.update',
        [
            'id' => 10,
            'fields' => [
                'name' => 'Name',
                'description' => 'Description',
                'resourceIds' => [1, 2, 3],
                'datePeriod' => [
                    'from' => [
                        'timestamp' => 1723446900,
                        'timezone' => 'Europe/Berlin'
                    ],
                    'to' => [
                        'timestamp' => 1723447800,
                        'timezone' => 'Europe/Berlin'
                    ]
                ]
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "booking.v1.booking.update", b24.Params{
    	"id": 10,
    	"fields": b24.Params{
    		"name":        "Name",
    		"description": "Description",
    		"resourceIds": []int{1, 2, 3},
    		"datePeriod": b24.Params{
    			"from": b24.Params{
    				"timestamp": 1723446900,
    				"timezone":  "Europe/Berlin",
    			},
    			"to": b24.Params{
    				"timestamp": 1723447800,
    				"timezone":  "Europe/Berlin",
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("booking.v1.booking.update: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("done:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 10,
        "fields": {
            "name": "Name",
            "description": "Description",
            "resourceIds": [1, 2, 3],
            "datePeriod": {
                "from": {
                    "timestamp": 1723446900,
                    "timezone": "Europe/Berlin"
                },
                "to": {
                    "timestamp": 1723447800,
                    "timezone": "Europe/Berlin"
                }
            }
        }
    });
    let result: Value = client.call_json("booking.v1.booking.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
     "start": 1724068028.331234,
        "finish": 1724068028.726591,
        "duration": 0.3953571319580078,
        "processing": 0.13033390045166016,
        "date_start": "2025-01-21T13:47:08+02:00",
        "date_finish": "2025-01-21T13:47:08+02:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../data-types.md) | Root element of the response, contains `true` on success ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": 422,
    "error_description": "Invalid date period"
}
```

Example response if the booking overlaps another booking of a resource that has overbooking disabled:

```json
{
    "error": "1026",
    "error_description": "The “Room 1” resource is already booked for this time. Select a different time."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `1019` | `Booking not found` | Entry with such `id` not found ||
|| `1019` | `Some resources were not found: 999999` | Resources with these IDs do not exist. The text lists the IDs of the resources that were not found ||
|| `0` | `Empty resource collection` | An empty `resourceIds` array was passed ||
|| `0` | `Required fields:` | Required parameter not passed within `fields` ||
|| `100` | `Could not find value for parameter ` | Required parameter not passed ||
|| `422` | `Invalid date period` | Incorrect time period ||
|| `422` | `Invalid value of the visitStatus field` | The value passed in `visitStatus` is not in the list ||
|| `422` | `Invalid value of the isConfirmed field` | The value passed in `isConfirmed` is not the string `Y` or `N` ||
|| `GROUP_BOOKING_VISIT_REQUIRES_GROUP_API` | `Group booking visits require the group booking API` | `visitStatus` is passed for a group session booking ||
|| `1019` | `Failed updating booking` | `isConfirmed` is passed and changes the confirmation of a group session booking. Passing the current value does not cause the error ||
|| `1026` | `The “Room 1” resource is already booked for this time. Select a different time.` | The booking overlaps another booking of a resource that has overbooking disabled. The message is returned in the user's language and includes the resource name ||
|| `1026` | `Booking intersects with existing bookings: 15, 16` | The booking overlaps existing bookings: the resource already has two bookings for this time, or overbooking is not available on the plan. The message includes the IDs of the overlapping bookings ||
|#

The method checks for overlaps with other bookings and returns error `1026` only if the booking time, resources, or recurrence rule change. If a booking already overlaps another one, changing its client, note, or other fields succeeds.

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./booking-v1-booking-createfromwaitlist.md)
- [{#T}](./booking-v1-booking-delete.md)
- [{#T}](./booking-v1-booking-add.md)
- [{#T}](./booking-v1-booking-list.md)
- [{#T}](./booking-v1-booking-get.md)
