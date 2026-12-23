# Get Object Types for Order Binding crm.enum.getorderownertypes

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `crm.enum.getorderownertypes` returns the CRM object types to which an order can be bound. For example, to link an order to a deal, pass the value `2` in the `ownerTypeId` parameter of the [crm.orderentity.add](../../universal/order-entity/crm-order-entity-add.md) method — this is the `id` of the "Deal" type.

{% note info " " %}

Determine the types available for [order binding](../../universal/order-entity/crm-order-entity-add.md) from the method response, not from the list in the documentation. Usually, the response contains only a [deal](../../deals/index.md).

{% endnote %}

## Method Parameters

No parameters.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -H "Accept: application/json" \
         -d '{}' \
         https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.enum.getorderownertypes
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -H "Accept: application/json" \
         -d '{"auth":"**put_access_token_here**"}' \
         https://**put_your_bitrix24_address**/rest/crm.enum.getorderownertypes
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each OrderOwnerType returned in result[]
    type OrderOwnerType = {
      attribute: string
      code: string
      id: number
      name: string
    }

    try {
      const response = await $b24.actions.v2.call.make<OrderOwnerType[]>({
        method: 'crm.enum.getorderownertypes',
        params: {},
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Order owner types:', result.map(t => `[${t.id}] ${t.code} (${t.attribute})`))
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
      async function getOrderOwnerTypes() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.enum.getorderownertypes',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Order owner types:', result.map(t => `[${t.id}] ${t.code} (${t.attribute})`))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getOrderOwnerTypes)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.enum.getorderownertypes().response
        result = bitrix_response.result
        print(result)
    except BitrixAPIError as error:
        print(
            "Bitrix API Error",
            f"error: {error.error}",
            f"error_description: {error.error_description}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK Error: {error.message}")
    except Exception as error:
        print(f"Unexpected error: {error}")
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.enum.getorderownertypes',
                []
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        foreach ($result as $ownerType) {
            echo $ownerType['id'] . ' — ' . $ownerType['name'] . PHP_EOL;
        }
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching order owner types: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.enum.getorderownertypes",
        {},
        function(result) {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.enum.getorderownertypes',
        []
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.enum.getorderownertypes", nil)
    if err != nil {
    	return fmt.Errorf("crm.enum.getorderownertypes: %w", err)
    }

    var items []struct {
    	Attribute string `json:"attribute"`
    	Code      string `json:"code"`
    	ID        b24.ID `json:"id"`
    	Name      string `json:"name"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.Attribute, it.Code)
    }
    ```

- Rust

    ```rust
    // REST v1
    let result: Value = client.call_json("crm.enum.getorderownertypes", &()).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
"result": [
    {
     "attribute": "DYN",
     "code": "DEAL",
     "id": 2,
     "name": "Deal"
    }
],
"time": {
    "start": 1750152924.723585,
    "finish": 1750152924.781251,
    "duration": 0.05766606330871582,
    "processing": 0.020370960235595703,
    "date_start": "2025-06-17T12:35:24+03:00",
    "date_finish": "2025-06-17T12:35:24+03:00",
    "operating_reset_at": 1750153524,
    "operating": 0
}
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`array`](../../../data-types.md) | Array of object types [(detailed description)](#result) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### Fields of the Result Array {#result}

#|
|| **Name**
`type` | **Description** ||
|| **attribute**
[`string`](../../../data-types.md) | Internal flag. All types return the value `DYN`; it is not needed for order binding ||
|| **code**
[`string`](../../../data-types.md) | Object type code, for example, `DEAL` ||
|| **id**
[`integer`](../../../data-types.md) | Object type identifier, for example, `2` — deal. It is passed in the `ownerTypeId` parameter ||
|| **name**
[`string`](../../../data-types.md) | Object type name ||
|#

## Error Handling

{% include notitle [error handling](../../../../_includes/error-info.md) %}

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](../../universal/order-entity/crm-order-entity-add.md)
