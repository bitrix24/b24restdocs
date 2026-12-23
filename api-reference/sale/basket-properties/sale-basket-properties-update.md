# Update a Basket Item Property sale.basketproperties.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to modify data in the Online Store

The method `sale.basketproperties.update` modifies a basket item property in an order.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`sale_basket_item_property.id`](../data-types.md#sale_basket_item_property) | Identifier of the basket item property. It is returned by the [sale.basketproperties.add](./sale-basket-properties-add.md) method, and you can find a property using the [sale.basketproperties.list](./sale-basket-properties-list.md) method ||
|| **fields***
[`object`](../../data-types.md) | New values of the property fields: `name`, `value`, `code`, `sort`, `xmlId` [(detailed description)](#parametr-fields) ||
|#

### Parameter fields {#parametr-fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **name***
[`string`](../../data-types.md) | Name of the property, up to 255 characters ||
|| **value***
[`string`](../../data-types.md) | Value of the property, up to 255 characters ||
|| **code***
[`string`](../../data-types.md) | Symbolic code of the property, up to 255 characters ||
|| **sort**
[`integer`](../../data-types.md) | Sort order of the property within the item. If it is not passed, the value does not change. A non-numeric value, for example `"abc"`, is saved as `0` ||
|| **xmlId**
[`string`](../../data-types.md) | External code of the property, up to 255 characters. If it is not passed, the value does not change ||
|#

{% note tip "" %}

Pass the `name`, `value`, and `code` fields in every call, even if you change only one of them. You can omit the `sort` and `xmlId` fields: the method retains their previous values. Bitrix24 truncates strings longer than 255 characters without an error, while the method response returns the full value.

{% endnote %}

{% note warning "" %}

A property cannot be moved to another basket item. If you pass the `basketId` field in `fields`, the method returns no error, but the property stays with the previous item. To make the property appear for the right item, delete it with the [sale.basketproperties.delete](./sale-basket-properties-delete.md) method and create it again with the [sale.basketproperties.add](./sale-basket-properties-add.md) method.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":17,"fields":{"name":"Article","value":"123-456-789","code":"ARTICUL"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.basketproperties.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":17,"fields":{"name":"Article","value":"123-456-789","code":"ARTICUL"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.basketproperties.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type BasketPropertyUpdateResult = {
      basketProperty: {
        basketId: number
        code: string
        id: number
        name: string
        sort: number
        value: string
        xmlId: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<BasketPropertyUpdateResult>({
        method: 'sale.basketproperties.update',
        params: {
          id: 17,
          fields: {
            name: 'Article',
            value: '123-456-789',
            code: 'ARTICUL',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.basketProperty)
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
      async function updateBasketProperty() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.basketproperties.update',
            params: {
              id: 17,
              fields: {
                name: 'Article',
                value: '123-456-789',
                code: 'ARTICUL',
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
          console.info(result.basketProperty)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateBasketProperty)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "name": "SKU",
        "value": "123-456-789",
        "code": "ARTICUL",
    }

    try:
        bitrix_response = client.sale.basketproperties.update(
            bitrix_id=17,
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
                'sale.basketproperties.update',
                [
                    'id' => 17,
                    'fields' => [
                        'name'  => 'Article',
                        'value' => '123-456-789',
                        'code'  => 'ARTICUL',
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating basket properties: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.basketproperties.update",
        {
            id: 17,
            fields: {
                name: 'Article',
                value: '123-456-789',
                code: 'ARTICUL',
            }
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error());
            }
            else
            {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.basketproperties.update',
        [
            'id' => 17,
            'fields' =>
            [
                'name' => 'Article',
                'value' => '123-456-789',
                'code' => 'ARTICUL',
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
    res, err := client.Core().Call(ctx, "sale.basketproperties.update", b24.Params{
    	"id": 17,
    	"fields": b24.Params{
    		"name":  "Article",
    		"value": "123-456-789",
    		"code":  "ARTICUL",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.basketproperties.update: %w", err)
    }

    // The method wraps the response in an object with the "basketProperty" key.
    raw, ok := b24.Unwrap(res.Result, "basketProperty")
    if !ok {
    	return fmt.Errorf("no basketProperty key in the response")
    }

    var item struct {
    	BasketID b24.ID `json:"basketId"`
    	Code     string `json:"code"`
    	ID       b24.ID `json:"id"`
    	Name     string `json:"name"`
    	Sort     int    `json:"sort"`
    	Value    string `json:"value"`
    	XmlID    string `json:"xmlId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.BasketID, item.Code)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 17,
        "fields": {
            "name": "Article",
            "value": "123-456-789",
            "code": "ARTICUL"
        }
    });
    let result: Value = client.call_json("sale.basketproperties.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "basketProperty": {
            "basketId": 6806,
            "code": "ARTICUL",
            "id": 17,
            "name": "Article",
            "sort": 100,
            "value": "123-456-789",
            "xmlId": "bx_6b1a627972130"
        }
    },
    "time": {
        "start": 1796891328,
        "finish": 1796891328.437055,
        "duration": 0.4370551109313965,
        "processing": 0,
        "date_start": "2026-12-10T09:28:48+01:00",
        "date_finish": "2026-12-10T09:28:48+01:00",
        "operating_reset_at": 1796891880,
        "operating": 0.2256031036376953
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response. Contains the `basketProperty` key [(detailed description)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

#### Object result {#result}

#|
|| **Name**
`type` | **Description** ||
|| **basketProperty**
[`sale_basket_item_property`](../data-types.md#sale_basket_item_property) | Object with the data of the basket item property after the update:
- `sort` — always returned: the passed value or the previously saved one ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "0",
    "error_description": "Required fields: name, code"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `0` | Required fields: name, value, code | Required fields are missing in `fields`. The text lists only the missing fields, for example `Required fields: name, code` ||
|| `400` | `200240400003` | basket property is not exists | There is no property with this `id`, or `id` is not a number ||
|| `400` | `100` | Could not find value for parameter {id} | The `id` parameter is not passed ||
|| `400` | `100` | Could not find value for parameter {fields} | The `fields` parameter is not passed ||
|| `400` | `200040300020` | Access Denied | No permission to modify data in the Online Store ||
|| `400` | Order error code, for example `SALE_EVENT_ON_BEFORE_ORDER_SAVED_ERROR` | Order save error text | Bitrix24 failed to save the order that contains the item: for example, an event handler canceled the save. Described based on the method source code ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-basket-properties-add.md)
- [{#T}](./sale-basket-properties-get.md)
- [{#T}](./sale-basket-properties-list.md)
- [{#T}](./sale-basket-properties-delete.md)
- [{#T}](./sale-basket-properties-get-fields.md)
