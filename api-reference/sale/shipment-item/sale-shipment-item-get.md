# Get a Shipment Table Part Item sale.shipmentitem.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: store manager

The `sale.shipmentitem.get` method returns a shipment table part item by its identifier: the basket item, the shipment, and the product quantity. For an item of the system shipment, which holds the order's unallocated product, the method returns an empty array without an error — retrieve the contents of the system shipment using the [sale.shipmentitem.list](./sale-shipment-item-list.md) method.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`sale_order_shipment_item.id`](../data-types.md#sale_order_shipment_item) | Identifier of the shipment item table element.

Can be retrieved using the [sale.shipmentitem.list](./sale-shipment-item-list.md) method ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":7}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.shipmentitem.get
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":7,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.shipmentitem.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ShipmentItemGetResult = {
      shipmentItem: {
        basketId: number,
        dateInsert: ISODate,
        id: number,
        orderDeliveryId: number,
        quantity: number,
        reservedQuantity: number,
        xmlId: string,
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<ShipmentItemGetResult>({
        method: 'sale.shipmentitem.get',
        params: {
          id: 7,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.shipmentItem.id, result.shipmentItem.basketId, result.shipmentItem.quantity)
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
      async function getShipmentItem() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.shipmentitem.get',
            params: {
              id: 7,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.shipmentItem.id, result.shipmentItem.basketId, result.shipmentItem.quantity)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getShipmentItem)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.shipmentitem.get(
            bitrix_id=7,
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
                'sale.shipmentitem.get',
                [
                    'id' => 7
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Data: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting shipment item: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.shipmentitem.get", {
            "id": 7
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
        'sale.shipmentitem.get',
        [
            'id' => 7
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sale.shipmentitem.get", b24.Params{
    	"id": 7,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.shipmentitem.get: %w", err)
    }

    // The method wraps the response in an object with the "shipmentItem" key.
    raw, ok := b24.Unwrap(res.Result, "shipmentItem")
    if !ok {
    	return fmt.Errorf("no shipmentItem key in the response")
    }

    var item struct {
    	BasketID         b24.ID `json:"basketId"`
    	DateInsert       string `json:"dateInsert"`
    	ID               b24.ID `json:"id"`
    	OrderDeliveryID  b24.ID `json:"orderDeliveryId"`
    	Quantity         float64 `json:"quantity"`
    	ReservedQuantity float64 `json:"reservedQuantity"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.BasketID, item.DateInsert)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 7});
    let result: Value = client.call_json("sale.shipmentitem.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "shipmentItem": {
            "basketId": 2716,
            "dateInsert": "2024-04-11T09:10:34+02:00",
            "id": 7,
            "orderDeliveryId": 2431,
            "quantity": 5,
            "reservedQuantity": 0,
            "xmlId": "myNewXmlId"
        }
    },
    "time": {
        "start": 1712819691.140072,
        "finish": 1712819691.534972,
        "duration": 0.394899845123291,
        "processing": 0.21921396255493164,
        "date_start": "2024-04-11T10:14:51+02:00",
        "date_finish": "2024-04-11T10:14:51+02:00"
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response [(detailed description)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Object result {#result}

#|
|| **Name**
`type` | **Description** ||
|| **shipmentItem**
[`sale_order_shipment_item`](../data-types.md#sale_order_shipment_item) | The shipment table part item. Fields:
- `id` — identifier of the shipment table part item, `integer`
- `orderDeliveryId` — shipment identifier, `integer`
- `basketId` — basket item identifier, `integer`
- `quantity` — product quantity in the shipment, `double`
- `reservedQuantity` — reserved quantity, `double`
- `xmlId` — external identifier, `string`
- `dateInsert` — date the item was added, `datetime`

For an item of the system shipment, an empty array is returned ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "201240400001",
    "error_description": "shipment item is not exists"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** ||
|| `201240400001` | `shipment item is not exists`

The shipment item table element with the specified `id` was not found ||
|| `200040300010` | `Access Denied`

Insufficient permissions to read the shipment item table element ||
|| `100` | `Bitrix\Sale\ShipmentItem constructor must be is public`

Parameter `id` not specified ||
|| `0` | Other errors (e.g., fatal errors) ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-shipment-item-add.md)
- [{#T}](./sale-shipment-item-update.md)
- [{#T}](./sale-shipment-item-list.md)
- [{#T}](./sale-shipment-item-delete.md)
- [{#T}](./sale-shipment-item-get-fields.md)
