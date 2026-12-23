# Update Product or Variation Property catalog.productProperty.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can execute the method: user with permission to view the catalog and permission to modify the property's information block

The method `catalog.productProperty.update` modifies the fields of a product or variation property.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`catalog_product_property.id`](../data-types.md#catalog_product_property) | Property identifier.

Property identifiers can be obtained using the [catalog.productProperty.list](./catalog-product-property-list.md) method. ||
|| **fields***
[`object`](../../data-types.md) | Object with the property fields to change [(detailed description)](#fields).

Pass `iblockId` and the fields to change. Fields that are not passed keep their current values ||
|#

### Fields Parameter {#fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **iblockId***
[`catalog_catalog.id`](../data-types.md#catalog_catalog) | Identifier of the trade catalog.

Identifiers can be obtained using the [catalog.catalog.list](../catalog/catalog-catalog-list.md) method. ||
|| **name**
[`string`](../../data-types.md) | Property name ||
|| **propertyType**
[`string`](../../data-types.md) | Base property type. The allowed values are described in the [catalog.productProperty.add](./catalog-product-property-add.md#fields) method.

If you pass only `propertyType`, the current `userType` is checked for compatibility with the new type. Change the type only for a property without values: the method does not convert saved values ||
|| **active**
[`char`](../../data-types.md) | Activity status. Allowed values:
- `Y` — yes
- `N` — no

Any value other than `Y` is saved as `N` ||
|| **sort**
[`integer`](../../data-types.md) | Sort index ||
|| **code**
[`string`](../../data-types.md) | Symbolic code of the property. The property code can consist of Latin letters, numbers, and underscores. The first character cannot be a digit ||
|| **defaultValue**
[`text`](../../data-types.md) | Default property value ||
|| **userType**
[`string`](../../data-types.md) | Custom property type. The value must match `propertyType`; the list of values is described in the [catalog.productProperty.add](./catalog-product-property-add.md#fields) method.

Change the type only for a property without values: the method does not convert saved values ||
|| **rowCount**
[`integer`](../../data-types.md) | Number of input field rows ||
|| **colCount**
[`integer`](../../data-types.md) | Number of input field columns ||
|| **listType**
[`char`](../../data-types.md) | Appearance of the list. Allowed values:
- `L` — dropdown list
- `C` — set of checkboxes ||
|| **multiple**
[`char`](../../data-types.md) | Multiple value indicator. Allowed values:
- `Y` — yes
- `N` — no ||
|| **xmlId**
[`string`](../../data-types.md) | External identifier of the property ||
|| **fileType**
[`string`](../../data-types.md) | List of file extensions for property type `F` ||
|| **multipleCnt**
[`integer`](../../data-types.md) | Number of fields for inputting multiple values ||
|| **linkIblockId**
[`catalog_catalog.id`](../data-types.md#catalog_catalog) | Identifier of the related information block.

Available identifiers can be obtained using the [catalog.catalog.list](../catalog/catalog-catalog-list.md) method. ||
|| **withDescription**
[`char`](../../data-types.md) | Indicator of storing the value description. Allowed values:
- `Y` — yes
- `N` — no ||
|| **searchable**
[`char`](../../data-types.md) | Indicator of participation in search. Allowed values:
- `Y` — yes
- `N` — no ||
|| **filtrable**
[`char`](../../data-types.md) | Indicator of participation in filtering. Allowed values:
- `Y` — yes
- `N` — no ||
|| **isRequired**
[`char`](../../data-types.md) | Indicator of required value. Allowed values:
- `Y` — yes
- `N` — no ||
|| **hint**
[`string`](../../data-types.md) | Field hint ||
|| **userTypeSettings**
[`object`](../../data-types.md) | Settings for the user-defined type. Only scalar values and nested objects of scalar values are supported.

If `userType` is specified but `userTypeSettings` is not, the settings are not validated by the method. ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"id":115,"fields":{"iblockId":19,"name":"Size","propertyType":"L","isRequired":"Y","active":"Y"}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/catalog.productProperty.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"id":115,"fields":{"iblockId":19,"name":"Size","propertyType":"L","isRequired":"Y","active":"Y"},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/catalog.productProperty.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ProductPropertyUpdateResult = {
      productProperty: {
        active: 'Y' | 'N'
        code: string | null
        colCount: number
        defaultValue: string | null
        fileType: string | null
        filtrable: 'Y' | 'N'
        hint: string | null
        iblockId: number
        id: number
        isRequired: 'Y' | 'N'
        linkIblockId: number | null
        listType: string | null
        multiple: 'Y' | 'N'
        multipleCnt: number | null
        name: string
        propertyType: string
        rowCount: number
        searchable: 'Y' | 'N'
        sort: number
        timestampX: ISODate
        userType: string | null
        userTypeSettings: Record<string, unknown> | null
        withDescription: 'Y' | 'N' | null
        xmlId: string | null
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<ProductPropertyUpdateResult>({
        method: 'catalog.productProperty.update',
        params: {
          id: 115,
          fields: {
            iblockId: 19,
            name: 'Size',
            propertyType: 'L',
            isRequired: 'Y',
            active: 'Y',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.productProperty.id, result.productProperty.name, result.productProperty.active)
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
      async function updateProductProperty() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'catalog.productProperty.update',
            params: {
              id: 115,
              fields: {
                iblockId: 19,
                name: 'Size',
                propertyType: 'L',
                isRequired: 'Y',
                active: 'Y',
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
          console.info(result.productProperty.id, result.productProperty.name, result.productProperty.active)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateProductProperty)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.catalog.product_property.update(
            bitrix_id=115,
            fields={
                "iblockId": 19,
                "name": "Size",
                "propertyType": "L",
                "active": "Y",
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
                'catalog.productProperty.update',
                [
                    'id' => 115,
                    'fields' => [
                        'iblockId' => 19,
                        'name' => 'Size',
                        'propertyType' => 'L',
                        'isRequired' => 'Y',
                        'active' => 'Y',
                    ]
                ]
            );

        print_r($response->getResponseData()->getResult());
    } catch (\Throwable $exception) {
        echo $exception->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'catalog.productProperty.update',
        {
            id: 115,
            fields: {
                iblockId: 19,
                name: 'Size',
                propertyType: 'L',
                isRequired: 'Y',
                active: 'Y'
            }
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
        'catalog.productProperty.update',
        [
            'id' => 115,
            'fields' => [
                'iblockId' => 19,
                'name' => 'Size',
                'propertyType' => 'L',
                'isRequired' => 'Y',
                'active' => 'Y',
            ]
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "catalog.productProperty.update", b24.Params{
    	"id": 115,
    	"fields": b24.Params{
    		"iblockId":     19,
    		"name":         "Size",
    		"propertyType": "L",
    		"isRequired":   "Y",
    		"active":       "Y",
    	},
    })
    if err != nil {
    	return fmt.Errorf("catalog.productProperty.update: %w", err)
    }

    // The method wraps the response in an object with the "productProperty" key.
    raw, ok := b24.Unwrap(res.Result, "productProperty")
    if !ok {
    	return fmt.Errorf("no productProperty key in the response")
    }

    var item struct {
    	Active    string `json:"active"`
    	ColCount  int    `json:"colCount"`
    	Filtrable string `json:"filtrable"`
    	IblockID  b24.ID `json:"iblockId"`
    	ID        b24.ID `json:"id"`
    	Name      string `json:"name"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Active, item.ColCount)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 115,
        "fields": {
            "iblockId": 19,
            "name": "Size",
            "propertyType": "L",
            "isRequired": "Y",
            "active": "Y"
        }
    });
    let result: Value = client.call_json("catalog.productProperty.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "productProperty": {
            "active": "Y",
            "code": null,
            "colCount": 30,
            "defaultValue": null,
            "fileType": null,
            "filtrable": "Y",
            "hint": null,
            "iblockId": 19,
            "id": 115,
            "name": "Size",
            "isRequired": "Y",
            "linkIblockId": null,
            "listType": "L",
            "multiple": "N",
            "multipleCnt": null,
            "propertyType": "L",
            "rowCount": 1,
            "searchable": "N",
            "sort": 500,
            "timestampX": "2026-03-19T20:46:43+02:00",
            "userType": null,
            "userTypeSettings": null,
            "withDescription": null,
            "xmlId": null
        }
    },
    "time": {
        "start": 1773946003,
        "finish": 1773946003.953583,
        "duration": 0.9535830020904541,
        "processing": 0,
        "date_start": "2026-03-19T21:46:43+02:00",
        "date_finish": "2026-03-19T21:46:43+02:00",
        "operating_reset_at": 1773946603,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root object of the response ||
|| **result.productProperty**
[`catalog_product_property`](../data-types.md#catalog_product_property) | Object with information about the updated property ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "0",
    "error_description": "Required fields: iblockId"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Could not find value for parameter {fields} | The required parameter `fields` is not passed ||
|| `400` | `0` | Required fields: iblockId | The required parameter `iblockId` is not passed in `fields`. The error is also returned when `fields` is empty ||
|| `400` | `0` | Access Denied | Possible reasons:
- insufficient rights to view the catalog
- no permission to modify the property's information block
- when changing `iblockId`, no permission to modify the new information block ||
|| `400` | `0` | The specified iblock is not a product catalog | The information block passed in `iblockId` is not a product catalog ||
|| `400` | Empty value | productProperty does not exist. | The property with the specified `id` was not found ||
|| `400` | `0` | The specified property does not belong to a product catalog | The property does not belong to the trade catalog ||
|| `400` | `0` | Invalid property type specified | An invalid combination of `propertyType` and `userType` was provided ||
|| `400` | `0` | Invalid custom property type settings specified | An invalid format of `userTypeSettings` was provided ||
|| `400` | `0` | Property code cannot start with a digit | Invalid format of the `code` parameter ||
|| `400` | `0` | Invalid information block code | Invalid format of the `iblockId` parameter ||
|| `400` | `100` | Invalid value {`...`} to match with parameter {id}. Should be value of type int. | An array or object is passed in `id` ||
|| `400` | `0` | Wrong format of field `...` | A parameter with a type that does not match the field format was provided ||
|| `400` | `0` | Error updating product property | Internal error while updating the property ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./catalog-product-property-add.md)
- [{#T}](./catalog-product-property-get.md)
- [{#T}](./catalog-product-property-list.md)
- [{#T}](./catalog-product-property-delete.md)
- [{#T}](./catalog-product-property-get-fields.md)