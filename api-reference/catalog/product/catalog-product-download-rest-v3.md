# Download Product Files v 3.0 catalog.product.download

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "View product catalog", "View catalog products", or "Edit selling price" access permission

{% note info "" %}

The method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The method `catalog.product.download` returns the data of a product file and a download link.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Object with the file parameters. [Field description](#fields) ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **productId***
[`integer`](../../data-types.md) | Product identifier.

The identifier can be retrieved using the [catalog.product.list](./catalog-product-list-rest-v3.md) method ||
|| **fieldName***
[`string`](../../data-types.md) | Product field that stores the file.

Possible values:

- `PREVIEW_PICTURE` — preview picture
- `DETAIL_PICTURE` — detail picture
- `PROPERTY_{id}` — a property of the "File" type, where `id` is the property identifier. Instead of the identifier, you can specify the symbolic code of the property, for example `PROPERTY_MORE_PHOTO`

Field names in the response format, such as `previewPicture`, are not supported ||
|| **fileId***
[`integer`](../../data-types.md) | File identifier.

The identifier is returned by the [catalog.product.get](./catalog-product-get-rest-v3.md) method: in the `previewPicture` and `detailPicture` fields or in `VALUE` of a property of the "File" type ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/catalog.product.download`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"productId":7527,"fieldName":"PREVIEW_PICTURE","fileId":39429}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/catalog.product.download
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"productId":7527,"fieldName":"PREVIEW_PICTURE","fileId":39429},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/catalog.product.download
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type ProductDownloadResult = {
      file: {
        id: number
        fileName: string
        contentType: string
        src: string
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<ProductDownloadResult>({
        method: 'catalog.product.download',
        params: {
          fields: {
            productId: 7527,
            fieldName: 'PREVIEW_PICTURE',
            fileId: 39429,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('File:', result.file.fileName, result.file.src)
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
      async function productDownload() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'catalog.product.download',
            params: {
              fields: {
                productId: 7527,
                fieldName: 'PREVIEW_PICTURE',
                fileId: 39429,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('File:', result.file.fileName, result.file.src)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', productDownload)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "catalog.product.download"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "fields": {
                    "productId": 7527,
                    "fieldName": "PREVIEW_PICTURE",
                    "fileId": 39429,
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
                'catalog.product.download',
                [
                    'fields' => [
                        'productId' => 7527,
                        'fieldName' => 'PREVIEW_PICTURE',
                        'fileId' => 39429,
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
        'catalog.product.download',
        {
            fields: {
                productId: 7527,
                fieldName: 'PREVIEW_PICTURE',
                fileId: 39429,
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
        'catalog.product.download',
        [
            'fields' => [
                'productId' => 7527,
                'fieldName' => 'PREVIEW_PICTURE',
                'fileId' => 39429,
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
    res, err := client.Core().Call(ctx, "catalog.product.download", b24.Params{
    	"fields":b24.Params{
    		"productId":7527,
    		"fieldName":"PREVIEW_PICTURE",
    		"fileId":   39429,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("catalog.product.download: %w", err)
    }

    var result struct {
    	File struct {
    		ID          int    `json:"id"`
    		FileName    string `json:"fileName"`
    		ContentType string `json:"contentType"`
    		Src         string `json:"src"`
    	} `json:"file"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(result.File.FileName, result.File.Src)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "fields": {
            "productId": 7527,
            "fieldName": "PREVIEW_PICTURE",
            "fileId": 39429
        }
    });
    let result: Value = client.call_json("catalog.product.download", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "file": {
            "id": 39429,
            "fileName": "tshirt-preview.png",
            "contentType": "image/png",
            "src": "https://cdn-com.bitrix24.com/b1234567/iblock/cf3/cf383e376005a22cf23e42dab0e1506a/tshirt-preview.png"
        }
    },
    "time": {
        "start": 1792660671,
        "finish": 1792660671.742098,
        "duration": 0.7420980930328369,
        "processing": 0,
        "date_start": "2026-10-22T12:17:51+02:00",
        "date_finish": "2026-10-22T12:17:51+02:00",
        "operating_reset_at": 1792661220,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object with the response data ||
|| **result.file**
[`object`](../../data-types.md) | File data. [Field description](#file) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### File Object {#file}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | File identifier ||
|| **fileName**
[`string`](../../data-types.md) | File name ||
|| **contentType**
[`string`](../../data-types.md) | MIME type of the file, for example `image/png` ||
|| **src**
[`string`](../../data-types.md) | Link to download the file ||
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
                "message": "Name file field is not available"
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
|| `fields` | Required field `fields` is missing | Pass the file parameters in the `fields` object ||
|| `-` | Name file field is not available | Pass `PREVIEW_PICTURE`, `DETAIL_PICTURE`, or `PROPERTY_{id}` of a property of the "File" type in `fieldName` ||
|| `-` | Product file wrong | The file does not belong to the product field. Check `fileId` using the [catalog.product.get](./catalog-product-get-rest-v3.md) method ||
|| `-` | Product is empty | The file was not found in Bitrix24. Check `fileId` ||
|#

#### Object Not Found Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `productId` | Entity with ID `#ID#` was not found | The error also occurs with an empty `fields` object: the method does not check required fields and looks for the product with ID = `0`. Check the product identifier using the [catalog.product.list](./catalog-product-list-rest-v3.md) method ||
|#

#### Access Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

HTTP status: **403**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Access denied | Check the user's permissions to view the catalog and to read the information block element ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./catalog-product-get-rest-v3.md)
- [{#T}](./catalog-product-update-rest-v3.md)
