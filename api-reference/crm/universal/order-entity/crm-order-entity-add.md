# Add Order Binding to CRM Object crm.orderentity.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: online store administrator

The `crm.orderentity.add` method adds a binding between an order and a CRM object.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../../data-types.md) | Field values for creating the binding [(detailed description)](#fields) ||
|#

### fields Parameter {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **orderId***
[`sale_order.id`](../../../sale/data-types.md#sale_order) | Order identifier ||
|| **ownerTypeId***
[`integer`](../../../data-types.md) | Identifier of the [CRM object type](../../data-types.md#object_type).

Possible values:
- `2` — deal
- `31` — invoice
||
|| **ownerId***
[`integer`](../../../data-types.md) | Identifier of the CRM object.

For deals, it can be obtained using the [crm.deal.list](../../deals/crm-deal-list.md) method.

For invoices, it can be obtained using the [crm.item.list](../crm-item-list.md) method with `entityTypeId = 31`
||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

Add order binding to a deal:

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"orderId":5125,"ownerId":6933,"ownerTypeId":2}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.orderentity.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"orderId":5125,"ownerId":6933,"ownerTypeId":2},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.orderentity.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type OrderEntityAddResult = {
      dealOrder: {
        orderId: number
        ownerId: number
        ownerTypeId: number
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<OrderEntityAddResult>({
        method: 'crm.orderentity.add',
        params: {
          fields: {
            orderId: 5125,
            ownerId: 6933,
            ownerTypeId: 2,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.dealOrder)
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
      async function addOrderEntity() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.orderentity.add',
            params: {
              fields: {
                orderId: 5125,
                ownerId: 6933,
                ownerTypeId: 2,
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
          console.info(result.dealOrder)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addOrderEntity)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.orderentity.add(
            fields={
                "orderId": 123,
                "ownerTypeId": 2,
                "ownerId": 15,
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
                'crm.orderentity.add',
                [
                    'fields' => [
                        'orderId' => 5125,
                        'ownerId' => 6933,
                        'ownerTypeId' => 2,
                    ],
                ]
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

    ```js
    BX24.callMethod(
        "crm.orderentity.add",
        {
            fields: {
                orderId: 5125,
                ownerId: 6933,
                ownerTypeId: 2
            }
        },
    )
        .then(
            function(result)
            {
                if (result.error())
                {
                    console.error(result.error());
                }
                else
                {
                    console.log(result);
                }
            },
            function(error)
            {
                console.info(error);
            }
        );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.orderentity.add',
        [
            'fields' => [
                'orderId' => 5125,
                'ownerId' => 6933,
                'ownerTypeId' => 2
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
    res, err := client.Core().Call(ctx, "crm.orderentity.add", b24.Params{
    	"fields": b24.Params{
    		"orderId":     5125,
    		"ownerId":     6933,
    		"ownerTypeId": 2,
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.orderentity.add: %w", err)
    }

    // The method wraps the response in an object with the "dealOrder" key.
    raw, ok := b24.Unwrap(res.Result, "dealOrder")
    if !ok {
    	return fmt.Errorf("no dealOrder key in the response")
    }

    var item struct {
    	OrderID     b24.ID `json:"orderId"`
    	OwnerID     b24.ID `json:"ownerId"`
    	OwnerTypeID b24.ID `json:"ownerTypeId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.OrderID, item.OwnerID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"fields": {"orderId": 5125, "ownerId": 6933, "ownerTypeId": 2}});
    let result: Value = client.call_json("crm.orderentity.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "dealOrder": {
            "orderId": 5125,
            "ownerId": 6933,
            "ownerTypeId": 2
        }
    },
    "time": {
        "start": 1719325851.568441,
        "finish": 1719325852.546479,
        "duration": 0.9780380725860596,
        "processing": 0.32780981063842773,
        "date_start": "2024-06-25T16:30:51+02:00",
        "date_finish": "2024-06-25T16:30:52+02:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Root response element [(detailed description)](#result) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **dealOrder**
[`crm_orderentity`](../../data-types.md#crm_orderentity) | Object containing information about the created binding ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "201650000001",
    "error_description": "Duplicate entry for key [ownerId, ownerTypeId, orderId]"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `200040300020` | `Access Denied` | Insufficient access permissions ||
|| `400` | `201650000001` | `Duplicate entry for key [ownerId, ownerTypeId, orderId]` | The binding already exists ||
|| `400` | `200540400001` | `order does not exist` | The order was not found ||
|| `400` | `0` | `Required fields: #FIELDS#` | Required fields were not specified. `#FIELDS#` lists the fields separated by commas ||
|| `400` | `0` | Order saving error text | An error occurred while saving the order ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-order-entity-list.md)
- [{#T}](./crm-order-entity-delete-by-filter.md)
- [{#T}](./crm-order-entity-get-fields.md)
