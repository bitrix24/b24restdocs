# Set Products in Deal crm.deal.productrows.set

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute the method: user with "modify" access permission for the deal

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 method [crm.deal.productrow.replace](../rest-v3/product-rows/crm-entity-product-row-replace-rest-v3.md).

{% endnote %}

The method `crm.deal.productrows.set` creates or updates the product rows of a deal. Existing rows that are not passed to the method will be removed from the deal.

To modify only one row, use the methods [crm.item.productrow.*](../universal/product-rows/index.md).

#|
|| **Name**
`type` | **Description** ||
|| **id^*^**
[`integer`](../../data-types.md) | Identifier of the deal. Can be obtained using the method to retrieve the list of deals: [`crm.deal.list`](./crm-deal-list.md) or when creating a deal: [`crm.deal.add`](./crm-deal-add.md) ||
|| **rows**
[`object[]`](#parameter-rows) | Product rows

An array of objects in the following format: 
```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```
where
- `field_n` — name of the product row field
- `value_n` — value of this field

The list of available fields is described [below](#parameter-rows) ||
|#

### List of Available Fields for Product Rows {#parameter-rows}

#|
|| **Name**
`type` | **Description** ||
|| **PRODUCT_ID**
[`integer`](../../data-types.md) | Identifier of the product in the catalog. The list of products can be obtained using the method [`catalog.product.list`](../../catalog/product/catalog-product-list.md)
`0` if not from the catalog

Default - `0`
||
|| **PRODUCT_NAME**
[`string`](../../data-types.md) | Name of the product row. If `PRODUCT_ID` is provided, the name will be taken from the product

If neither `PRODUCT_ID` nor `PRODUCT_NAME` is provided, `PRODUCT_NAME` will be equal to `[{id}]`, where `{id}` is the identifier of the created product row
||
|| **PRICE**
[`double`](../../data-types.md) | Final cost of the product per unit

Default - `0.0`
||
|| **PRICE_EXCLUSIVE**
[`double`](../../data-types.md) | Cost per unit considering discounts, excluding taxes ||
|| **PRICE_NETTO**
[`double`](../../data-types.md) | Cost per unit excluding discounts and taxes ||
|| **PRICE_BRUTTO**
[`double`](../../data-types.md) | Cost per unit excluding discounts but including taxes ||
|| **QUANTITY**
[`double`](../../data-types.md) | Quantity of product units

Default - `1.0`
||
|| **DISCOUNT_TYPE_ID**
[`integer`](../../data-types.md) | Type of discount
Possible types:
- `1` - Absolute
- `2` - Percentage

Default - `2`
||
|| **DISCOUNT_RATE**
[`double`](../../data-types.md) | Discount value in percentage (if percentage discount type is used)

Default - `0.0`
||
|| **DISCOUNT_SUM**
[`double`](../../data-types.md) | Absolute discount value (if absolute discount type is used)

Default - `0.0`
||
|| **TAX_RATE**
[`double`](../../data-types.md) | Tax rate in percentage. The value must match a VAT rate from the catalog; the [catalog.vat.list](../../catalog/vat/catalog-vat-list.md) method returns the list of rates. You can pass `0`, `null`, or an empty value: `0` means a zero rate, `null` and an empty value mean no tax ||
|| **TAX_INCLUDED**
[`char`](../../data-types.md) | Indicator of whether tax is included in the price
Possible values:
- `Y` – tax included
- `N` – tax not included

Default - `N`
||
|| **MEASURE_CODE**
[`catalog_measure.code`](../../catalog/data-types.md#catalog_measure) | Unit of measure code

If `PRODUCT_ID` is provided, the default value will be taken from the product, otherwise `0`
||
|| **MEASURE_NAME**
[`string`](../../data-types.md) | Text representation of the unit of measure (e.g., pcs, kg, m, l, etc.)

If `PRODUCT_ID` is provided, the default value will be taken from the product, otherwise `""`
||
|| **SORT**
[`integer`](../../data-types.md) | Sorting 

Default - `0`
||
|| **STORE_ID**
[`integer`](../../data-types.md) | ID of the warehouse where the product is reserved. To retrieve the list of warehouses, use the [catalog.store.list](../../catalog/store/catalog-store-list.md) method.

If there is no warehouse with this ID, the method returns an error and does not change the product rows ||
|| **RESERVE_QUANTITY**
[`double`](../../data-types.md) | Number of product units reserved in the `STORE_ID` warehouse ||
|#

## Code Examples

{% include [Note on Examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":5,"rows":[{"PRODUCT_ID":456,"PRICE":1000,"QUANTITY":10,"DISCOUNT_TYPE_ID":1,"DISCOUNT_SUM":100,"TAX_RATE":22,"MEASURE_CODE":796,"MEASURE_NAME":"pcs","SORT":10},{"PRODUCT_NAME":"Product #2","PRICE":500,"QUANTITY":5,"DISCOUNT_TYPE_ID":2,"DISCOUNT_RATE":10,"TAX_RATE":22,"MEASURE_CODE":166,"MEASURE_NAME":"kg","SORT":20}]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.productrows.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":5,"rows":[{"PRODUCT_ID":456,"PRICE":1000,"QUANTITY":10,"DISCOUNT_TYPE_ID":1,"DISCOUNT_SUM":100,"TAX_RATE":22,"MEASURE_CODE":796,"MEASURE_NAME":"pcs","SORT":10},{"PRODUCT_NAME":"Product #2","PRICE":500,"QUANTITY":5,"DISCOUNT_TYPE_ID":2,"DISCOUNT_RATE":10,"TAX_RATE":22,"MEASURE_CODE":166,"MEASURE_NAME":"kg","SORT":20}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.deal.productrows.set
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
        method: 'crm.deal.productrows.set',
        params: {
          id: 5,
          rows: [
            {
              PRODUCT_ID: 456,
              PRICE: 1000,
              QUANTITY: 10,
              DISCOUNT_TYPE_ID: 1,
              DISCOUNT_SUM: 100,
              TAX_RATE: 22,
              MEASURE_CODE: 796,
              MEASURE_NAME: 'pcs',
              SORT: 10,
            },
            {
              PRODUCT_NAME: 'Product #2',
              PRICE: 500,
              QUANTITY: 5,
              DISCOUNT_TYPE_ID: 2,
              DISCOUNT_RATE: 10,
              TAX_RATE: 22,
              MEASURE_CODE: 166,
              MEASURE_NAME: 'kg',
              SORT: 20,
            },
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Product rows set:', result)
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
      async function setDealProductRows() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.deal.productrows.set',
            params: {
              id: 5,
              rows: [
                {
                  PRODUCT_ID: 456,
                  PRICE: 1000,
                  QUANTITY: 10,
                  DISCOUNT_TYPE_ID: 1,
                  DISCOUNT_SUM: 100,
                  TAX_RATE: 22,
                  MEASURE_CODE: 796,
                  MEASURE_NAME: 'pcs',
                  SORT: 10,
                },
                {
                  PRODUCT_NAME: 'Product #2',
                  PRICE: 500,
                  QUANTITY: 5,
                  DISCOUNT_TYPE_ID: 2,
                  DISCOUNT_RATE: 10,
                  TAX_RATE: 22,
                  MEASURE_CODE: 166,
                  MEASURE_NAME: 'kg',
                  SORT: 20,
                },
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Product rows set:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', setDealProductRows)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.deal.productrows.set(
            bitrix_id=123,
            rows=[
                {"PRODUCT_ID": 1001, "PRICE": 1200, "QUANTITY": 2, "CURRENCY_ID": "USD", "TAX_RATE": 22},
                {"PRODUCT_NAME": "Implementation Service", "PRICE": 5000, "QUANTITY": 1, "CURRENCY_ID": "USD", "TAX_RATE": 0},
            ],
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
                'crm.deal.productrows.set',
                [
                    'id'   => 5,
                    'rows' => [
                        [
                            'PRODUCT_ID'       => 456,
                            'PRICE'           => 1000,
                            'QUANTITY'        => 10,
                            'DISCOUNT_TYPE_ID' => 1,
                            'DISCOUNT_SUM'    => 100,
                            'TAX_RATE'        => 22,
                            'MEASURE_CODE'    => 796,
                            'MEASURE_NAME'    => "pcs",
                            'SORT'            => 10,
                        ],
                        [
                            'PRODUCT_NAME'     => "Product #2",
                            'PRICE'           => 500,
                            'QUANTITY'        => 5,
                            'DISCOUNT_TYPE_ID' => 2,
                            'DISCOUNT_RATE'   => 10,
                            'TAX_RATE'        => 22,
                            'MEASURE_CODE'    => 166,
                            'MEASURE_NAME'    => "kg",
                            'SORT'            => 20,
                        ],
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        if ($result->error()) {
            error_log($result->error());
            echo 'Error: ' . $result->error();
        } else {
            echo 'Success: ' . print_r($result->data(), true);
        }
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error setting deal product rows: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'crm.deal.productrows.set',
        {
            id: 5,
            rows: [
                {
                    PRODUCT_ID: 456,
                    PRICE: 1000,
                    QUANTITY: 10,
                    DISCOUNT_TYPE_ID: 1,
                    DISCOUNT_SUM: 100,
                    TAX_RATE: 22,
                    MEASURE_CODE: 796,
                    MEASURE_NAME: "pcs",
                    SORT: 10,
                },
                {
                    PRODUCT_NAME: "Product #2",
                    PRICE: 500,
                    QUANTITY: 5,
                    DISCOUNT_TYPE_ID: 2,
                    DISCOUNT_RATE: 10,
                    TAX_RATE: 22,
                    MEASURE_CODE: 166,
                    MEASURE_NAME: "kg",
                    SORT: 20,
                },
            ],
        },
        (result) => {
            result.error()
                ? console.error(result.error())
                : console.info(result.data())
            ;
        },
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.deal.productrows.set',
        [
            'id' => 5,
            'rows' => [
                [
                    'PRODUCT_ID' => 456,
                    'PRICE' => 1000,
                    'QUANTITY' => 10,
                    'DISCOUNT_TYPE_ID' => 1,
                    'DISCOUNT_SUM' => 100,
                    'TAX_RATE' => 22,
                    'MEASURE_CODE' => 796,
                    'MEASURE_NAME' => "pcs",
                    'SORT' => 10,
                ],
                [
                    'PRODUCT_NAME' => "Product #2",
                    'PRICE' => 500,
                    'QUANTITY' => 5,
                    'DISCOUNT_TYPE_ID' => 2,
                    'DISCOUNT_RATE' => 10,
                    'TAX_RATE' => 22,
                    'MEASURE_CODE' => 166,
                    'MEASURE_NAME' => "kg",
                    'SORT' => 20,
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
    res, err := client.Core().Call(ctx, "crm.deal.productrows.set", b24.Params{
    	"id": 5,
    	"rows": []b24.Params{
    		{
    			"PRODUCT_ID":       456,
    			"PRICE":            1000,
    			"QUANTITY":         10,
    			"DISCOUNT_TYPE_ID": 1,
    			"DISCOUNT_SUM":     100,
    			"TAX_RATE":         22,
    			"MEASURE_CODE":     796,
    			"MEASURE_NAME":     "pcs",
    			"SORT":             10,
    		},
    		{
    			"PRODUCT_NAME":     "Product #2",
    			"PRICE":            500,
    			"QUANTITY":         5,
    			"DISCOUNT_TYPE_ID": 2,
    			"DISCOUNT_RATE":    10,
    			"TAX_RATE":         22,
    			"MEASURE_CODE":     166,
    			"MEASURE_NAME":     "kg",
    			"SORT":             20,
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.productrows.set: %w", err)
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
        "id": 5,
        "rows": [
            {
                "PRODUCT_ID": 456,
                "PRICE": 1000,
                "QUANTITY": 10,
                "DISCOUNT_TYPE_ID": 1,
                "DISCOUNT_SUM": 100,
                "TAX_RATE": 22,
                "MEASURE_CODE": 796,
                "MEASURE_NAME": "pcs",
                "SORT": 10
            },
            {
                "PRODUCT_NAME": "Product #2",
                "PRICE": 500,
                "QUANTITY": 5,
                "DISCOUNT_TYPE_ID": 2,
                "DISCOUNT_RATE": 10,
                "TAX_RATE": 22,
                "MEASURE_CODE": 166,
                "MEASURE_NAME": "kg",
                "SORT": 20
            }
        ]
    });
    let result: Value = client.call_json("crm.deal.productrows.set", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
  "result": true,
  "time": {
    "start": 1735134795.171273,
    "finish": 1735134796.404978,
    "duration": 1.2337050437927246,
    "processing": 0.9462978839874268,
    "date_start": "2024-12-25T15:53:15+02:00",
    "date_finish": "2024-12-25T15:53:16+02:00",
    "operating": 0
  }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../data-types.md) | Root element of the response, contains `true` in case of success ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP Status: **400**

```json
{
  "error": "ERROR_CORE",
  "error_description": "Discount Sum (DISCOUNT_SUM) is required if Percentage Discount Type (DISCOUNT_TYPE_ID) is defined and Discount Rate (DISCOUNT_RATE) is 100%<br>"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Description** | **Value** ||
|| The parameter id is invalid or not defined | An incorrect value was passed to the `id` parameter ||
|| Access denied | The user does not have permission to "modify" the deal  ||
|| Not found | The deal with the provided `id` was not found ||
|| Discount Rate (`DISCOUNT_RATE`) is required if Percentage Discount Type (`DISCOUNT_TYPE_ID`) is defined | `DISCOUNT_TYPE_ID = 2` was passed without `DISCOUNT_RATE` ||
|| Discount Sum (`DISCOUNT_SUM`) is required if Percentage Discount Type (`DISCOUNT_TYPE_ID`) is defined and Discount Rate (`DISCOUNT_RATE`) is 100% | `DISCOUNT_RATE = 100` and `DISCOUNT_TYPE_ID = 2` were passed without `DISCOUNT_SUM` ||
|| Discount Sum (`DISCOUNT_SUM`) is required if Monetary Discount Type (`DISCOUNT_TYPE_ID`) is defined | `DISCOUNT_TYPE_ID = 1` was passed without `DISCOUNT_SUM` ||
|| The value of "Tax" is incorrect | `TAX_RATE` contains a rate that is not among the catalog VAT rates ||
|| Could not reserve Test product: the warehouse no longer exists. Select another warehouse | `STORE_ID` contains the ID of a warehouse that does not exist. The error text lists the product names. If there are several products, the text reads "Could not reserve … : the warehouse does not exist. Please select a different warehouse" ||
|| The total of a deal with a linked order cannot be less than zero. Change the products | An order is linked to the deal, and the total of the passed rows is less than zero, for example because of a row with a negative price. The error code is `ERROR_CORE`. The deal products are not changed ||
|#

{% include [system errors](./../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-deal-productrows-get.md)