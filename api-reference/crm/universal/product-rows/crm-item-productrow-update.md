# Update the Product Row of a CRM Object crm.item.productrow.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: access permission to modify the CRM object that the product row belongs to is required.

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 method [crm.&lt;type&gt;.productrow.update](../../rest-v3/product-rows/crm-entity-product-row-update-rest-v3.md).

{% endnote %}

Updates the product row of a CRM object.

The method changes a single row — to replace the whole set, use the [crm.item.productrow.set](./crm-item-productrow-set.md) method. After `price` or `quantity` changes, CRM recalculates the total of the object: for example, the deal total grows if the row price is raised.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`crm_item_product_row.id`](../../data-types.md#crm_item_product_row) | Identifier of the product row.
It can be retrieved with the [crm.item.productrow.list](./crm-item-productrow-list.md) method. ||
|| **fields***
[`object`](../../../data-types.md) | Object containing field values for updating the product row of the CRM object [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

Pass only the fields that have to be changed. Fields that are not passed keep their previous values, and CRM recalculates the dependent ones on its own: for example, after `price` changes, the method recalculates `priceExclusive`, `priceNetto`, and `priceBrutto` taking the discount and the tax of the row into account.

The `id`, `priceAccount`, `priceExclusive`, `priceNetto`, `priceBrutto`, `type`, `xmlId`, and `storeId` fields are not available for writing. If at least one available field is passed together with unavailable ones, the method updates the row and ignores the unavailable values. If there is no available field in `fields` at all, the method returns the `INVALID_ARG_VALUE` error.

An empty `fields` object is the exception: the method accepts it without an error, returns `result: null`, and leaves the row unchanged.

The method accepts the `ownerId`, `ownerType`, `measureName`, and `customized` fields but does not retain their values. The owner of a row cannot be changed through an update.

#|
|| **Name**
`type` | **Description** ||
|| **productId**
[`catalog_product.id`](../../../catalog/data-types.md#catalog_product) | Identifier of the product from the catalog. ||
|| **productName**
[`string`](../../../data-types.md) | Name of the product in the product row.
If `productId` is changed and `productName` is not passed, the method substitutes the name of the new product from the catalog ||
|| **price**
[`double`](../../../data-types.md) | Price per unit of the product row, including discounts and taxes. It is specified in the currency of the CRM object.
When `productId` is changed, the price from the catalog is not substituted: to change the price, pass `price` ||
|| **quantity**
[`double`](../../../data-types.md) | Quantity of the product ||
|| **discountTypeId**
[`integer`](../../../data-types.md) | Type of discount.
Possible values:
- `1` — absolute value
- `2` — percentage value ||
|| **discountRate**
[`double`](../../../data-types.md) | The discount value in percentage (if using the percentage discount type) ||
|| **discountSum**
[`double`](../../../data-types.md) | The absolute value of the discount (if using the absolute discount type) ||
|| **taxRate**
[`double`](../../../data-types.md) | Tax rate in percentage. The value must match a VAT rate from the catalog; the [catalog.vat.list](../../../catalog/vat/catalog-vat-list.md) method returns the list of rates. You can pass `0`, `null`, or an empty value: `0` means a zero rate, `null` and an empty value mean no tax ||
|| **taxIncluded**
[`string`](../../../data-types.md) | Indicator of whether tax is included in the price.
Possible values:
- `Y` — tax included
- `N` — tax not included ||
|| **taxName**
[`string`](../../../data-types.md) | Name of the tax rate. For example, `VAT 20`.
It is a label only: the calculation uses the `taxRate` value, and the method retains `taxName` as is ||
|| **measureCode**
[`catalog_measure.code`](../../../catalog/data-types.md#catalog_measure) | Code of the unit of measurement.
When `productId` is changed, the unit of measurement from the catalog is not substituted ||
|| **sort**
[`integer`](../../../data-types.md) | Sorting ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":17648,"fields":{"productId":9621,"price":90000,"quantity":3,"discountTypeId":2,"discountRate":10,"taxRate":22,"taxIncluded":"Y","measureCode":796,"sort":20}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.item.productrow.update
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":17648,"fields":{"productId":9621,"price":90000,"quantity":3,"discountTypeId":2,"discountRate":10,"taxRate":22,"taxIncluded":"Y","measureCode":796,"sort":20},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.item.productrow.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ProductRowUpdateResult = {
      productRow: {
        id: number
        ownerId: number
        ownerType: string
        productId: number
        productName: string
        price: number
        priceAccount: number
        priceExclusive: number
        priceNetto: number
        priceBrutto: number
        quantity: number
        discountTypeId: number
        discountRate: number
        discountSum: number
        taxRate: number | null
        taxIncluded: string
        taxName: string
        customized: string
        measureCode: number
        measureName: string
        sort: number
        xmlId: string
        type: number
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<ProductRowUpdateResult>({
        method: 'crm.item.productrow.update',
        params: {
          id: 17648,
          fields: {
            productId: 9621,
            price: 90000,
            quantity: 3,
            discountTypeId: 2,
            discountRate: 10,
            taxRate: 22,
            taxIncluded: 'Y',
            measureCode: 796,
            sort: 20,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.productRow.id, result.productRow.productName, result.productRow.price)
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
      async function updateProductRow() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.item.productrow.update',
            params: {
              id: 17648,
              fields: {
                productId: 9621,
                price: 90000,
                quantity: 3,
                discountTypeId: 2,
                discountRate: 10,
                taxRate: 22,
                taxIncluded: 'Y',
                measureCode: 796,
                sort: 20,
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
          console.info(result.productRow.id, result.productRow.productName, result.productRow.price)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateProductRow)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.item.productrow.update(
            bitrix_id=17648,
            fields={
                "productId": 9621,
                "price": 90000,
                "quantity": 3,
                "discountTypeId": 2,
                "discountRate": 10,
                "taxRate": 22,
                "taxIncluded": "Y",
                "measureCode": 796,
                "sort": 20,
            },
        ).response
        result = bitrix_response.result
        print(result)
    except BitrixAPIError as error:
        print(
            "Bitrix API Error",
            f"error: {error.error}",
            f"error_description: {error.error_description}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK Error: {error.message}")
    except Exception as error:
        print(f"Unexpected error: {error}")
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.item.productrow.update',
                [
                    'id' => 17648,
                    'fields' => [
                        'productId'      => 9621,
                        'price'          => 90000,
                        'quantity'       => 3,
                        'discountTypeId' => 2,
                        'discountRate'   => 10,
                        'taxRate'        => 22,
                        'taxIncluded'    => 'Y',
                        'measureCode'    => 796,
                        'sort'           => 20,
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating product row: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'crm.item.productrow.update', {
            id: 17648,
            fields: {
                productId: 9621,
                price: 90000,
                quantity: 3,
                discountTypeId: 2,
                discountRate: 10,
                taxRate: 22,
                taxIncluded: 'Y',
                measureCode: 796,
                sort: 20,
            },
        },
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.item.productrow.update',
        [
            'id' => 17648,
            'fields' => [
                'productId' => 9621,
                'price' => 90000,
                'quantity' => 3,
                'discountTypeId' => 2,
                'discountRate' => 10,
                'taxRate' => 22,
                'taxIncluded' => 'Y',
                'measureCode' => 796,
                'sort' => 20,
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
    res, err := client.Core().Call(ctx, "crm.item.productrow.update", b24.Params{
    	"id": 17648,
    	"fields": b24.Params{
    		"productId":      9621,
    		"price":          90000,
    		"quantity":       3,
    		"discountTypeId": 2,
    		"discountRate":   10,
    		"taxRate":        22,
    		"taxIncluded":    "Y",
    		"measureCode":    796,
    		"sort":           20,
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.item.productrow.update: %w", err)
    }

    // The method wraps the response in an object with the "productRow" key.
    raw, ok := b24.Unwrap(res.Result, "productRow")
    if !ok {
    	return fmt.Errorf("no productRow key in the response")
    }

    var item struct {
    	ID          b24.ID  `json:"id"`
    	OwnerID     b24.ID  `json:"ownerId"`
    	OwnerType   string  `json:"ownerType"`
    	ProductID   b24.ID  `json:"productId"`
    	ProductName string  `json:"productName"`
    	Price       float64 `json:"price"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.OwnerID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 17648,
        "fields": {
            "productId": 9621,
            "price": 90000,
            "quantity": 3,
            "discountTypeId": 2,
            "discountRate": 10,
            "taxRate": 22,
            "taxIncluded": "Y",
            "measureCode": 796,
            "sort": 20
        }
    });
    let result: Value = client.call_json("crm.item.productrow.update", &params).await?;
    ```

{% endlist %}

## Response on Success

HTTP status: **200**

```json
{
   "result":{
      "productRow":{
         "id":17648,
         "ownerId":13142,
         "ownerType":"D",
         "productId":9621,
         "productName":"iphone 14",
         "price":90000,
         "priceAccount":90000,
         "priceExclusive":73770.49180328,
         "priceNetto":81967.21311475,
         "priceBrutto":100000,
         "quantity":3,
         "discountTypeId":2,
         "discountRate":10,
         "discountSum":8196.72131148,
         "taxRate":22,
         "taxIncluded":"Y",
         "taxName":"VAT 22%",
         "customized":"Y",
         "measureCode":796,
         "measureName":"pcs",
         "sort":20,
         "xmlId":"sale_basket_8146",
         "type":4
      }
   },
   "time":{
      "start":1716890008.714214,
      "finish":1716890010.275307,
      "duration":1.5610928535461426,
      "processing":1.3967258930206299,
      "date_start":"2024-05-28T12:53:28+03:00",
      "date_finish":"2024-05-28T12:53:30+03:00"
   }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Root element of the response [(detailed description)](#result).
If an empty object is passed in `fields`, the method returns `null` ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### The result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **productRow**
[`crm_item_product_row`](../../data-types.md#crm_item_product_row) | Object with information about the updated product row ||
|#

## Error Handling

HTTP status: **400**

```json
{
   "error":"NOT_FOUND",
   "error_description":"Item not found"
}
```

{% include notitle [Error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** ||
|| `ENTITY_TYPE_NOT_SUPPORTED` | This type of CRM object does not support product rows ||
|| `ACCESS_DENIED` | The user has no permission to modify the CRM object that the product row belongs to ||
|| `NOT_FOUND` | Product row not found ||
|| `INVALID_ARG_VALUE` | All the fields passed in `fields` are unknown or not available for update.
The method returns the same error if the product with the provided `productId` is not found in the catalog ||
|| `CRM_PRODUCTROW_TAX_RATE_INVALID` | `The value of "Tax" is incorrect` — `taxRate` contains a rate that is not among the catalog VAT rates ||
|| `CRM_ORDER_DEAL_NEGATIVE_DEAL_TOTAL` | `The total of a deal with a linked order cannot be less than zero. Change the products` — an order is linked to the deal, and updating the row would make the deal total less than zero ||
|| `100` | Required parameters not provided ||
|| `0` | `Insufficient permission to edit product price.` — the user has no Inventory permission to edit the product price, and the passed price differs from the catalog price or from the current price of the item ||
|| `0` | `Insufficient permission to edit product discount.` — the user has no Inventory permission to set a discount, and the passed discount differs from the current one ||
|| `0` | Other errors (e.g., fatal errors) ||
|#

{% include notitle [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-item-productrow-add.md)
- [{#T}](./crm-item-productrow-get.md)
- [{#T}](./crm-item-productrow-list.md)
- [{#T}](./crm-item-productrow-delete.md)
- [{#T}](./crm-item-productrow-set.md)
- [{#T}](./crm-item-productrow-get-available-for-payment.md)
- [{#T}](./crm-item-productrow-fields.md)
