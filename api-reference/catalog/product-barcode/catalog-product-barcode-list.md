# Get a List of Product Barcodes catalog.product.barcode.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "View product catalog", "View catalog products", or "Edit selling price" permission and with permission to read the product in the information block

{% note info "" %}

The method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The `catalog.product.barcode.list` method returns the barcodes of one simple product or one variation.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **filter***
[`array`](../../data-types.md) | A filter in REST 3.0 format: a single condition `["productId", "=", value]`, for example `[["productId", "=", 6595]]`. The filter syntax is described in the [REST 3.0 overview](../../rest-v3.md#filter).

`productId` — the identifier of a simple product or variation, a positive number. The simple product identifier can be retrieved using the [catalog.product.list](../product/catalog-product-list-rest-v3.md) method, the variation identifier — using the [catalog.product.offer.list](../product/offer/catalog-product-offer-list-rest-v3.md) method.

The method accepts only this condition. The `=` operator can be omitted: `[["productId", 6595]]`. Other operators, a second condition, groups with `or` logic, and negation cause an error. To retrieve the barcodes of several products, send a request for each product ||
|| **select**
[`array`](../../data-types.md) | An array of barcode fields to return in the response.

Available fields:

- `id` — barcode record identifier
- `productId` — product or variation identifier
- `barcode` — barcode

The method returns only the listed fields; `id` is not added unless specified explicitly. The value `["*"]` is not supported.

Default: all fields ||
|| **pagination**
[`object`](../../data-types.md) | Pagination parameters. [Object structure description](#pagination) ||
|#

Sorting is not supported: the method always returns barcodes in ascending order of `id`, that is, in the order they were added. The `order` parameter with any field causes an error.

### Parameter pagination {#pagination}

#|
|| **Name**
`type` | **Description** ||
|| **limit**
[`integer`](../../data-types.md) | The number of records per page. Values greater than `1000` are reduced to `1000`. Zero, negative, and non-numeric values cause an error.

Default: `50` ||
|| **page**
[`integer`](../../data-types.md) | Page number, starting from `1`. The method skips `(page - 1) * limit` records and ignores `offset` ||
|| **offset**
[`integer`](../../data-types.md) | The number of records to skip from the beginning of the list. A negative value causes an error.

Default: `0` ||
|#

{% note tip "" %}

A product can have up to 100 barcodes, while the method returns 50 by default. To retrieve all barcodes in one request, pass `"pagination": {"limit": 100}`.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/catalog.product.barcode.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["productId","=",6595]],"select":["id","productId","barcode"],"pagination":{"limit":100}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/catalog.product.barcode.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["productId","=",6595]],"select":["id","productId","barcode"],"pagination":{"limit":100},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/catalog.product.barcode.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type ProductBarcodeListResult = {
      items: {
        id: number
        productId: number
        barcode: string
      }[]
    }

    try {
      const response = await $b24.actions.v3.call.make<ProductBarcodeListResult>({
        method: 'catalog.product.barcode.list',
        params: {
          filter: [
            ['productId', '=', 6595],
          ],
          select: ['id', 'productId', 'barcode'],
          pagination: {
            limit: 100,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        result.items.forEach(item => console.info(item.id, item.barcode))
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function listProductBarcodes() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'catalog.product.barcode.list',
            params: {
              filter: [
                ['productId', '=', 6595],
              ],
              select: ['id', 'productId', 'barcode'],
              pagination: {
                limit: 100,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          result.items.forEach(item => console.info(item.id, item.barcode))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listProductBarcodes)
    </script>
    ```

- Python

    The REST 3.0 `catalog.product.barcode.*` methods have no wrappers in `b24pysdk`, and the SDK sends to REST 3.0 only the methods listed in `Config().api_v3_methods`. Add the method to this list and call it with `call_method` of the client token, passing `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "catalog.product.barcode.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "filter": [
                    ["productId", "=", 6595],
                ],
                "select": ["id", "productId", "barcode"],
                "pagination": {
                    "limit": 100,
                },
            },
            prefer_version=3,
        )
        result = response["result"]
        print(result)
    except BitrixAPIError as error:
        print(
            "Bitrix API error",
            f"code: {error.code}",
            f"message: {error.error.message}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK error: {error.message}")
    except Exception as error:
        print(f"Unexpected error: {error}")
    ```

- PHP

    ```php
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'catalog.product.barcode.list',
                [
                    'filter' => [
                        ['productId', '=', 6595],
                    ],
                    'select' => ['id', 'productId', 'barcode'],
                    'pagination' => [
                        'limit' => 100,
                    ],
                ],
                ApiVersion::v3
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via cURL or fetch.

    ```js
    BX24.callMethod(
        'catalog.product.barcode.list',
        {
            filter: [
                ['productId', '=', 6595],
            ],
            select: ['id', 'productId', 'barcode'],
            pagination: {
                limit: 100,
            },
        },
        result => {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'catalog.product.barcode.list',
        [
            'filter' => [
                ['productId', '=', 6595],
            ],
            'select' => ['id', 'productId', 'barcode'],
            'pagination' => [
                'limit' => 100,
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "catalog.product.barcode.list", b24.Params{
    	"filter": []any{
    		[]any{"productId", "=", 6595},
    	},
    	"select": []string{"id", "productId", "barcode"},
    	"pagination": b24.Params{
    		"limit": 100,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("catalog.product.barcode.list: %w", err)
    }

    var result struct {
    	Items []struct {
    		ID        int    `json:"id"`
    		ProductID int    `json:"productId"`
    		Barcode   string `json:"barcode"`
    	} `json:"items"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, item := range result.Items {
    	fmt.Println(item.ID, item.Barcode)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "filter": [["productId", "=", 6595]],
        "select": ["id", "productId", "barcode"],
        "pagination": {"limit": 100}
    });
    let result: Value = client.call_json("catalog.product.barcode.list", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 3,
                "productId": 6595,
                "barcode": "4601234567893"
            },
            {
                "id": 5,
                "productId": 6595,
                "barcode": "2000000012345"
            }
        ]
    },
    "time": {
        "start": 1796826035,
        "finish": 1796826035.081342,
        "duration": 0.0813419818878174,
        "processing": 0,
        "date_start": "2026-12-09T15:20:35+01:00",
        "date_finish": "2026-12-09T15:20:35+01:00",
        "operating_reset_at": 1796826635,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Response data object ||
|| **result.items**
[`array`](../../data-types.md) | An array of product barcodes on the page. The set of fields depends on `select`. [Field description](#items). If the product has no barcodes, an empty array is returned ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

The method does not return the total number of records. If the response contains fewer records than `limit`, the page is the last one.

#### Items Element {#items}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Barcode record identifier ||
|| **productId**
[`integer`](../../data-types.md) | Product or variation identifier ||
|| **barcode**
[`string`](../../data-types.md) | Barcode ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION",
        "message": "Error validating request object filters.",
        "validation": [
            {
                "message": "Filter for required field \"productId\" is required.",
                "field": "filter.productId"
            }
        ]
    }
}
```

{% include notitle [error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `filter` | Field value must not be empty | Pass the `filter` parameter with a condition on `productId` ||
|| `filter` | productId must be a positive integer | Pass a positive product identifier in the condition ||
|| `productId` | This request requires data type `int` in field `productId` | Pass the product identifier as a number, not a string ||
|| `productId` | Barcodes can only be set for a simple product or an SKU | Pass the identifier of a simple product or variation. Products with variations and services have no barcodes ||
|| `id` | DTO `ProductBarcodeDto` in field `id` requires attribute `Filterable` to perform this request | Filter only by `productId` ||
|| `barcode` | DTO `ProductBarcodeDto` in field `barcode` requires attribute `Filterable` to perform this request | Filter only by `productId`. To find a product by its barcode, retrieve the product barcodes and compare the values in your code ||
|| `productId` | DTO `ProductBarcodeDto` in field `productId` requires attribute `Sortable` to perform this request | Remove the `order` parameter. Sorting is not supported ||
|#

#### Product Filter Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `filter.productId` | Filter for required field `productId` is required | Pass a single condition `["productId", "=", value]` in `filter`. The error occurs with an empty `filter` array, an operator other than `=`, a second condition, a group with `or` logic, and negation ||
|#

#### Product Not Found Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Entity with ID `999999` was not found | There is no product with this identifier in the product catalog. Check the identifier using the [catalog.product.list](../product/catalog-product-list-rest-v3.md) or [catalog.product.offer.list](../product/offer/catalog-product-offer-list-rest-v3.md) method ||
|#

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `select` | Unknown field `foo` found in entity `ProductBarcodeDto` | Specify only the fields from the [items element description](#items). The value `*` also causes this error ||
|#

#### Select Format Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `select` | Invalid field in `select`: `["barcode"]` | Pass `select` as an array of strings, for example `["id","barcode"]` ||
|#

#### Filter Format Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `filter` | Invalid filter `Unknown filter condition` | Pass `filter` as an array of conditions, for example `[["productId","=",6595]]` ||
|| `filter` | Invalid filter `Operator "like" is not enabled for dto field "productId".` | Use the `=` operator ||
|#

#### Pagination Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `pagination` | Incorrect `pagination` parameter value: `{"limit":0}` | Pass `limit` as a positive number, `offset` as a non-negative number, and `page` as a number ||
|#

#### Access Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Access denied | The user does not have the "View product catalog", "View catalog products", or "Edit selling price" permission or permission to read the product in the information block ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./catalog-product-barcode-set.md)
- [{#T}](./catalog-product-barcode-field-list.md)
- [{#T}](../product/catalog-product-list-rest-v3.md)
- [{#T}](../product/offer/catalog-product-offer-list-rest-v3.md)
