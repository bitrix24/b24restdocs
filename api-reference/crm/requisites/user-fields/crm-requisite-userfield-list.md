# Get a List of Custom Fields of the Requisite by Filter crm.requisite.userfield.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with "read" access permission for requisites

The `crm.requisite.userfield.list` method returns a list of custom requisite fields by filter.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **order**
[`object`](../../../data-types.md) | Sorting in the format `{"field": "direction"}`, for example `{"SORT": "ASC"}`.

Sort fields:
- `ID` — identifier
- `ENTITY_ID` — field object
- `FIELD_NAME` — symbolic code
- `USER_TYPE_ID` — data type
- `XML_ID` — external code
- `SORT` — sort order

Direction:
- `ASC` — ascending
- `DESC` — descending

The method treats any other direction value as `DESC` and ignores an unknown sort field. Without `order`, fields are sorted by `SORT` ascending, then by `ID` ||
|| **filter**
[`object`](../../../data-types.md) | Filter in the format `{"field": "value"}`, for example `{"USER_TYPE_ID": "string"}`. Conditions are combined with AND, each checks for an exact match.

Filter fields:
- `ID` — identifier
- `FIELD_NAME` — symbolic code with the `UF_CRM_` prefix
- `USER_TYPE_ID` — data type
- `XML_ID` — external code
- `SORT` — sort order
- `MULTIPLE` — `Y` or `N`
- `MANDATORY` — `Y` or `N`
- `SHOW_FILTER` — `N`, `I`, `E`, or `S`
- `SHOW_IN_LIST` — `Y` or `N`
- `EDIT_IN_LIST` — `Y` or `N`
- `IS_SEARCHABLE` — `Y` or `N`
- `LANG` — language code, for example `de`. Only with this key does the method return the labels `EDIT_FORM_LABEL`, `LIST_COLUMN_LABEL`, `LIST_FILTER_LABEL`, `ERROR_MESSAGE`, and `HELP_MESSAGE` — as strings in the specified language

The method always sets the `ENTITY_ID` value itself — `CRM_REQUISITE`. Unknown keys are ignored ||
|#

{% note warning "" %}

The filter does not support operation prefixes or masks. The method ignores a key with a prefix, for example `>SORT` or `%FIELD_NAME`, and returns fields without this condition. A value with `%` is searched as a regular string.

{% endnote %}

The method returns all matching fields in one response; there is no pagination and no `start` parameter.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"order":{"SORT":"ASC"},"filter":{"MANDATORY":"N","LANG":"de"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.requisite.userfield.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"order":{"SORT":"ASC"},"filter":{"MANDATORY":"N","LANG":"de"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.requisite.userfield.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each UserFieldItem returned in result[]
    type UserFieldItem = {
      ID: string
      ENTITY_ID: string
      FIELD_NAME: string
      USER_TYPE_ID: string
      XML_ID: string | null
      SORT: string
      MULTIPLE: string
      MANDATORY: string
      SHOW_FILTER: string
      SHOW_IN_LIST: string
      EDIT_IN_LIST: string
      IS_SEARCHABLE: string
      SETTINGS: Record<string, unknown>
      EDIT_FORM_LABEL: string | null
      LIST_COLUMN_LABEL: string | null
      LIST_FILTER_LABEL: string | null
      ERROR_MESSAGE: string | null
      HELP_MESSAGE: string | null
    }

    try {
      // crm.requisite.userfield.list returns all matching fields in one response, without pagination
      const response = await $b24.actions.v2.call.make<UserFieldItem[]>({
        method: 'crm.requisite.userfield.list',
        params: {
          order: { SORT: 'ASC' },
          filter: { MANDATORY: 'N', LANG: 'de' },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('User fields count:', result.length, 'First field:', result[0]?.FIELD_NAME)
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
      async function listRequisiteUserFields() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // crm.requisite.userfield.list returns all matching fields in one response, without pagination
          const response = await $b24.actions.v2.call.make({
            method: 'crm.requisite.userfield.list',
            params: {
              order: { SORT: 'ASC' },
              filter: { MANDATORY: 'N', LANG: 'de' },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('User fields count:', result.length, 'First field:', result[0]?.FIELD_NAME)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listRequisiteUserFields)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.requisite.userfield.list(
            order={
                "SORT": "ASC",
            },
            filter={
                "MANDATORY": "N",
                "LANG": "de",
            },
        ).response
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
                'crm.requisite.userfield.list',
                [
                    'order' => ['SORT' => 'ASC'],
                    'filter' => ['MANDATORY' => 'N', 'LANG' => 'de']
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error listing requisite user fields: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.requisite.userfield.list",
        {
            order: { "SORT": "ASC" },
            filter: { "MANDATORY": "N", "LANG": "de" }
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
            {
                console.dir(result.data());
                if(result.more())
                    result.next();
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.requisite.userfield.list',
        [
            'order' => ['SORT' => 'ASC'],
            'filter' => ['MANDATORY' => 'N', 'LANG' => 'de']
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.requisite.userfield.list", b24.Params{
    	"order": b24.Params{
    		"SORT": "ASC",
    	},
    	"filter": b24.Params{
    		"MANDATORY": "N",
    		"LANG":      "ru",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.requisite.userfield.list: %w", err)
    }

    var items []struct {
    	ID         b24.ID `json:"ID"`
    	EntityID   string `json:"ENTITY_ID"`
    	FieldName  string `json:"FIELD_NAME"`
    	UserTypeID string `json:"USER_TYPE_ID"`
    	Sort       string `json:"SORT"`
    	Multiple   string `json:"MULTIPLE"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.EntityID)
    }

    // Total and Next are filled in by list methods; for a full
    // list traversal, use client.Core().Pages and Scan.
    if res.Total != nil {
    	fmt.Println("total:", *res.Total)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "order": {"SORT": "ASC"},
        "filter": {"MANDATORY": "N", "LANG": "de"}
    });
    let page = client.call("crm.requisite.userfield.list", &params).await?;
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
        "ID": "232",
        "ENTITY_ID": "CRM_REQUISITE",
        "FIELD_NAME": "UF_CRM_VAT_PAYER",
        "USER_TYPE_ID": "boolean",
        "XML_ID": null,
        "SORT": "100",
        "MULTIPLE": "N",
        "MANDATORY": "N",
        "SHOW_FILTER": "E",
        "SHOW_IN_LIST": "Y",
        "EDIT_IN_LIST": "Y",
        "IS_SEARCHABLE": "N",
        "SETTINGS": {
            "DEFAULT_VALUE": 0,
            "DISPLAY": "CHECKBOX",
            "LABEL": [
            "",
            ""
            ],
            "LABEL_CHECKBOX": "VAT payer"
        },
        "EDIT_FORM_LABEL": "VAT payer",
        "LIST_COLUMN_LABEL": "VAT payer",
        "LIST_FILTER_LABEL": "VAT payer",
        "ERROR_MESSAGE": null,
        "HELP_MESSAGE": null
        },
        {
        "ID": "233",
        "ENTITY_ID": "CRM_REQUISITE",
        "FIELD_NAME": "UF_CRM_CONTRACT_DATE",
        "USER_TYPE_ID": "datetime",
        "XML_ID": null,
        "SORT": "100",
        "MULTIPLE": "N",
        "MANDATORY": "N",
        "SHOW_FILTER": "E",
        "SHOW_IN_LIST": "Y",
        "EDIT_IN_LIST": "Y",
        "IS_SEARCHABLE": "N",
        "SETTINGS": {
            "DEFAULT_VALUE": {
            "TYPE": "NONE",
            "VALUE": ""
            },
            "USE_SECOND": "Y",
            "USE_TIMEZONE": "N"
        },
        "EDIT_FORM_LABEL": "Contract date",
        "LIST_COLUMN_LABEL": "Contract date",
        "LIST_FILTER_LABEL": "Contract date",
        "ERROR_MESSAGE": null,
        "HELP_MESSAGE": null
        },
        {
        "ID": "234",
        "ENTITY_ID": "CRM_REQUISITE",
        "FIELD_NAME": "UF_CRM_CREDIT_LIMIT",
        "USER_TYPE_ID": "double",
        "XML_ID": null,
        "SORT": "100",
        "MULTIPLE": "N",
        "MANDATORY": "N",
        "SHOW_FILTER": "E",
        "SHOW_IN_LIST": "Y",
        "EDIT_IN_LIST": "Y",
        "IS_SEARCHABLE": "N",
        "SETTINGS": {
            "PRECISION": 2,
            "SIZE": 20,
            "MIN_VALUE": 0,
            "MAX_VALUE": 0,
            "DEFAULT_VALUE": null
        },
        "EDIT_FORM_LABEL": "Credit limit",
        "LIST_COLUMN_LABEL": "Credit limit",
        "LIST_FILTER_LABEL": "Credit limit",
        "ERROR_MESSAGE": null,
        "HELP_MESSAGE": null
        },
        {
        "ID": "235",
        "ENTITY_ID": "CRM_REQUISITE",
        "FIELD_NAME": "UF_CRM_CONTRACT_NUMBER",
        "USER_TYPE_ID": "string",
        "XML_ID": null,
        "SORT": "100",
        "MULTIPLE": "N",
        "MANDATORY": "N",
        "SHOW_FILTER": "N",
        "SHOW_IN_LIST": "Y",
        "EDIT_IN_LIST": "Y",
        "IS_SEARCHABLE": "N",
        "SETTINGS": {
            "SIZE": 20,
            "ROWS": 1,
            "REGEXP": "",
            "MIN_LENGTH": 0,
            "MAX_LENGTH": 0,
            "DEFAULT_VALUE": ""
        },
        "EDIT_FORM_LABEL": "Contract number",
        "LIST_COLUMN_LABEL": "Contract number",
        "LIST_FILTER_LABEL": "Contract number",
        "ERROR_MESSAGE": "UF_CRM_CONTRACT_NUMBER",
        "HELP_MESSAGE": "UF_CRM_CONTRACT_NUMBER"
        }
    ],
    "total": 4,
    "time": {
        "start": 1717754823.56747,
        "finish": 1717754823.938955,
        "duration": 0.37148499488830566,
        "processing": 0.007915973663330078,
        "date_start": "2024-06-07T12:07:03+02:00",
        "date_finish": "2024-06-07T12:07:03+02:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`array`](../../../data-types.md) | Array of custom requisite fields [(detailed description)](#result). If there are no matching fields, an empty array ||
|| **total**
[`integer`](../../../data-types.md) | Number of fields found ||
|| **time**
[`time`](../../../data-types.md) | Information about the request execution time ||
|#

#### Result Array Element {#result}

The method returns the numeric values `ID` and `SORT` as strings.

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../../../data-types.md) | Identifier of the custom field ||
|| **ENTITY_ID**
[`string`](../../../data-types.md) | Identifier of the object to which the custom field belongs. For requisites, it is always `CRM_REQUISITE` ||
|| **FIELD_NAME**
[`string`](../../../data-types.md) | Symbolic code of the field with the `UF_CRM_` prefix. The field value is passed and returned under this key in the requisite methods [crm.requisite.*](../universal/index.md) ||
|| **USER_TYPE_ID**
[`string`](../../../data-types.md) | Data type, for example `string`, `boolean`, `double`, `datetime`. The list of types is in the description of [custom field types](../../universal/user-defined-fields/crm-userfield-types.md) ||
|| **XML_ID**
[`string`](../../../data-types.md) | External field code. If not set — `null` ||
|| **SORT**
[`integer`](../../../data-types.md) | Field sort order ||
|| **MULTIPLE**
[`char`](../../../data-types.md) | Multiple field indicator. Possible values:
- `Y` — the field stores multiple values
- `N` — the field stores a single value
||
|| **MANDATORY**
[`char`](../../../data-types.md) | Required field indicator. Possible values:
- `Y` — required
- `N` — optional
||
|| **SHOW_FILTER**
[`char`](../../../data-types.md) | Field mode in the list filter. Possible values:
- `N` — do not show
- `I` — exact match
- `E` — mask search
- `S` — substring search
||
|| **SHOW_IN_LIST**
[`char`](../../../data-types.md) | Whether to show the field in the list. Possible values:
- `Y` — show
- `N` — do not show
||
|| **EDIT_IN_LIST**
[`char`](../../../data-types.md) | Whether to allow the user to edit the value. Possible values:
- `Y` — allow
- `N` — do not allow
||
|| **IS_SEARCHABLE**
[`char`](../../../data-types.md) | Whether the field values are included in search. Possible values:
- `Y` — included
- `N` — not included
||
|| **EDIT_FORM_LABEL**
[`string`](../../../data-types.md) | Label in the edit form in the language from `filter.LANG`. If no label is set in this language — `null`.

The key is returned only if `LANG` is passed in the filter. Labels in all languages are returned by the [crm.requisite.userfield.get](./crm-requisite-userfield-get.md) method ||
|| **LIST_COLUMN_LABEL**
[`string`](../../../data-types.md) | Column header in the list. Returned the same way as `EDIT_FORM_LABEL` ||
|| **LIST_FILTER_LABEL**
[`string`](../../../data-types.md) | Field label in the filter. Returned the same way as `EDIT_FORM_LABEL` ||
|| **ERROR_MESSAGE**
[`string`](../../../data-types.md) | Error message shown when filling in the field. Returned the same way as `EDIT_FORM_LABEL` ||
|| **HELP_MESSAGE**
[`string`](../../../data-types.md) | Field hint. Returned the same way as `EDIT_FORM_LABEL` ||
|| **LIST**
[`uf_enum_element[]`](../../../data-types.md#uf_enum_element) | Value options. Returned only for an `enumeration` field. Each element contains the keys:
- `ID` — option identifier
- `SORT` — sort order
- `VALUE` — option text
- `DEF` — default option: `Y` or `N`
- `XML_ID` — external option code
||
|| **SETTINGS**
[`object`](../../../data-types.md) | Field settings, the set of keys depends on the type. The keys are described in the [SETTINGS parameter of the crm.requisite.userfield.add method](./crm-requisite-userfield-add.md#settings) and in the [crm.userfield.settings.fields](../../universal/user-defined-fields/crm-userfield-settings-fields.md) method ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "",
    "error_description": "Parameter 'filter' must be array."
}
```

{% include notitle [Error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `Parameter 'order' must be array.` | The `order` parameter was not passed as an object ||
|| `400` | Empty value | `Parameter 'filter' must be array.` | The `filter` parameter was not passed as an object ||
|| `400` | Empty value | `Access denied.` | The user does not have permission to read requisites ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-requisite-userfield-add.md)
- [{#T}](./crm-requisite-userfield-update.md)
- [{#T}](./crm-requisite-userfield-get.md)
- [{#T}](./crm-requisite-userfield-delete.md)