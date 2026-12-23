# Add Value to List Property catalog.productPropertyEnum.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "View product catalog" permission and the right to modify the information block property.

The method `catalog.productPropertyEnum.add` adds a value to a list property.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Set of fields for the new list value [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **propertyId***
[`catalog_product_property.id`](../data-types.md#catalog_product_property) | Identifier of the product property or variation.

Property identifiers can be obtained using the [catalog.productProperty.list](../product-property/catalog-product-property-list.md) method ||
|| **value***
[`string`](../../data-types.md) | Value of the list element ||
|| **xmlId***
[`string`](../../data-types.md) | External identifier of the list value. Must be unique within the property, otherwise the method returns the `BX_INVALID_VALUE` error ||
|| **def**
[`char`](../../data-types.md) | Indicator of the default value. Acceptable values:
- `Y` — default
- `N` — not default

Default: `N`. Any other value causes the `BX_INVALID_VALUE` error ||
|| **sort**
[`integer`](../../data-types.md) | Sorting index.

Default: `500`. A non-numeric value is saved as `null` without an error ||
|#

{% note info "" %}

The method only adds values for properties of type `L` (list). If a `propertyId` of a different type is provided, the method will return an error `Only list properties are supported`.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"fields":{"propertyId":431,"value":"Average","xmlId":"M","def":"Y","sort":100}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/catalog.productPropertyEnum.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"fields":{"propertyId":431,"value":"Average","xmlId":"M","def":"Y","sort":100},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/catalog.productPropertyEnum.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ProductPropertyEnumAddResult = {
      productPropertyEnum: {
        def: string
        id: number
        propertyId: number
        sort: number
        value: string
        xmlId: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<ProductPropertyEnumAddResult>({
        method: 'catalog.productPropertyEnum.add',
        params: {
          fields: {
            propertyId: 431,
            value: 'Medium',
            xmlId: 'M',
            def: 'Y',
            sort: 100,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.productPropertyEnum)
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
      async function addProductPropertyEnum() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'catalog.productPropertyEnum.add',
            params: {
              fields: {
                propertyId: 431,
                value: 'Medium',
                xmlId: 'M',
                def: 'Y',
                sort: 100,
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
          console.info(result.productPropertyEnum)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addProductPropertyEnum)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.catalog.product_property_enum.add(
            fields={
                "propertyId": 431,
                "value": "Medium",
                "xmlId": "M",
                "sort": 100,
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
                'catalog.productPropertyEnum.add',
                [
                    'fields' => [
                        'propertyId' => 431,
                        'value' => 'Average',
                        'xmlId' => 'M',
                        'def' => 'Y',
                        'sort' => 100,
                    ],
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
        'catalog.productPropertyEnum.add',
        {
            fields: {
                propertyId: 431,
                value: 'Average',
                xmlId: 'M',
                def: 'Y',
                sort: 100,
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
        'catalog.productPropertyEnum.add',
        [
            'fields' => [
                'propertyId' => 431,
                'value' => 'Average',
                'xmlId' => 'M',
                'def' => 'Y',
                'sort' => 100,
            ]
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "catalog.productPropertyEnum.add", b24.Params{
    	"fields": b24.Params{
    		"propertyId": 431,
    		"value":      "Average",
    		"xmlId":      "M",
    		"def":        "Y",
    		"sort":       100,
    	},
    })
    if err != nil {
    	return fmt.Errorf("catalog.productPropertyEnum.add: %w", err)
    }

    // The method wraps the response in an object with the "productPropertyEnum" key.
    raw, ok := b24.Unwrap(res.Result, "productPropertyEnum")
    if !ok {
    	return fmt.Errorf("no productPropertyEnum key in the response")
    }

    var item struct {
    	Def        string `json:"def"`
    	ID         b24.ID `json:"id"`
    	PropertyID b24.ID `json:"propertyId"`
    	Sort       int    `json:"sort"`
    	Value      string `json:"value"`
    	XmlID      string `json:"xmlId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Def, item.ID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "propertyId": 431,
            "value": "Average",
            "xmlId": "M",
            "def": "Y",
            "sort": 100
        }
    });
    let result: Value = client.call_json("catalog.productPropertyEnum.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "productPropertyEnum": {
        "def": "Y",
        "id": 1739,
        "propertyId": 431,
        "sort": 100,
        "value": "Average",
        "xmlId": "M"
        }
    },
    "time": {
        "start": 1774279799,
        "finish": 1774279799.330864,
        "duration": 0.33086395263671875,
        "processing": 0,
        "date_start": "2026-03-23T18:29:59+03:00",
        "date_finish": "2026-03-23T18:29:59+03:00",
        "operating_reset_at": 1774280399,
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
|| **result.productPropertyEnum**
[`catalog_product_property_enum`](../data-types.md#catalog_product_property_enum) | Object of the added list property value ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "BX_INVALID_VALUE",
    "error_description": "An entry with External code equal to ..., already exists in the database"
}
```

{% include notitle [Error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `0` | Access Denied | The user does not have the "View product catalog" permission or permission to modify the information block of the property ||
|| `400` | `100` | Could not find value for parameter {fields} | The required parameter `fields` was not provided ||
|| `400` | `0` | Required fields: propertyId, value, xmlId | Required fields are missing in `fields`. The message lists only the missing fields ||
|| `400` | Empty value | productPropertyEnum does not exist. | The property with the provided `propertyId` was not found or does not belong to the trade catalog ||
|| `400` | `0` | The specified property does not belong to a product catalog | The property does not belong to the trade catalog ||
|| `400` | `0` | Only list properties are supported | A property was passed whose type is not `List` ||
|| `400` | `BX_INVALID_VALUE` | A record "External ID" set to "..." already exists in the database. | The property already has a value with this `xmlId` ||
|| `400` | `BX_INVALID_VALUE` | The value of "Default" is invalid. | `def` contains a value other than `Y` and `N` ||
|| `400` | `BX_EMPTY_REQUIRED` | The field Value is required. | `value` contains an empty string ||
|| `400` | `0` | Internal error adding enumeration value. Try adding again. | Internal error while adding the list value ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./catalog-product-property-enum-update.md)
- [{#T}](./catalog-product-property-enum-get.md)
- [{#T}](./catalog-product-property-enum-list.md)
- [{#T}](./catalog-product-property-enum-delete.md)
- [{#T}](./catalog-product-property-enum-get-fields.md)
- [{#T}](../../../tutorials/catalog/index.md)
