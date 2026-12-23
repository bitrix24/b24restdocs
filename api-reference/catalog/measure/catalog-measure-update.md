# Update Measurement Unit catalog.measure.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "View product catalog" or "View and select warehouses" access permission and the "Create and edit units of measurement" access permission

The `catalog.measure.update` method updates a measurement unit.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`catalog_measure.id`](../data-types.md#catalog_measure) | Identifier of the measurement unit ||
|| **fields***
[`object`](../../data-types.md) | Field values for updating the measurement unit ([details](#fields)) ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **code**
[`integer`](../../data-types.md) | Unique code of the measurement unit ||
|| **isDefault**
[`string`](../../data-types.md) | Whether the current measurement unit is used as the default measurement unit for new products. Possible values:
- `Y` — yes
- `N` — no

Only one measurement unit from the entire directory can have the value `Y`. To change the default unit, first pass `N` for the current unit, then `Y` for the new one.

You cannot pass `Y` again to the unit that is already the default one: the method returns the `200600000010` error ||
|| **measureTitle**
[`string`](../../data-types.md) | Name of the measurement unit
||
|| **symbol**
[`string`](../../data-types.md) | Conditional designation
||
|| **symbolIntl**
[`string`](../../data-types.md) | International conditional designation
||
|| **symbolLetterIntl**
[`string`](../../data-types.md) | International code letter designation
||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":8,"fields":{"symbol":"pair","symbolLetterIntl":"nrp","symbolIntl":"pr. 2"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/catalog.measure.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":8,"fields":{"symbol":"pair","symbolLetterIntl":"nrp","symbolIntl":"pr. 2"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/catalog.measure.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type MeasureUpdateResult = {
      measure: {
        code: number
        id: number
        isDefault: string
        measureTitle: string | null
        symbol: string
        symbolIntl: string
        symbolLetterIntl: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<MeasureUpdateResult>({
        method: 'catalog.measure.update',
        params: {
          id: 8,
          fields: {
            symbol: 'pair',
            symbolLetterIntl: 'nrp',
            symbolIntl: 'pr. 2',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.measure.id, result.measure.symbol)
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
      async function updateMeasure() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'catalog.measure.update',
            params: {
              id: 8,
              fields: {
                symbol: 'pair',
                symbolLetterIntl: 'nrp',
                symbolIntl: 'pr. 2',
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
          console.info(result.measure.id, result.measure.symbol)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateMeasure)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.catalog.measure.update(
            bitrix_id=8,
            fields={
                "symbol": "pair",
                "symbolLetterIntl": "nrp",
                "symbolIntl": "pr. 2",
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
                'catalog.measure.update',
                [
                    'id' => 8,
                    'fields' => [
                        'symbol'           => 'pair',
                        'symbolLetterIntl' => 'nrp',
                        'symbolIntl'       => 'pr. 2',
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
        'catalog.measure.update',
        {
            id: 8,
            fields: {
                symbol: 'pair',
                symbolLetterIntl: 'nrp',
                symbolIntl: 'pr. 2'
        }
        },
        function(result)
        {
            if(result.error())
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
        'catalog.measure.update',
        [
            'id' => 8,
            'fields' => [
                'symbol' => 'pair',
                'symbolLetterIntl' => 'nrp',
                'symbolIntl' => 'pr. 2'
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
    res, err := client.Core().Call(ctx, "catalog.measure.update", b24.Params{
        "id": 8,
    	"fields": b24.Params{
    		"symbol":           "pair",
    		"symbolLetterIntl": "nrp",
    		"symbolIntl":       "pr. 2",
    	},
    })
    if err != nil {
    	return fmt.Errorf("catalog.measure.update: %w", err)
    }

    // The method wraps the response in an object with the "measure" key.
    raw, ok := b24.Unwrap(res.Result, "measure")
    if !ok {
    	return fmt.Errorf("no measure key in the response")
    }

    var item struct {
    	Code         int    `json:"code"`
    	ID           b24.ID `json:"id"`
    	IsDefault    string `json:"isDefault"`
    	MeasureTitle string `json:"measureTitle"`
    	Symbol       string `json:"symbol"`
    	SymbolIntl   string `json:"symbolIntl"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Code, item.ID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 8,
        "fields": {
            "symbol": "pair",
            "symbolLetterIntl": "nrp",
            "symbolIntl": "pr. 2"
        }
    });
    let result: Value = client.call_json("catalog.measure.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "measure": {
            "code": 715,
            "id": 8,
            "isDefault": "N",
            "measureTitle": "Pair",
            "symbol": "pair",
            "symbolIntl": "pr. 2",
            "symbolLetterIntl": "nrp"
        }
    },
    "time": {
        "start": 1712327086.69665,
        "finish": 1712327086.95303,
        "duration": 0.256376028060913,
        "processing": 0.0112268924713135,
        "date_start": "2024-04-05T16:24:46+02:00",
        "date_finish": "2024-04-05T16:24:46+02:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Request result ([details](#result)) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **measure**
[`catalog_measure`](../data-types.md#catalog_measure) | Updated measurement unit ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "200600000000",
    "error_description": "Duplicate entry for key [code]"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Cause** ||
|| `400` | `200040300020` | `Access Denied` | No permission to modify measurement units ||
|| `400` | `200600000000` | `Duplicate entry for key [code]` | A measurement unit with this `code` already exists ||
|| `400` | `200600000010` | `default value can be set once [isDefault]` | A default measurement unit already exists. The error is also returned when `Y` is passed again to the unit that is already the default one ||
|| `400` | `200600000020` | `measure does not exist.` | No measurement unit exists with this `id` ||
|| `400` | `100` | `Could not find value for parameter {id}` | The required `id` parameter was not provided ||
|| `400` | `100` | `Could not find value for parameter {fields}` | The required `fields` parameter was not provided ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./catalog-measure-add.md)
- [{#T}](./catalog-measure-get.md)
- [{#T}](./catalog-measure-list.md)
- [{#T}](./catalog-measure-delete.md)
- [{#T}](./catalog-measure-get-fields.md)
