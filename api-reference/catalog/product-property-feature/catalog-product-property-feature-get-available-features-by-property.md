# Get Available Product Property Features or Variations catalog.productPropertyFeature.getAvailableFeaturesByProperty

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "View product catalog" access permission

The method `catalog.productPropertyFeature.getAvailableFeaturesByProperty` returns a list of available parameters for the specified product property or variation.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **propertyId***
[`catalog_product_property.id`](../data-types.md#catalog_product_property) | Identifier of the product property or variation.

Property identifiers can be obtained using the [catalog.productProperty.list](../product-property/catalog-product-property-list.md) method ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"propertyId":901}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/catalog.productPropertyFeature.getAvailableFeaturesByProperty
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"propertyId":901,"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/catalog.productPropertyFeature.getAvailableFeaturesByProperty
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type GetAvailableFeaturesByPropertyResult = {
      features: Array<{
        featureId: string,
        featureName: string,
        moduleId: string,
      }>,
    }

    try {
      const response = await $b24.actions.v2.call.make<GetAvailableFeaturesByPropertyResult>({
        method: 'catalog.productPropertyFeature.getAvailableFeaturesByProperty',
        params: {
          propertyId: 901,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.features)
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
      async function getAvailableFeaturesByProperty() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'catalog.productPropertyFeature.getAvailableFeaturesByProperty',
            params: {
              propertyId: 901,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.features)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getAvailableFeaturesByProperty)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.catalog.product_property_feature.get_available_features_by_property(
            property_id=901,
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
                'catalog.productPropertyFeature.getAvailableFeaturesByProperty',
                [
                    'propertyId' => 901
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
        'catalog.productPropertyFeature.getAvailableFeaturesByProperty',
        {
            propertyId: 901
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
        'catalog.productPropertyFeature.getAvailableFeaturesByProperty',
        [
            'propertyId' => 901
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "catalog.productPropertyFeature.getAvailableFeaturesByProperty", b24.Params{
    	"propertyId": 901,
    })
    if err != nil {
    	return fmt.Errorf("catalog.productPropertyFeature.getAvailableFeaturesByProperty: %w", err)
    }

    // The method wraps the response in an object with the "features" key.
    raw, ok := b24.Unwrap(res.Result, "features")
    if !ok {
    	return fmt.Errorf("no features key in the response")
    }

    var items []struct {
    	FeatureID   string `json:"featureId"`
    	FeatureName string `json:"featureName"`
    	ModuleID    string `json:"moduleId"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.FeatureID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"propertyId": 901});
    let result: Value = client.call_json("catalog.productPropertyFeature.getAvailableFeaturesByProperty", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "features": [
        {
            "featureId": "LIST_PAGE_SHOW",
            "featureName": "Show on the list page of items",
            "moduleId": "iblock"
        },
        {
            "featureId": "DETAIL_PAGE_SHOW",
            "featureName": "Show on the detail page of the item",
            "moduleId": "iblock"
        }
        ]
    },
    "time": {
        "start": 1774250910,
        "finish": 1774250910.453544,
        "duration": 0.45354390144348145,
        "processing": 0,
        "date_start": "2026-03-23T10:28:30+02:00",
        "date_finish": "2026-03-23T10:28:30+02:00",
        "operating_reset_at": 1774251510,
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
|| **result.features**
[`array`](../../data-types.md) | Array of objects in the format `{"featureId": "value", "featureName": "value", "moduleId": "value"}`, where:
- `featureId` — code of the property parameter
- `featureName` — name of the property parameter
- `moduleId` — identifier of the module to which the property parameter belongs ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "",
    "error_description": "productPropertyFeature does not exist."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `0` | Access Denied | Insufficient permissions to view the trade catalog ||
|| `400` | Empty value | productPropertyFeature does not exist. | The property with the provided `propertyId` was not found or does not belong to the trade catalog ||
|| `400` | `100` | Invalid value {abc} to match with parameter {propertyId}. Should be value of type int. | An invalid type value was provided for `propertyId` ||
|| `400` | `100` | Could not find value for parameter {propertyId} | The required parameter `propertyId` was not provided ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./catalog-product-property-feature-add.md)
- [{#T}](./catalog-product-property-feature-update.md)
- [{#T}](./catalog-product-property-feature-get.md)
- [{#T}](./catalog-product-property-feature-list.md)
- [{#T}](./catalog-product-property-feature-get-fields.md)