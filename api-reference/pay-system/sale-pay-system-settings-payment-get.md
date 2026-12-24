# Get Payment System Settings for a Specific Payment sale.paysystem.settings.payment.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`pay_system`](../scopes/permissions.md)
>
> Who can execute the method: a user with permission to create or edit orders in CRM and permission to read the `PAYMENT_ID` payment

The method `sale.paysystem.settings.payment.get` returns the payment system settings values substituted for a specific payment.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **PAYMENT_ID***
[`sale_order_payment.id`](../sale/data-types.md#sale_order_payment) | Payment identifier. You can retrieve the identifier with the [sale.payment.list](../sale/payment/sale-payment-list.md) method.

The payment must be linked to the payment system from `PAY_SYSTEM_ID`: the `paySystemId` field of the payment must contain this identifier
||
|| **PAY_SYSTEM_ID***
[`sale_paysystem.ID`](../sale/data-types.md#sale_paysystem) | Payment system identifier. You can retrieve the identifier with the [sale.paysystem.list](./sale-pay-system-list.md) method.

The payment system must run on a REST handler added with the [sale.paysystem.handler.add](./sale-pay-system-handler-add.md) method. For payment systems on system handlers, the method returns the `ACCESS_DENIED` error. If the handler was added by an application, another application cannot retrieve the settings
||
|#

## Code Examples

{% include [Note on Examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"PAYMENT_ID":673,"PAY_SYSTEM_ID":45}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paysystem.settings.payment.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"PAYMENT_ID":673,"PAY_SYSTEM_ID":45,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paysystem.settings.payment.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PaySystemSettingsResult = Record<string, string | number | null>

    try {
      const response = await $b24.actions.v2.call.make<PaySystemSettingsResult>({
        method: 'sale.paysystem.settings.payment.get',
        params: {
          PAYMENT_ID: 673,
          PAY_SYSTEM_ID: 45,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Pay system settings:', result)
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
      async function getPaySystemSettingsForPayment() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.paysystem.settings.payment.get',
            params: {
              PAYMENT_ID: 673,
              PAY_SYSTEM_ID: 45,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Pay system settings:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getPaySystemSettingsForPayment)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.paysystem.settings.payment.get(
            payment_id=673,
            pay_system_id=45,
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
                'sale.paysystem.settings.payment.get',
                [
                    'PAYMENT_ID'    => 673,
                    'PAY_SYSTEM_ID' => 45,
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        // Your logic for processing data
        processData($result);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting payment settings: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod('sale.paysystem.settings.payment.get', {
            "PAYMENT_ID": 673,
            "PAY_SYSTEM_ID": 45
        }, 
        function(result) 
        { 
            if(result.error()) 
            {
                console.error(result.error()); 
            }
            else 
            { 
                console.dir(result.data()); 
            } 
        } 
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.paysystem.settings.payment.get',
        [
            'PAYMENT_ID' => 673,
            'PAY_SYSTEM_ID' => 45
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sale.paysystem.settings.payment.get", b24.Params{
    	"PAYMENT_ID":    673,
    	"PAY_SYSTEM_ID": 45,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.paysystem.settings.payment.get: %w", err)
    }

    // keys are codes from the handler's CODES; values are strings, numbers, or null
    var settings map[string]any
    if err := json.Unmarshal(res.Result, &settings); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(settings["REST_SERVICE_ID"], settings["PAYMENT_SHOULD_PAY"])
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"PAYMENT_ID": 673, "PAY_SYSTEM_ID": 45});
    let result: Value = client.call_json("sale.paysystem.settings.payment.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "REST_SERVICE_ID": "shop-001",
        "REST_SERVICE_KEY": "sk_live_7f3a",
        "PAYMENT_ID": "1203/1",
        "PAYMENT_SHOULD_PAY": 100,
        "PS_WORK_MODE": "REGULAR"
    },
    "time": {
        "start": 1712135335.026931,
        "finish": 1712135335.407762,
        "duration": 0.3808310031890869,
        "processing": 0.0336611270904541,
        "date_start": "2024-04-03T11:08:55+02:00",
        "date_finish": "2024-04-03T11:08:55+02:00",
        "operating_reset_at": 1705765533,
        "operating": 3.3076241016387939
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../data-types.md) | Payment system settings for the payment. The keys of the object are the parameter codes from `CODES` specified when adding the handler with the [sale.paysystem.handler.add](./sale-pay-system-handler-add.md) method.

The values are the resulting parameter values for this payment:
- for the `VALUE` source — the value from the payment system settings, for example `shop-001`
- for other sources, such as `PAYMENT` or `ORDER` — the value of the payment or order field: the payment number `1203/1`, the amount `100`
- `null` — the value is not set, or the order does not have such a field

A value can be a string or a number. The method takes the settings for the payer type of the order, or the common settings if there are no separate settings for it. Sources and field codes without substitution are returned by the [sale.paysystem.settings.get](./sale-pay-system-settings-get.md) method
||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error": "ERROR_CHECK_FAILURE",
    "error_description": "Pay system not found"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `403` | `ACCESS_DENIED` | Access denied! | Insufficient permissions: no permission to create or edit orders, no permission to read the payment, the payment system runs on a system handler, or the handler was added by another application ||
|| `400` | `ERROR_CHECK_FAILURE` | Empty field PAY_SYSTEM_ID! | The `PAY_SYSTEM_ID` parameter is not passed ||
|| `400` | `ERROR_CHECK_FAILURE` | Empty field PAYMENT_ID | The `PAYMENT_ID` parameter is not passed ||
|| `400` | `ERROR_CHECK_FAILURE` | Pay system not found | A payment system with the specified `PAY_SYSTEM_ID` is not found. The `sale.paysystem.update` and `sale.paysystem.delete` methods return a different code in this case — `ERROR_PAY_SYSTEM_NOT_FOUND` ||
|| `400` | `ERROR_CHECK_FAILURE` | Payment with ID=673 and PAY_SYSTEM_ID=45 not found | The payment is not found or is linked to another payment system. The error text contains the passed identifiers ||
|| `400` | `ERROR_INTERNAL_ORDER_NOT_FOUND` | Order #1203 not found | The order to which the payment is linked is not found. The error text contains the order identifier ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./sale-pay-system-handler-add.md)
- [{#T}](./sale-pay-system-handler-update.md)
- [{#T}](./sale-pay-system-handler-list.md)
- [{#T}](./sale-pay-system-handler-delete.md)
- [{#T}](./sale-pay-system-add.md)
- [{#T}](./sale-pay-system-update.md)
- [{#T}](./sale-pay-system-list.md)
- [{#T}](./sale-pay-system-delete.md)
- [{#T}](./sale-pay-system-settings-get.md)
- [{#T}](./sale-pay-system-settings-update.md)
- [{#T}](./sale-pay-system-pay-payment.md)
