# Add Property Variant sale.propertyvariant.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

The method `sale.propertyvariant.add` adds a value variant to an order property of the `ENUM` type.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Fields of the new variant [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **orderPropsId***
[`sale_order_property.id`](../data-types.md) | Identifier of an order property of the `ENUM` type. You can retrieve it using the [sale.property.list](../property/sale-property-list.md) method with the `{"type": "ENUM"}` filter ||
|| **name***
[`string`](../../data-types.md) | Variant name displayed to the customer ||
|| **value***
[`string`](../../data-types.md) | Symbolic code of the variant. Stored in the order as the property value. The method does not check the code for uniqueness within the property ||
|| **sort**
[`integer`](../../data-types.md) | Display order of the variant in the list. Defaults to `100` ||
|| **description**
[`string`](../../data-types.md) | Variant description ||
|#

{% note warning "" %}

The method does not check the property type and adds a variant to a property of any type, such as `STRING`. Variants are used only in properties of the `ENUM` type, so check the `type` field of the property with the [sale.property.get](../property/sale-property-get.md) method before the call.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"Red","orderPropsId":49,"value":"red","sort":10,"description":"Description of the value for red color"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.propertyvariant.add
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"Red","orderPropsId":49,"value":"red","sort":10,"description":"Description of the value for red color"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.propertyvariant.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PropertyVariantAddResult = {
      propertyVariant: {
        description: string
        id: number
        name: string
        orderPropsId: number
        sort: number
        value: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<PropertyVariantAddResult>({
        method: 'sale.propertyvariant.add',
        params: {
          fields: {
            name: 'Red',
            orderPropsId: 49,
            value: 'red',
            sort: 10,
            description: 'Description of the value for the red color',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.propertyVariant.id, result.propertyVariant.name, result.propertyVariant.value)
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
      async function addPropertyVariant() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.propertyvariant.add',
            params: {
              fields: {
                name: 'Red',
                orderPropsId: 49,
                value: 'red',
                sort: 10,
                description: 'Description of the value for the red color',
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
          console.info(result.propertyVariant.id, result.propertyVariant.name, result.propertyVariant.value)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addPropertyVariant)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "name": "Red",
        "orderPropsId": 49,
        "value": "red",
        "sort": 10,
        "description": "Description of the value for the red color",
    }

    try:
        bitrix_response = client.sale.propertyvariant.add(
            fields=fields,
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
                'sale.propertyvariant.add',
                [
                    'fields' => [
                        'name'         => 'Red',
                        'orderPropsId' => 49,
                        'value'        => 'red',
                        'sort'         => 10,
                        'description'  => 'Description of the value for red color',
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        // Your logic for processing data
        processData($result);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding property variant: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.propertyvariant.add", {
            "fields": {
                "name": "Red",
                "orderPropsId": 49,
                "value": "red",
                "sort": 10,
                "description": "Description of the value for red color"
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
        'sale.propertyvariant.add',
        [
            'fields' => [
                'name' => 'Red',
                'orderPropsId' => 49,
                'value' => 'red',
                'sort' => 10,
                'description' => 'Description of the value for red color'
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
    res, err := client.Core().Call(ctx, "sale.propertyvariant.add", b24.Params{
    	"fields": b24.Params{
    		"name":         "Red",
    		"orderPropsId": 49,
    		"value":        "red",
    		"sort":         10,
    		"description":  "Description of the value for red color",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.propertyvariant.add: %w", err)
    }

    // The method wraps the response in an object with the "propertyVariant" key.
    raw, ok := b24.Unwrap(res.Result, "propertyVariant")
    if !ok {
    	return fmt.Errorf("no propertyVariant key in the response")
    }

    var item struct {
    	Description  string `json:"description"`
    	ID           b24.ID `json:"id"`
    	Name         string `json:"name"`
    	OrderPropsID b24.ID `json:"orderPropsId"`
    	Sort         int    `json:"sort"`
    	Value        string `json:"value"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Description, item.ID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "name": "Red",
            "orderPropsId": 49,
            "value": "red",
            "sort": 10,
            "description": "Description of the value for red color"
        }
    });
    let result: Value = client.call_json("sale.propertyvariant.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "propertyVariant": {
            "description": "Description of the value for red color",
            "id": 5,
            "name": "Red",
            "orderPropsId": 49,
            "sort": 10,
            "value": "red"
        }
    },
    "time": {
        "start": 1711629310.006284,
        "finish": 1711629310.334167,
        "duration": 0.3278830051422119,
        "processing": 0.024754047393798828,
        "date_start": "2024-03-28T15:35:10+02:00",
        "date_finish": "2024-03-28T15:35:10+02:00"
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response ||
|| **propertyVariant**
[`sale_order_property_variant`](#sale_order_property_variant) | Variant data [(detailed description)](#sale_order_property_variant) ||
|| **time**
[`time`](../../data-types.md) | Information about the execution time of the request ||
|#

#### sale_order_property_variant {#sale_order_property_variant}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Variant identifier ||
|| **orderPropsId**
[`integer`](../../data-types.md) | Identifier of the order property the variant belongs to ||
|| **name**
[`string`](../../data-types.md) | Variant name displayed to the customer ||
|| **value**
[`string`](../../data-types.md) | Symbolic code of the variant. Stored in the order as the property value ||
|| **sort**
[`integer`](../../data-types.md) | Display order of the variant in the list ||
|| **description**
[`string`](../../data-types.md) | Variant description. `null` if no description is set ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "0",
    "error_description": "Required fields: name"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `0` | Required fields: `list of fields` | The required fields `orderPropsId`, `name`, or `value` are not provided ||
|| `400` | `201550000003` | property id is not exists | The property with the specified `orderPropsId` was not found ||
|| `400` | `ERROR_NO_VALUE` | The property value variant is not specified | An empty string is passed in `value` ||
|| `400` | `ERROR_NO_NAME` | Name of the property value variant is not specified | An empty string is passed in `name` ||
|| `400` | `200040300020` | Access Denied | The user does not have permission to change store settings ||
|| `400` | `100` | Could not find value for parameter {fields} | The `fields` parameter is not provided ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-property-variant-update.md)
- [{#T}](./sale-property-variant-get.md)
- [{#T}](./sale-property-variant-list.md)
- [{#T}](./sale-property-variant-delete.md)
- [{#T}](./sale-property-variant-get-fields.md)
