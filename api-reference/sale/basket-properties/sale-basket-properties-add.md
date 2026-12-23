# Add a Basket Item Property sale.basketproperties.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to modify data in the Online Store

The method `sale.basketproperties.add` adds a property to a basket item in an order.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Field values of the new basket item property: `basketId`, `name`, `value`, `code`, `sort`, `xmlId` [(detailed description)](#parametr-fields) ||
|#

### Parameter fields {#parametr-fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **basketId***
[`sale_basket_item.id`](../data-types.md#sale_basket_item) | Identifier of the basket item in the order. An integer greater than `0`. The item must belong to an order: its `orderId` field is filled in.

You can retrieve the identifier using the [sale.basketitem.get](../basket-item/sale-basket-item-get.md) or [sale.basketitem.list](../basket-item/sale-basket-item-list.md) methods ||
|| **name***
[`string`](../../data-types.md) | Property name, up to 255 characters ||
|| **value***
[`string`](../../data-types.md) | Property value, up to 255 characters ||
|| **code***
[`string`](../../data-types.md) | Symbolic code of the property, up to 255 characters. Bitrix24 does not check the code for uniqueness: calling the method again with the same `code` creates a second property for the item ||
|| **sort**
[`integer`](../../data-types.md) | Sort order of the property within the item. Default is `100` ||
|| **xmlId**
[`string`](../../data-types.md) | External code of the property, up to 255 characters. If it is not passed, Bitrix24 generates a code like `bx_6b1a627972130` ||
|#

{% note tip "" %}

The `name`, `value`, and `code` fields must be present in the request, but the method accepts an empty string in them. Bitrix24 truncates strings longer than 255 characters without an error, while the method response returns the full value. The [sale.basketproperties.get](./sale-basket-properties-get.md) method returns the saved value.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"basketId":6806,"name":"Article","value":"4653-4877","code":"ARTICUL"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.basketproperties.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"basketId":6806,"name":"Article","value":"4653-4877","code":"ARTICUL"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.basketproperties.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type BasketPropertyAddResult = {
      basketProperty: {
        basketId: number
        code: string
        id: number
        name: string
        value: string
        sort?: number
        xmlId: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<BasketPropertyAddResult>({
        method: 'sale.basketproperties.add',
        params: {
          fields: {
            basketId: 6806,
            name: 'Article',
            value: '4653-4877',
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
      async function addBasketProperty() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.basketproperties.add',
            params: {
              fields: {
                basketId: 6806,
                name: 'Article',
                value: '4653-4877',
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

      document.addEventListener('DOMContentLoaded', addBasketProperty)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "basketId": 6806,
        "name": "SKU",
        "value": "4653-4877",
        "code": "ARTICUL",
    }

    try:
        bitrix_response = client.sale.basketproperties.add(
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
                'sale.basketproperties.add',
                [
                    'fields' => [
                        'basketId' => 6806,
                        'name'     => 'Article',
                        'value'    => '4653-4877',
                        'code'     => 'ARTICUL',
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding basket property: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "sale.basketproperties.add",
        {
            fields: {
                basketId: 6806,
                name: 'Article',
                value: '4653-4877',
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
        'sale.basketproperties.add',
        [
            'fields' =>
            [
                'basketId' => 6806,
                'name' => 'Article',
                'value' => '4653-4877',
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
    res, err := client.Core().Call(ctx, "sale.basketproperties.add", b24.Params{
    	"fields": b24.Params{
    		"basketId": 6806,
    		"name":     "Article",
    		"value":    "4653-4877",
    		"code":     "ARTICUL",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.basketproperties.add: %w", err)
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
    	Value    string `json:"value"`
    	Sort     int    `json:"sort,omitempty"`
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
        "fields": {
            "basketId": 6806,
            "name": "Article",
            "value": "4653-4877",
            "code": "ARTICUL"
        }
    });
    let result: Value = client.call_json("sale.basketproperties.add", &params).await?;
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
            "value": "4653-4877",
            "xmlId": "bx_6b1a627972130"
        }
    },
    "time": {
        "start": 1796891257,
        "finish": 1796891257.645466,
        "duration": 0.6454660892486572,
        "processing": 0,
        "date_start": "2026-12-10T09:27:37+01:00",
        "date_finish": "2026-12-10T09:27:37+01:00",
        "operating_reset_at": 1796891820,
        "operating": 0.4421689510345459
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
[`sale_basket_item_property`](../data-types.md#sale_basket_item_property) | Object with data of the created basket item property:
- `id` — property identifier, required for the [sale.basketproperties.update](./sale-basket-properties-update.md), [sale.basketproperties.get](./sale-basket-properties-get.md), and [sale.basketproperties.delete](./sale-basket-properties-delete.md) methods
- `sort` — returned only if it is passed in the request. The [sale.basketproperties.get](./sale-basket-properties-get.md) method returns the default value `100`
- `xmlId` — the code passed in the request or generated by Bitrix24 ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "200240400002",
    "error_description": "Basket item not exists"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `0` | Required fields: basketId, name, value, code | Required fields are missing in `fields`. The text lists only the missing fields, for example `Required fields: value, code` ||
|| `400` | `200240400004` | Basket item id is absent | `null` is passed in `basketId` ||
|| `400` | `200240400005` | Basket item id is bad | `basketId` is not a number or is less than 1, for example `"abc"` or `0` ||
|| `400` | `200240400002` | Basket item not exists | There is no basket item with this `basketId` ||
|| `400` | `200240400001` | Basket item not exists | The item is found but failed to load from the order. Not reproduced on Bitrix24, the error code is taken from the method source code ||
|| `400` | `MAIN_CONTROLLER_22001` | Argument 'id' is null or empty | The basket item does not belong to an order: its `orderId` field is empty ||
|| `400` | `100` | Could not find value for parameter {fields} | The `fields` parameter is not passed ||
|| `400` | `200040300020` | Access Denied | No permission to modify data in the Online Store ||
|| `400` | Order error code, for example `SALE_EVENT_ON_BEFORE_ORDER_SAVED_ERROR` | Order save error text | Bitrix24 failed to save the order that contains the item: for example, an event handler canceled the save. Described based on the method source code ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-basket-properties-update.md)
- [{#T}](./sale-basket-properties-get.md)
- [{#T}](./sale-basket-properties-list.md)
- [{#T}](./sale-basket-properties-delete.md)
- [{#T}](./sale-basket-properties-get-fields.md)
