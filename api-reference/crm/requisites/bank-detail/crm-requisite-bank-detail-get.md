# Get Bank Details by Id crm.requisite.bankdetail.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with "read" access permission for the contact or company that owns the requisite

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 method [crm.&lt;type&gt;.requisite.bankrequisite.get](../../rest-v3/requisites/crm-entity-requisite-bank-requisite-get-rest-v3.md).

{% endnote %}

The method returns bank details by identifier.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../data-types.md) | Identifier of the bank details. 

Identifiers of bank details can be obtained using the method [`crm.requisite.bankdetail.list`](./crm-requisite-bank-detail-list.md) ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":357}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.requisite.bankdetail.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":357,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.requisite.bankdetail.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type BankDetailGetResult = {
      ID: string
      ENTITY_ID: string
      COUNTRY_ID: string
      DATE_CREATE: ISODate | null
      DATE_MODIFY: ISODate | null
      CREATED_BY_ID: string
      MODIFY_BY_ID: string | null
      NAME: string
      CODE: string | null
      XML_ID: string
      ORIGINATOR_ID: string | null
      ACTIVE: string
      SORT: string
      RQ_BANK_NAME: string | null
      RQ_BANK_CODE: string | null
      RQ_BANK_ADDR: string | null
      RQ_BANK_ROUTE_NUM: string | null
      RQ_BIK: string | null
      RQ_MFO: string | null
      RQ_ACC_NAME: string | null
      RQ_ACC_NUM: string | null
      RQ_ACC_TYPE: string | null
      RQ_IIK: string | null
      RQ_ACC_CURRENCY: string | null
      RQ_COR_ACC_NUM: string | null
      RQ_IBAN: string | null
      RQ_SWIFT: string | null
      RQ_BIC: string | null
      RQ_CODEB: string | null
      RQ_CODEG: string | null
      RQ_RIB: string | null
      RQ_AGENCY_NAME: string | null
      COMMENTS: string | null
    }

    try {
      const response = await $b24.actions.v2.call.make<BankDetailGetResult>({
        method: 'crm.requisite.bankdetail.get',
        params: {
          id: 357,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Bank detail:', result.ID, result.NAME, result.RQ_BIK)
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
      async function getBankDetail() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.requisite.bankdetail.get',
            params: {
              id: 357,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Bank detail:', result.ID, result.NAME, result.RQ_BIK)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getBankDetail)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.requisite.bankdetail.get(bitrix_id=357).response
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
                'crm.requisite.bankdetail.get',
                [
                    'id' => 357,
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
        "crm.requisite.bankdetail.get",
        { id: 357 },
        function(result)
        {
            if(result.error())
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
        'crm.requisite.bankdetail.get',
        ['id' => 357]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.requisite.bankdetail.get", b24.Params{
    	"id": 357,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.requisite.bankdetail.get: %w", err)
    }

    var item struct {
    	ID          b24.ID `json:"ID"`
    	EntityID    b24.ID `json:"ENTITY_ID"`
    	CountryID   b24.ID `json:"COUNTRY_ID"`
    	DateCreate  string `json:"DATE_CREATE"`
    	DateModify  string `json:"DATE_MODIFY"`
    	CreatedByID b24.ID `json:"CREATED_BY_ID"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.EntityID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 357});
    let result: Value = client.call_json("crm.requisite.bankdetail.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "ID": "357",
        "ENTITY_ID": "27",
        "COUNTRY_ID": "1",
        "DATE_CREATE": "2024-06-03T17:52:22+02:00",
        "DATE_MODIFY": "",
        "CREATED_BY_ID": "1",
        "MODIFY_BY_ID": null,
        "NAME": "Ltd. Superbank",
        "CODE": null,
        "XML_ID": "1e4641fd-2dd9-31e6-b2f2-105056c00008",
        "ORIGINATOR_ID": null,
        "ACTIVE": "Y",
        "SORT": "600",
        "RQ_BANK_NAME": "Ltd. Superbank",
        "RQ_BANK_CODE": null,
        "RQ_BANK_ADDR": "10001, New York, 19 Miller St.",
        "RQ_BANK_ROUTE_NUM": null,
        "RQ_BIK": "123456789",
        "RQ_MFO": null,
        "RQ_ACC_NAME": null,
        "RQ_ACC_NUM": "9876543210",
        "RQ_ACC_TYPE": null,
        "RQ_IIK": null,
        "RQ_ACC_CURRENCY": "USD",
        "RQ_COR_ACC_NUM": "1234567890",
        "RQ_IBAN": null,
        "RQ_SWIFT": null,
        "RQ_BIC": null,
        "RQ_CODEB": null,
        "RQ_CODEG": null,
        "RQ_RIB": null,
        "RQ_AGENCY_NAME": null,
        "COMMENTS": null
    },
    "time": {
        "start": 1717495619.077607,
        "finish": 1717495619.708617,
        "duration": 0.6310100555419922,
        "processing": 0.07691788673400879,
        "date_start": "2024-06-04T12:06:59+02:00",
        "date_finish": "2024-06-04T12:06:59+02:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Object containing the values of the bank details fields ||
|| **time**
[`time`](../../../data-types.md) | Information about the request execution time ||
|#

### Description of Bank Details Fields

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../../../data-types.md) | Identifier of the bank details. Automatically created and unique within the account ||
|| **ENTITY_TYPE_ID**
[`integer`](../../../data-types.md) | Identifier of the parent object's type. Can only be `Requisite` (value `8`).

Identifiers of object types are returned by the method [crm.enum.ownertype](../../auxiliary/enum/crm-enum-owner-type.md) 
||
|| **ENTITY_ID**
[`integer`](../../../data-types.md) | Identifier of the parent object. Currently can only be the identifier of the requisite. 

Identifiers of requisites can be obtained using the method [`crm.requisite.list`](../universal/crm-requisite-list.md) ||
|| **COUNTRY_ID**
[`integer`](../../../data-types.md) | Identifier of the country corresponding to the set of bank details fields (see method [crm.requisite.preset.countries](../presets/crm-requisite-preset-countries.md) for available values).

The country code of the bank details matches the country code in the linked requisite template, the identifier of which is specified in the `ENTITY_ID` field 
||
|| **DATE_CREATE**
[`datetime`](../../../data-types.md) | Create date ||
|| **DATE_MODIFY**
[`datetime`](../../../data-types.md) | Modification date ||
|| **CREATED_BY_ID**
[`user`](../../../data-types.md) | Identifier of the user who created the requisite ||
|| **MODIFY_BY_ID**
[`user`](../../../data-types.md) | Identifier of the user who modified the requisite ||
|| **NAME^*^**
[`string`](../../../data-types.md) | Name of the bank details ||
|| **CODE**
[`string`](../../../data-types.md) | Symbolic code of the requisite ||
|| **XML_ID**
[`string`](../../../data-types.md) | External key. Used for exchange operations. Identifier of the object in the external information base. 

The purpose of the field may change by the final developer. Each application ensures the uniqueness of values in this field. 

It is recommended to use a unique prefix to avoid collisions with other applications 
||
|| **ACTIVE**
[`char`](../../../data-types.md) | Activity indicator. Uses values `Y` or `N`. 

Currently, the field does not actually affect anything ||
|| **SORT**
[`integer`](../../../data-types.md) | Sorting ||
|| **RQ_BANK_NAME**
[`string`](../../../data-types.md) | Name of the bank ||
|| **RQ_BANK_ADDR**
[`string`](../../../data-types.md) | Address of the bank ||
|| **RQ_BANK_CODE**
[`string`](../../../data-types.md) | Bank Code (for country BR) ||
|| **RQ_BANK_ROUTE_NUM**
[`string`](../../../data-types.md) | Bank Routing Number ||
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
[`string`](../../../data-types.md) | Bank Account Holder Name ||
|| **RQ_ACC_NUM**
[`string`](../../../data-types.md) | Bank Account Number ||
|| **RQ_ACC_TYPE**
[`string`](../../../data-types.md) | Account Type (for country BR) ||
|| **RQ_AGENCY_NAME**
[`string`](../../../data-types.md) | Agency (for country BR) ||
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

## Error Handling

HTTP status: **40x**, **50x**

```json
{
    "error": "",
    "error_description": "The RequisiteBankDetail with ID '357' is not found"
}
```

{% include notitle [Error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Error text** | **Description** ||
|| `ID is not defined or invalid` | The identifier of the bank details is not defined or has an invalid value ||
|| `The RequisiteBankDetail with ID '357' is not found` | The bank detail with the specified identifier was not found ||
|| `Access denied` | Insufficient access permissions to retrieve bank details ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-requisite-bank-detail-add.md)
- [{#T}](./crm-requisite-bank-detail-update.md)
- [{#T}](./crm-requisite-bank-detail-list.md)
- [{#T}](./crm-requisite-bank-detail-delete.md)
- [{#T}](./crm-requisite-bank-detail-fields.md)