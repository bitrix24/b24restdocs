# Get Date-Specific Schedule for Resource booking.v1.resource.dateslots.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `booking.v1.resource.dateslots.list` returns the schedule of a resource for specific dates within a period, as set by the [booking.v1.resource.dateslots.set](./booking-v1-resource-dateslots-set.md) method. For example, an application can show an administrator which dates during the holidays have reduced working hours or are unavailable for booking.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **resourceId***
[`integer`](../../../data-types.md) | Resource identifier.

Can be obtained using the methods [booking.v1.resource.add](../booking-v1-resource-add.md) and [booking.v1.resource.list](../booking-v1-resource-list.md) ||
|| **dateFrom***
[`string`](../../../data-types.md) | The first date of the period in the `YYYY-MM-DD` format ||
|| **dateTo***
[`string`](../../../data-types.md) | The last date of the period, inclusive, in the `YYYY-MM-DD` format. Not earlier than `dateFrom`; the period is no longer than 62 days ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

The examples retrieve the schedule of resource `15` for dates from December 28, 2026, to January 10, 2027.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"resourceId":15,"dateFrom":"2026-12-28","dateTo":"2027-01-10"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.resource.dateslots.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"resourceId":15,"dateFrom":"2026-12-28","dateTo":"2027-01-10","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.resource.dateslots.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type DateSlotsListResult = {
      dateSlots: {
        date: string
        slots: { from: number; to: number }[]
      }[]
    }

    try {
      const response = await $b24.actions.v2.call.make<DateSlotsListResult>({
        method: 'booking.v1.resource.dateslots.list',
        params: {
          resourceId: 15,
          dateFrom: '2026-12-28',
          dateTo: '2027-01-10',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Date slots:', result.dateSlots)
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
      async function resourceDateslotsList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.resource.dateslots.list',
            params: {
              resourceId: 15,
              dateFrom: '2026-12-28',
              dateTo: '2027-01-10',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Date slots:', result.dateSlots)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', resourceDateslotsList)
    </script>
    ```

- Python

    The method does not have a dedicated wrapper in `b24pysdk` yet. Call it using `call_method`.

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method="booking.v1.resource.dateslots.list",
            params={
                "resourceId": 15,
                "dateFrom": "2026-12-28",
                "dateTo": "2027-01-10",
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
                'booking.v1.resource.dateslots.list',
                [
                    'resourceId' => 15,
                    'dateFrom'   => '2026-12-28',
                    'dateTo'     => '2027-01-10',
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
        "booking.v1.resource.dateslots.list",
        {
            resourceId: 15,
            dateFrom: "2026-12-28",
            dateTo: "2027-01-10"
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
        'booking.v1.resource.dateslots.list',
        [
            'resourceId' => 15,
            'dateFrom'   => '2026-12-28',
            'dateTo'     => '2027-01-10',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "booking.v1.resource.dateslots.list", b24.Params{
    	"resourceId": 15,
    	"dateFrom":   "2026-12-28",
    	"dateTo":     "2027-01-10",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.v1.resource.dateslots.list: %w", err)
    }

    // The method wraps the response in an object with the "dateSlots" key.
    raw, ok := b24.Unwrap(res.Result, "dateSlots")
    if !ok {
    	return fmt.Errorf("no dateSlots key in the response")
    }

    var dates []struct {
    	Date  string `json:"date"`
    	Slots []struct {
    		From int `json:"from"`
    		To   int `json:"to"`
    	} `json:"slots"`
    }
    if err := json.Unmarshal(raw, &dates); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, d := range dates {
    	fmt.Println(d.Date, len(d.Slots))
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "resourceId": 15,
        "dateFrom": "2026-12-28",
        "dateTo": "2027-01-10"
    });
    let page = client.call("booking.v1.resource.dateslots.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "dateSlots": [
            {
                "date": "2026-12-31",
                "slots": [
                    {
                        "from": 600,
                        "to": 900
                    }
                ]
            },
            {
                "date": "2027-01-01",
                "slots": []
            }
        ]
    },
    "total": 2,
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
[`object`](../../../data-types.md) | Root element of the response. Contains the `dateSlots` field — an array of dates with their own schedule [(detailed description)](#dateSlots). If there are no such dates in the period, the array is empty. The method does not return dates without their own schedule: on those dates, the weekly template applies — it is returned by the [booking.v1.resource.slots.list](./booking-v1-resource-slots-list.md) method ||
|| **total**
[`integer`](../../../data-types.md) | Number of dates in the response ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### dateSlots Element {#dateSlots}

#|
|| **Name**
`type` | **Description** ||
|| **date**
[`string`](../../../data-types.md) | Date in the `YYYY-MM-DD` format ||
|| **slots**
[`array`](../../../data-types.md) | Resource working slots on this day: `from` and `to` are the time in minutes from the start of the day in the time zone of the weekly template. An empty array means the day is closed for booking ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "422",
    "error_description": "Invalid value of the dateTo field"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `1009` | `Resource not found` | Resource with the specified `resourceId` not found ||
|| `422` | `Invalid value of the dateFrom field` | The `dateFrom` date is not in the `YYYY-MM-DD` format ||
|| `422` | `Invalid value of the dateTo field` | The `dateTo` date is not in the `YYYY-MM-DD` format or is earlier than `dateFrom`, or the period is longer than 62 days ||
|| `100` | `Could not find value for parameter {dateFrom}` | The `dateFrom` parameter is not provided ||
|| `100` | `Could not find value for parameter {dateTo}` | The `dateTo` parameter is not provided ||
|| `100` | `Could not find value for parameter {resourceId}` | The `resourceId` parameter is not provided ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./booking-v1-resource-dateslots-set.md)
- [{#T}](./booking-v1-resource-dateslots-unset.md)
- [{#T}](./booking-v1-resource-slots-list.md)
