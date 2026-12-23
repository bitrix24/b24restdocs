# Find Dates with Available Time v 3.0 booking.availability.dates

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../scopes/permissions.md)
>
> Who can execute the method: any user

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../rest-v3.md).

{% endnote %}

The `booking.availability.dates` method returns the dates on which the selected resources, or the resources that provide the selected services, have available booking time. The search period is up to 62 days.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **dateFrom***
[`string`](../data-types.md) | Start of the period in the `Y-m-d` format ||
|| **dateTo***
[`string`](../data-types.md) | End of the period in the `Y-m-d` format. The period includes both dates ||
|| **timezone***
[`string`](../data-types.md) | Time zone in the IANA format, for example, `Europe/Berlin`. The method calculates the period dates in this time zone ||
|| **resourceIds**
[`array`](../data-types.md) | Resource identifiers — from 1 to 50 positive numbers. A time is suitable if all the listed resources are available at that moment.

Pass `resourceIds` or `skuIds`, but not both parameters. You can retrieve resource identifiers with the [booking.resource.list](./resource/booking-resource-list-rest-v3.md) method ||
|| **skuIds**
[`array`](../data-types.md) | Catalog service identifiers — from 1 to 50 positive numbers. The method searches for time separately for each resource that provides all the listed services. You can retrieve the list of services with the [catalog.product.service.list](../catalog/product/service/catalog-product-service-list.md) method ||
|#

The method does not accept the `rescheduleBookingId` parameter. Available time on specific dates is returned by the [booking.availability.slots](./booking-availability-slots-rest-v3.md) method.

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/booking.availability.dates`

{% endnote %}

The examples retrieve the dates in January 2027 on which resource `99` has available time.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"dateFrom":"2027-01-01","dateTo":"2027-01-31","timezone":"Europe/Berlin","resourceIds":[99]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.availability.dates
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"dateFrom":"2027-01-01","dateTo":"2027-01-31","timezone":"Europe/Berlin","resourceIds":[99],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.availability.dates
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      item: {
        dates: string[]
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.availability.dates',
        params: {
          dateFrom: '2027-01-01',
          dateTo: '2027-01-31',
          timezone: 'Europe/Berlin',
          resourceIds: [99],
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
      async function callAvailabilityDates() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.availability.dates',
            params: {
              dateFrom: '2027-01-01',
              dateTo: '2027-01-31',
              timezone: 'Europe/Berlin',
              resourceIds: [99],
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

      document.addEventListener('DOMContentLoaded', callAvailabilityDates)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.availability.dates"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "dateFrom": "2027-01-01",
                "dateTo": "2027-01-31",
                "timezone": "Europe/Berlin",
                "resourceIds": [99],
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
                'booking.availability.dates',
                [
                    'dateFrom' => '2027-01-01',
                    'dateTo' => '2027-01-31',
                    'timezone' => 'Europe/Berlin',
                    'resourceIds' => [99],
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
        'booking.availability.dates',
        {
            dateFrom: '2027-01-01',
            dateTo: '2027-01-31',
            timezone: 'Europe/Berlin',
            resourceIds: [99],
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
        'booking.availability.dates',
        [
            'dateFrom' => '2027-01-01',
            'dateTo' => '2027-01-31',
            'timezone' => 'Europe/Berlin',
            'resourceIds' => [99],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "booking.availability.dates", b24.Params{
    	"dateFrom":    "2027-01-01",
    	"dateTo":      "2027-01-31",
    	"timezone":    "Europe/Berlin",
    	"resourceIds": []int{99},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.availability.dates: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("the response has no item key")
    }

    var item struct {
    	Dates []string `json:"dates"`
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
        "dateFrom": "2027-01-01",
        "dateTo": "2027-01-31",
        "timezone": "Europe/Berlin",
        "resourceIds": [99]
    });
    let result: Value = client.call_json("booking.availability.dates", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "dates": [
                "2027-01-01",
                "2027-01-04",
                "2027-01-05",
                "2027-01-06",
                "2027-01-07",
                "2027-01-08",
                "2027-01-11",
                "2027-01-12",
                "2027-01-13",
                "2027-01-14",
                "2027-01-15",
                "2027-01-18",
                "2027-01-19",
                "2027-01-20",
                "2027-01-21",
                "2027-01-22",
                "2027-01-25",
                "2027-01-26",
                "2027-01-27",
                "2027-01-28",
                "2027-01-29"
            ]
        }
    },
    "time": {
        "start": 1797328480.642698,
        "finish": 1797328480.678621,
        "duration": 0.035923004150390625,
        "processing": 0.021962881088256836,
        "date_start": "2026-12-15T12:54:40+01:00",
        "date_finish": "2026-12-15T12:54:40+01:00",
        "operating_reset_at": 1797329040,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../data-types.md) | Object with response data ||
|| **result.item**
[`object`](../data-types.md) | Object with the search result ||
|| **result.item.dates**
[`array`](../data-types.md) | Dates in the `Y-m-d` format in the time zone from the request ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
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
                "message": "The period exceeds 62 calendar days.",
                "field": "dateTo"
            }
        ]
    }
}
```

{% include notitle [Error handling](../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `dateTo` | The period exceeds 62 calendar days. | Shorten the period to 62 days ||
|| `resourceIds` | Exactly one of resourceIds or skuIds is required. | Pass one of the parameters: `resourceIds` or `skuIds` ||
|| `resourceIds` | Positive integer identifiers are required. | Pass the identifiers as numbers, not strings ||
|| `resourceIds` | Every resource must exist and be readable. | Check the identifiers with the [booking.resource.list](./resource/booking-resource-list-rest-v3.md) method ||
|| `skuIds` | Every service must exist. | Check the service identifiers with the [catalog.product.service.list](../catalog/product/service/catalog-product-service-list.md) method ||
|| `timezone` | A valid timezone identifier is required. | Pass the time zone in the IANA format, for example, `Europe/Berlin` ||
|| `rescheduleBookingId` | Unsupported request parameter. | Remove `rescheduleBookingId` from the request: the method does not support it ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `booking.availability.Dates` was not found | Write the method name in lowercase: `booking.availability.dates` ||
|#

{% include [System errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./booking-availability-slots-rest-v3.md)
- [{#T}](./resource/slots/booking-resource-dateslots-list-rest-v3.md)
- [{#T}](./index.md)
