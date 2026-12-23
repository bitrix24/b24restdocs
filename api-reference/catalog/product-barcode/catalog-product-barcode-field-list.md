# Get a List of Product Barcode Fields catalog.product.barcode.field.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note info "" %}

The method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The `catalog.product.barcode.field.list` method returns a list of available product barcode fields.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../data-types.md) | An array of strings with the names of the description properties to return in the response.

Default: all description properties. The value `["*"]` is not supported.

Available fields:

- `name` — field name
- `type` — data type
- `title` — title
- `description` — description
- `validationRules` — validation rules
- `requiredGroups` — required operation groups
- `filterable` — filtering availability flag
- `sortable` — sorting availability flag
- `editable` — editability flag
- `editableGroups` — operation groups in which the field is editable
- `multiple` — multiple value flag
- `elementType` — element type for composite fields ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/catalog.product.barcode.field.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","type","filterable","sortable","editable"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/catalog.product.barcode.field.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","type","filterable","sortable","editable"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/catalog.product.barcode.field.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type ProductBarcodeFieldListResult = {
      items: {
        name: string
        type: string
        filterable: boolean
        sortable: boolean
        editable: boolean
      }[]
    }

    try {
      const response = await $b24.actions.v3.call.make<ProductBarcodeFieldListResult>({
        method: 'catalog.product.barcode.field.list',
        params: {
          select: ['name', 'type', 'filterable', 'sortable', 'editable'],
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        result.items.forEach(field => console.info(field.name, field.type))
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
      async function getFieldList() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'catalog.product.barcode.field.list',
            params: {
              select: ['name', 'type', 'filterable', 'sortable', 'editable'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          result.items.forEach(field => console.info(field.name, field.type))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getFieldList)
    </script>
    ```

- Python

    The REST 3.0 `catalog.product.barcode.*` methods have no wrappers in `b24pysdk`, and the SDK sends to REST 3.0 only the methods listed in `Config().api_v3_methods`. Add the method to this list and call it with `call_method` of the client token, passing `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "catalog.product.barcode.field.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "select": ["name", "type", "filterable", "sortable", "editable"],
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
                'catalog.product.barcode.field.list',
                [
                    'select' => ['name', 'type', 'filterable', 'sortable', 'editable'],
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
        'catalog.product.barcode.field.list',
        {
            select: ['name', 'type', 'filterable', 'sortable', 'editable'],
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
        'catalog.product.barcode.field.list',
        [
            'select' => ['name', 'type', 'filterable', 'sortable', 'editable'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "catalog.product.barcode.field.list", b24.Params{
    	"select": []string{"name", "type", "filterable", "sortable", "editable"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("catalog.product.barcode.field.list: %w", err)
    }

    var result struct {
    	Items []struct {
    		Name       string `json:"name"`
    		Type       string `json:"type"`
    		Filterable bool   `json:"filterable"`
    		Sortable   bool   `json:"sortable"`
    		Editable   bool   `json:"editable"`
    	} `json:"items"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, field := range result.Items {
    	fmt.Println(field.Name, field.Type)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "select": ["name", "type", "filterable", "sortable", "editable"]
    });
    let result: Value = client.call_json("catalog.product.barcode.field.list", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "items": [
            {
                "name": "id",
                "type": "int",
                "filterable": false,
                "sortable": false,
                "editable": false
            },
            {
                "name": "productId",
                "type": "int",
                "filterable": true,
                "sortable": false,
                "editable": false
            },
            {
                "name": "barcode",
                "type": "string",
                "filterable": false,
                "sortable": false,
                "editable": false
            }
        ]
    },
    "time": {
        "start": 1796826105,
        "finish": 1796826105.047913,
        "duration": 0.04791307449340820,
        "processing": 0,
        "date_start": "2026-12-09T15:21:45+01:00",
        "date_finish": "2026-12-09T15:21:45+01:00",
        "operating_reset_at": 1796826705,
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
[`array`](../../data-types.md) | An array of product barcode field descriptions. [Element properties](#items) depend on `select` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Items Element {#items}

The description content depends on `select`. The table contains all properties that can be requested.

#|
|| **Name**
`type` | **Description** ||
|| **name**
[`string`](../../data-types.md) | Field name: `id`, `productId`, `barcode` ||
|| **type**
[`string`](../../data-types.md) | Type in the metadata: `int` for `id` and `productId`, `string` for `barcode` ||
|| **title**
[`string`](../../data-types.md) | Field title. Matches `name` ||
|| **description**
[`string`](../../data-types.md) or `null` | Field description. `null` for the fields of this object ||
|| **validationRules**
[`array`](../../data-types.md) | An array of validation rules. `[]` for the fields of this object ||
|| **requiredGroups**
[`array`](../../data-types.md) or `null` | An array of strings with the names of operations in which the field is required. `null` for all fields ||
|| **filterable**
[`boolean`](../../data-types.md) | `true` — the field is available for filtering in [catalog.product.barcode.list](./catalog-product-barcode-list.md), `false` — not available. `true` only for `productId` ||
|| **sortable**
[`boolean`](../../data-types.md) | `true` — the field is available for sorting, `false` — not available. `false` for all fields: the [catalog.product.barcode.list](./catalog-product-barcode-list.md) method does not support sorting ||
|| **editable**
[`boolean`](../../data-types.md) | `true` — the field can be changed, `false` — it cannot. `false` for all fields: barcodes are set as a list in the `barcodes` parameter of the [catalog.product.barcode.set](./catalog-product-barcode-set.md) method ||
|| **editableGroups**
[`array`](../../data-types.md) or `null` | An array of strings with the names of operations in which the field can be set. `null` for all fields ||
|| **multiple**
[`boolean`](../../data-types.md) | Multiple value flag: `true` — multiple, `false` — single. `false` for all fields ||
|| **elementType**
[`string`](../../data-types.md) or `null` | Element type of a composite field. `null` for all fields ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION",
        "message": "Unknown field \"foo\" found in entity \"DtoFieldDto\"."
    }
}
```

{% include notitle [error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `select` | Unknown field `foo` found in entity `DtoFieldDto` | Pass only the fields from the list: `name`, `type`, `title`, `description`, `validationRules`, `requiredGroups`, `filterable`, `sortable`, `editable`, `editableGroups`, `multiple`, `elementType` ||
|#

#### Select Format Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `select` | Invalid field in `select`: `["name"]` | Pass `select` as an array of strings, for example `["name","type"]` ||
|#

#### Access Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Access denied | Check the user's permissions and the `catalog` scope ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./catalog-product-barcode-field-get.md)
- [{#T}](./catalog-product-barcode-list.md)
- [{#T}](./catalog-product-barcode-set.md)
- [{#T}](./index.md)
