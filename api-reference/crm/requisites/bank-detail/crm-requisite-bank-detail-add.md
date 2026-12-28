# Create a New Bank Detail crm.requisite.bankdetail.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with "add" access permission for contacts or companies and "edit" access permission for the contact or company that owns the requisite

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 method [crm.&lt;type&gt;.requisite.bankrequisite.add](../../rest-v3/requisites/crm-entity-requisite-bank-requisite-add-rest-v3.md).

{% endnote %}

The `crm.requisite.bankdetail.add` method creates a bank detail and links it to a contact or company requisite.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../../data-types.md) | A set of fields — an object of the form `{"field": "value"[, ...]}` for adding a bank detail [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ENTITY_ID***
[`integer`](../../../data-types.md) | Parent object identifier. Currently, it can only be a requisite identifier. Attribute identifiers can be obtained using the [`crm.requisite.list`](../universal/crm-requisite-list.md) method. ||
|| **COUNTRY_ID**
[`integer`](../../../data-types.md) | Identifier of the country corresponding to the set of bank details fields. Available values are returned by the [crm.requisite.preset.countries](../presets/crm-requisite-preset-countries.md) method.

If the field is not passed on creation, `0` is saved. The method does not check the value against the country of the requisite template ||
|| **NAME***
[`string`](../../../data-types.md) | Name of the bank details ||
|| **CODE**
[`string`](../../../data-types.md) | Symbolic code of the requisite ||
|| **XML_ID**
[`string`](../../../data-types.md) | External key. Used for exchange operations. Identifier of the object in the external information base. 

The purpose of the field may change by the final developer. Each application ensures the uniqueness of values in this field. 

It is recommended to use a unique prefix to avoid collisions with other applications ||
|| **ACTIVE**
[`char`](../../../data-types.md) | Activity indicator. Uses values `Y` or `N`, `Y` by default. Any other value is saved as `Y`.

Currently, the field does not actually affect anything ||
|| **SORT**
[`integer`](../../../data-types.md) | Sorting, `500` by default ||
|| **RQ_BANK_NAME**
[`string`](../../../data-types.md) | Name of the bank ||
|| **RQ_BANK_ADDR**
[`string`](../../../data-types.md) | Address of the bank ||
|| **RQ_BANK_CODE**
[`string`](../../../data-types.md) | Bank code (`Código do banco`, for country BR) ||
|| **RQ_BANK_ROUTE_NUM**
[`string`](../../../data-types.md) | Bank routing number (`Bank Routing Number`) ||
|| **RQ_BIK**
[`string`](../../../data-types.md) | BIK ||
|| **RQ_CODEB**
[`string`](../../../data-types.md) | Bank Code (for country FR) ||
|| **RQ_CODEG**
[`string`](../../../data-types.md) | Branch Code (for country FR) ||
|| **RQ_RIB**
[`string`](../../../data-types.md) | RIB Key (for country FR) ||
|| **RQ_MFO**
[`string`](../../../data-types.md) | MFO ||
|| **RQ_ACC_NAME**
[`string`](../../../data-types.md) | Bank account holder name (`Bank Account Holder Name`) ||
|| **RQ_ACC_NUM**
[`string`](../../../data-types.md) | Bank account number (`Bank Account Number`) ||
|| **RQ_ACC_TYPE**
[`string`](../../../data-types.md) | Account type (`Tipo da conta`, for country BR) ||
|| **RQ_AGENCY_NAME**
[`string`](../../../data-types.md) | Bank branch name (`Agência`, for country BR) ||
|| **RQ_IIK**
[`string`](../../../data-types.md) | IIK ||
|| **RQ_ACC_CURRENCY**
[`string`](../../../data-types.md) | Currency of the account ||
|| **RQ_COR_ACC_NUM**
[`string`](../../../data-types.md) | Correspondent account ||
|| **RQ_IBAN**
[`string`](../../../data-types.md) | IBAN ||
|| **RQ_SWIFT**
[`string`](../../../data-types.md) | SWIFT ||
|| **RQ_BIC**
[`string`](../../../data-types.md) | BIC ||
|| **COMMENTS**
[`string`](../../../data-types.md) | Comment ||
|| **ORIGINATOR_ID**
[`string`](../../../data-types.md) | Identifier of the external information base. The purpose of the field may change by the final developer ||
|#

The method saves the `RQ_*` fields for any `COUNTRY_ID` value. The `ID`, `DATE_CREATE`, and `CREATED_BY_ID` fields are filled in automatically; passed values are ignored.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"ENTITY_ID":27,"COUNTRY_ID":46,"NAME":"Main account","RQ_BANK_NAME":"Berliner Handelsbank AG","RQ_BANK_ADDR":"Kurfürstendamm 21, 10719 Berlin, Germany","RQ_BIC":"COBADEFFXXX","RQ_ACC_NUM":"0532013000","RQ_IBAN":"DE89370400440532013000","XML_ID":"1e4641fd-2dd9-31e6-b2f2-105056c00008","ACTIVE":"Y","SORT":600}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.requisite.bankdetail.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"ENTITY_ID":27,"COUNTRY_ID":46,"NAME":"Main account","RQ_BANK_NAME":"Berliner Handelsbank AG","RQ_BANK_ADDR":"Kurfürstendamm 21, 10719 Berlin, Germany","RQ_BIC":"COBADEFFXXX","RQ_ACC_NUM":"0532013000","RQ_IBAN":"DE89370400440532013000","XML_ID":"1e4641fd-2dd9-31e6-b2f2-105056c00008","ACTIVE":"Y","SORT":600},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.requisite.bankdetail.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<number>({
        method: 'crm.requisite.bankdetail.add',
        params: {
          fields: {
            ENTITY_ID: 27,           // Requisite ID
            COUNTRY_ID: 46,           // Country code (Germany)
            NAME: 'Main account',       // Bank detail name
            RQ_BANK_NAME: 'Berliner Handelsbank AG',  // Bank name
            RQ_BANK_ADDR: 'Kurfürstendamm 21, 10719 Berlin, Germany',
            RQ_BIC: 'COBADEFFXXX',
            RQ_ACC_NUM: '0532013000',
            RQ_IBAN: 'DE89370400440532013000',
            XML_ID: '1e4641fd-2dd9-31e6-b2f2-105056c00008',
            ACTIVE: 'Y',
            SORT: 600,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created bank detail with ID:', result)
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
      async function addBankDetail() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.requisite.bankdetail.add',
            params: {
              fields: {
                ENTITY_ID: 27,           // Requisite ID
                COUNTRY_ID: 46,           // Country code (Germany)
                NAME: 'Main account',       // Bank detail name
                RQ_BANK_NAME: 'Berliner Handelsbank AG',  // Bank name
                RQ_BANK_ADDR: 'Kurfürstendamm 21, 10719 Berlin, Germany',
                RQ_BIC: 'COBADEFFXXX',
                RQ_ACC_NUM: '0532013000',
                RQ_IBAN: 'DE89370400440532013000',
                XML_ID: '1e4641fd-2dd9-31e6-b2f2-105056c00008',
                ACTIVE: 'Y',
                SORT: 600,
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
          console.info('Created bank detail with ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addBankDetail)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.requisite.bankdetail.add(
            fields={
                "ENTITY_ID": 27,
                "COUNTRY_ID": 46,
                "NAME": "Main account",
                "RQ_BANK_NAME": "Berliner Handelsbank AG",
                "RQ_BANK_ADDR": "Kurfürstendamm 21, 10719 Berlin, Germany",
                "RQ_BIC": "COBADEFFXXX",
                "RQ_ACC_NUM": "0532013000",
                "RQ_IBAN": "DE89370400440532013000",
                "XML_ID": "1e4641fd-2dd9-31e6-b2f2-105056c00008",
                "ACTIVE": "Y",
                "SORT": 600,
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
                'crm.requisite.bankdetail.add',
                [
                    'fields' => [
                        'ENTITY_ID'       => 27,
                        'COUNTRY_ID'      => 46,
                        'NAME'            => 'Main account',
                        'RQ_BANK_NAME'    => 'Berliner Handelsbank AG',
                        'RQ_BANK_ADDR'    => 'Kurfürstendamm 21, 10719 Berlin, Germany',
                        'RQ_BIC'          => 'COBADEFFXXX',
                        'RQ_ACC_NUM'      => '0532013000',
                        'RQ_IBAN'         => 'DE89370400440532013000',
                        'XML_ID'          => '1e4641fd-2dd9-31e6-b2f2-105056c00008',
                        'ACTIVE'          => 'Y',
                        'SORT'            => 600,
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Bank details created with ID ' . $result;
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error creating bank detail: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.requisite.bankdetail.add",
        {
            fields:
            {
                "ENTITY_ID": 27,                 // Identifier of the detail
                "COUNTRY_ID": 46,                 // Country code (Germany)
                "NAME": "Main account",              // Name of the bank detail
                "RQ_BANK_NAME": "Berliner Handelsbank AG",  // Bank name
                "RQ_BANK_ADDR": "Kurfürstendamm 21, 10719 Berlin, Germany",
                "RQ_BIC": "COBADEFFXXX",
                "RQ_ACC_NUM": "0532013000",
                "RQ_IBAN": "DE89370400440532013000",
                "XML_ID":"1e4641fd-2dd9-31e6-b2f2-105056c00008",
                "ACTIVE":"Y",
                "SORT":600
            }
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
                console.info("Bank details created with ID " + result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.requisite.bankdetail.add',
        [
            'fields' => [
                'ENTITY_ID' => 27,
                'COUNTRY_ID' => 46,
                'NAME' => 'Main account',
                'RQ_BANK_NAME' => 'Berliner Handelsbank AG',
                'RQ_BANK_ADDR' => 'Kurfürstendamm 21, 10719 Berlin, Germany',
                'RQ_BIC' => 'COBADEFFXXX',
                'RQ_ACC_NUM' => '0532013000',
                'RQ_IBAN' => 'DE89370400440532013000',
                'XML_ID' => '1e4641fd-2dd9-31e6-b2f2-105056c00008',
                'ACTIVE' => 'Y',
                'SORT' => 600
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
    res, err := client.Core().Call(ctx, "crm.requisite.bankdetail.add", b24.Params{
    	"fields": b24.Params{
    		"ENTITY_ID":       27,
    		"COUNTRY_ID":      46,
    		"NAME":            "Main account",
    		"RQ_BANK_NAME":    "Berliner Handelsbank AG",
    		"RQ_BANK_ADDR":    "Kurfürstendamm 21, 10719 Berlin, Germany",
    		"RQ_BIC":          "COBADEFFXXX",
    		"RQ_ACC_NUM":      "0532013000",
    		"RQ_IBAN":         "DE89370400440532013000",
    		"XML_ID":          "1e4641fd-2dd9-31e6-b2f2-105056c00008",
    		"ACTIVE":          "Y",
    		"SORT":            600,
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.requisite.bankdetail.add: %w", err)
    }

    var newID b24.ID
    if err := json.Unmarshal(res.Result, &newID); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("id:", newID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "ENTITY_ID": 27,
            "COUNTRY_ID": 46,
            "NAME": "Main account",
            "RQ_BANK_NAME": "Berliner Handelsbank AG",
            "RQ_BANK_ADDR": "Kurfürstendamm 21, 10719 Berlin, Germany",
            "RQ_BIC": "COBADEFFXXX",
            "RQ_ACC_NUM": "0532013000",
            "RQ_IBAN": "DE89370400440532013000",
            "XML_ID": "1e4641fd-2dd9-31e6-b2f2-105056c00008",
            "ACTIVE": "Y",
            "SORT": 600
        }
    });
    let result: Value = client.call_json("crm.requisite.bankdetail.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": 357,
    "time": {
        "start": 1717429942.060649,
        "finish": 1717429942.626925,
        "duration": 0.5662760734558105,
        "processing": 0.09111285209655762,
        "date_start": "2024-06-03T17:52:22+02:00",
        "date_finish": "2024-06-03T17:52:22+02:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../../../data-types.md) | Identifier of the created bank detail ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "",
    "error_description": "ENTITY_ID is not defined or invalid."
}
```

{% include notitle [Error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Error text** | **Description** ||
|| Empty value | ENTITY_ID is not defined or invalid. | `ENTITY_ID` is not passed or is not a number ||
|| Empty value | Access denied. | No permission to add objects of the requisite owner's type or to edit the owner itself, or the requisite with the passed `ENTITY_ID` was not found ||
|| Empty value | Array | The `NAME` field is not passed, an empty string is passed, or a field value failed validation. The error text does not include the reason ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-requisite-bank-detail-update.md)
- [{#T}](./crm-requisite-bank-detail-get.md)
- [{#T}](./crm-requisite-bank-detail-list.md)
- [{#T}](./crm-requisite-bank-detail-delete.md)
- [{#T}](./crm-requisite-bank-detail-fields.md)
- [{#T}](../events/on-crm-bank-detail-add.md)
