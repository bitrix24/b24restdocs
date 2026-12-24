# Pay for an Order via a Specific Payment System sale.paysystem.pay.payment

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`pay_system`](../scopes/permissions.md)
>
> Who can execute the method: a user with permission to create or edit orders in CRM

The method `sale.paysystem.pay.payment` marks an order payment as paid after the payment service has confirmed the transaction.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#| 
|| **Name**
`type` | **Description** ||
|| **PAYMENT_ID*** 
[`sale_order_payment.id`](../sale/data-types.md#sale_order_payment) | Identifier of the payment to be marked as paid. You can retrieve the identifier with the [sale.payment.list](../sale/payment/sale-payment-list.md) method.

The payment must be linked to the payment system from `PAY_SYSTEM_ID`: the `paySystemId` field of the payment must contain this identifier. The order of the payment must not be canceled
|| 
|| **PAY_SYSTEM_ID*** 
[`sale_paysystem.ID`](../sale/data-types.md#sale_paysystem) | Identifier of the payment system through which the payment was made. You can retrieve the identifier with the [sale.paysystem.list](./sale-pay-system-list.md) method
|| 
|| **PS_INVOICE_ID**
[`string`](../data-types.md) | Payment identifier in the payment service. Saved to the `psInvoiceId` field of the payment
||
|| **PS_STATUS_CODE**
[`string`](../data-types.md) | Payment status code in the payment service, for example `succeeded`. Saved to the `psStatusCode` field of the payment. Defaults to `Y`
||
|| **PS_STATUS_DESCRIPTION**
[`string`](../data-types.md) | Payment status description. Saved to the `psStatusDescription` field of the payment
||
|| **PS_STATUS_MESSAGE**
[`string`](../data-types.md) | Payment service message about the payment. Saved to the `psStatusMessage` field of the payment
||
|| **PS_SUM**
[`double`](../data-types.md) | Amount confirmed by the payment service. Saved to the `psSum` field of the payment. The parameter does not change the payment amount `sum`
||
|| **PS_CURRENCY**
[`string`](../data-types.md) | Currency of the `PS_SUM` amount, for example `EUR`. Saved to the `psCurrency` field of the payment
||
|| **PS_CARD_NUMBER**
[`string`](../data-types.md) | Masked number of the card the customer paid with, for example `424242******4242`
||
|| **PS_RECURRING_TOKEN**
[`string`](../data-types.md) | Payment service token for recurring charges without customer involvement
||
|#

Parameters with the `PS_` prefix are optional. The method saves them in the payment together with the `psStatus` = `Y` flag, the payment service response date `psResponseDate`, and the payment date `payVoucherDate`. You can check the saved data with the [sale.payment.get](../sale/payment/sale-payment-get.md) method.

## Code Examples

{% include [Note on Examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"PAYMENT_ID":673,"PAY_SYSTEM_ID":45,"PS_INVOICE_ID":"txn_20261224_0042","PS_STATUS_CODE":"succeeded","PS_SUM":100,"PS_CURRENCY":"EUR"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paysystem.pay.payment
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"PAYMENT_ID":673,"PAY_SYSTEM_ID":45,"PS_INVOICE_ID":"txn_20261224_0042","PS_STATUS_CODE":"succeeded","PS_SUM":100,"PS_CURRENCY":"EUR","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paysystem.pay.payment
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
        method: 'sale.paysystem.pay.payment',
        params: {
          PAYMENT_ID: 673,
          PAY_SYSTEM_ID: 45,
          PS_INVOICE_ID: 'txn_20261224_0042',
          PS_STATUS_CODE: 'succeeded',
          PS_SUM: 100,
          PS_CURRENCY: 'EUR',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Payment processed:', result)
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
      async function payPayment() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.paysystem.pay.payment',
            params: {
              PAYMENT_ID: 673,
              PAY_SYSTEM_ID: 45,
              PS_INVOICE_ID: 'txn_20261224_0042',
              PS_STATUS_CODE: 'succeeded',
              PS_SUM: 100,
              PS_CURRENCY: 'EUR',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Payment processed:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', payPayment)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.paysystem.pay.payment(
            payment_id=673,
            paysystem_id=45,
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
                'sale.paysystem.pay.payment',
                [
                    'PAYMENT_ID'     => 673,
                    'PAY_SYSTEM_ID'  => 45,
                    'PS_INVOICE_ID'  => 'txn_20261224_0042',
                    'PS_STATUS_CODE' => 'succeeded',
                    'PS_SUM'         => 100,
                    'PS_CURRENCY'    => 'EUR',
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
    BX24.callMethod('sale.paysystem.pay.payment', {
            "PAYMENT_ID": 673,
            "PAY_SYSTEM_ID": 45,
            "PS_INVOICE_ID": "txn_20261224_0042",
            "PS_STATUS_CODE": "succeeded",
            "PS_SUM": 100,
            "PS_CURRENCY": "EUR",
        }, 
        function(result) 
        { 
            if (result.error()) 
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
        'sale.paysystem.pay.payment',
        [
            'PAYMENT_ID' => 673,
            'PAY_SYSTEM_ID' => 45,
            'PS_INVOICE_ID' => 'txn_20261224_0042',
            'PS_STATUS_CODE' => 'succeeded',
            'PS_SUM' => 100,
            'PS_CURRENCY' => 'EUR'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sale.paysystem.pay.payment", b24.Params{
    	"PAYMENT_ID":     673,
    	"PAY_SYSTEM_ID":  45,
    	"PS_INVOICE_ID":  "txn_20261224_0042",
    	"PS_STATUS_CODE": "succeeded",
    	"PS_SUM":         100,
    	"PS_CURRENCY":    "EUR",
    })
    if err != nil {
    	return fmt.Errorf("sale.paysystem.pay.payment: %w", err)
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
        "PAYMENT_ID": 673,
        "PAY_SYSTEM_ID": 45,
        "PS_INVOICE_ID": "txn_20261224_0042",
        "PS_STATUS_CODE": "succeeded",
        "PS_SUM": 100,
        "PS_CURRENCY": "EUR"
    });
    let result: Value = client.call_json("sale.paysystem.pay.payment", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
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
[`boolean`](../data-types.md) | `true` — the payment is marked as paid: the `paid` field of the payment takes the value `Y`, and `datePaid` records the time of the call.

A repeated call for an already paid payment also returns `true`. You can remove the paid mark with the [sale.payment.update](../sale/payment/sale-payment-update.md) method ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error": "ERROR_PROCESS_REQUEST_RESULT",
    "error_description": "Order #1203 canceled"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#| 
|| **Status** | **Code** | **Description** | **Value** ||
|| `403` | `ACCESS_DENIED` | Access denied! | No permission to create or edit orders ||
|| `400` | `ERROR_CHECK_FAILURE` | Empty field PAY_SYSTEM_ID! | The `PAY_SYSTEM_ID` parameter is not passed ||
|| `400` | `ERROR_CHECK_FAILURE` | Pay system not found | A payment system with the specified `PAY_SYSTEM_ID` is not found. The `sale.paysystem.update` and `sale.paysystem.delete` methods return a different code in this case — `ERROR_PAY_SYSTEM_NOT_FOUND` ||
|| `400` | `ERROR_CHECK_FAILURE` | Empty field PAYMENT_ID | The `PAYMENT_ID` parameter is not passed ||
|| `400` | `ERROR_CHECK_FAILURE` | Payment with ID=673 and PAY_SYSTEM_ID=45 not found | The payment is not found or is linked to another payment system. The error text contains the passed identifiers ||
|| `400` | `ERROR_PROCESS_REQUEST_RESULT` | Order #1203 canceled | The order to which the payment belongs is canceled. The error text contains the order number ||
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
- [{#T}](./sale-pay-system-settings-payment-get.md)
- [{#T}](../sale/payment/sale-payment-get.md)
