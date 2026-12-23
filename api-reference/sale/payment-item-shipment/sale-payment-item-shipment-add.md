# Add Payment Binding to Shipment sale.paymentitemshipment.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to modify data in the Online Store

The method `sale.paymentitemshipment.add` adds a payment binding to a shipment.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Field values for creating a payment binding to a shipment [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **shipmentId***
[`sale_order_shipment.id`](../data-types.md#sale_order_shipment) | Shipment identifier. You can retrieve the identifier using the [sale.shipment.list](../shipment/sale-shipment-list.md) method ||
|| **paymentId***
[`sale_order_payment.id`](../data-types.md#sale_order_payment) | Identifier of a payment from the same order as the shipment. You can retrieve the identifier using the [sale.payment.list](../payment/sale-payment-list.md) method ||
|| **xmlId**
[`string`](../../data-types.md) | External identifier of the binding, for example, the record code in an external accounting system. If not passed, it is generated automatically in the format `bx_6b1a62a4c0417` ||
|#

{% note info "" %}

If a new payment has no bindings of its own, the [sale.payment.add](../payment/sale-payment-add.md) method automatically binds it to all existing non-system shipments of the order. Check the bindings using [sale.paymentitemshipment.list](./sale-payment-item-shipment-list.md): binding the same pair again returns the error `201250000001`. A shipment added after the payment must be bound using this method.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"shipmentId":2471,"paymentId":1025,"xmlId":"erp-shipment-2471"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paymentitemshipment.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"shipmentId":2471,"paymentId":1025,"xmlId":"erp-shipment-2471"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paymentitemshipment.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PaymentItemShipmentAddResult = {
      paymentItemShipment: {
        dateInsert: ISODate | null
        id: number
        paymentId: number
        shipmentId: number
        xmlId: string | null
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<PaymentItemShipmentAddResult>({
        method: 'sale.paymentitemshipment.add',
        params: {
          fields: {
            shipmentId: 2471,
            paymentId: 1025,
            xmlId: 'erp-shipment-2471',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.paymentItemShipment)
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
      async function addPaymentItemShipment() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.paymentitemshipment.add',
            params: {
              fields: {
                shipmentId: 2471,
                paymentId: 1025,
                xmlId: 'erp-shipment-2471',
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
          console.info(result.paymentItemShipment)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addPaymentItemShipment)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "shipmentId": 2471,
        "paymentId": 1025,
        "xmlId": "erp-shipment-2471",
    }

    try:
        bitrix_response = client.sale.paymentitemshipment.add(
            fields=fields,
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
                'sale.paymentitemshipment.add',
                [
                    'fields' => [
                        'shipmentId' => 2471,
                        'paymentId' => 1025,
                        'xmlId'     => 'erp-shipment-2471',
                    ],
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
        echo 'Error adding payment item shipment: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.paymentitemshipment.add', {
            fields: {
                shipmentId: 2471,
                paymentId: 1025,
                xmlId: 'erp-shipment-2471',
            }
        },
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.paymentitemshipment.add',
        [
            'fields' => [
                'shipmentId' => 2471,
                'paymentId' => 1025,
                'xmlId' => 'erp-shipment-2471',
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
    res, err := client.Core().Call(ctx, "sale.paymentitemshipment.add", b24.Params{
    	"fields": b24.Params{
    		"shipmentId": 2471,
    		"paymentId":  1025,
    		"xmlId":      "erp-shipment-2471",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.paymentitemshipment.add: %w", err)
    }

    // The method wraps the response in an object with the "paymentItemShipment" key.
    raw, ok := b24.Unwrap(res.Result, "paymentItemShipment")
    if !ok {
    	return fmt.Errorf("no paymentItemShipment key in the response")
    }

    var item struct {
    	DateInsert string `json:"dateInsert"`
    	ID         b24.ID `json:"id"`
    	PaymentID  b24.ID `json:"paymentId"`
    	ShipmentID b24.ID `json:"shipmentId"`
    	XmlID      string `json:"xmlId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.DateInsert, item.ID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "shipmentId": 2471,
            "paymentId": 1025,
            "xmlId": "erp-shipment-2471"
        }
    });
    let result: Value = client.call_json("sale.paymentitemshipment.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "paymentItemShipment": {
            "dateInsert": "2026-12-10T09:27:56+01:00",
            "id": 1181,
            "paymentId": 1025,
            "shipmentId": 2471,
            "xmlId": "erp-shipment-2471"
        }
    },
    "time": {
        "start": 1796891276.418251,
        "finish": 1796891276.987504,
        "duration": 0.5692529678344727,
        "processing": 0,
        "date_start": "2026-12-10T09:27:56+01:00",
        "date_finish": "2026-12-10T09:27:56+01:00",
        "operating_reset_at": 1796891876,
        "operating": 0.3105630874633789
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response ||
|| **paymentItemShipment**
[`sale_payment_item_shipment`](../data-types.md#sale_payment_item_shipment) | Object with the data of the created payment binding to the shipment. Pass the `id` identifier to the [sale.paymentitemshipment.get](./sale-payment-item-shipment-get.md), [sale.paymentitemshipment.update](./sale-payment-item-shipment-update.md), and [sale.paymentitemshipment.delete](./sale-payment-item-shipment-delete.md) methods ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "201250000001",
    "error_description": "Duplicate entry for key [shipmentId, paymentId]"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `201250000001` | Duplicate entry for key [shipmentId, paymentId] | The payment is already bound to this shipment. To change the `xmlId` of an existing binding, use the [sale.paymentitemshipment.update](./sale-payment-item-shipment-update.md) method ||
|| `400` | `201240400002` | payment not exists | The payment was not found, belongs to a different order than the shipment, or a non-numeric value was passed in `paymentId` ||
|| `400` | `201240400003` | shipment not exists | The shipment was not found, or a non-numeric value was passed in `shipmentId` ||
|| `400` | `0` | Required fields: paymentId, shipmentId | Required fields were not passed. The text lists the missing fields, for example `Required fields: paymentId` ||
|| `400` | `100` | Could not find value for parameter {fields} | The `fields` parameter was not passed ||
|| `400` | `100` | Invalid value {abc} to match with parameter {fields}. Should be value of type array. | A value other than an object was passed in `fields`. The text includes the passed value ||
|| `400` | `200040300020` | Access Denied | No permission to modify data in the Online Store ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-payment-item-shipment-update.md)
- [{#T}](./sale-payment-item-shipment-get.md)
- [{#T}](./sale-payment-item-shipment-list.md)
- [{#T}](./sale-payment-item-shipment-delete.md)
- [{#T}](./sale-payment-item-shipment-get-fields.md)
