# Add Product Price catalog.price.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "Change product sale price" access permission and permission to modify product prices in the catalog information block

The method `catalog.price.add` adds a new price for a product.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md)| Field values for creating a new product price ([detailed description](#fields)) ||
|#

### Parameter fields {#fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **productId***
[`catalog_product.id`](../data-types.md#catalog_product) | Product identifier, can be obtained using the methods [catalog.product.list](../product/catalog-product-list.md), [catalog.product.offer.list](../product/offer/catalog-product-offer-list.md), [catalog.product.service.list](../product/service/catalog-product-service-list.md), [catalog.product.sku.list](../product/sku/catalog-product-sku-list.md) ||
|| **catalogGroupId***
[`catalog_price_type.id`](../data-types.md#catalog_price_type) | Price type identifier, can be obtained using the method [catalog.priceType.list](../price-type/catalog-price-type-list.md).

Without quantity ranges, a product can have only one price of each type. To change an existing price, use the [catalog.price.update](./catalog-price-update.md) method ||
|| **price***
[`double`](../../data-types.md) | Value of the price. A negative value causes an error, and a non-numeric string is stored as `0` ||
|| **currency***
[`string`](../../data-types.md) | Currency code, for example, `USD`. You can retrieve currency codes using the [crm.currency.list](../../crm/currency/crm-currency-list.md) method ||
|| **extraId**
[`catalog_extra.id`](../data-types.md#catalog_extra) | Markup identifier. You can retrieve the identifier using the [catalog.extra.list](../extra/catalog-extra-list.md) method.

The markup is retained in the price but does not recalculate it: pass the `price` value yourself. A base type price does not retain a markup. The method skips a non-existent identifier without an error ||
|| **quantityFrom**
[`integer`](../../data-types.md) | Lower bound of the product quantity range to which the price applies.

Ranges work only if price ranges are enabled in Bitrix24. The ranges of all product price types must match the ranges of the base price ||
|| **quantityTo**
[`integer`](../../data-types.md) | Upper bound of the product quantity range to which the price applies ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"catalogGroupId":1,"currency":"EUR","price":2000,"productId":1}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/catalog.price.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"catalogGroupId":1,"currency":"EUR","price":2000,"productId":1},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/catalog.price.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CatalogPriceAddResult = {
      price: {
        catalogGroupId: number
        currency: string
        extraId: number | null
        id: number
        price: number
        priceScale: number
        productId: number
        quantityFrom: number | null
        quantityTo: number | null
        timestampX: ISODate
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<CatalogPriceAddResult>({
        method: 'catalog.price.add',
        params: {
          fields: {
            catalogGroupId: 1,
            currency: 'EUR',
            price: 2000,
            productId: 1,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.price.id, result.price.price, result.price.currency)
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
      async function addCatalogPrice() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'catalog.price.add',
            params: {
              fields: {
                catalogGroupId: 1,
                currency: 'EUR',
                price: 2000,
                productId: 1,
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
          console.info(result.price.id, result.price.price, result.price.currency)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addCatalogPrice)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.catalog.price.add(
            fields={
                "catalogGroupId": 1,
                "currency": "EUR",
                "price": 2000,
                "productId": 1,
            },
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
                'catalog.price.add',
                [
                    'fields' => [
                        'catalogGroupId' => 1,
                        'currency'       => "EUR",
                        'price'          => 2000,
                        'productId'      => 1
                    ]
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
        'catalog.price.add',
        {
            fields: {
                catalogGroupId: 1,
                currency: "EUR",
                price: 2000,
                productId: 1
            }
        },
        function(result) {
            if (result.error())
                console.error(result.error().ex);
            else
                console.log(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'catalog.price.add',
        [
            'fields' => [
                'catalogGroupId' => 1,
                'currency' => 'EUR',
                'price' => 2000,
                'productId' => 1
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
    res, err := client.Core().Call(ctx, "catalog.price.add", b24.Params{
    	"fields": b24.Params{
    		"catalogGroupId": 1,
    		"currency":       "EUR",
    		"price":          2000,
    		"productId":      1,
    	},
    })
    if err != nil {
    	return fmt.Errorf("catalog.price.add: %w", err)
    }

    // The method wraps the response in an object with the "price" key.
    raw, ok := b24.Unwrap(res.Result, "price")
    if !ok {
    	return fmt.Errorf("no price key in the response")
    }

    var item struct {
    	CatalogGroupID b24.ID  `json:"catalogGroupId"`
    	Currency       string  `json:"currency"`
    	ID             b24.ID  `json:"id"`
    	Price          float64 `json:"price"`
    	ProductID      b24.ID  `json:"productId"`
    	TimestampX     string  `json:"timestampX"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.CatalogGroupID, item.Currency)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "catalogGroupId": 1,
            "currency": "EUR",
            "price": 2000,
            "productId": 1
        }
    });
    let result: Value = client.call_json("catalog.price.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "price": {
            "catalogGroupId": 1,
            "currency": "USD",
            "extraId": null,
            "id": 3,
            "price": 100.5,
            "priceScale": 100.5,
            "productId": 1,
            "quantityFrom": null,
            "quantityTo": null,
            "timestampX": "2024-05-27T15:49:44+02:00"
        }
    },
    "time": {
        "start": 1716552521.40908,
        "finish": 1716552521.69852,
        "duration": 0.289434909820557,
        "processing": 0.011207103729248,
        "date_start": "2024-05-27T15:49:44+02:00",
        "date_finish": "2024-05-27T15:49:44+02:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response ||
|| **result.price**
[`catalog_price`](../data-types.md#catalog_price) | Object containing information about the created product price ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "0",
    "error_description": "Required fields: productId, catalogGroupId, price, currency"
}
```

{% include notitle [Error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `200040300020` | Access Denied | No "Edit selling price" access permission ||
|| `400` | `200040300030` | Access Denied | No permission to modify the prices of this product in the catalog information block, or no product with the specified `productId` exists ||
|| `400` | `100` | Could not find value for parameter {fields} | The required parameter `fields` is not provided ||
|| `400` | `0` | Required fields: productId, catalogGroupId, price, currency | Required fields are not provided. The error message lists only the missing fields ||
|| `400` | `0` | Validate price error. Catalog price group is wrong | No price type with the specified `catalogGroupId` exists ||
|| `400` | `0` | Validate price error. Catalog product is allowed has only single price without ranges in price group. | The product already has a price of this type ||
|| `400` | `0` | Validate price error. Ranges of base price are not equal to another price group range | `quantityFrom` and `quantityTo` are passed, but the base price of the product has no matching quantity range ||
|| `400` | `BX_ERROR` | Invalid price | A negative number is passed in `price` ||
|| `400` | `BX_ERROR` | Invalid currency | No currency with the code from `currency` exists ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./catalog-price-update.md)
- [{#T}](./catalog-price-get.md)
- [{#T}](./catalog-price-list.md)
- [{#T}](../../../tutorials/catalog/index.md)
- [{#T}](./catalog-price-delete.md)
- [{#T}](./catalog-price-get-fields.md)
- [{#T}](./catalog-price-modify.md)
