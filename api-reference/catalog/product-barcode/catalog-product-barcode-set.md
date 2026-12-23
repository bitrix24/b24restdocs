# Set Product Barcodes catalog.product.barcode.set

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "Edit product" permission and with permission to edit the product in the information block

{% note info "" %}

The method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The `catalog.product.barcode.set` method replaces all barcodes of a simple product or variation with the passed list and returns the saved barcodes.

{% note warning "" %}

The method deletes barcodes that are not in the `barcodes` list. To add a barcode and keep the existing ones, retrieve the current list using the [catalog.product.barcode.list](./catalog-product-barcode-list.md) method and pass it together with the new barcode.

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **productId***
[`integer`](../../data-types.md) | The identifier of a simple product or variation, a positive number.

The simple product identifier can be retrieved using the [catalog.product.list](../product/catalog-product-list-rest-v3.md) method, the variation identifier — using the [catalog.product.offer.list](../product/offer/catalog-product-offer-list-rest-v3.md) method.

Products with variations and services have no barcodes, and the method returns an error for them. Barcodes are set for each variation separately ||
|| **barcodes***
[`array`](../../data-types.md) | An array of strings — the complete list of product barcodes after the change, for example `["4601234567893", "2000000012345"]`.

Limitations:

- no more than 100 barcodes in the list
- a barcode can be up to 100 characters long. Any characters are allowed, not only digits
- spaces and line breaks at the beginning and end of a barcode are removed
- barcodes that differ only in letter case are considered identical. A barcode cannot be repeated in the list
- a barcode must not be used by another product or variation in the catalog

An empty array `[]` deletes all product barcodes ||
|#

The method validates the entire list before saving. If at least one barcode fails validation, the method changes nothing and returns errors for all invalid list items. Barcodes that the product already has and that remain in the list keep their `id`.

The method works with the product barcodes from the product details page. Barcodes of individual items, which are set in inventory documents for products with the `barcodeMulti` flag, are not shown or changed by the method. These barcodes are also considered used.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/catalog.product.barcode.set`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"productId":6595,"barcodes":["4601234567893","2000000012345"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/catalog.product.barcode.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"productId":6595,"barcodes":["4601234567893","2000000012345"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/catalog.product.barcode.set
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type ProductBarcodeSetResult = {
      items: {
        id: number
        productId: number
        barcode: string
      }[]
    }

    try {
      const response = await $b24.actions.v3.call.make<ProductBarcodeSetResult>({
        method: 'catalog.product.barcode.set',
        params: {
          productId: 6595,
          barcodes: ['4601234567893', '2000000012345'],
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
      async function setProductBarcodes() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'catalog.product.barcode.set',
            params: {
              productId: 6595,
              barcodes: ['4601234567893', '2000000012345'],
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

      document.addEventListener('DOMContentLoaded', setProductBarcodes)
    </script>
    ```

- Python

    The REST 3.0 `catalog.product.barcode.*` methods have no wrappers in `b24pysdk`, and the SDK sends to REST 3.0 only the methods listed in `Config().api_v3_methods`. Add the method to this list and call it with `call_method` of the client token, passing `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "catalog.product.barcode.set"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "productId": 6595,
                "barcodes": ["4601234567893", "2000000012345"],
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
                'catalog.product.barcode.set',
                [
                    'productId' => 6595,
                    'barcodes' => ['4601234567893', '2000000012345'],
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
        'catalog.product.barcode.set',
        {
            productId: 6595,
            barcodes: ['4601234567893', '2000000012345'],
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
        'catalog.product.barcode.set',
        [
            'productId' => 6595,
            'barcodes' => ['4601234567893', '2000000012345'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "catalog.product.barcode.set", b24.Params{
    	"productId": 6595,
    	"barcodes":  []string{"4601234567893", "2000000012345"},
    })
    if err != nil {
    	return fmt.Errorf("catalog.product.barcode.set: %w", err)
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
        "productId": 6595,
        "barcodes": ["4601234567893", "2000000012345"]
    });
    let result: Value = client.call_json("catalog.product.barcode.set", &params).await?;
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
                "id": 7,
                "productId": 6595,
                "barcode": "2000000012345"
            }
        ]
    },
    "time": {
        "start": 1796826015,
        "finish": 1796826015.216734,
        "duration": 0.21673393249511719,
        "processing": 0,
        "date_start": "2026-12-09T15:20:15+01:00",
        "date_finish": "2026-12-09T15:20:15+01:00",
        "operating_reset_at": 1796826615,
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
[`array`](../../data-types.md) | An array of all product barcodes after saving, in ascending order of `id`. The order may differ from the order in the request: barcodes that the product already had come first. [Field description](#items). After an empty list is passed, an empty array ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Items Element {#items}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Barcode record identifier ||
|| **productId**
[`integer`](../../data-types.md) | Product or variation identifier ||
|| **barcode**
[`string`](../../data-types.md) | Barcode without leading and trailing spaces ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating request object.",
        "validation": [
            {
                "message": "Barcode \"4601234567893\" in barcodes[1] is already used in the catalog.",
                "field": "barcodes"
            },
            {
                "message": "Barcode barcodes[2] is empty.",
                "field": "barcodes"
            }
        ]
    }
}
```

{% include notitle [error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

The method returns errors in the `barcodes` list items all at once. The error text contains the list item index, starting from `0`.

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `productId` | Required field `productId` is missing | Pass the `productId` parameter ||
|| `productId` | Field value must be 1 or greater | Pass a positive number in `productId` ||
|| `productId` | This request requires data type `int` in field `productId` | Pass the product identifier as a number ||
|| `productId` | Barcodes can only be set for a simple product or an SKU | Pass the identifier of a simple product or variation. For a product with variations, set barcodes for each variation ||
|| `barcodes` | Required field `barcodes` is missing | Pass the `barcodes` parameter. To delete all barcodes, pass an empty array ||
|| `barcodes` | This request requires data type `array` in field `barcodes` | Pass `barcodes` as an array, even if there is only one barcode ||
|| `barcodes` | Pass barcodes as a list of strings without keys | Pass an array of strings, not an object ||
|| `barcodes` | Too many barcodes: 101 passed, the maximum is 100 | Reduce the list to 100 barcodes ||
|| `barcodes` | Barcode barcodes[4] must be a string | Pass the barcode as a string, for example `"4601234567893"` instead of a number ||
|| `barcodes` | Barcode barcodes[2] is empty | Remove the empty string and strings consisting only of spaces from the list ||
|| `barcodes` | Barcode barcodes[0] is too long. Maximum length is 100 characters | Shorten the barcode to 100 characters ||
|| `barcodes` | Barcode `4607001234578` is repeated in the list: barcodes[5] | Remove the duplicate. Barcodes that differ only in letter case are also considered duplicates ||
|| `barcodes` | Barcode `4601234567893` in barcodes[1] is already used in the catalog | The barcode is used by another product, variation, or an individual item in a warehouse. Remove it from the list or first delete it from the other product ||
|| `barcodes` | Could not save barcodes. Please try again | Another request is changing the barcodes of this product at the same time. Retry the call later ||
|#

#### Product Not Found Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Entity with ID `999999` was not found | There is no product with this identifier in the product catalog. Check the identifier using the [catalog.product.list](../product/catalog-product-list-rest-v3.md) or [catalog.product.offer.list](../product/offer/catalog-product-offer-list-rest-v3.md) method ||
|#

#### Access Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Access denied | The user does not have the "Edit product" permission or permission to edit the product in the information block ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./catalog-product-barcode-list.md)
- [{#T}](./catalog-product-barcode-field-list.md)
- [{#T}](../product/catalog-product-list-rest-v3.md)
- [{#T}](../product/offer/catalog-product-offer-list-rest-v3.md)
