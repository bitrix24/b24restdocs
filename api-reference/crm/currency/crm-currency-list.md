# Get the List of Currencies crm.currency.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute the method: a user with read access to at least one CRM object

The `crm.currency.list` method returns all Bitrix24 currencies in a single response. For each currency, it returns the code, the exchange rate to the base currency, the sort index, and display parameters. The method has no paging, and the `start` parameter is ignored.

{% note info %}

The method returns the currency name, amount format, and separators for the current Bitrix24 language.

{% endnote %}

## Method Parameters

#|
|| **Name**
`type`| **Description** ||
|| **order**
[`object`](../../data-types.md) | An optional object for sorting records in the format `{"field_1": "order_1", ... "field_N": "order_N"}`, where `field_N` is the identifier of a [crm_currency](../data-types.md#crm_currency) field, for example, `sort`. You can sort by the fields `sort`, `currency`, and `name` — the currency name.

The method uses only the first field in `order` and skips the rest. Default: `{"sort": "asc"}`.

Possible values for `order_N`:

- `asc` — in ascending order
- `desc` — in descending order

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
    -d '{"order":{"sort":"asc","currency":"asc"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.currency.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"order":{"sort":"asc","currency":"asc"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.currency.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each currency object returned in result[]
    type CrmCurrencyListItem = {
      CURRENCY: string
      AMOUNT_CNT: string
      AMOUNT: string
      SORT: string
      BASE: string
      FULL_NAME: string
      LID: string
      FORMAT_STRING: string
      DEC_POINT: string
      THOUSANDS_SEP: string | null
      DECIMALS: string
      DATE_UPDATE: ISODate | null
    }

    try {
      // crm.currency.list returns all currencies in one response (no paging)
      const response = await $b24.actions.v2.call.make<CrmCurrencyListItem[]>({
        method: 'crm.currency.list',
        params: {
          order: {
            sort: 'asc',
            currency: 'asc',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Currencies on this page:', result.length, result)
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
      async function listCurrencies() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // crm.currency.list returns all currencies in one response (no paging)
          const response = await $b24.actions.v2.call.make({
            method: 'crm.currency.list',
            params: {
              order: {
                sort: 'asc',
                currency: 'asc',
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
          console.info('Currencies on this page:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listCurrencies)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.currency.list(
            order={
                "sort": "asc",
                "currency": "asc",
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

    `as_list` Example

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.currency.list(
            order={
                "sort": "asc",
                "currency": "asc",
            },
        ).as_list().response
        result = bitrix_response.result
        for item in result:
            print(item)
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
                'crm.currency.list',
                [
                    'order' => [
                        'sort'     => 'asc',
                        'currency' => 'asc',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        // The data processing logic you need
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.currency.list",
        {
            order: {
                sort: 'asc',
                currency: 'asc',
            },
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
        'crm.currency.list',
        [
            'order' => [
                'sort' => 'asc',
                'currency' => 'asc',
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
    res, err := client.Core().Call(ctx, "crm.currency.list", b24.Params{
    	"order": b24.Params{
    		"sort":     "asc",
    		"currency": "asc",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.currency.list: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"order": {"sort": "asc", "currency": "asc"}});
    let page = client.call("crm.currency.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": [
        {
            "CURRENCY": "USD",
            "AMOUNT_CNT": "1",
            "AMOUNT": "1.0000",
            "SORT": "100",
            "BASE": "Y",
            "FULL_NAME": "United States Dollar",
            "LID": "de",
            "FORMAT_STRING": "# $",
            "DEC_POINT": ".",
            "THOUSANDS_SEP": "&nbsp;",
            "DECIMALS": "2",
            "DATE_UPDATE": "2024-01-29T12:28:40+02:00"
        },
        {
            "CURRENCY": "USD",
            "AMOUNT_CNT": "1",
            "AMOUNT": "68.7900",
            "SORT": "200",
            "BASE": "N",
            "FULL_NAME": "United States Dollar",
            "LID": "de",
            "FORMAT_STRING": "$#",
            "DEC_POINT": ".",
            "THOUSANDS_SEP": null,
            "DECIMALS": "2",
            "DATE_UPDATE": "2023-03-21T15:19:50+02:00"
        },
        {
            "CURRENCY": "EUR",
            "AMOUNT_CNT": "1",
            "AMOUNT": "78.3200",
            "SORT": "300",
            "BASE": "N",
            "FULL_NAME": "Euro",
            "LID": "de",
            "FORMAT_STRING": "# €",
            "DEC_POINT": ".",
            "THOUSANDS_SEP": "&nbsp;",
            "DECIMALS": "2",
            "DATE_UPDATE": "2023-03-21T15:19:50+02:00"
        },
        {
            "CURRENCY": "CAD",
            "AMOUNT_CNT": "1",
            "AMOUNT": "32.2000",
            "SORT": "500",
            "BASE": "N",
            "FULL_NAME": "Canadian Dollar",
            "LID": "de",
            "FORMAT_STRING": "# CAD",
            "DEC_POINT": ".",
            "THOUSANDS_SEP": "&nbsp;",
            "DECIMALS": "2",
            "DATE_UPDATE": "2023-03-21T15:19:50+02:00"
        }
    ],
    "total": 4,
    "time": {
        "start": 1716986687.629166,
        "finish": 1716986688.481436,
        "duration": 0.8522701263427734,
        "processing": 0.014969825744628906,
        "date_start": "2024-05-29T14:44:47+02:00",
        "date_finish": "2024-05-29T14:44:48+02:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`crm_currency[]`](../data-types.md#crm_currency) | An array of all Bitrix24 currencies [(detailed description)](#result) ||
|| **total**
[`integer`](../../data-types.md) | Number of currencies in the `result` array ||
|| **time**
[`time`](../../data-types.md) | Information about the request execution time ||
|#

#### result Array Element {#result}

Numeric values are returned as strings. If there is no localization for the current Bitrix24 language, the fields `FULL_NAME`, `LID`, `FORMAT_STRING`, `DEC_POINT`, `THOUSANDS_SEP`, and `DECIMALS` are `null`. The [crm.currency.get](./crm-currency-get.md) method returns localizations for all languages in the `LANG` field.

#|
|| **Name**
`type` | **Description** ||
|| **CURRENCY**
[`string`](../../data-types.md) | Currency code, for example, `USD` ||
|| **AMOUNT_CNT**
[`string`](../../data-types.md) | Nominal value — the number of currency units for which the rate is specified ||
|| **AMOUNT**
[`string`](../../data-types.md) | The value of the nominal amount in the base currency ||
|| **SORT**
[`string`](../../data-types.md) | Sort index ||
|| **BASE**
[`string`](../../data-types.md) | Whether the currency is the base currency: `Y` or `N` ||
|| **FULL_NAME**
[`string`](../../data-types.md) | Currency name in the current language ||
|| **LID**
[`string`](../../data-types.md) | Language for which the display fields are returned ||
|| **FORMAT_STRING**
[`string`](../../data-types.md) | Amount display template, for example, `# $` ||
|| **DEC_POINT**
[`string`](../../data-types.md) | Decimal separator ||
|| **THOUSANDS_SEP**
[`string`](../../data-types.md) | Thousands separator ||
|| **DECIMALS**
[`string`](../../data-types.md) | Number of decimal places ||
|| **DATE_UPDATE**
[`string`](../../data-types.md) | Date and time of the last change in ISO 8601 format ||
|#

## Error Handling

HTTP status: **400**

```json
{
	"error": "",
	"error_description": "Access denied."
}
```

{% include notitle [Error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `Parameter 'order' must be array.` | `order` is not passed as an object ||
|| `400` | Empty value | `Parameter 'filter' must be array.` | `filter` is not passed as an object. The method only checks the type of `filter` and does not apply the filter itself ||
|| `400` | Empty value | `Access denied.` | The user has no read access to any CRM object ||
|| `400` | Empty value | `Failed to get list. General error.` | The Currency module is not installed ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-currency-add.md)
- [{#T}](./crm-currency-update.md)
- [{#T}](./crm-currency-get.md)
- [{#T}](./crm-currency-delete.md)
- [{#T}](./crm-currency-fields.md)
- [{#T}](./index.md)