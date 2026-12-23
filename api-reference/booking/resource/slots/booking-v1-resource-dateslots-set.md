# Set Date-Specific Schedule for Resource booking.v1.resource.dateslots.set

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `booking.v1.resource.dateslots.set` sets a resource's schedule for specific dates: a shortened day, a day off, or different working hours. On these dates, the schedule replaces the weekly template set by the [booking.v1.resource.slots.set](./booking-v1-resource-slots-set.md) method. For example, before the holidays, an application can reduce working hours on December 31 and disable booking for January 1.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **resourceId***
[`integer`](../../../data-types.md) | Resource identifier.

Can be obtained using the methods [booking.v1.resource.add](../booking-v1-resource-add.md) and [booking.v1.resource.list](../booking-v1-resource-list.md) ||
|| **dates***
[`array`](../../../data-types.md) | Array of dates with a schedule, from 1 to 62 elements [(detailed description)](#dates).

The method does not change dates that are not in the request. To return a date to the weekly template, call the [booking.v1.resource.dateslots.unset](./booking-v1-resource-dateslots-unset.md) method ||
|#

### Parameter dates {#dates}

#|
|| **Name**
`type` | **Description** ||
|| **date***
[`string`](../../../data-types.md) | Date in the `YYYY-MM-DD` format. Each date can appear in the array only once ||
|| **slots***
[`array`](../../../data-types.md) | Resource working slots on this day [(detailed description)](#slots).

An empty array `[]` closes the day: booking on this date is not possible ||
|#

BX24.js and CRest do not pass an empty array. Pass an empty string `""` instead.

### Parameter slots {#slots}

#|
|| **Name**
`type` | **Description** ||
|| **from***
[`integer`](../../../data-types.md) | Time in minutes from the start of the day from which booking is available. For example, `600` means from 10:00 AM ||
|| **to***
[`integer`](../../../data-types.md) | Time in minutes from the start of the day until which booking is available. Greater than `from` and no more than 1440. For example, `900` means until 3:00 PM ||
|#

The method counts time in the time zone of the resource's weekly template, which is returned in the `timezone` field of the [booking.v1.resource.slots.list](./booking-v1-resource-slots-list.md) method.

The method merges overlapping and adjacent slots: the slots 10:00–12:00 and 11:40–13:20 are retained as 10:00–13:20.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

The examples set a shortened day for resource `15` on December 31, 2026 — from 10:00 AM to 3:00 PM.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"resourceId":15,"dates":[{"date":"2026-12-31","slots":[{"from":600,"to":900}]}]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.resource.dateslots.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"resourceId":15,"dates":[{"date":"2026-12-31","slots":[{"from":600,"to":900}]}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.resource.dateslots.set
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
        method: 'booking.v1.resource.dateslots.set',
        params: {
          resourceId: 15,
          dates: [
            {
              date: '2026-12-31',
              slots: [
                {
                  from: 600,
                  to: 900,
                },
              ],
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
        console.info('Date slots set:', result)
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
      async function resourceDateslotsSet() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.resource.dateslots.set',
            params: {
              resourceId: 15,
              dates: [
                {
                  date: '2026-12-31',
                  slots: [
                    {
                      from: 600,
                      to: 900,
                    },
                  ],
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
          console.info('Date slots set:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', resourceDateslotsSet)
    </script>
    ```

- Python

    The method does not have a dedicated wrapper in `b24pysdk` yet. Call it using `call_method`.

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method="booking.v1.resource.dateslots.set",
            params={
                "resourceId": 15,
                "dates": [
                    {
                        "date": "2026-12-31",
                        "slots": [
                            {
                                "from": 600,
                                "to": 900,
                            },
                        ],
                    },
                ],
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
                'booking.v1.resource.dateslots.set',
                [
                    'resourceId' => 15,
                    'dates'      => [
                        [
                            'date'  => '2026-12-31',
                            'slots' => [
                                [
                                    'from' => 600,
                                    'to'   => 900,
                                ],
                            ],
                        ],
                    ],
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
        "booking.v1.resource.dateslots.set",
        {
            resourceId: 15,
            dates: [
                {
                    date: "2026-12-31",
                    slots: [
                        {
                            from: 600,
                            to: 900
                        }
                    ]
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
        'booking.v1.resource.dateslots.set',
        [
            'resourceId' => 15,
            'dates'      => [
                [
                    'date'  => '2026-12-31',
                    'slots' => [
                        [
                            'from' => 600,
                            'to'   => 900,
                        ],
                    ],
                ],
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "booking.v1.resource.dateslots.set", b24.Params{
    	"resourceId": 15,
    	"dates":      []b24.Params{
    		{
    			"date":  "2026-12-31",
    			"slots": []b24.Params{
    				{
    					"from": 600,
    					"to":   900,
    				},
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("booking.v1.resource.dateslots.set: %w", err)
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
        "resourceId": 15,
        "dates": [
            {
                "date": "2026-12-31",
                "slots": [{"from": 600, "to": 900}]
            }
        ]
    });
    let result: Value = client.call_json("booking.v1.resource.dateslots.set", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": true,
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
[`boolean`](../../../data-types.md) | Root element of the response, contains `true` in case of success ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "422",
    "error_description": "Invalid value of the slots field"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `1009` | `Resource not found` | Resource with the specified `resourceId` not found ||
|| `422` | `Invalid value of the dates field` | An empty `dates` array or more than 62 dates is passed ||
|| `422` | `Invalid value of the date field` | The date is not in the `YYYY-MM-DD` format, or the same date is passed twice ||
|| `422` | `Invalid value of the slots field` | Invalid values in `slots`: the parameter is not passed, a slot has no `from` or `to`, `from` is not less than `to`, or the time is outside the 0–1440 range ||
|| `422` | `Array's element must be array, string given` | An element of the `dates` array is not an object ||
|| `100` | `Could not find value for parameter {dates}` | The `dates` parameter is not provided ||
|| `100` | `Could not find value for parameter {resourceId}` | The `resourceId` parameter is not provided ||
|| `1063` | `Failed locking resource schedule for writing` | Another request is changing the resource schedule at this moment. Retry the call later ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./booking-v1-resource-dateslots-list.md)
- [{#T}](./booking-v1-resource-dateslots-unset.md)
- [{#T}](./booking-v1-resource-slots-set.md)
- [{#T}](../../booking-v1-availability-slots.md)
