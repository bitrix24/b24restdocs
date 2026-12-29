# Update Product Price Collection catalog.price.modify

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can execute the method: user with the "Modify product sale price" permission and permission to modify product prices in the catalog information block

The method `catalog.price.modify` updates the product price collection. It allows adding, updating, and deleting different product prices in a single request.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md)| Object containing data for modifying prices ([detailed description](#fields)) ||
|#

### Parameter fields {#fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **product***
[`object`](../../data-types.md)| Product data and its prices ([detailed description](#product)) ||
|#

### Parameter product {#product}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`catalog_product.id`](../data-types.md#catalog_product) | Product identifier, can be obtained using the methods [catalog.product.list](../product/catalog-product-list.md), [catalog.product.offer.list](../product/offer/catalog-product-offer-list.md), [catalog.product.service.list](../product/service/catalog-product-service-list.md), [catalog.product.sku.list](../product/sku/catalog-product-sku-list.md) ||
|| **prices***
[`array`](../../data-types.md) | Array of product prices ([detailed description](#prices)) ||
|#

### Parameter prices {#prices}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`catalog_price.id`](../data-types.md#catalog_price) | Price identifier. If specified, the price will be updated. If not specified, a new price will be created. The price whose identifier was not provided will be deleted. Price identifiers can be obtained using the method [catalog.price.list](./catalog-price-list.md).

Passing `id` currently results in an error, see the warning below the table ||
|| **catalogGroupId***
[`catalog_price_type.id`](../data-types.md#catalog_price_type) | Identifier of the price type, can be obtained using the method [catalog.priceType.list](../price-type/catalog-price-type-list.md) ||
|| **price***
[`double`](../../data-types.md) | Price value ||
|| **currency***
[`string`](../../data-types.md) | Currency identifier, can be obtained using the method [crm.currency.list](../../crm/currency/crm-currency-list.md) ||
|#

{% note warning "" %}

The method currently does not update existing prices. If you pass a price with `id` in `prices`, the method returns the `Validate price error. Catalog price group is wrong` error, and the product prices remain unchanged.

Pass all product prices without `id`. The method deletes the current product prices and creates new ones with the passed values, so the price identifiers change. To change a single price and keep its identifier, use the [catalog.price.update](./catalog-price-update.md) method.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"product":{"id":8,"prices":[{"catalogGroupId":1,"currency":"USD","price":2001},{"catalogGroupId":3,"currency":"USD","price":2001},{"catalogGroupId":5,"currency":"USD","price":2001}]}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/catalog.price.modify
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"product":{"id":8,"prices":[{"catalogGroupId":1,"currency":"USD","price":2001},{"catalogGroupId":3,"currency":"USD","price":2001},{"catalogGroupId":5,"currency":"USD","price":2001}]}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/catalog.price.modify
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ModifyPricesResult = {
      prices: {
        catalogGroupId: number
        currency: string
        extraId: string | null
        id: number
        price: number
        priceScale: number
        productId: number
        quantityFrom: number | null
        quantityTo: number | null
        timestampX: ISODate | null
      }[]
    }

    try {
      const response = await $b24.actions.v2.call.make<ModifyPricesResult>({
        method: 'catalog.price.modify',
        params: {
          fields: {
            product: {
              id: 8,
              prices: [
                {
                  catalogGroupId: 1,
                  currency: 'USD',
                  price: 2001,
                },
                {
                  catalogGroupId: 3,
                  currency: 'USD',
                  price: 2001,
                },
                {
                  catalogGroupId: 5,
                  currency: 'USD',
                  price: 2001,
                },
              ],
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Modified prices:', result.prices)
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
      async function modifyPrices() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'catalog.price.modify',
            params: {
              fields: {
                product: {
                  id: 8,
                  prices: [
                    {
                      catalogGroupId: 1,
                      currency: 'USD',
                      price: 2001,
                    },
                    {
                      catalogGroupId: 3,
                      currency: 'USD',
                      price: 2001,
                    },
                    {
                      catalogGroupId: 5,
                      currency: 'USD',
                      price: 2001,
                    },
                  ],
                },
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
          console.info('Modified prices:', result.prices)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', modifyPrices)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.catalog.price.modify(
            fields={
                "product": {
                    "id": 8,
                    "prices": [
                        {
                            "catalogGroupId": 1,
                            "currency": "USD",
                            "price": 2001,
                        },
                        {
                            "catalogGroupId": 3,
                            "currency": "USD",
                            "price": 2001,
                        },
                        {
                            "catalogGroupId": 5,
                            "currency": "USD",
                            "price": 2001,
                        },
                    ],
                },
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
                'catalog.price.modify',
                [
                    'fields' => [
                        'product' => [
                            'id' => 8,
                            'prices' => [
                                [
                                    'catalogGroupId' => 1,
                                    'currency' => 'USD',
                                    'price' => 2001
                                ],
                                [
                                    'catalogGroupId' => 3,
                                    'currency' => 'USD',
                                    'price' => 2001
                                ],
                                [
                                    'catalogGroupId' => 5,
                                    'currency' => 'USD',
                                    'price' => 2001,
                                ]
                            ]
                        ]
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
        'catalog.price.modify',
        {
            fields: {
                product: {
                    id: 8,
                    prices: [
                        {
                            catalogGroupId: 1,
                            currency: 'USD',
                            price: 2001
                        },
                        {
                            catalogGroupId: 3,
                            currency: 'USD',
                            price: 2001
                        },
                        {
                            catalogGroupId: 5,
                            currency: 'USD',
                            price: 2001,
                        },
                    ]
                },
            }
        },
        function(result)
        {
            if(result.error())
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
        'catalog.price.modify',
        [
            'fields' => [
                'product' => [
                    'id' => 8,
                    'prices' => [
                        [
                            'catalogGroupId' => 1,
                            'currency' => 'USD',
                            'price' => 2001
                        ],
                        [
                            'catalogGroupId' => 3,
                            'currency' => 'USD',
                            'price' => 2001
                        ],
                        [
                            'catalogGroupId' => 5,
                            'currency' => 'USD',
                            'price' => 2001,
                        ],
                    ]
                ],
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
    res, err := client.Core().Call(ctx, "catalog.price.modify", b24.Params{
    	"fields": b24.Params{
    		"product": b24.Params{
    			"id": 8,
    			"prices": []b24.Params{
    				{
    					"catalogGroupId": 1,
    					"currency":       "EUR",
    					"price":          2001,
    				},
    				{
    					"catalogGroupId": 3,
    					"currency":       "EUR",
    					"price":          2001,
    				},
    				{
    					"catalogGroupId": 5,
    					"currency":       "EUR",
    					"price":          2001,
    				},
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("catalog.price.modify: %w", err)
    }

    // The method wraps the response in an object with the "prices" key.
    raw, ok := b24.Unwrap(res.Result, "prices")
    if !ok {
    	return fmt.Errorf("no prices key in the response")
    }

    var items []struct {
    	CatalogGroupID b24.ID `json:"catalogGroupId"`
    	Currency       string `json:"currency"`
    	ID             b24.ID `json:"id"`
    	Price          int    `json:"price"`
    	PriceScale     int    `json:"priceScale"`
    	ProductID      b24.ID `json:"productId"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.CatalogGroupID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "product": {
                "id": 8,
                "prices": [
                    {
                        "catalogGroupId": 1,
                        "currency": "USD",
                        "price": 2001
                    },
                    {
                        "catalogGroupId": 3,
                        "currency": "USD",
                        "price": 2001
                    },
                    {
                        "catalogGroupId": 5,
                        "currency": "USD",
                        "price": 2001
                    }
                ]
            }
        }
    });
    let result: Value = client.call_json("catalog.price.modify", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "prices": [
            {
                "catalogGroupId": 1,
                "currency": "USD",
                "extraId": null,
                "id": 123,
                "price": 2001,
                "priceScale": 2001,
                "productId": 8,
                "quantityFrom": null,
                "quantityTo": null,
                "timestampX": "2024-05-27T16:29:35+02:00"
            },
            {
                "catalogGroupId": 3,
                "currency": "USD",
                "extraId": null,
                "id": 124,
                "price": 2001,
                "priceScale": 2001,
                "productId": 8,
                "quantityFrom": null,
                "quantityTo": null,
                "timestampX": "2024-05-27T16:29:35+02:00"
            },
            {
                "catalogGroupId": 5,
                "currency": "USD",
                "extraId": null,
                "id": 122,
                "price": 2001,
                "priceScale": 2001,
                "productId": 8,
                "quantityFrom": null,
                "quantityTo": null,
                "timestampX": "2024-05-27T16:29:35+02:00"
            }
        ]
    },
    "time": {
        "start": 1712327086.69665,
        "finish": 1712327086.95303,
        "duration": 0.256376028060913,
        "processing": 0.0112268924713135,
        "date_start": "2024-05-27T16:29:35+02:00",
        "date_finish": "2024-05-27T16:29:35+02:00",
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
|| **result.prices**
[`catalog_price[]`](../data-types.md#catalog_price) | Array of objects containing product price information ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "0",
    "error_description": "Product prices are empty"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `200040300020` | Access Denied | No "Edit selling price" access permission ||
|| `400` | `200040300030` | Access Denied | No permission to modify the prices of this product in the catalog information block, or no product with the specified `id` exists ||
|| `400` | `100` | Could not find value for parameter {fields} | The required parameter `fields` is not provided ||
|| `400` | `0` | Required fields: [product][id], [product][prices][] | `fields` does not contain the `product` object with the `id` and `prices` fields ||
|| `400` | `0` | Product prices are empty | An empty array is passed in `prices` ||
|| `400` | `0` | Validate price error. Catalog price group is wrong | No price type with the specified `catalogGroupId` exists, or a price `id` is passed in `prices` ||
|| `400` | `0` | Validate price error. Catalog product is allowed has only single price without ranges in price group. | Several prices of the same type without quantity ranges are passed in `prices` ||
|| `400` | `0` | Validate price error. Ranges of base price are not equal to another price group range | `quantityFrom` and `quantityTo` are passed, but the base price of the product has no matching quantity range ||
|| `400` | `BX_ERROR` | Invalid price | A negative number is passed in `price` ||
|| `400` | `BX_ERROR` | Invalid currency | No currency with the code from `currency` exists ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./catalog-price-add.md)
- [{#T}](./catalog-price-update.md)
- [{#T}](./catalog-price-get.md)
- [{#T}](./catalog-price-list.md)
- [{#T}](./catalog-price-delete.md)
- [{#T}](./catalog-price-get-fields.md)
