# Pay Invoice Through a Specific Payment System sale.paysystem.pay.invoice

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`pay_system`](../../scopes/permissions.md)
>
> Who can execute the method: a user with permissions to create and edit CRM invoices (legacy version)

{% note warning "DEPRECATED" %}

The development of this method has been halted. Use [sale.paysystem.pay.payment](../sale-pay-system-pay-payment.md).

{% endnote %}

This method is used to pay an invoice (legacy version) through a specific payment system. It is called after processing the response from the payment system.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#| 
|| **Name**
`type` | **Description** ||
|| **INVOICE_ID*** 
[`integer`](../../data-types.md) | Identifier of the legacy invoice. The service [crm.invoice.*](../../crm/outdated/invoice/index.md) is used to retrieve invoice information.
|| 
|| **PAY_SYSTEM_ID** 
[`sale_paysystem.ID`](../../sale/data-types.md) | Identifier of the payment system
|| 
|| **BX_REST_HANDLER** 
[`string`](../../data-types.md) | Symbolic identifier of the REST handler for the payment system.

You must provide either the `PAY_SYSTEM_ID` parameter or the `BX_REST_HANDLER`:
- When providing `PAY_SYSTEM_ID`, the payment system with the specified identifier is used.
- When providing `BX_REST_HANDLER`, the first found payment system with the specified handler is used.

If both parameters are provided, the `PAY_SYSTEM_ID` parameter takes precedence.
|| 
|#

## Code Examples

{% include [Note on Examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"INVOICE_ID":2,"PAY_SYSTEM_ID":31}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paysystem.pay.invoice
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"INVOICE_ID":2,"PAY_SYSTEM_ID":31,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paysystem.pay.invoice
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
        method: 'sale.paysystem.pay.invoice',
        params: {
          INVOICE_ID: 2,
          PAY_SYSTEM_ID: 31,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Invoice paid successfully:', result)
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
      async function payInvoice() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.paysystem.pay.invoice',
            params: {
              INVOICE_ID: 2,
              PAY_SYSTEM_ID: 31,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Invoice paid successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', payInvoice)
    </script>
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'sale.paysystem.pay.invoice',
                [
                    'INVOICE_ID'    => 2,
                    'PAY_SYSTEM_ID' => 31,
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
        echo 'Error paying invoice: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod('sale.paysystem.pay.invoice', {
        "INVOICE_ID": 2,
        "PAY_SYSTEM_ID": 31,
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
        'sale.paysystem.pay.invoice',
        [
            'INVOICE_ID' => 2,
            'PAY_SYSTEM_ID' => 31
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sale.paysystem.pay.invoice", b24.Params{
    	"INVOICE_ID":    2,
    	"PAY_SYSTEM_ID": 31,
    })
    if err != nil {
    	return fmt.Errorf("sale.paysystem.pay.invoice: %w", err)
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
    let params = json!({"INVOICE_ID": 2, "PAY_SYSTEM_ID": 31});
    let result: Value = client.call_json("sale.paysystem.pay.invoice", &params).await?;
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
[`boolean`](../../data-types.md) | Result of the invoice payment ||
|| **time**
[`time`](../../data-types.md) | Information about the execution time of the request ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "ERROR_CHECK_FAILURE",
    "error_description": "Pay system not found"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#| 
|| **Code** | **Description** | **Status** ||
|| `ACCESS_DENIED` | Insufficient permissions to pay the invoice | 403 ||
|| `ERROR_CHECK_FAILURE` | One of the required fields is missing, the payment system with the specified REST handler was not found, or the invoice with the specified `ID` was not found (details can be found in the error description) | 400 ||
|| `ERROR_PAY_INVOICE_NOT_SUPPORTED` | Invoice payments are not supported on the account | 400 ||
|| `ERROR_INTERNAL_INVOICE_NOT_FOUND` | Invoice with the specified `ID` was not found | 400 ||
|| `ERROR_PROCESS_REQUEST_RESULT` | Payment system with the specified `ID` was not found or an error occurred while processing the request by the payment system (details can be found in the error description) | 400 ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./sale-pay-system-settings-invoice-get.md)
