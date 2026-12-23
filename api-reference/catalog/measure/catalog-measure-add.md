# Add Measurement Unit catalog.measure.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`catalog`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "View product catalog" or "View and select warehouses" access permission and the "Create and edit units of measurement" access permission

The `catalog.measure.add` method adds a new measurement unit.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Field values for creating a new measurement unit ([details](#fields)) ||
|#

### Parameter fields {#fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **code***
[`integer`](../../data-types.md) | Unique code for the measurement unit ||
|| **isDefault**
[`string`](../../data-types.md) | Indicates whether the current measurement unit is used as the default measurement unit for new products. Possible values:
- `Y` — yes
- `N` — no

Default: `N`.

Only one measurement unit from the entire directory can have the value `Y`. If a default unit already exists, the method returns the `200600000010` error. To make a new unit the default one, first pass `N` for the current unit using the [catalog.measure.update](./catalog-measure-update.md) method ||
|| **measureTitle***
[`string`](../../data-types.md) | Name of the measurement unit
||
|| **symbol**
[`string`](../../data-types.md) | Symbol
||
|| **symbolIntl**
[`string`](../../data-types.md) | International symbol
||
|| **symbolLetterIntl**
[`string`](../../data-types.md) | International letter code symbol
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
    -d '{"fields":{"code":715,"measureTitle":"Pair","symbol":"pair","symbolLetterIntl":"NPR","symbolIntl":"pr; 2","isDefault":"N"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/catalog.measure.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"code":715,"measureTitle":"Pair","symbol":"pair","symbolLetterIntl":"NPR","symbolIntl":"pr; 2","isDefault":"N"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/catalog.measure.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type MeasureAddResult = {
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
      const response = await $b24.actions.v2.call.make<MeasureAddResult>({
        method: 'catalog.measure.add',
        params: {
          fields: {
            code: 715,
            measureTitle: 'Pair',
            symbol: 'pr',
            symbolLetterIntl: 'NPR',
            symbolIntl: 'pr; 2',
            isDefault: 'N',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Added measure:', result.measure.id, result.measure.measureTitle)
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
      async function addMeasure() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'catalog.measure.add',
            params: {
              fields: {
                code: 715,
                measureTitle: 'Pair',
                symbol: 'pr',
                symbolLetterIntl: 'NPR',
                symbolIntl: 'pr; 2',
                isDefault: 'N',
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
          console.info('Added measure:', result.measure.id, result.measure.measureTitle)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addMeasure)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.catalog.measure.add(
            fields={
                "code": 715,
                "measureTitle": "Pair",
                "symbol": "pair",
                "symbolLetterIntl": "NPR",
                "symbolIntl": "pr; 2",
                "isDefault": "N",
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
                'catalog.measure.add',
                [
                    'fields' => [
                        'code'            => 715,
                        'measureTitle'    => "Pair",
                        'symbol'          => 'pair',
                        'symbolLetterIntl' => 'NPR',
                        'symbolIntl'      => 'pr; 2',
                        'isDefault'       => 'N',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding measure: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'catalog.measure.add',
        {
            fields: {
                code: 715,
                measureTitle: "Pair",
                symbol: 'pair',
                symbolLetterIntl: 'NPR',
                symbolIntl: 'pr; 2',
                isDefault: 'N'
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
        'catalog.measure.add',
        [
            'fields' => [
                'code' => 715,
                'measureTitle' => "Pair",
                'symbol' => 'pair',
                'symbolLetterIntl' => 'NPR',
                'symbolIntl' => 'pr; 2',
                'isDefault' => 'N'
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
    res, err := client.Core().Call(ctx, "catalog.measure.add", b24.Params{
    	"fields": b24.Params{
    		"code":             715,
    		"measureTitle":     "Pair",
    		"symbol":           "pair",
    		"symbolLetterIntl": "NPR",
    		"symbolIntl":       "pr; 2",
    		"isDefault":        "N",
    	},
    })
    if err != nil {
    	return fmt.Errorf("catalog.measure.add: %w", err)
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
        "fields": {
            "code": 715,
            "measureTitle": "Pair",
            "symbol": "pair",
            "symbolLetterIntl": "NPR",
            "symbolIntl": "pr; 2",
            "isDefault": "N"
        }
    });
    let result: Value = client.call_json("catalog.measure.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "measure": {
            "code": 715,
            "id": 6,
            "isDefault": "N",
            "measureTitle": "Pair",
            "symbol": "pair",
            "symbolIntl": "pr; 2",
            "symbolLetterIntl": "NPR"
        }
    },
    "time": {
        "start": 1716552521.40908,
        "finish": 1716552521.69852,
        "duration": 0.289434909820557,
        "processing": 0.011207103729248,
        "date_start": "2024-05-24T14:08:41+02:00",
        "date_finish": "2024-05-24T14:08:41+02:00",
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
[`catalog_measure`](../data-types.md#catalog_measure) | Created measurement unit ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "200040300020",
    "error_description": "Access Denied"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Cause** ||
|| `400` | `200040300020` | `Access Denied` | No permission to modify measurement units ||
|| `400` | `200600000000` | `Duplicate entry for key [code]` | A measurement unit with this `code` already exists ||
|| `400` | `200600000010` | `default value can be set once [isDefault]` | A default measurement unit already exists ||
|| `400` | `100` | `Could not find value for parameter {fields}` | The required `fields` parameter was not provided ||
|| `400` | `0` | `Required fields: code, measureTitle` | Required fields are missing; the error lists them ||
|| `400` | `0` | `A measure with code '{code}' already exists.` | The unit code is taken; a database error occurred when saving ||
|| `400` | `0` | `Internal error adding measure. Try adding again.` | An internal error occurred while adding the unit ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./catalog-measure-update.md)
- [{#T}](./catalog-measure-get.md)
- [{#T}](./catalog-measure-list.md)
- [{#T}](./catalog-measure-delete.md)
- [{#T}](./catalog-measure-get-fields.md)
