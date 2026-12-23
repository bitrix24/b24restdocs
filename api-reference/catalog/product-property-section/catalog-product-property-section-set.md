# Set Section Settings for Property catalog.productPropertySection.set

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "View product catalog" access permission and permission to modify the property's information block

The method `catalog.productPropertySection.set` sets the section settings for a product property or variation.

If there are no records for the section settings of the property, the method creates one. If the record already exists, the method updates it.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **propertyId***
[`catalog_product_property.id`](../data-types.md#catalog_product_property) | Identifier of the product property or variation.

Property identifiers can be obtained using the [catalog.productProperty.list](../product-property/catalog-product-property-list.md) method ||
|| **fields***
[`object`](../../data-types.md) | Fields for the section settings of the property [(detailed description)](#fields).

Pass only the fields you want to change: the fields you do not pass retain their current values. The method skips unknown fields without an error. An empty object creates settings with `null` values if they did not exist yet ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **smartFilter**
[`char`](../../data-types.md) | Whether to show the property in the smart filter. Possible values:
- `Y` — yes
- `N` — no

The method saves `N` and any other value except `Y` as `null` ||
|| **displayType**
[`char`](../../data-types.md) | Type of the property in the smart filter. The available values depend on the property type:
- `F` — checkboxes
- `K` — radio buttons
- `P` — dropdown list
- `G` — checkboxes with images, for a directory property
- `H` — checkboxes with names and images, for a directory property
- `R` — dropdown list with names and images, for a directory property
- `U` — calendar, for a Date/Time property
- `A` — number range with a slider, for a property of type `N`
- `B` — number range, for a property of type `N`

The method does not validate the value: any other letter is saved without an error ||
|| **displayExpanded**
[`char`](../../data-types.md) | Whether to show the property expanded in the filter. Possible values:
- `Y` — yes
- `N` — no

The method saves `N` and any other value except `Y` as `null` ||
|| **filterHint**
[`string`](../../data-types.md) | Hint in the smart filter for visitors ||
|#

## Code Examples

{% include [Footnote on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"propertyId":901,"fields":{"smartFilter":"Y","displayType":"F","displayExpanded":"N","filterHint":"Filter hint"}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/catalog.productPropertySection.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"propertyId":901,"fields":{"smartFilter":"Y","displayType":"F","displayExpanded":"N","filterHint":"Filter hint"},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/catalog.productPropertySection.set
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ProductPropertySectionSetResult = {
      productPropertySection: {
        displayExpanded: 'Y' | null
        displayType: string | null
        filterHint: string | null
        iblockId: string
        propertyId: string
        sectionId: string
        smartFilter: 'Y' | null
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<ProductPropertySectionSetResult>({
        method: 'catalog.productPropertySection.set',
        params: {
          propertyId: 901,
          fields: {
            smartFilter: 'Y',
            displayType: 'F',
            displayExpanded: 'N',
            filterHint: 'Filter hint',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.productPropertySection)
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
      async function setProductPropertySection() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'catalog.productPropertySection.set',
            params: {
              propertyId: 901,
              fields: {
                smartFilter: 'Y',
                displayType: 'F',
                displayExpanded: 'N',
                filterHint: 'Filter hint',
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
          console.info(result.productPropertySection)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', setProductPropertySection)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.catalog.product_property_section.set(
            property_id=901,
            fields={
                "smartFilter": "Y",
                "displayType": "F",
                "displayExpanded": "N",
                "filterHint": "Filter hint",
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
                'catalog.productPropertySection.set',
                [
                    'propertyId' => 901,
                    'fields' => [
                        'smartFilter' => 'Y',
                        'displayType' => 'F',
                        'displayExpanded' => 'N',
                        'filterHint' => 'Filter hint',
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
        'catalog.productPropertySection.set',
        {
            propertyId: 901,
            fields: {
                smartFilter: 'Y',
                displayType: 'F',
                displayExpanded: 'N',
                filterHint: 'Filter hint'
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
        'catalog.productPropertySection.set',
        [
            'propertyId' => 901,
            'fields' => [
                'smartFilter' => 'Y',
                'displayType' => 'F',
                'displayExpanded' => 'N',
                'filterHint' => 'Filter hint',
            ]
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "catalog.productPropertySection.set", b24.Params{
    	"propertyId": 901,
    	"fields": b24.Params{
    		"smartFilter":     "Y",
    		"displayType":     "F",
    		"displayExpanded": "N",
    		"filterHint":      "Filter hint",
    	},
    })
    if err != nil {
    	return fmt.Errorf("catalog.productPropertySection.set: %w", err)
    }

    // The method wraps the response in an object with the "productPropertySection" key.
    raw, ok := b24.Unwrap(res.Result, "productPropertySection")
    if !ok {
    	return fmt.Errorf("no productPropertySection key in the response")
    }

    var item struct {
    	DisplayExpanded string `json:"displayExpanded"`
    	DisplayType     string `json:"displayType"`
    	FilterHint      string `json:"filterHint"`
    	IblockID        b24.ID `json:"iblockId"`
    	PropertyID      b24.ID `json:"propertyId"`
    	SectionID       b24.ID `json:"sectionId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.DisplayExpanded, item.DisplayType)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "propertyId": 901,
        "fields": {
            "smartFilter": "Y",
            "displayType": "F",
            "displayExpanded": "N",
            "filterHint": "Filter hint"
        }
    });
    let result: Value = client.call_json("catalog.productPropertySection.set", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "productPropertySection": {
            "displayExpanded": null,
            "displayType": "F",
            "filterHint": "Filter hint",
            "iblockId": "25",
            "propertyId": "901",
            "sectionId": "0",
            "smartFilter": "Y"
        }
    },
    "time": {
        "start": 1774265022,
        "finish": 1774265022.693577,
        "duration": 0.6935770511627197,
        "processing": 0,
        "date_start": "2026-03-23T14:23:42+02:00",
        "date_finish": "2026-03-23T14:23:42+02:00",
        "operating_reset_at": 1774265622,
        "operating": 0.10450911521911621
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root object of the response ||
|| **result.productPropertySection**
[`catalog_product_property_section`](../data-types.md#catalog_product_property_section) | Object of section settings for the property.

Unlike [catalog.productPropertySection.get](./catalog-product-property-section-get.md), the response also contains `iblockId`, the trade catalog identifier, and `sectionId`, the section identifier, which is `0` for general settings. Identifiers in the response are strings ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "",
    "error_description": "productPropertySection does not exist."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `0` | Access Denied | Insufficient permissions to view the catalog, or no permission to modify the property's information block ||
|| `400` | Empty value | productPropertySection does not exist. | The property with the provided `propertyId` was not found or does not belong to the product catalog ||
|| `400` | `100` | Could not find value for parameter {fields} | The required parameter `fields` was not provided ||
|| `400` | `0` | Error setting section properties | Internal error while saving the section settings of the property ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./catalog-product-property-section-get.md)
- [{#T}](./catalog-product-property-section-list.md)