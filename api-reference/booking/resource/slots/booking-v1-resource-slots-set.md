# Set Slots for Resource booking.v1.resource.slots.set

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `booking.v1.resource.slots.set` sets the weekly template of a resource — time slots that repeat every week.

The method replaces the entire set of resource slots: slots absent from the request are removed. An empty `slots` array returns error `1060`: a resource without a weekly template is closed for booking.

A new resource immediately gets a template based on the company schedule, so you only need to call the method to set custom working hours.

The template applies to all dates except dates with a separate schedule. Such dates are set by the [booking.v1.resource.dateslots.set](./booking-v1-resource-dateslots-set.md) method.

After a successful call, the [onBookingResourceUpdate](../events/on-booking-resource-update.md) event is triggered: slots are retained within the resource itself.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **resourceId***
[`integer`](../../../data-types.md) | Resource identifier.
Can be obtained using the methods [booking.v1.resource.add](../booking-v1-resource-add.md) and [booking.v1.resource.list](../booking-v1-resource-list.md) ||
|| **slots***
[`array`](../../../data-types.md) | An array of objects containing field values for setting time slots [(detailed description)](#slots) ||
|#

### Parameter slots {#slots}

#|
|| **Name**
`type` | **Description** ||
|| **from***
[`integer`](../../../data-types.md) | Time in minutes from the start of the day from which booking is available. Value in the range from 0 to 1440. For example, `540` means booking is available from 9:00 AM ||
|| **to***
[`integer`](../../../data-types.md) | Time in minutes from the start of the day until which booking is available. Value in the range from 0 to 1440 and strictly greater than `from`. For example, `1080` means booking is available until 6:00 PM ||
|| **timezone***
[`string`](../../../data-types.md) | Time zone in the IANA format relative to which the slot time is set. For example, `Europe/Berlin`.

An unknown time zone is silently replaced with `UTC` by the method ||
|| **weekDays***
[`array`](../../../data-types.md) | An array of available weekdays for the slot. Possible values:
- `Mon` — Monday
- `Tue` — Tuesday
- `Wed` — Wednesday
- `Thu` — Thursday
- `Fri` — Friday
- `Sat` — Saturday
- `Sun` — Sunday ||
|#

The booking duration is set by the `slotSize` field of the resource, which is changed by the [booking.v1.resource.update](../booking-v1-resource-update.md) method. If you pass the `slotSize` or `isCompanySchedule` fields in a slot object, the method ignores them.

The method also ignores the `id` field: slot identifiers are assigned by Bitrix24.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

The examples make resource `10` available from Monday to Friday from 9:00 AM to 6:00 PM in the `Europe/Berlin` time zone.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"resourceId":10,"slots":[{"from":540,"to":1080,"timezone":"Europe/Berlin","weekDays":["Mon","Tue","Wed","Thu","Fri"]}]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.resource.slots.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"resourceId":10,"slots":[{"from":540,"to":1080,"timezone":"Europe/Berlin","weekDays":["Mon","Tue","Wed","Thu","Fri"]}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.resource.slots.set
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
        method: 'booking.v1.resource.slots.set',
        params: {
          resourceId: 10,
          slots: [
            {
              from: 540,
              to: 1080,
              timezone: 'Europe/Berlin',
              weekDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
            },
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Slots set successfully:', result)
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
      async function setResourceSlots() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.resource.slots.set',
            params: {
              resourceId: 10,
              slots: [
                {
                  from: 540,
                  to: 1080,
                  timezone: 'Europe/Berlin',
                  weekDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
                },
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Slots set successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', setResourceSlots)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.booking.v1.resource.slots.set(
            resource_id=10,
            slots=[
                {
                    "from": 540,
                    "to": 1080,
                    "timezone": "Europe/Berlin",
                    "weekDays": [
                        "Mon",
                        "Tue",
                        "Wed",
                        "Thu",
                        "Fri",
                    ],
                },
            ],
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
                'booking.v1.resource.slots.set',
                [
                    'resourceId' => 10,
                    'slots'      => [
                        [
                            'from'     => 540,
                            'to'       => 1080,
                            'timezone' => 'Europe/Berlin',
                            'weekDays' => ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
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
        "booking.v1.resource.slots.set",
        {
            resourceId: 10,
            slots: [
                {
                    from: 540,
                    to: 1080,
                    timezone: "Europe/Berlin",
                    weekDays: ["Mon", "Tue", "Wed", "Thu", "Fri"],
                }
            ]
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
        'booking.v1.resource.slots.set',
        [
            'resourceId' => 10,
            'slots' => [
                [
                    'from' => 540,
                    'to' => 1080,
                    'timezone' => 'Europe/Berlin',
                    'weekDays' => ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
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
    res, err := client.Core().Call(ctx, "booking.v1.resource.slots.set", b24.Params{
    	"resourceId": 10,
    	"slots": []b24.Params{
    		{
    			"from":     540,
    			"to":       1080,
    			"timezone": "Europe/Berlin",
    			"weekDays": []string{"Mon", "Tue", "Wed", "Thu", "Fri"},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("booking.v1.resource.slots.set: %w", err)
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
        "resourceId": 10,
        "slots": [
            {
                "from": 540,
                "to": 1080,
                "timezone": "Europe/Berlin",
                "weekDays": ["Mon", "Tue", "Wed", "Thu", "Fri"]
            }
        ]
    });
    let result: Value = client.call_json("booking.v1.resource.slots.set", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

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
[`boolean`](../../../data-types.md) | Root element of the response, contains `true` in case of success  ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "1009",
    "error_description": "Resource not found"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `1009` | `Resource not found` | Resource with the specified `resourceId` not found ||
|| `0` | `Required fields: timezone` | The required `timezone` field is missing in the slot object ||
|| `422` | `Invalid range fields` | Invalid values in the slot object: `from`, `to`, or `weekDays` are not provided, `from` or `to` is outside the 0–1440 range, `from` is not less than `to`, or a weekday is empty or unknown. The method does not indicate which field or which slot caused the error ||
|| `422` | `Array's element must be array, string given` | An element of the `slots` array is not an object ||
|| `100` | `Could not find value for parameter {resourceId}` | The `resourceId` parameter is not provided ||
|| `100` | `Could not find value for parameter {slots}` | The `slots` parameter is not provided ||
|| `0` | `Booking tool is disabled. Please contact your administrator.` | The Booking tool is disabled in the Bitrix24 settings ||
|| `1007` | `Failed updating resource` | The resource could not be saved ||
|| `1060` | `Resource schedule is empty` | An empty `slots` array is passed ||
|| `1063` | `Failed locking resource schedule for writing` | Another request is changing the resource schedule at this moment. Retry the call later ||
|| `0` | `Feature is not available` | The Booking tool is not available on the current plan ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./booking-v1-resource-slots-list.md)
- [{#T}](./booking-v1-resource-slots-unset.md)
- [{#T}](../index.md)
- [{#T}](../booking-v1-resource-get.md)
- [{#T}](../events/on-booking-resource-update.md)
