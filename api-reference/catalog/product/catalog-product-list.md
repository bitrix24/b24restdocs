# Get a List of Products by Filter catalog.product.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "View product catalog", "View catalog products", or "Edit selling price" permission and permission to read the trade catalog information block

The `catalog.product.list` method retrieves a list of products from the trade catalog based on a filter.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select***
[`array`](../../data-types.md) | Fields of [catalog_product](../data-types.md#catalog_product) to return. Include `id` and `iblockId`, for example `["id", "iblockId", "name"]`.

To retrieve property values, specify `propertyN` keys, where `N` is the property identifier. To retrieve all sections of a product, specify `iblockSection`.

The method skips unknown fields without an error ||
|| **filter***
[`object`](../../data-types.md) | An object for filtering products in `{"field_1": "value_1", ... "field_N": "value_N"}` format.

Possible values for `field` correspond to the fields of the [catalog_product](../data-types.md#catalog_product) object and the `propertyN` property keys. The method skips unknown fields without an error.

Required field: `iblockId` — the identifier of the trade catalog information block, a single number. You can retrieve it using the [catalog.catalog.list](../catalog/catalog-catalog-list.md) method. The method returns information block items of all types: simple products, products with variations, and services in the product information block, and variations in the variation information block.

A key can be assigned an additional prefix that specifies the filter behavior. Possible prefix values:
- `>=` — greater than or equal to
- `>` — greater than
- `<=` — less than or equal to
- `<` — less than
- `%` — LIKE, substring search in any position of the string. The `%` character does not need to be passed in the filter value
- `!%` — NOT LIKE, values without the substring. The `%` character does not need to be passed in the filter value
- `=` — equal, exact match. Used by default. For IN searches, you can pass multiple values as an array
- `!=` — not equal
- `!` — not equal. For NOT IN searches, you can pass multiple values as an array

The method does not support the `=%`, `%=`, `!=%`, `!%=`, `><`, and `!><` prefixes: a condition with such a prefix is skipped without an error, and the method returns products without applying this condition.

For `propertyN` properties, the value format in `filter` depends on the condition type:
- if you are filtering a date or date-time type property by range, use a prefix in the key and pass the value in the `value` field
- if you are filtering a numeric, string, or list property by exact match, pass the value directly without `value`
- for `IN` and `NOT IN` searches, you can pass an array of values

Example of filtering by properties:

```js
filter: {
    iblockId: 23,
    '>=property424': {
        value: '2025-05-29T12:00:00+01:00'
    },
    '<=property424': {
        value: '2025-05-30T13:00:00+01:00'
    },
    property996: 9636,
    property997: [9636, 568, 570, 9658],
}
```

||
|| **order**
[`object`](../../data-types.md) | An object for sorting products in the format `{"field_1": "order_1", ... "field_N": "order_N"}`. For example, `{"id": "desc"}` returns products in descending ID order. If omitted, products are sorted by `id` in ascending order.

Possible values for `field` correspond to the fields of the [catalog_product](../data-types.md#catalog_product) object.

Possible values for order:

- `asc` — in ascending order
- `desc` — in descending order

The method skips unknown fields without an error ||
|| **start**
[`integer`](../../data-types.md) | Offset for pagination. Defaults to `0`.

The results page size is always static — 50 records. To select the second page, pass `50`, for the third page — `100`, and so on.

Formula for calculating the `start` parameter value:

`start = (N-1) * 50`, where `N` is the required page number.

The method rounds a value that is not a multiple of 50 down to the nearest multiple of 50. If `start` exceeds the number of products found, the method returns the last page ||
|#

{% note warning "Working with product prices" %}

To retrieve product prices, use the [catalog.price.*](../price/index.md) methods.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","iblockId","name","active","available","barcodeMulti","bundle","canBuyZero","code","createdBy","dateActiveFrom","dateActiveTo","dateCreate","detailPicture","detailText","detailTextType","height","iblockSectionId","length","measure","modifiedBy","previewPicture","previewText","previewTextType","purchasingCurrency","purchasingPrice","quantity","quantityReserved","quantityTrace","recurSchemeLength","recurSchemeType","sort","subscribe","timestampX","trialPriceId","type","vatId","vatIncluded","weight","width","withoutOrder","xmlId","property258","property259"],"filter":{"iblockId":23,">id":10,"vatId":[1,2]},"order":{"id":"desc"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/catalog.product.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","iblockId","name","active","available","barcodeMulti","bundle","canBuyZero","code","createdBy","dateActiveFrom","dateActiveTo","dateCreate","detailPicture","detailText","detailTextType","height","iblockSectionId","length","measure","modifiedBy","previewPicture","previewText","previewTextType","purchasingCurrency","purchasingPrice","quantity","quantityReserved","quantityTrace","recurSchemeLength","recurSchemeType","sort","subscribe","timestampX","trialPriceId","type","vatId","vatIncluded","weight","width","withoutOrder","xmlId","property258","property259"],"filter":{"iblockId":23,">id":10,"vatId":[1,2]},"order":{"id":"desc"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/catalog.product.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type CatalogProductFile = {
      id: string,
      url: string,
      urlMachine: string,
    }

    type CatalogProductProperty = {
      value: string,
      valueId: string,
    }

    type CatalogProduct = {
      id: number,
      iblockId: number,
      name: string,
      active: string,
      available: string,
      barcodeMulti: string,
      bundle: string,
      canBuyZero: string,
      code: string,
      createdBy: number,
      dateActiveFrom: ISODate | null,
      dateActiveTo: ISODate | null,
      dateCreate: ISODate | null,
      detailPicture: CatalogProductFile | null,
      detailText: string | null,
      detailTextType: string,
      height: number,
      iblockSectionId: number | null,
      length: number,
      measure: number | null,
      modifiedBy: number,
      previewPicture: CatalogProductFile | null,
      previewText: string | null,
      previewTextType: string,
      property258: CatalogProductProperty | null,
      property259: CatalogProductProperty[] | null,
      purchasingCurrency: string | null,
      purchasingPrice: number | null,
      quantity: number,
      quantityReserved: number,
      quantityTrace: string,
      recurSchemeLength: number | null,
      recurSchemeType: string | null,
      sort: number,
      subscribe: string | null,
      timestampX: ISODate | null,
      trialPriceId: number | null,
      type: number,
      vatId: number | null,
      vatIncluded: string | null,
      weight: number,
      width: number,
      withoutOrder: string | null,
      xmlId: string | null,
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CatalogProductListResult = {
      products: CatalogProduct[],
    }

    try {
      // catalog.product.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<CatalogProductListResult>({
        method: 'catalog.product.list',
        params: {
          select: [
            'id',
            'iblockId',
            'name',
            'active',
            'available',
            'barcodeMulti',
            'bundle',
            'canBuyZero',
            'code',
            'createdBy',
            'dateActiveFrom',
            'dateActiveTo',
            'dateCreate',
            'detailPicture',
            'detailText',
            'detailTextType',
            'height',
            'iblockSectionId',
            'length',
            'measure',
            'modifiedBy',
            'previewPicture',
            'previewText',
            'previewTextType',
            'purchasingCurrency',
            'purchasingPrice',
            'quantity',
            'quantityReserved',
            'quantityTrace',
            'recurSchemeLength',
            'recurSchemeType',
            'sort',
            'subscribe',
            'timestampX',
            'trialPriceId',
            'type',
            'vatId',
            'vatIncluded',
            'weight',
            'width',
            'withoutOrder',
            'xmlId',
            'property258',
            'property259',
          ],
          filter: {
            iblockId: 23,
            '>id': 10,
            vatId: [1, 2],
          },
          order: {
            id: 'desc',
          },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Products fetched:', result.products.length, result.products)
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
      async function fetchProductList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // catalog.product.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'catalog.product.list',
            params: {
              select: [
                'id',
                'iblockId',
                'name',
                'active',
                'available',
                'barcodeMulti',
                'bundle',
                'canBuyZero',
                'code',
                'createdBy',
                'dateActiveFrom',
                'dateActiveTo',
                'dateCreate',
                'detailPicture',
                'detailText',
                'detailTextType',
                'height',
                'iblockSectionId',
                'length',
                'measure',
                'modifiedBy',
                'previewPicture',
                'previewText',
                'previewTextType',
                'purchasingCurrency',
                'purchasingPrice',
                'quantity',
                'quantityReserved',
                'quantityTrace',
                'recurSchemeLength',
                'recurSchemeType',
                'sort',
                'subscribe',
                'timestampX',
                'trialPriceId',
                'type',
                'vatId',
                'vatIncluded',
                'weight',
                'width',
                'withoutOrder',
                'xmlId',
                'property258',
                'property259',
              ],
              filter: {
                iblockId: 23,
                '>id': 10,
                vatId: [1, 2],
              },
              order: {
                id: 'desc',
              },
              start: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Products fetched:', result.products.length, result.products)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchProductList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.catalog.product.list(
            select=[
                "id",
                "iblockId",
                "name",
                "active",
                "available",
                "barcodeMulti",
                "bundle",
                "canBuyZero",
                "code",
                "createdBy",
                "dateActiveFrom",
                "dateActiveTo",
                "dateCreate",
                "detailPicture",
                "detailText",
                "detailTextType",
                "height",
                "iblockSectionId",
                "length",
                "measure",
                "modifiedBy",
                "previewPicture",
                "previewText",
                "previewTextType",
                "purchasingCurrency",
                "purchasingPrice",
                "quantity",
                "quantityReserved",
                "quantityTrace",
                "recurSchemeLength",
                "recurSchemeType",
                "sort",
                "subscribe",
                "timestampX",
                "trialPriceId",
                "type",
                "vatId",
                "vatIncluded",
                "weight",
                "width",
                "withoutOrder",
                "xmlId",
                "property258",
                "property259",
            ],
            filter={
                "iblockId": 23,
                ">id": 10,
                "vatId": [
                    1,
                    2,
                ],
            },
            order={
                "id": "desc",
            },
            start=0,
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
        $select = ['id', 'name', 'price', 'active', 'available', 'dateCreate'];
        $filter = ['active' => 'Y'];
        $order = ['name' => 'ASC'];
        $start = 0;
        $result = $serviceBuilder
            ->getCatalogScope()
            ->product()
            ->list($select, $filter, $order, $start);
        foreach ($result->getProducts() as $itemResult) {
            print("ID: {$itemResult->id}\n");
            print("Name: {$itemResult->name}\n");
            print("Active: {$itemResult->active}\n");
            print("Available: {$itemResult->available}\n");
            print("Date Created: {$itemResult->dateCreate->format(DATE_ATOM)}\n");
        }
    } catch (Throwable $e) {
        print("Error: {$e->getMessage()}\n");
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "catalog.product.list",
        {
            "select": [
                "id",
                "iblockId",
                "name",
                "active",
                "available",
                "barcodeMulti",
                "bundle",
                "canBuyZero",
                "code",
                "createdBy",
                "dateActiveFrom",
                "dateActiveTo",
                "dateCreate",
                "detailPicture",
                "detailText",
                "detailTextType",
                "height",
                "iblockSectionId",
                "length",
                "measure",
                "modifiedBy",
                "previewPicture",
                "previewText",
                "previewTextType",
                "purchasingCurrency",
                "purchasingPrice",
                "quantity",
                "quantityReserved",
                "quantityTrace",
                "recurSchemeLength",
                "recurSchemeType",
                "sort",
                "subscribe",
                "timestampX",
                "trialPriceId",
                "type",
                "vatId",
                "vatIncluded",
                "weight",
                "width",
                "withoutOrder",
                "xmlId",
                "property258",
                "property259",
            ],
            "filter": {
                "iblockId": 23,
                ">id": 10,
                "vatId": [1, 2],
            },
            "order": {
                "id": "desc",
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
        'catalog.product.list',
        [
            'select' => [
                "id",
                "iblockId",
                "name",
                "active",
                "available",
                "barcodeMulti",
                "bundle",
                "canBuyZero",
                "code",
                "createdBy",
                "dateActiveFrom",
                "dateActiveTo",
                "dateCreate",
                "detailPicture",
                "detailText",
                "detailTextType",
                "height",
                "iblockSectionId",
                "length",
                "measure",
                "modifiedBy",
                "previewPicture",
                "previewText",
                "previewTextType",
                "purchasingCurrency",
                "purchasingPrice",
                "quantity",
                "quantityReserved",
                "quantityTrace",
                "recurSchemeLength",
                "recurSchemeType",
                "sort",
                "subscribe",
                "timestampX",
                "trialPriceId",
                "type",
                "vatId",
                "vatIncluded",
                "weight",
                "width",
                "withoutOrder",
                "xmlId",
                "property258",
                "property259",
            ],
            'filter' => [
                "iblockId" => 23,
                ">id" => 10,
                "vatId" => [1, 2],
            ],
            'order' => [
                "id" => "desc",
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
    res, err := client.Core().Call(ctx, "catalog.product.list", b24.Params{
    	"select": []string{"id", "iblockId", "name", "active", "available", "barcodeMulti", "bundle", "canBuyZero", "code", "createdBy", "dateActiveFrom", "dateActiveTo", "dateCreate", "detailPicture", "detailText", "detailTextType", "height", "iblockSectionId", "length", "measure", "modifiedBy", "previewPicture", "previewText", "previewTextType", "purchasingCurrency", "purchasingPrice", "quantity", "quantityReserved", "quantityTrace", "recurSchemeLength", "recurSchemeType", "sort", "subscribe", "timestampX", "trialPriceId", "type", "vatId", "vatIncluded", "weight", "width", "withoutOrder", "xmlId", "property258", "property259"},
    	"filter": b24.Params{
    		"iblockId": 23,
    		">id":      10,
    		"vatId":    []int{1, 2},
    	},
    	"order": b24.Params{
    		"id": "desc",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("catalog.product.list: %w", err)
    }

    // The method wraps the response in an object with the "products" key.
    raw, ok := b24.Unwrap(res.Result, "products")
    if !ok {
    	return fmt.Errorf("no products key in the response")
    }

    var items []struct {
    	Active       string `json:"active"`
    	Available    string `json:"available"`
    	BarcodeMulti string `json:"barcodeMulti"`
    	Bundle       string `json:"bundle"`
    	CanBuyZero   string `json:"canBuyZero"`
    	Code         string `json:"code"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.Active)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "select": [
            "id",
            "iblockId",
            "name",
            "active",
            "available",
            "barcodeMulti",
            "bundle",
            "canBuyZero",
            "code",
            "createdBy",
            "dateActiveFrom",
            "dateActiveTo",
            "dateCreate",
            "detailPicture",
            "detailText",
            "detailTextType",
            "height",
            "iblockSectionId",
            "length",
            "measure",
            "modifiedBy",
            "previewPicture",
            "previewText",
            "previewTextType",
            "purchasingCurrency",
            "purchasingPrice",
            "quantity",
            "quantityReserved",
            "quantityTrace",
            "recurSchemeLength",
            "recurSchemeType",
            "sort",
            "subscribe",
            "timestampX",
            "trialPriceId",
            "type",
            "vatId",
            "vatIncluded",
            "weight",
            "width",
            "withoutOrder",
            "xmlId",
            "property258",
            "property259"
        ],
        "filter": {"iblockId": 23, ">id": 10, "vatId": [1, 2]},
        "order": {"id": "desc"}
    });
    let page = client.call("catalog.product.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "products": [
            {
                "active": "Y",
                "available": "Y",
                "barcodeMulti": "Y",
                "bundle": "N",
                "canBuyZero": "Y",
                "code": "Tovar",
                "createdBy": 1,
                "dateActiveFrom": "2024-05-28T10:00:00+01:00",
                "dateActiveTo": "2024-05-29T10:00:00+01:00",
                "dateCreate": "2024-05-27T10:00:00+01:00",
                "detailPicture": {
                    "id": "6439",
                    "url": "\/rest\/catalog.product.download?fields%5BfieldName%5D=detailPicture\u0026fields%5BfileId%5D=6439\u0026fields%5BproductId%5D=1243",
                    "urlMachine": "\/rest\/catalog.product.download?fields%5BfieldName%5D=detailPicture\u0026fields%5BfileId%5D=6439\u0026fields%5BproductId%5D=1243"
                },
                "detailText": null,
                "detailTextType": "text",
                "height": 100,
                "iblockId": 23,
                "iblockSectionId": 47,
                "id": 1243,
                "length": 100,
                "measure": 5,
                "modifiedBy": 1,
                "name": "Product",
                "previewPicture": {
                    "id": "6438",
                    "url": "\/rest\/catalog.product.download?fields%5BfieldName%5D=previewPicture\u0026fields%5BfileId%5D=6438\u0026fields%5BproductId%5D=1243",
                    "urlMachine": "\/rest\/catalog.product.download?fields%5BfieldName%5D=previewPicture\u0026fields%5BfileId%5D=6438\u0026fields%5BproductId%5D=1243"
                },
                "previewText": null,
                "previewTextType": "text",
                "property258": {
                    "value": "test",
                    "valueId": "9735"
                },
                "property259": [
                    {
                        "value": "test1",
                        "valueId": "9736"
                    },
                    {
                        "value": "test2",
                        "valueId": "9737"
                    }
                ],
                "purchasingCurrency": "EUR",
                "purchasingPrice": 1000,
                "quantity": 10,
                "quantityReserved": 1,
                "quantityTrace": "Y",
                "recurSchemeLength": 1,
                "recurSchemeType": "D",
                "sort": 100,
                "subscribe": "Y",
                "timestampX": "2024-06-05T10:05:06+01:00",
                "trialPriceId": 175,
                "type": 1,
                "vatId": 1,
                "vatIncluded": "Y",
                "weight": 100,
                "width": 100,
                "withoutOrder": "Y",
                "xmlId": "1243"
            }
        ]
    },
    "total": 1,
    "time": {
        "start": 1793892163,
        "finish": 1793892163.471609,
        "duration": 0.47160911560058594,
        "processing": 0,
        "date_start": "2026-11-05T18:22:43+01:00",
        "date_finish": "2026-11-05T18:22:43+01:00",
        "operating_reset_at": 1793892720,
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
|| **result.products**
[`catalog_product[]`](../data-types.md#catalog_product) | Array of products with the fields from `select`.

The value of a single `propertyN` property is an object `{"value": ..., "valueId": ...}`, and the value of a multiple property is an array of such objects. The `purchasingPrice` and `purchasingCurrency` fields are returned only if the user has the "View purchase price" permission ||
|| **total**
[`integer`](../../data-types.md) | The total number of products found ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "200040300000",
    "error_description": "Iblock Not Found"
}
```

{% include notitle [Error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Cause** ||
|| `400` | `200040300010` | `Access Denied` | The user has none of the "View product catalog", "View catalog products", or "Edit selling price" permissions ||
|| `400` | `200040300030` | `Access Denied` | No permission to read the product information block ||
|| `400` | `200040300000` | `Iblock Not Found` | The information block in `filter.iblockId` was not found, or `iblockId` is not a number ||
|| `400` | `0` | `Required select fields: id, iblockId` | `select` lacks one or both required fields; the error lists the missing fields ||
|| `400` | `0` | `Required filter fields: iblockId` | `filter.iblockId` was not provided ||
|| `400` | `0` | ``Wrong format value of filter field `iblockId`.`` | An array was passed in `filter.iblockId` ||
|| `400` | `100` | `Invalid value {...} to match with parameter {select}. Should be value of type array.` | The `select` parameter was not passed as an array ||
|| `400` | `100` | `Invalid value {...} to match with parameter {filter}. Should be value of type array.` | The `filter` parameter was not passed as an object ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./catalog-product-add.md)
- [{#T}](./catalog-product-update.md)
- [{#T}](./catalog-product-get.md)
- [{#T}](./catalog-product-download.md)
- [{#T}](./catalog-product-delete.md)
- [{#T}](./catalog-product-get-fields-by-filter.md)
