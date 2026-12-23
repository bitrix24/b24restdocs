# Add Price Type Binding to Customer Group catalog.priceTypeGroup.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`catalog`](../../../scopes/permissions.md)
>
> Who can execute the method: user with "Manage Price Types" access permission

The method `catalog.priceTypeGroup.add` adds a price type binding to a customer group.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../../data-types.md) | Field values for creating a price type binding to a customer group ([detailed description](#fields)) ||
|#

### Parameter fields {#fields}

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **catalogGroupId***
[`catalog_price_type.id`](../../data-types.md#catalog_price_type) | Identifier of the price type. Can be obtained using the [catalog.priceType.list](../catalog-price-type-list.md) method ||
|| **groupId***
[`integer`](../../../data-types.md) | Identifier of the customer group ||
|| **access***
[`char`](../../../data-types.md) | Type of access to the price. Possible values:
- `Y` — right to purchase at this price type
- `N` — right to view this price type ||
|#

{% note info "" %}

Before adding, check for an existing record using the [catalog.priceTypeGroup.list](./catalog-price-type-group-list.md) method with filters for `catalogGroupId`, `groupId`, and `access`. If the record already exists, the method will return an error: `The specified access type for this group already exists`

{% endnote %}

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"catalogGroupId":9,"groupId":23,"access":"Y"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/catalog.priceTypeGroup.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"catalogGroupId":9,"groupId":23,"access":"Y"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/catalog.priceTypeGroup.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PriceTypeGroupAddResult = {
      priceTypeGroup: {
        access: string
        catalogGroupId: number
        groupId: number
        id: number
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<PriceTypeGroupAddResult>({
        method: 'catalog.priceTypeGroup.add',
        params: {
          fields: {
            catalogGroupId: 9,
            groupId: 23,
            access: 'Y',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.priceTypeGroup)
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
      async function addPriceTypeGroup() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'catalog.priceTypeGroup.add',
            params: {
              fields: {
                catalogGroupId: 9,
                groupId: 23,
                access: 'Y',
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
          console.info(result.priceTypeGroup)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addPriceTypeGroup)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.catalog.price_type_group.add(
            fields={
                "catalogGroupId": 9,
                "groupId": 23,
                "access": "Y",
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
                'catalog.priceTypeGroup.add',
                [
                    'fields' => [
                        'catalogGroupId' => 9,
                        'groupId'        => 23,
                        'access'         => 'Y',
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
        'catalog.priceTypeGroup.add',
        {
            fields: {
                catalogGroupId: 9,
                groupId: 23,
                access: 'Y'
            }
        },
        function(result) {
            if (result.error())
                console.error(result.error().ex);
            else
                console.log(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'catalog.priceTypeGroup.add',
        [
            'fields' => [
                'catalogGroupId' => 9,
                'groupId' => 23,
                'access' => 'Y'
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
    res, err := client.Core().Call(ctx, "catalog.priceTypeGroup.add", b24.Params{
    	"fields": b24.Params{
    		"catalogGroupId": 9,
    		"groupId":        23,
    		"access":         "Y",
    	},
    })
    if err != nil {
    	return fmt.Errorf("catalog.priceTypeGroup.add: %w", err)
    }

    // The method wraps the response in an object with the "priceTypeGroup" key.
    raw, ok := b24.Unwrap(res.Result, "priceTypeGroup")
    if !ok {
    	return fmt.Errorf("no priceTypeGroup key in the response")
    }

    var item struct {
    	Access         string `json:"access"`
    	CatalogGroupID b24.ID `json:"catalogGroupId"`
    	GroupID        b24.ID `json:"groupId"`
    	ID             b24.ID `json:"id"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Access, item.CatalogGroupID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"fields": {"catalogGroupId": 9, "groupId": 23, "access": "Y"}});
    let result: Value = client.call_json("catalog.priceTypeGroup.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "priceTypeGroup": {
            "access": "Y",
            "catalogGroupId": 9,
            "groupId": 23,
            "id": 109
        }
    },
    "time": {
        "start": 1774260171,
        "finish": 1774260171.438073,
        "duration": 0.43807291984558105,
        "processing": 0,
        "date_start": "2026-03-23T13:02:51+01:00",
        "date_finish": "2026-03-23T13:02:51+01:00",
        "operating_reset_at": 1774260771,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Root element of the response ||
|| **result.priceTypeGroup**
[`catalog_price_type_group`](../../data-types.md#catalog_price_type_group) | Object containing information about the created price type binding to the customer group ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "200040300020",
    "error_description": "Access Denied"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `200040300020` | Access Denied | Insufficient permissions to edit price types ||
|| `400` | `100` | Could not find value for parameter {fields} | The required parameter `fields` is not provided ||
|| `400` | `0` | Required fields: catalogGroupId, groupId, access | Required fields are missing in `fields`. The message lists only the missing fields ||
|| `400` | `0` | The specified price type does not exist | The specified price type does not exist ||
|| `400` | `0` | The specified group does not exist | The specified customer group does not exist ||
|| `400` | `0` | Invalid access type provided. The available values are: Y, N | An invalid access type is passed. Available values: `Y`, `N` ||
|| `400` | `0` | The specified access type for this group already exists | This binding for the price type and group already exists ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./catalog-price-type-group-delete.md)
- [{#T}](./catalog-price-type-group-get-fields.md)
- [{#T}](./catalog-price-type-group-list.md)
