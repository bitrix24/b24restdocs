# Get Storage Item Properties entity.item.property.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`entity`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with access permission level `R` (read) or higher on the data storage

The method `entity.item.property.get` returns a list of properties of the application's data storage items or a single property by its code.

{% note info "" %}

The method works only in the context of the [application](../../../../settings/app-installation/index.md).

{% endnote %}


## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ENTITY**^*^
[`string`](../../../data-types.md) | Identifier of the application's data storage. For allowed characters and the length limit, see [Storage Identifier](../../index.md#entity-id).

You can obtain the identifier using the [entity.get](../../entities/entity-get.md) method. ||
|| **PROPERTY**
[`string`](../../../data-types.md) | Property code. Case does not matter: `PRICE` finds the `price` property.

If the parameter is not provided or is empty, the method returns a list of all properties of the storage ||
|#

## Code Examples

{% include [Footnote about examples](../../../../_includes/examples.md) %}

Example of retrieving a list of properties for items, where `ENTITY` is the identifier of the storage `dish`.

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ENTITY":"dish","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/entity.item.property.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each PropertyItem returned in result[]
    type PropertyItem = {
      PROPERTY: string
      NAME: string
      TYPE: string
      SORT: string
    }

    try {
      const response = await $b24.actions.v2.call.make<PropertyItem[]>({
        method: 'entity.item.property.get',
        params: {
          ENTITY: 'dish',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.map(p => `${p.PROPERTY}: ${p.NAME} (${p.TYPE})`))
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
      async function getEntityItemProperties() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'entity.item.property.get',
            params: {
              ENTITY: 'dish',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.map(p => `${p.PROPERTY}: ${p.NAME} (${p.TYPE})`))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getEntityItemProperties)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.entity.item.property.get(
            entity="dish",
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
                'entity.item.property.get',
                [
                    'ENTITY' => 'dish',
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo '<pre>';
        print_r($result);
        echo '</pre>';

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting entity item properties: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'entity.item.property.get',
        {
            ENTITY: 'dish',
        },
        (result) => {
            result.error()
                ? console.error(result.error())
                : console.info(result.data())
            ;
        },
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'entity.item.property.get',
        [
            'ENTITY' => 'dish',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "entity.item.property.get", b24.Params{
    	"ENTITY": "dish",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("entity.item.property.get: %w", err)
    }

    var items []struct {
    	Property string `json:"PROPERTY"`
    	Name     string `json:"NAME"`
    	Type     string `json:"TYPE"`
    	Sort     string `json:"SORT"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.Property, it.Name)
    }
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({"ENTITY": "dish"});
    let result: Value = client.call_json("entity.item.property.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": [
        {
            "PROPERTY": "test",
            "NAME": "Test Property",
            "TYPE": "S",
            "SORT": "100"
        },
        {
            "PROPERTY": "test1",
            "NAME": "Second Property",
            "TYPE": "N",
            "SORT": "200"
        }
    ],
    "time": {
        "start": 1774439396,
        "finish": 1774439396.082458,
        "duration": 0.0824580192565918,
        "processing": 0,
        "date_start": "2026-03-25T14:49:56+02:00",
        "date_finish": "2026-03-25T14:49:56+02:00",
        "operating_reset_at": 1774439996,
        "operating": 0
    }
}
```

If you pass a non-empty `PROPERTY`, `result` contains a single property object. A shortened response example without the `time` field:

```json
{
    "result": {
        "PROPERTY": "test1",
        "NAME": "Second Property",
        "TYPE": "N",
        "SORT": "200"
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`property[]`](#property) \| [`property`](#property) | Array of the storage properties. If a non-empty `PROPERTY` is passed, a single property object ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### Type property {#property}

#|
|| **Name**
`type` | **Description** ||
|| **PROPERTY**
[`string`](../../../data-types.md) | Property code ||
|| **NAME**
[`string`](../../../data-types.md) | Property name ||
|| **TYPE**
[`string`](../../../data-types.md) | Property type:
- `S` — string
- `N` — number
- `F` — file ||
|| **SORT**
[`string`](../../../data-types.md) | Property sort index, a number represented as a string, for example `"100"` ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error": "ERROR_PROPERTY_NOT_FOUND",
    "error_description": "Property not found"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_ARGUMENT` | Argument 'ENTITY' is null or empty | The `ENTITY` parameter is not provided ||
|| `400` | `ERROR_ARGUMENT` | Entity code is too long. Max length is 16 characters. | The `ENTITY` value exceeds the allowed length. The limit depends on the application; the exact number is in the error text ||
|| `400` | `ERROR_ENTITY_NOT_FOUND` | Entity not found | A storage with the specified `ENTITY` is not found or is not available to the user ||
|| `400` | `ERROR_PROPERTY_NOT_FOUND` | Property not found | A property with the specified `PROPERTY` is not found ||
|| `403` | `ACCESS_DENIED` | Access denied! Application context required | The method is called outside an application, for example via a webhook ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./entity-item-property-add.md)
- [{#T}](./entity-item-property-update.md)
- [{#T}](./entity-item-property-delete.md)
- [{#T}](./index.md)