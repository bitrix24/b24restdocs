# Get Details by Identifier crm.requisite.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with "read" access permission for the contact or company that owns the requisite

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 method [crm.&lt;type&gt;.requisite.get](../../rest-v3/requisites/crm-entity-requisite-get-rest-v3.md). Custom fields of requisites are not available in REST 3.0 yet.

{% endnote %}

The `crm.requisite.get` method returns details by identifier.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../data-types.md) | Identifier of the requisite.

The identifier can be obtained using the [crm.requisite.list](./crm-requisite-list.md) method ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":27}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.requisite.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":27,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.requisite.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type RequisiteGetResult = {
      ID: string
      ENTITY_TYPE_ID: string
      ENTITY_ID: string
      PRESET_ID: string
      DATE_CREATE: ISODate | null
      DATE_MODIFY: ISODate | null
      CREATED_BY_ID: string
      MODIFY_BY_ID: string | null
      NAME: string
      CODE: string | null
      XML_ID: string | null
      ORIGINATOR_ID: string | null
      ACTIVE: string
      ADDRESS_ONLY: string
      SORT: string
      RQ_COMPANY_NAME: string | null
      RQ_COMPANY_FULL_NAME: string | null
      RQ_COMPANY_REG_DATE: string | null
      RQ_DIRECTOR: string | null
      RQ_INN: string | null
      RQ_KPP: string | null
      RQ_OGRN: string | null
      RQ_VAT_PAYER: string | null
    }

    try {
      const response = await $b24.actions.v2.call.make<RequisiteGetResult>({
        method: 'crm.requisite.get',
        params: {
          id: 27,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.ID, result.NAME, result.ENTITY_TYPE_ID)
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
      async function getRequisite() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.requisite.get',
            params: {
              id: 27,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.ID, result.NAME, result.ENTITY_TYPE_ID)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getRequisite)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.requisite.get(bitrix_id=27).response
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
                'crm.requisite.get',
                [
                    'id' => 27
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
        "crm.requisite.get",
        {
            id: 27
        },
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
        'crm.requisite.get',
        [
            'id' => 27
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.requisite.get", b24.Params{
    	"id": 27,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.requisite.get: %w", err)
    }

    var item struct {
    	ID           b24.ID `json:"ID"`
    	EntityTypeID b24.ID `json:"ENTITY_TYPE_ID"`
    	EntityID     b24.ID `json:"ENTITY_ID"`
    	PresetID     b24.ID `json:"PRESET_ID"`
    	DateCreate   string `json:"DATE_CREATE"`
    	DateModify   string `json:"DATE_MODIFY"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.EntityTypeID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 27});
    let result: Value = client.call_json("crm.requisite.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "ID": "27",
        "ENTITY_TYPE_ID": "4",
        "ENTITY_ID": "1",
        "PRESET_ID": "1",
        "DATE_CREATE": "2024-05-29T18:05:49+02:00",
        "DATE_MODIFY": "",
        "CREATED_BY_ID": "1",
        "MODIFY_BY_ID": null,
        "NAME": "Organization",
        "CODE": null,
        "XML_ID": "5e4641fd-1dd9-11e6-b2f2-005056c00008",
        "ORIGINATOR_ID": null,
        "ACTIVE": "Y",
        "ADDRESS_ONLY": "N",
        "SORT": "500",
        "RQ_NAME": null,
        "RQ_FIRST_NAME": null,
        "RQ_LAST_NAME": null,
        "RQ_SECOND_NAME": null,
        "RQ_COMPANY_ID": null,
        "RQ_COMPANY_NAME": "Ltd. \"QuickBooks and other similar platforms\"",
        "RQ_COMPANY_FULL_NAME": "LIMITED LIABILITY COMPANY \"QuickBooks and other similar platforms\"",
        "RQ_COMPANY_REG_DATE": "06.04.2007",
        "RQ_DIRECTOR": "SMITH JOHN",
        "RQ_ACCOUNTANT": null,
        "RQ_CEO_NAME": null,
        "RQ_CEO_WORK_POS": null,
        "RQ_CONTACT": null,
        "RQ_EMAIL": null,
        "RQ_PHONE": null,
        "RQ_FAX": null,
        "RQ_IDENT_TYPE": null,
        "RQ_IDENT_DOC": null,
        "RQ_IDENT_DOC_SER": null,
        "RQ_IDENT_DOC_NUM": null,
        "RQ_IDENT_DOC_PERS_NUM": null,
        "RQ_IDENT_DOC_DATE": null,
        "RQ_IDENT_DOC_ISSUED_BY": null,
        "RQ_IDENT_DOC_DEP_CODE": null,
        "RQ_INN": "1717586110",
        "RQ_KPP": "770501001",
        "RQ_USRLE": null,
        "RQ_IFNS": null,
        "RQ_OGRN": "5077746476209",
        "RQ_OGRNIP": null,
        "RQ_OKPO": null,
        "RQ_OKTMO": null,
        "RQ_OKVED": null,
        "RQ_EDRPOU": null,
        "RQ_DRFO": null,
        "RQ_KBE": null,
        "RQ_IIN": null,
        "RQ_BIN": null,
        "RQ_ST_CERT_SER": null,
        "RQ_ST_CERT_NUM": null,
        "RQ_ST_CERT_DATE": null,
        "RQ_VAT_PAYER": "N",
        "RQ_VAT_ID": null,
        "RQ_VAT_CERT_SER": null,
        "RQ_VAT_CERT_NUM": null,
        "RQ_VAT_CERT_DATE": null,
        "RQ_RESIDENCE_COUNTRY": null,
        "RQ_BASE_DOC": null,
        "RQ_REGON": null,
        "RQ_KRS": null,
        "RQ_PESEL": null,
        "RQ_LEGAL_FORM": null,
        "RQ_SIRET": null,
        "RQ_SIREN": null,
        "RQ_CAPITAL": null,
        "RQ_RCS": null,
        "RQ_CNPJ": null,
        "RQ_STATE_REG": null,
        "RQ_MNPL_REG": null,
        "RQ_CPF": null,
        "RQ_TAX_REGIME": null
    },
    "time": {
        "start": 1717078089.78188,
        "finish": 1717078090.270494,
        "duration": 0.4886140823364258,
        "processing": 0.09770989418029785,
        "date_start": "2024-05-30T16:08:09+02:00",
        "date_finish": "2024-05-30T16:08:10+02:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Object containing detail field values [(detailed description)](#result) ||
|| **time**
[`time`](../../../data-types.md) | Information about the request execution time ||
|#

#### result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../../../data-types.md) | Details identifier ||
|| **ENTITY_TYPE_ID**
[`integer`](../../../data-types.md) | Parent object type identifier: `3` — contact, `4` — company ||
|| **ENTITY_ID**
[`integer`](../../../data-types.md) | Identifier of the parent contact or company ||
|| **PRESET_ID**
[`integer`](../../../data-types.md) | Details template identifier ||
|| **DATE_CREATE**
[`datetime`](../../../data-types.md) | Details creation date ||
|| **DATE_MODIFY**
[`datetime`](../../../data-types.md) | Date the details were last modified ||
|| **CREATED_BY_ID**
[`user`](../../../data-types.md) | Identifier of the user who created the details ||
|| **MODIFY_BY_ID**
[`user`](../../../data-types.md) | Identifier of the user who last modified the details ||
|| **NAME**
[`string`](../../../data-types.md) | Details name ||
|| **CODE**
[`string`](../../../data-types.md) | Details symbolic code ||
|| **XML_ID**
[`string`](../../../data-types.md) | External key for exchange operations ||
|| **ORIGINATOR_ID**
[`string`](../../../data-types.md) | External information database identifier ||
|| **ACTIVE**
[`char`](../../../data-types.md) | Activity indicator. Possible values: `Y` and `N` ||
|| **ADDRESS_ONLY**
[`char`](../../../data-types.md) | Indicates details used only to store an address. Possible values: `Y` and `N` ||
|| **SORT**
[`integer`](../../../data-types.md) | Position in the parent object's list of details ||
|| **RQ_...**
`string`, `char`, `crm_status` | Detail fields whose set depends on the country and template. [crm.requisite.fields](./crm-requisite-fields.md#result-fields) returns the complete set of fields and their types ||
|| **UF_CRM_...**
various | Custom detail fields. The [crm.requisite.fields](./crm-requisite-fields.md#result-fields) method returns the set of available fields and their types ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "",
    "error_description": "The Requisite with ID '27' is not found"
}
```

{% include notitle [Error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Error text** | **Description** ||
|| Empty value | ID is not defined or invalid. | The details identifier is not specified or has an invalid value ||
|| Empty value | The Requisite with ID '27' is not found | Details with the specified identifier were not found ||
|| Empty value | Access denied. | Insufficient access permissions to retrieve the details ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-requisite-add.md)
- [{#T}](./crm-requisite-update.md)
- [{#T}](./crm-requisite-list.md)
- [{#T}](./crm-requisite-delete.md)
- [{#T}](./crm-requisite-fields.md)
