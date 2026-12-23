# Create Deal for Booking booking.v1.booking.createDeal

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `booking.v1.booking.createDeal` creates a CRM deal and links it to a booking. For example, after a client books a consultation, an application can create a deal so that a manager handles the sale in CRM. To link an existing deal to a booking, use the [booking.v1.booking.externalData.set](./external-data/booking-v1-booking-externaldata-set.md) method.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **bookingId***
[`integer`](../../data-types.md) | Booking identifier.

Booking identifiers are returned by the [booking.v1.booking.list](./booking-v1-booking-list.md) method ||
|| **categoryId**
[`integer`](../../data-types.md) | Identifier of the deal pipeline. `0` is the default pipeline.

If the parameter is not passed, the method takes the pipeline from the `dealCategoryId` field of the booking resource, and if it is not set there, uses the default pipeline.

You can get the list of pipelines using the [crm.category.list](../../crm/universal/category/crm-category-list.md) method with `entityTypeId = 2` ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

The examples create a deal in the default pipeline for booking `25`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"bookingId":25,"categoryId":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.booking.createDeal
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"bookingId":25,"categoryId":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.booking.createDeal
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<number>({
        method: 'booking.v1.booking.createDeal',
        params: {
          bookingId: 25,
          categoryId: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Deal ID:', result)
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
      async function bookingCreatedeal() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.booking.createDeal',
            params: {
              bookingId: 25,
              categoryId: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Deal ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', bookingCreatedeal)
    </script>
    ```

- Python

    The method does not have a dedicated wrapper in `b24pysdk` yet. Call it using `call_method`.

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method="booking.v1.booking.createDeal",
            params={
                "bookingId": 25,
                "categoryId": 0,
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
                'booking.v1.booking.createDeal',
                [
                    'bookingId'  => 25,
                    'categoryId' => 0,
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
        "booking.v1.booking.createDeal",
        {
            bookingId: 25,
            categoryId: 0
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
        'booking.v1.booking.createDeal',
        [
            'bookingId'  => 25,
            'categoryId' => 0,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "booking.v1.booking.createDeal", b24.Params{
    	"bookingId":  25,
    	"categoryId": 0,
    })
    if err != nil {
    	return fmt.Errorf("booking.v1.booking.createDeal: %w", err)
    }

    var dealID int64
    if err := json.Unmarshal(res.Result, &dealID); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("deal created:", dealID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"bookingId": 25, "categoryId": 0});
    let result: Value = client.call_json("booking.v1.booking.createDeal", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": 10213,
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
[`integer`](../../data-types.md) | Identifier of the created deal. You can get the deal data using the [crm.item.get](../../crm/universal/crm-item-get.md) method with `entityTypeId = 2` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "1062",
    "error_description": "Deal is already linked to the booking"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `422` | `Invalid value of the bookingId field` | `bookingId` is not passed, or the value is not a positive integer ||
|| `422` | `Invalid value of the categoryId field` | `categoryId` is not an integer ||
|| `1021` | `Booking not found` | Booking with the specified `bookingId` not found ||
|| `1061` | `Deal category not found` | The pipeline with the specified `categoryId` is not found. The method does not create a deal ||
|| `1062` | `Deal is already linked to the booking` | A deal is already linked to the booking. The method does not create a second deal. The deal is linked automatically if the resource creates deals on its own — this is controlled by the `isDealCreationEnabled` field of the [booking.v1.resource.update](../resource/booking-v1-resource-update.md) method. You can check the link using the [booking.v1.booking.externalData.list](./external-data/booking-v1-booking-externaldata-list.md) method ||
|| `403` | `can not create deal` | The user does not have permission to create deals or access to the selected pipeline ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./booking-v1-booking-get.md)
- [{#T}](./external-data/booking-v1-booking-externaldata-list.md)
- [{#T}](./external-data/booking-v1-booking-externaldata-set.md)
- [{#T}](../resource/booking-v1-resource-update.md)
