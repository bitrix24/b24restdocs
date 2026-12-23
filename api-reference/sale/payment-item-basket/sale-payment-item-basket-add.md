# Add Basket Item Binding to Payment sale.paymentitembasket.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

The method `sale.paymentitembasket.add` adds a binding of a basket item to a payment.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Field values for creating a binding of a basket item to a payment ||
|#

### Parameter fields

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **paymentId***
[`sale_order_payment.id`](../data-types.md#sale_order_payment) | Payment identifier. You can get the identifier using the method [sale.payment.list](../payment/sale-payment-list.md) ||
|| **basketId***
[`sale_basket_item.id`](../data-types.md#sale_basket_item) | Identifier of a basket item from the same order as the payment. You can get the identifier using the method [sale.basketitem.list](../basket-item/sale-basket-item-list.md) ||
|| **quantity***
[`double`](../../data-types.md) | Quantity of the product in the payment. Must not exceed the quantity of the basket item ||
|| **xmlId**
[`string`](../../data-types.md) | External identifier of the binding. If not provided, it is generated automatically in the format `bx_6b0805611d92c` ||
|#

{% note info "" %}

When a payment is added with the method [sale.payment.add](../payment/sale-payment-add.md), Bitrix24 may bind basket items to it automatically. Check the bindings with the method [sale.paymentitembasket.list](./sale-payment-item-basket-list.md): binding the same pair again returns the error `201250000001`.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"quantity":3,"basketId":2722,"paymentId":1025,"xmlId":"myXmlId"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paymentitembasket.add
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"quantity":3,"basketId":2722,"paymentId":1025,"xmlId":"myXmlId"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paymentitembasket.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type AddPaymentItemBasketResult = {
      paymentItemBasket: {
        basketId: number
        dateInsert: ISODate | null
        id: number
        paymentId: number
        quantity: number
        xmlId: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<AddPaymentItemBasketResult>({
        method: 'sale.paymentitembasket.add',
        params: {
          fields: {
            quantity: 3,
            basketId: 2722,
            paymentId: 1025,
            xmlId: 'myXmlId',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.paymentItemBasket)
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
      async function addPaymentItemBasket() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.paymentitembasket.add',
            params: {
              fields: {
                quantity: 3,
                basketId: 2722,
                paymentId: 1025,
                xmlId: 'myXmlId',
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
          console.info(result.paymentItemBasket)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addPaymentItemBasket)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "quantity": 3,
        "basketId": 2722,
        "paymentId": 1025,
        "xmlId": "myXmlId",
    }

    try:
        bitrix_response = client.sale.paymentitembasket.add(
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
                'sale.paymentitembasket.add',
                [
                    'fields' => [
                        'quantity'  => 3,
                        'basketId'  => 2722,
                        'paymentId' => 1025,
                        'xmlId'     => 'myXmlId',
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
        echo 'Error adding payment item to basket: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.paymentitembasket.add', {
            fields: {
                quantity: 3,
                basketId: 2722,
                paymentId: 1025,
                xmlId: 'myXmlId',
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
        'sale.paymentitembasket.add',
        [
            'fields' =>
            [
                'quantity' => 3,
                'basketId' => 2722,
                'paymentId' => 1025,
                'xmlId' => 'myXmlId',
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
    res, err := client.Core().Call(ctx, "sale.paymentitembasket.add", b24.Params{
    	"fields": b24.Params{
    		"quantity":  3,
    		"basketId":  2722,
    		"paymentId": 1025,
    		"xmlId":     "myXmlId",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.paymentitembasket.add: %w", err)
    }

    // The method wraps the response in an object with the "paymentItemBasket" key.
    raw, ok := b24.Unwrap(res.Result, "paymentItemBasket")
    if !ok {
    	return fmt.Errorf("no paymentItemBasket key in the response")
    }

    var item struct {
    	BasketID   b24.ID `json:"basketId"`
    	DateInsert string `json:"dateInsert"`
    	ID         b24.ID `json:"id"`
    	PaymentID  b24.ID `json:"paymentId"`
    	Quantity   int    `json:"quantity"`
    	XmlID      string `json:"xmlId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.BasketID, item.DateInsert)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "quantity": 3,
            "basketId": 2722,
            "paymentId": 1025,
            "xmlId": "myXmlId"
        }
    });
    let result: Value = client.call_json("sale.paymentitembasket.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "paymentItemBasket": {
            "basketId": 2722,
            "dateInsert": "2024-04-17T09:37:45+02:00",
            "id": 1186,
            "paymentId": 1025,
            "quantity": 3,
            "xmlId": "myXmlId"
        }
    },
    "time": {
        "start": 1713339465.349855,
        "finish": 1713339465.968993,
        "duration": 0.6191380023956299,
        "processing": 0.38312196731567383,
        "date_start": "2024-04-17T10:37:45+02:00",
        "date_finish": "2024-04-17T10:37:45+02:00"
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response. Contains the `paymentItemBasket` key — the created binding [(detailed description)](#paymentitembasket) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Object paymentItemBasket {#paymentitembasket}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Binding identifier ||
|| **paymentId**
[`integer`](../../data-types.md) | Payment identifier ||
|| **basketId**
[`integer`](../../data-types.md) | Basket item identifier ||
|| **quantity**
[`double`](../../data-types.md) | Quantity of the product in the payment ||
|| **xmlId**
[`string`](../../data-types.md) | External identifier of the binding ||
|| **dateInsert**
[`datetime`](../../data-types.md) | Binding creation date ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": 201240400002,
    "error_description": "payment not exists"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `201250000001` | Duplicate entry for key [basketId, paymentId] | The basket item is already bound to this payment ||
|| `400` | `201240400002` | payment not exists | The payment is not found or belongs to another order ||
|| `400` | `201240400003` | basket item not exists | The basket item is not found ||
|| `400` | `201240400004` | basket item is not linked to the order | The basket item is not linked to the order ||
|| `400` | `0` | Required fields: paymentId, basketId, quantity | Required fields are not provided; the text lists the missing ones ||
|| `400` | `0` | Insufficient item quantity in shopping cart | `quantity` exceeds the quantity of the basket item ||
|| `400` | `100` | Could not find value for parameter {fields} | The `fields` parameter is not provided ||
|| `400` | `200040300020` | Access Denied | No permission to modify data in the Online Store module ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-payment-item-basket-update.md)
- [{#T}](./sale-payment-item-basket-get.md)
- [{#T}](./sale-payment-item-basket-list.md)
- [{#T}](./sale-payment-item-basket-delete.md)
- [{#T}](./sale-payment-item-basket-get-fields.md)
