# Add a Custom Item to an Order Cart sale.basketitem.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

The method `sale.basketitem.add` adds an item to the cart of an existing order.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Field values of the cart item [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

Field values marked with ** are taken from the product data in the catalog if a valid product identifier is passed in the `productId` field. Values passed in these fields for a catalog product are not retained. For a custom item, fill in these fields yourself. {.b24-info}

#|
|| **Name**
`type` | **Description** ||
|| **orderId***
[`sale_order.id`](../data-types.md#sale_order) | Order identifier ||
|| **sort**
[`integer`](../../data-types.md) | Position in the list of order items. Default is `100` ||
|| **productId***
[`catalog_product.id`](../../catalog/data-types.md#catalog_product) | Identifier of a product or variation from the catalog.

For a custom item that is not in the catalog, pass `0`. For a catalog product, the [sale.basketitem.addCatalogProduct](./sale-basket-item-add-catalog-product.md) method is more convenient
 ||
|| **price**
[`double`](../../data-types.md) | Unit price including markups and discounts.

If you pass `price`, the price is retained as manually set: the response contains `customPrice` = `Y`, and the price is not recalculated from the catalog. If you do not pass it, a catalog product takes the price from the catalog, and a custom item gets `0`
 ||
|| **basePrice**
[`double`](../../data-types.md) | Original price excluding markups and discounts. For a catalog product, it is taken from the catalog by default. For a custom item without `basePrice`, the field is `0`, even if `price` is passed ||
|| **discountPrice**
[`double`](../../data-types.md) | Amount of the final discount or markup. If you pass `price`, `basePrice`, and `discountPrice` yourself, keep the condition `basePrice = price + discountPrice` ||
|| **currency***
[`crm_currency.CURRENCY`](../../crm/data-types.md) | Currency of the price. Must match the currency of the order, otherwise the method returns the `200140400011` error. The order currency is returned by the [sale.order.get](../order/sale-order-get.md) method ||
|| **quantity***
[`double`](../../data-types.md) | Quantity of the product ||
|| **xmlId**
[`string`](../../data-types.md) | External code of the cart item. If you do not pass it, Bitrix24 generates a code like `bx_6ab9ff3cc2d0a` ||
|| **name****
[`string`](../../data-types.md) | Product name. For a custom item, pass it explicitly: without `name`, the item is created with no name ||
|| **weight****
[`double`](../../data-types.md) | Weight of the product. Retained exactly as passed ||
|| **dimensions****
[`string`](../../data-types.md) | Dimensions of the product — a string with a serialized PHP array with the keys `WIDTH`, `HEIGHT`, `LENGTH`, for example `a:3:{s:5:"WIDTH";i:100;s:6:"HEIGHT";i:200;s:6:"LENGTH";i:300;}`. If you pass an object, the string `Array` is retained instead of the dimensions ||
|| **measureCode****
[`catalog_measure.code`](../../catalog/data-types.md#catalog_measure) | Unit code of the product ||
|| **measureName****
[`catalog_measure.symbol`](../../catalog/data-types.md#catalog_measure) | Name of the unit of measure ||
|| **canBuy****
[`string`](../../data-types.md) | Availability flag of the product. Possible values:
- `Y` — yes
- `N` — no

For a custom item, the default is `Y` ||
|| **vatRate****
[`double`](../../data-types.md) | Tax rate as a fraction of one: `0.1` means 10 %. For the "No VAT" rate, pass an empty string ||
|| **vatIncluded****
[`string`](../../data-types.md) | Flag indicating whether VAT or tax is included in the product price. Possible values:
- `Y` — yes
- `N` — no

For a custom item, the default is `Y` ||
|| **catalogXmlId****
[`string`](../../data-types.md) | External code of the product catalog ||
|| **productXmlId****
[`string`](../../data-types.md) | External code of the product ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"orderId":923,"productId":0,"name":"Oversized freight delivery","price":1500,"currency":"USD","quantity":1,"measureCode":"796","measureName":"pcs"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.basketitem.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"orderId":923,"productId":0,"name":"Oversized freight delivery","price":1500,"currency":"USD","quantity":1,"measureCode":"796","measureName":"pcs"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.basketitem.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type BasketItemAddResult = {
      basketItem: {
        id: number
        orderId: number
        productId: number
        name: string
        sort: number
        quantity: number
        price?: number
        basePrice: number
        discountPrice?: number
        currency: string
        customPrice: string
        vatRate: number | null
        vatIncluded?: string
        weight?: number
        dimensions?: string
        measureCode?: string
        measureName?: string
        canBuy: string
        xmlId: string
        catalogXmlId?: string
        productXmlId?: string
        dateInsert: ISODate | null
        dateUpdate: ISODate | null
        properties: unknown[]
        reservations: unknown[]
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<BasketItemAddResult>({
        method: 'sale.basketitem.add',
        params: {
          fields: {
            orderId: 923,
            productId: 0,
            name: 'Oversized freight delivery',
            price: 1500,
            currency: 'USD',
            quantity: 1,
            measureCode: '796',
            measureName: 'pcs',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.basketItem.id, result.basketItem.name, result.basketItem.price)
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
      async function addBasketItem() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.basketitem.add',
            params: {
              fields: {
                orderId: 923,
                productId: 0,
                name: 'Oversized freight delivery',
                price: 1500,
                currency: 'USD',
                quantity: 1,
                measureCode: '796',
                measureName: 'pcs',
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
          console.info(result.basketItem.id, result.basketItem.name, result.basketItem.price)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addBasketItem)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "orderId": 923,
        "productId": 0,
        "name": "Oversized freight delivery",
        "price": 1500,
        "currency": "USD",
        "quantity": 1,
        "measureCode": "796",
        "measureName": "pcs",
    }

    try:
        bitrix_response = client.sale.basketitem.add(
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
                'sale.basketitem.add',
                [
                    'fields' => [
                        'orderId'     => 923,
                        'productId'   => 0,
                        'name'        => 'Oversized freight delivery',
                        'price'       => 1500,
                        'currency'    => 'USD',
                        'quantity'    => 1,
                        'measureCode' => '796',
                        'measureName' => 'pcs',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding basket item: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.basketitem.add",
        {
            fields: {
                orderId: 923,
                productId: 0,
                name: 'Oversized freight delivery',
                price: 1500,
                currency: 'USD',
                quantity: 1,
                measureCode: '796',
                measureName: 'pcs',
            }
        },
    )
        .then(
            function(result)
            {
                if (result.error())
                {
                    console.error(result.error());
                }
                else
                {
                    console.log(result.data());
                }
            },
            function(error)
            {
                console.info(error);
            }
        );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.basketitem.add',
        [
            'fields' =>
            [
                'orderId' => 923,
                'productId' => 0,
                'name' => 'Oversized freight delivery',
                'price' => 1500,
                'currency' => 'USD',
                'quantity' => 1,
                'measureCode' => '796',
                'measureName' => 'pcs',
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
    res, err := client.Core().Call(ctx, "sale.basketitem.add", b24.Params{
    	"fields": b24.Params{
    		"orderId":     923,
    		"productId":   0,
    		"name":        "Oversized freight delivery",
    		"price":       1500,
    		"currency":    "EUR",
    		"quantity":    1,
    		"measureCode": "796",
    		"measureName": "pcs",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.basketitem.add: %w", err)
    }

    // The method wraps the response in an object with the "basketItem" key.
    raw, ok := b24.Unwrap(res.Result, "basketItem")
    if !ok {
    	return fmt.Errorf("no basketItem key in the response")
    }

    var item struct {
    	ID          int     `json:"id"`
    	OrderID     int     `json:"orderId"`
    	ProductID   int     `json:"productId"`
    	Name        string  `json:"name"`
    	Price       float64 `json:"price"`
    	Currency    string  `json:"currency"`
    	Quantity    float64 `json:"quantity"`
    	MeasureCode string  `json:"measureCode"`
    	MeasureName string  `json:"measureName"`
    	CustomPrice string  `json:"customPrice"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.Name, item.Price)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "orderId": 923,
            "productId": 0,
            "name": "Oversized freight delivery",
            "price": 1500,
            "currency": "USD",
            "quantity": 1,
            "measureCode": "796",
            "measureName": "pcs"
        }
    });
    let result: Value = client.call_json("sale.basketitem.add", &params).await?;
    ```

{% endlist %}

{% note tip "Typical use-cases and scenarios" %}

- [{#T}](../../../tutorials/sale/add-basket-item-to-order.md)

{% endnote %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "basketItem": {
            "basePrice": 0,
            "canBuy": "Y",
            "currency": "USD",
            "customPrice": "Y",
            "dateInsert": "2026-09-28T07:49:12+02:00",
            "dateUpdate": "2026-09-28T07:49:12+02:00",
            "id": 1313,
            "measureCode": "796",
            "measureName": "pcs",
            "name": "Oversized freight delivery",
            "orderId": 923,
            "price": 1500,
            "productId": 0,
            "properties": [],
            "quantity": 1,
            "reservations": [],
            "sort": 100,
            "vatRate": null,
            "xmlId": "bx_6aba0de846c91"
        }
    },
    "total": 1,
    "time": {
        "start": 1790578152,
        "finish": 1790578153.972347,
        "duration": 1.9723470211029053,
        "processing": 1,
        "date_start": "2026-09-28T08:49:12+02:00",
        "date_finish": "2026-09-28T08:49:13+02:00",
        "operating_reset_at": 1790578752,
        "operating": 1.7863950729370117
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response ||
|| **basketItem**
[`sale_basket_item`](../data-types.md#sale_basket_item) | Object with data of the created cart item. Main fields:
- `id` — item identifier, passed to [sale.basketitem.update](./sale-basket-item-update.md), [sale.basketitem.get](./sale-basket-item-get.md), and [sale.basketitem.delete](./sale-basket-item-delete.md)
- `orderId`, `productId`, `name`, `quantity`, `currency` — item data
- `price`, `basePrice`, `discountPrice` — unit price, original price, and discount
- `customPrice` — `Y` if the price is set manually, `N` if it is taken from the catalog
- `xmlId` — external code of the item
- `properties` — item properties, an array of [sale_basket_item_property](../data-types.md#sale_basket_item_property)
- `reservations` — item reservations, an array of [sale_basket_item_reservation](../data-types.md#sale_basket_item_reservation)

For a custom item, the `add` response omits the fields that were not passed in the request: in the example above, these are `discountPrice`, `weight`, `dimensions`, `vatIncluded`, `catalogXmlId`, `productXmlId`, `type`, `barcodeMulti`. Their values are returned by [sale.basketitem.get](./sale-basket-item-get.md). For the full list of fields, see the [sale_basket_item](../data-types.md#sale_basket_item) type description ||
|| **total**
[`integer`](../../data-types.md) | Number of processed records ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "200140400011",
    "error_description": "Currency must be the currency of the order"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** ||
|| `200140400007` | `basket item is not saved - bad data`

The item was not created. The error occurs if a nonexistent product identifier is passed or if the product is inactive
||
|| `200140400009` | `Order not found`

The order with the passed `orderId` was not found
||
|| `200140400011` | `Currency must be the currency of the order`

The currency of the item does not match the currency of the order
||
|| `200040300010` | Insufficient permissions to add
||
|| `100` | `Could not find value for parameter {fields}`

The `fields` parameter is not passed
||
|| `0` | `Required fields: orderId`

A required field is not passed in `fields`. Instead of `orderId`, the text contains the name of the missing field: `productId`, `quantity`, or `currency`
||
|| `0` | Other errors (e.g., fatal errors)
||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-basket-item-update.md)
- [{#T}](./sale-basket-item-get.md)
- [{#T}](./sale-basket-item-list.md)
- [{#T}](./sale-basket-item-delete.md)
- [{#T}](./sale-basket-item-add-catalog-product.md)
- [{#T}](./sale-basket-item-update-catalog-product.md)
- [{#T}](./sale-basket-item-get-fields.md)
- [{#T}](./sale-basket-item-get-catalog-product-fields.md)
