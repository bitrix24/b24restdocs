# Create a Price Rounding Rule catalog.roundingRule.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "Manage price types" access permission

`catalog.roundingRule.add` adds a price rounding rule.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md)| Field values for creating a new price rounding rule ([detailed description](#fields)) ||
|#

### Parameter fields {#fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **catalogGroupId***
[`catalog_price_type.id`](../data-types.md#catalog_price_type) | ID of the price type the rule applies to.

You can retrieve the ID using the [catalog.priceType.list](../price-type/catalog-price-type-list.md) method. The method does not check whether the price type exists ||
|| **price***
[`double`](../../data-types.md) | Minimum price from which the rule applies. `0` means the rule applies to all prices of the type.

The method does not check whether the value is non-negative or whether the price type already has another rule with the same `price` ||
|| **roundType***
[`integer`](../../data-types.md) | Rounding type. Possible values:
- `1` — mathematical rounding
- `2` — rounding up, in favor of the store
- `4` — rounding down, in favor of the customer
||
|| **roundPrecision***
[`double`](../../data-types.md) | Rounding precision, for example, `10` means rounding to tens.

Possible values: `0.0001`, `0.001`, `0.005`, `0.01`, `0.02`, `0.05`, `0.1`, `0.2`, `0.5`, `1`, `2`, `5`, `10`, `20`, `50`, `100`, `200`, `500`, `1000`, `5000` ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"catalogGroupId":14,"price":1000,"roundType":4,"roundPrecision":100}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/catalog.roundingRule.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"catalogGroupId":14,"price":1000,"roundType":4,"roundPrecision":100},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/catalog.roundingRule.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type RoundingRuleAddResult = {
      roundingRule: {
        catalogGroupId: number
        createdBy: number
        dateCreate: ISODate | null
        dateModify: ISODate | null
        id: number
        modifiedBy: number
        price: number
        roundPrecision: number
        roundType: number
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<RoundingRuleAddResult>({
        method: 'catalog.roundingRule.add',
        params: {
          fields: {
            catalogGroupId: 14,
            price: 1000,
            roundType: 4,
            roundPrecision: 100,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.roundingRule.id, result.roundingRule.roundType, result.roundingRule.roundPrecision)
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
      async function addRoundingRule() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'catalog.roundingRule.add',
            params: {
              fields: {
                catalogGroupId: 14,
                price: 1000,
                roundType: 4,
                roundPrecision: 100,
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
          console.info(result.roundingRule.id, result.roundingRule.roundType, result.roundingRule.roundPrecision)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addRoundingRule)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.catalog.rounding_rule.add(
            fields={
                "catalogGroupId": 14,
                "price": 1000,
                "roundType": 4,
                "roundPrecision": 100,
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
                'catalog.roundingRule.add',
                [
                    'fields' => [
                        'catalogGroupId' => 14,
                        'price'          => 1000,
                        'roundType'      => 4,
                        'roundPrecision' => 100
                    ]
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
    'catalog.roundingRule.add',
            {
                fields: {
                        catalogGroupId: 14,
                price: 1000,
                roundType: 4,
                roundPrecision: 100
                }
            },
    function(result) {
            if (result.error())
                console.error(result.error());
            else
                console.log(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'catalog.roundingRule.add',
        [
            'fields' => [
                'catalogGroupId' => 14,
                'price' => 1000,
                'roundType' => 4,
                'roundPrecision' => 100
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
    res, err := client.Core().Call(ctx, "catalog.roundingRule.add", b24.Params{
    	"fields": b24.Params{
    		"catalogGroupId": 14,
    		"price":          1000,
    		"roundType":      4,
    		"roundPrecision": 100,
    	},
    })
    if err != nil {
    	return fmt.Errorf("catalog.roundingRule.add: %w", err)
    }

    // The method wraps the response in an object with the "roundingRule" key.
    raw, ok := b24.Unwrap(res.Result, "roundingRule")
    if !ok {
    	return fmt.Errorf("no roundingRule key in the response")
    }

    var item struct {
    	CatalogGroupID b24.ID `json:"catalogGroupId"`
    	CreatedBy      int    `json:"createdBy"`
    	DateCreate     string `json:"dateCreate"`
    	DateModify     string `json:"dateModify"`
    	ID             b24.ID `json:"id"`
    	ModifiedBy     int    `json:"modifiedBy"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.CatalogGroupID, item.CreatedBy)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "catalogGroupId": 14,
            "price": 1000,
            "roundType": 4,
            "roundPrecision": 100
        }
    });
    let result: Value = client.call_json("catalog.roundingRule.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "roundingRule": {
            "catalogGroupId": 14,
            "createdBy": 1,
            "dateCreate": "2024-09-25T16:40:59+02:00",
            "dateModify": "2024-09-25T16:40:59+02:00",
            "id": 1,
            "modifiedBy": 1,
            "price": 1000,
            "roundPrecision": 100,
            "roundType": 4
        }
    },
    "time": {
        "start": 1716552521.40908,
        "finish": 1716552521.69852,
        "duration": 0.289434909820557,
        "processing": 0.011207103729248,
        "date_start": "2024-09-25T16:40:59+02:00",
        "date_finish": "2024-09-25T16:40:59+02:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response ||
|| **result.roundingRule**
[`catalog_rounding_rule`](../data-types.md#catalog_rounding_rule) | Object with information about the created price rounding rule ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "0",
    "error_description": "Required fields: catalogGroupId, price, roundType, roundPrecision"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `200040300020` | Access Denied | The user does not have the "Manage price types" access permission ||
|| `400` | `100` | Could not find value for parameter {fields} | The required parameter `fields` is not passed ||
|| `400` | `0` | Required fields: catalogGroupId, price, roundType, roundPrecision | Required fields are not passed. The error text lists only the fields that are missing ||
|| `400` | `0` | Invalid rounding type provided. The available values are: 1, 2, 4 | The value passed in `roundType` is not in the list ||
|| `400` | `0` | Invalid rounding precision provided. The available values are: ... | The value passed in `roundPrecision` is not in the list. The error text lists the allowed values ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./catalog-rounding-rule-update.md)
- [{#T}](./catalog-rounding-rule-get.md)
- [{#T}](./catalog-rounding-rule-list.md)
- [{#T}](./catalog-rounding-rule-delete.md)
- [{#T}](./catalog-rounding-rule-get-fields.md)