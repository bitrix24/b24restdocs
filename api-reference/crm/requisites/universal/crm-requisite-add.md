# Add Requisite crm.requisite.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with "add" access permission for contacts or companies and "edit" access permission for the contact or company that owns the requisite

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 method [crm.&lt;type&gt;.requisite.add](../../rest-v3/requisites/crm-entity-requisite-add-rest-v3.md). Custom fields of requisites are not available in REST 3.0 yet.

{% endnote %}

The `crm.requisite.add` method adds new details for a contact or company.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../../data-types.md) | Set of fields — an object of the form `{"field": "value"[, ...]}` for adding details [(detailed description)](#fields) ||
|#

### fields Parameter {#fields}

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ENTITY_TYPE_ID***
[`integer`](../../../data-types.md) | Identifier of the parent object type.

Currently, this can only be:
- `3` — contact
- `4` — company

Identifiers for all CRM object types can be retrieved using the method [crm.enum.ownertype](../../auxiliary/enum/crm-enum-owner-type.md)
||
|| **ENTITY_ID***
[`integer`](../../../data-types.md) | Identifier of the parent object: contact or company.

The identifier can be obtained using the method [crm.company.list](../../companies/crm-company-list.md) for a company and the method [crm.contact.list](../../contacts/crm-contact-list.md) for a contact ||
|| **PRESET_ID***
[`integer`](../../../data-types.md) | Identifier of the requisite template.

Template identifiers can be obtained using the method [crm.requisite.preset.list](../presets/crm-requisite-preset-list.md) ||
|| **NAME***
[`string`](../../../data-types.md) | Name of the requisite ||
|| **CODE**
[`string`](../../../data-types.md) | Symbolic code of the requisite ||
|| **XML_ID**
[`string`](../../../data-types.md) | External key, used for exchange operations.

Identifier of the external information database.

The purpose of the field may change by the final developer ||
|| **ORIGINATOR_ID**
[`string`](../../../data-types.md) | Identifier of the external information database.

The purpose of the field may change by the final developer ||
|| **ACTIVE**
[`char`](../../../data-types.md) | Activity status.

Values `Y` or `N` are used.

The default value is `Y`. Currently, the field does not affect anything ||
|| **ADDRESS_ONLY**
[`char`](../../../data-types.md) | Status indicator when the requisite is used only for storing the address.

Values `Y` or `N` are used. The default value is `N`.

When set to `Y`, the details are not displayed in the object form, but the address is shown ||
|| **SORT**
[`integer`](../../../data-types.md) | Sorting.

Order in the object's list of details when there are multiple. The default value is `500` ||
|| **RQ_NAME**
[`string`](../../../data-types.md) | Full Name ||
|| **RQ_FIRST_NAME**
[`string`](../../../data-types.md) | First Name ||
|| **RQ_LAST_NAME**
[`string`](../../../data-types.md) | Last Name ||
|| **RQ_SECOND_NAME**
[`string`](../../../data-types.md) | Patronymic ||
|| **RQ_COMPANY_ID**
[`string`](../../../data-types.md) | Identifier of the organization ||
|| **RQ_COMPANY_NAME**
[`string`](../../../data-types.md) | Short name of the organization ||
|| **RQ_COMPANY_FULL_NAME**
[`string`](../../../data-types.md) | Full name of the organization ||
|| **RQ_COMPANY_REG_DATE**
[`string`](../../../data-types.md) | State registration date in string format, for example `06.04.2007` ||
|| **RQ_DIRECTOR**
[`string`](../../../data-types.md) | General director ||
|| **RQ_ACCOUNTANT**
[`string`](../../../data-types.md) | Chief accountant ||
|| **RQ_CEO_NAME**
[`string`](../../../data-types.md) | Full name of the first leader ||
|| **RQ_CEO_WORK_POS**
[`string`](../../../data-types.md) | Position of the first leader ||
|| **RQ_CONTACT**
[`string`](../../../data-types.md) | Contact person ||
|| **RQ_EMAIL**
[`string`](../../../data-types.md) | E-Mail ||
|| **RQ_PHONE**
[`string`](../../../data-types.md) | Phone ||
|| **RQ_FAX**
[`string`](../../../data-types.md) | Fax ||
|| **RQ_IDENT_TYPE**
[`crm_status`](../../data-types.md) | Method of identification. [crm.requisite.fields](./crm-requisite-fields.md#result-fields) returns directory identifiers for available countries in the `statusType` attribute. To retrieve directory values, pass its identifier in `filter[ENTITY_ID]` of [crm.status.list](../../status/crm-status-list.md) ||
|| **RQ_IDENT_DOC**
[`string`](../../../data-types.md) | Type of document ||
|| **RQ_IDENT_DOC_SER**
[`string`](../../../data-types.md) | Series ||
|| **RQ_IDENT_DOC_NUM**
[`string`](../../../data-types.md) | Number ||
|| **RQ_IDENT_DOC_PERS_NUM**
[`string`](../../../data-types.md) | Personal number ||
|| **RQ_IDENT_DOC_DATE**
[`string`](../../../data-types.md) | Issue date in string format, for example `21.02.2015` ||
|| **RQ_IDENT_DOC_ISSUED_BY**
[`string`](../../../data-types.md) | Issued by ||
|| **RQ_IDENT_DOC_DEP_CODE**
[`string`](../../../data-types.md) | Department code ||
|| **RQ_INN**
[`string`](../../../data-types.md) | TIN (INN) ||
|| **RQ_KPP**
[`string`](../../../data-types.md) | KPP ||
|| **RQ_USRLE**
[`string`](../../../data-types.md) | Handelsregisternummer (for country DE) ||
|| **RQ_IFNS**
[`string`](../../../data-types.md) | IFNS ||
|| **RQ_OGRN**
[`string`](../../../data-types.md) | OGRN ||
|| **RQ_OGRNIP**
[`string`](../../../data-types.md) | OGRNIP ||
|| **RQ_OKPO**
[`string`](../../../data-types.md) | OKPO ||
|| **RQ_OKTMO**
[`string`](../../../data-types.md) | OKTMO ||
|| **RQ_OKVED**
[`string`](../../../data-types.md) | OKVED ||
|| **RQ_EDRPOU**
[`string`](../../../data-types.md) | EDRPOU (EDRPOU) ||
|| **RQ_DRFO**
[`string`](../../../data-types.md) | DRFO ||
|| **RQ_KBE**
[`string`](../../../data-types.md) | KBE ||
|| **RQ_IIN**
[`string`](../../../data-types.md) | IIN ||
|| **RQ_BIN**
[`string`](../../../data-types.md) | BIN ||
|| **RQ_ST_CERT_SER**
[`string`](../../../data-types.md) | Series of State Registration Certificate ||
|| **RQ_ST_CERT_NUM**
[`string`](../../../data-types.md) | Number of State Registration Certificate ||
|| **RQ_ST_CERT_DATE**
[`string`](../../../data-types.md) | State registration certificate date ||
|| **RQ_VAT_PAYER**
[`char`](../../../data-types.md) | VAT payer (for country UA).

Values `Y` or `N` are used. The default value is `N` ||
|| **RQ_VAT_ID**
[`string`](../../../data-types.md) | VAT ID (identification number of VAT payer) ||
|| **RQ_VAT_CERT_SER**
[`string`](../../../data-types.md) | Series of the VAT certificate ||
|| **RQ_VAT_CERT_NUM**
[`string`](../../../data-types.md) | Number of the VAT certificate ||
|| **RQ_VAT_CERT_DATE**
[`string`](../../../data-types.md) | Date of the VAT certificate ||
|| **RQ_RESIDENCE_COUNTRY**
[`string`](../../../data-types.md) | Country of residence ||
|| **RQ_BASE_DOC**
[`string`](../../../data-types.md) | Basis for action ||
|| **RQ_REGON**
[`string`](../../../data-types.md) | REGON (for country PL) ||
|| **RQ_KRS**
[`string`](../../../data-types.md) | KRS (for country PL) ||
|| **RQ_PESEL**
[`string`](../../../data-types.md) | PESEL (for country PL) ||
|| **RQ_LEGAL_FORM**
[`string`](../../../data-types.md) | Legal form (for country FR) ||
|| **RQ_SIRET**
[`string`](../../../data-types.md) | Siret number (for country FR) ||
|| **RQ_SIREN**
[`string`](../../../data-types.md) | Siren number (for country FR) ||
|| **RQ_CAPITAL**
[`string`](../../../data-types.md) | Share capital (for country FR) ||
|| **RQ_RCS**
[`string`](../../../data-types.md) | RCS (for country FR) ||
|| **RQ_CNPJ**
[`string`](../../../data-types.md) | CNPJ (for country BR) ||
|| **RQ_STATE_REG**
[`string`](../../../data-types.md) | State Registration (IE) (for country BR) ||
|| **RQ_MNPL_REG**
[`string`](../../../data-types.md) | Municipal Registration (IM) (for country BR) ||
|| **RQ_CPF**
[`string`](../../../data-types.md) | CPF (for country BR) ||
|| **RQ_TAX_REGIME**
[`crm_status`](../../data-types.md) | Tax regime for country MX. [crm.requisite.fields](./crm-requisite-fields.md#result-fields) returns the directory identifier in the `statusType` attribute. To retrieve directory values, pass its identifier in `filter[ENTITY_ID]` of [crm.status.list](../../status/crm-status-list.md) ||
|| **UF_CRM_...** | Custom fields. For example, `UF_CRM_1694526604`.

Requisites can have a set of custom fields with types: `string`, `boolean`, `double`, `datetime`.

You can add a custom field to requisites using the method [crm.requisite.userfield.add](../user-fields/crm-requisite-userfield-add.md) ||
|#

{% note info "Which fields with the prefix `RQ_` can be specified?" %}

When creating a requisite, only those fields with the prefix `RQ_` that are present in the requisite template linked to the created requisite (see the field `PRESET_ID`) should be specified. The values of other fields will be saved but will not be visible to the user.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"ENTITY_TYPE_ID":4,"ENTITY_ID":1,"PRESET_ID":1,"NAME":"Organization","ACTIVE":"Y","ADDRESS_ONLY":"N","SORT":500,"RQ_COMPANY_NAME":"Ltd. \"QuickBooks and other similar platforms\"","RQ_COMPANY_FULL_NAME":"LIMITED LIABILITY COMPANY \"QuickBooks and other similar platforms\"","RQ_COMPANY_REG_DATE":"06.04.2007","RQ_DIRECTOR":"SMITH JOHN","RQ_INN":"1717586110","RQ_KPP":"770501001","RQ_OGRN":"5077746476209","UF_CRM_1707997209":"56","UF_CRM_1708012333":"Category 1","XML_ID":"5e4641fd-1dd9-11e6-b2f2-005056c00008"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.requisite.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"ENTITY_TYPE_ID":4,"ENTITY_ID":1,"PRESET_ID":1,"NAME":"Organization","ACTIVE":"Y","ADDRESS_ONLY":"N","SORT":500,"RQ_COMPANY_NAME":"Ltd. \"QuickBooks and other similar platforms\"","RQ_COMPANY_FULL_NAME":"LIMITED LIABILITY COMPANY \"QuickBooks and other similar platforms\"","RQ_COMPANY_REG_DATE":"06.04.2007","RQ_DIRECTOR":"SMITH JOHN","RQ_INN":"1717586110","RQ_KPP":"770501001","RQ_OGRN":"5077746476209","UF_CRM_1707997209":"56","UF_CRM_1708012333":"Category 1","XML_ID":"5e4641fd-1dd9-11e6-b2f2-005056c00008"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.requisite.add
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
        method: 'crm.requisite.add',
        params: {
          fields: {
            ENTITY_TYPE_ID: 4,
            ENTITY_ID: 1,
            PRESET_ID: 1,
            NAME: 'Organization',
            ACTIVE: 'Y',
            ADDRESS_ONLY: 'N',
            SORT: 500,
            RQ_COMPANY_NAME: 'Ltd. \"QuickBooks and other similar platforms\"',
            RQ_COMPANY_FULL_NAME: 'LIMITED LIABILITY COMPANY \"QuickBooks and other similar platforms\"',
            RQ_COMPANY_REG_DATE: '06.04.2007',
            RQ_DIRECTOR: 'SMITH JOHN',
            RQ_INN: '1717586110',
            RQ_KPP: '770501001',
            RQ_OGRN: '5077746476209',
            UF_CRM_1707997209: '56',
            UF_CRM_1708012333: 'Category 1',
            XML_ID: '5e4641fd-1dd9-11e6-b2f2-005056c00008',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created requisite with ID:', result)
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
      async function addRequisite() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.requisite.add',
            params: {
              fields: {
                ENTITY_TYPE_ID: 4,
                ENTITY_ID: 1,
                PRESET_ID: 1,
                NAME: 'Organization',
                ACTIVE: 'Y',
                ADDRESS_ONLY: 'N',
                SORT: 500,
                RQ_COMPANY_NAME: 'Ltd. \"QuickBooks and other similar platforms\"',
                RQ_COMPANY_FULL_NAME: 'LIMITED LIABILITY COMPANY \"QuickBooks and other similar platforms\"',
                RQ_COMPANY_REG_DATE: '06.04.2007',
                RQ_DIRECTOR: 'SMITH JOHN',
                RQ_INN: '1717586110',
                RQ_KPP: '770501001',
                RQ_OGRN: '5077746476209',
                UF_CRM_1707997209: '56',
                UF_CRM_1708012333: 'Category 1',
                XML_ID: '5e4641fd-1dd9-11e6-b2f2-005056c00008',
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
          console.info('Created requisite with ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addRequisite)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.requisite.add(
            fields={
                "ENTITY_TYPE_ID": 4,
                "ENTITY_ID": 1,
                "PRESET_ID": 1,
                "NAME": "Organization",
                "ACTIVE": "Y",
                "ADDRESS_ONLY": "N",
                "SORT": 500,
                "RQ_COMPANY_NAME": "Ltd. \"QuickBooks and other similar platforms\"",
                "RQ_COMPANY_FULL_NAME": "LIMITED LIABILITY COMPANY \"QuickBooks and other similar platforms\"",
                "RQ_COMPANY_REG_DATE": "06.04.2007",
                "RQ_DIRECTOR": "SMITH JOHN",
                "RQ_INN": "1717586110",
                "RQ_KPP": "770501001",
                "RQ_OGRN": "5077746476209",
                "UF_CRM_1707997209": "56",
                "UF_CRM_1708012333": "Category 1",
                "XML_ID": "5e4641fd-1dd9-11e6-b2f2-005056c00008",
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
                'crm.requisite.add',
                [
                    'fields' => [
                        'ENTITY_TYPE_ID'        => 4,
                        'ENTITY_ID'             => 1,
                        'PRESET_ID'             => 1,
                        'NAME'                  => 'Organization',
                        'ACTIVE'                => 'Y',
                        'ADDRESS_ONLY'          => 'N',
                        'SORT'                  => 500,
                        'RQ_COMPANY_NAME'       => 'Ltd. \"QuickBooks and other similar platforms\"',
                        'RQ_COMPANY_FULL_NAME'  => 'LIMITED LIABILITY COMPANY \"QuickBooks and other similar platforms\"',
                        'RQ_COMPANY_REG_DATE'   => '06.04.2007',
                        'RQ_DIRECTOR'           => 'SMITH JOHN',
                        'RQ_INN'                => '1717586110',
                        'RQ_KPP'                => '770501001',
                        'RQ_OGRN'               => '5077746476209',
                        'UF_CRM_1707997209'     => '56',
                        'UF_CRM_1708012333'     => 'Category 1',
                        'XML_ID'                => '5e4641fd-1dd9-11e6-b2f2-005056c00008',
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Attribute created with ID ' . $result;
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error creating requisite: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```javascript
    BX24.callMethod(
        "crm.requisite.add",
        {
            fields:
            {
                "ENTITY_TYPE_ID": 4,
                "ENTITY_ID": 1,
                "PRESET_ID": 1,
                "NAME": "Organization",
                "ACTIVE": "Y",
                "ADDRESS_ONLY": "N",
                "SORT": 500,
                "RQ_COMPANY_NAME": "Ltd. \"QuickBooks and other similar platforms\"",
                "RQ_COMPANY_FULL_NAME": "LIMITED LIABILITY COMPANY \"QuickBooks and other similar platforms\"",
                "RQ_COMPANY_REG_DATE": "06.04.2007",
                "RQ_DIRECTOR": "SMITH JOHN",
                "RQ_INN": "1717586110",
                "RQ_KPP": "770501001",
                "RQ_OGRN": "5077746476209",
                "UF_CRM_1707997209": "56",
                "UF_CRM_1708012333": "Category 1",
                "XML_ID": "5e4641fd-1dd9-11e6-b2f2-005056c00008"
            }
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
                console.info("Attribute created with ID " + result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.requisite.add',
        [
            'fields' => [
                "ENTITY_TYPE_ID" => 4,
                "ENTITY_ID" => 1,
                "PRESET_ID" => 1,
                "NAME" => "Organization",
                "ACTIVE" => "Y",
                "ADDRESS_ONLY" => "N",
                "SORT" => 500,
                "RQ_COMPANY_NAME" => "Ltd. \"QuickBooks and other similar platforms\"",
                "RQ_COMPANY_FULL_NAME" => "LIMITED LIABILITY COMPANY \"QuickBooks and other similar platforms\"",
                "RQ_COMPANY_REG_DATE" => "06.04.2007",
                "RQ_DIRECTOR" => "SMITH JOHN",
                "RQ_INN" => "1717586110",
                "RQ_KPP" => "770501001",
                "RQ_OGRN" => "5077746476209",
                "UF_CRM_1707997209" => "56",
                "UF_CRM_1708012333" => "Category 1",
                "XML_ID" => "5e4641fd-1dd9-11e6-b2f2-005056c00008"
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
    res, err := client.Core().Call(ctx, "crm.requisite.add", b24.Params{
    	"fields": b24.Params{
    		"ENTITY_TYPE_ID":       4,
    		"ENTITY_ID":            1,
    		"PRESET_ID":            1,
    		"NAME":                 "Organization",
    		"ACTIVE":               "Y",
    		"ADDRESS_ONLY":         "N",
    		"SORT":                 500,
    		"RQ_COMPANY_NAME":      "Mueller GmbH",
    		"RQ_COMPANY_FULL_NAME": "MUELLER GESELLSCHAFT MIT BESCHRAENKTER HAFTUNG",
    		"RQ_COMPANY_REG_DATE":  "06.04.2007",
    		"RQ_DIRECTOR":          "SMITH JOHN",
    		"RQ_INN":               "7717586110",
    		"RQ_KPP":               "770501001",
    		"RQ_OGRN":              "5077746476209",
    		"UF_CRM_1707997209":    "56",
    		"UF_CRM_1708012333":    "Category 1",
    		"XML_ID":               "5e4641fd-1dd9-11e6-b2f2-005056c00008",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.requisite.add: %w", err)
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
            "ENTITY_TYPE_ID": 4,
            "ENTITY_ID": 1,
            "PRESET_ID": 1,
            "NAME": "Organization",
            "ACTIVE": "Y",
            "ADDRESS_ONLY": "N",
            "SORT": 500,
            "RQ_COMPANY_NAME": "Ltd. \"QuickBooks and other similar platforms\"",
            "RQ_COMPANY_FULL_NAME": "LIMITED LIABILITY COMPANY \"QuickBooks and other similar platforms\"",
            "RQ_COMPANY_REG_DATE": "06.04.2007",
            "RQ_DIRECTOR": "SMITH JOHN",
            "RQ_INN": "1717586110",
            "RQ_KPP": "770501001",
            "RQ_OGRN": "5077746476209",
            "UF_CRM_1707997209": "56",
            "UF_CRM_1708012333": "Category 1",
            "XML_ID": "5e4641fd-1dd9-11e6-b2f2-005056c00008"
        }
    });
    let result: Value = client.call_json("crm.requisite.add", &params).await?;
    ```

{% endlist %}


## Response Handling

HTTP status: **200**

```json
{
    "result": 27,
    "time": {
        "start": 1716998748.040801,
        "finish": 1716998749.444508,
        "duration": 1.4037070274353027,
        "processing": 0.32904696464538574,
        "date_start": "2024-05-29T18:05:48+02:00",
        "date_finish": "2024-05-29T18:05:49+02:00",
        "operating": 0.32897305488586426
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../../../data-types.md) | Identifier of the created requisite ||
|| **time**
[`time`](../../../data-types.md) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "",
    "error_description": "ENTITY_TYPE_ID is not defined or invalid."
}
```

{% include notitle [Error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Error text** | **Description** ||
|| Empty value | ENTITY_TYPE_ID is not defined or invalid. | Identifier of the parent object type is not defined or has an invalid value ||
|| Empty value | ENTITY_ID is not defined or invalid. | Identifier of the parent object is not defined or has an invalid value ||
|| Empty value | PRESET_ID is not defined or invalid. | Identifier of the details template is not defined or has an invalid value ||
|| Empty value | Entity not found. | The object for which the details are being created was not found ||
|| Empty value | Access denied. | No permission to add objects of the owner's type or to edit the requisite owner itself ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-requisite-update.md)
- [{#T}](./crm-requisite-get.md)
- [{#T}](./crm-requisite-list.md)
- [{#T}](./crm-requisite-delete.md)
- [{#T}](./crm-requisite-fields.md)
- [{#T}](../../../../tutorials/crm/how-to-add-crm-objects/how-to-add-company-with-requisite.md)
- [{#T}](../../../../tutorials/crm/how-to-add-crm-objects/how-to-add-contact-with-requisite.md)
- [{#T}](../../../../tutorials/crm/how-to-add-crm-objects/how-to-add-deal-with-choice-of-requisite.md)
