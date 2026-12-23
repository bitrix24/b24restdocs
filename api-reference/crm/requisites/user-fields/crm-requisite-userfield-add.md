# Create a New Custom Field For crm.requisite.userfield.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: administrator, user with the "Allow to modify settings" access permission in CRM

The `crm.requisite.userfield.add` method creates a custom requisite field.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../../data-types.md) | Object with the fields of the new custom field. [Field description](#fields) ||
|#

### Parameter fields {#fields}

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **FIELD_NAME***
[`string`](../../../data-types.md) | Symbolic code of the field. Allowed characters: `A-Z`, `0-9`, and `_`; the method converts lowercase letters to uppercase.

The method adds the `UF_CRM_` prefix itself: `CONTRACT_NUMBER` becomes `UF_CRM_CONTRACT_NUMBER`. If the code already starts with `UF_CRM_`, the prefix is not duplicated, and the `UF_` prefix is replaced with `UF_CRM_`.

The code length, including the prefix, is up to 50 characters. The code must be unique among requisite custom fields ||
|| **USER_TYPE_ID***
[`string`](../../../data-types.md) | Data type. For requisites, use `string`, `boolean`, `double`, or `datetime`: only these types are available in the requisite template settings. The method also accepts other types; the limitations of such fields are described in the [Data Types](./index.md#types) section.

The type cannot be changed after the field is created ||
|| **ENTITY_ID**
[`string`](../../../data-types.md) | Identifier of the object to which the custom field belongs. The method always sets the value `CRM_REQUISITE`, a passed value is ignored ||
|| **LABEL**
[`string`](../../../data-types.md) | Default field name. The method uses it for all labels `EDIT_FORM_LABEL`, `LIST_COLUMN_LABEL`, `LIST_FILTER_LABEL`, `ERROR_MESSAGE`, and `HELP_MESSAGE` in all languages for which no label is passed.

If `LABEL` is not passed, the symbolic code `FIELD_NAME` is written to all empty labels ||
|| **XML_ID**
[`string`](../../../data-types.md) | External field code for exchange with external systems. Defaults to `null` ||
|| **SORT**
[`integer`](../../../data-types.md) | Field sort order. Defaults to `100` ||
|| **MULTIPLE**
[`char`](../../../data-types.md) | Multiple field indicator. Possible values:
- `Y` — the field stores multiple values
- `N` — the field stores a single value

Defaults to `N`. For the `boolean` type, the method always saves `N`. The indicator cannot be changed after the field is created ||
|| **MANDATORY**
[`char`](../../../data-types.md) | Required field indicator. Possible values:
- `Y` — required
- `N` — optional

Defaults to `N` ||
|| **SHOW_FILTER**
[`char`](../../../data-types.md) | Whether to show the field in the list filter. Possible values:
- `Y` — show, the method saves the filter mode `E` — mask search
- `N` — do not show

Any other value, including `I`, `E`, and `S`, is saved by the method as `N`. Defaults to `N` ||
|| **SHOW_IN_LIST**
[`char`](../../../data-types.md) | Whether to show the field in the list. Possible values:
- `Y` — show
- `N` — do not show

Defaults to `Y` ||
|| **EDIT_IN_LIST**
[`char`](../../../data-types.md) | Whether to allow the user to edit the value. Possible values:
- `Y` — allow
- `N` — do not allow

Defaults to `Y` ||
|| **IS_SEARCHABLE**
[`char`](../../../data-types.md) | Whether the field values are included in search. Possible values:
- `Y` — included
- `N` — not included

Defaults to `N` ||
|| **EDIT_FORM_LABEL**
[`string`](../../../data-types.md) or [`object`](../../../data-types.md) | Label in the edit form. Pass a string to set one label for all languages, or an object of the form `{"de": "Vertragsnummer", "en": "Contract number"}` to set labels per language.

For languages missing from the object, the method writes the `LABEL` or `FIELD_NAME` value ||
|| **LIST_COLUMN_LABEL**
[`string`](../../../data-types.md) or [`object`](../../../data-types.md) | Column header in the list. Same format as `EDIT_FORM_LABEL` ||
|| **LIST_FILTER_LABEL**
[`string`](../../../data-types.md) or [`object`](../../../data-types.md) | Field label in the filter. Same format as `EDIT_FORM_LABEL` ||
|| **ERROR_MESSAGE**
[`string`](../../../data-types.md) or [`object`](../../../data-types.md) | Error message shown when filling in the field. Same format as `EDIT_FORM_LABEL` ||
|| **HELP_MESSAGE**
[`string`](../../../data-types.md) or [`object`](../../../data-types.md) | Field hint. Same format as `EDIT_FORM_LABEL` ||
|| **LIST**
[`uf_enum_element[]`](../../../data-types.md#uf_enum_element) | Value options for an `enumeration` field. Each element is an object with the keys:
- `VALUE` — option text, required. Elements without `VALUE` are skipped
- `SORT` — sort order, defaults to `500`
- `DEF` — default option: `Y` or `N`. In a single-value field, only the first option with `DEF: Y` is selected by default
- `XML_ID` — external option code. If not passed, Bitrix24 generates it automatically

For more details, see the [crm.userfield.enumeration.fields](../../universal/user-defined-fields/crm-userfield-enumeration-fields.md) method ||
|| **SETTINGS**
[`object`](../../../data-types.md) | Field settings, depend on the type. [Settings description](#settings) ||
|#

### Parameter SETTINGS {#settings}

The method retains only the keys listed for the field type. Other keys are ignored, and Bitrix24 writes system values instead.

#|
|| **Field Type** | **Keys** ||
|| `string` | - `DEFAULT_VALUE` — default value, an empty string by default
- `ROWS` — number of rows in the input field, defaults to `1`
||
|| `boolean` | - `DEFAULT_VALUE` — default value: `1` — yes, `0` — no. Defaults to `0`
- `DISPLAY` — appearance: `CHECKBOX` — checkbox, `RADIO` — radio buttons, `DROPDOWN` — drop-down list. Defaults to `CHECKBOX`
||
|| `double` | - `DEFAULT_VALUE` — default value, an empty string by default
- `PRECISION` — number of decimal places, defaults to `2`
||
|| `datetime` | - `DEFAULT_VALUE` — an object of the form `{"TYPE": "NOW", "VALUE": ""}`. `TYPE` values: `NONE` — no default value, `NOW` — current date and time, `FIXED` — the date from `VALUE`. Defaults to `NONE`
||
|| `enumeration` | - `DISPLAY` — appearance: `LIST` — list, `UI` — drop-down list, `CHECKBOX` — checkboxes, `DIALOG` — selection dialog. Defaults to `LIST`
- `LIST_HEIGHT` — list height, defaults to `1`
||
|#

Settings for other types are described in the [crm.userfield.settings.fields](../../universal/user-defined-fields/crm-userfield-settings-fields.md) method.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"USER_TYPE_ID":"string","ENTITY_ID":"CRM_REQUISITE","SORT":100,"MULTIPLE":"N","MANDATORY":"N","SHOW_FILTER":"Y","SHOW_IN_LIST":"Y","EDIT_FORM_LABEL":"Contract number","LIST_COLUMN_LABEL":"Contract number","LIST_FILTER_LABEL":"Contract number","FIELD_NAME":"CONTRACT_NUMBER"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.requisite.userfield.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"USER_TYPE_ID":"string","ENTITY_ID":"CRM_REQUISITE","SORT":100,"MULTIPLE":"N","MANDATORY":"N","SHOW_FILTER":"Y","SHOW_IN_LIST":"Y","EDIT_FORM_LABEL":"Contract number","LIST_COLUMN_LABEL":"Contract number","LIST_FILTER_LABEL":"Contract number","FIELD_NAME":"CONTRACT_NUMBER"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.requisite.userfield.add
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
        method: 'crm.requisite.userfield.add',
        params: {
          fields: {
            USER_TYPE_ID: 'string',
            ENTITY_ID: 'CRM_REQUISITE',
            SORT: 100,
            MULTIPLE: 'N',
            MANDATORY: 'N',
            SHOW_FILTER: 'Y',
            SHOW_IN_LIST: 'Y',
            EDIT_FORM_LABEL: 'Contract number',
            LIST_COLUMN_LABEL: 'Contract number',
            LIST_FILTER_LABEL: 'Contract number',
            FIELD_NAME: 'CONTRACT_NUMBER',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created user field ID:', result)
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
      async function addRequisiteUserField() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.requisite.userfield.add',
            params: {
              fields: {
                USER_TYPE_ID: 'string',
                ENTITY_ID: 'CRM_REQUISITE',
                SORT: 100,
                MULTIPLE: 'N',
                MANDATORY: 'N',
                SHOW_FILTER: 'Y',
                SHOW_IN_LIST: 'Y',
                EDIT_FORM_LABEL: 'Contract number',
                LIST_COLUMN_LABEL: 'Contract number',
                LIST_FILTER_LABEL: 'Contract number',
                FIELD_NAME: 'CONTRACT_NUMBER',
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
          console.info('Created user field ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addRequisiteUserField)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.requisite.userfield.add(
            fields={
                "USER_TYPE_ID": "string",
                "ENTITY_ID": "CRM_REQUISITE",
                "SORT": 100,
                "MULTIPLE": "N",
                "MANDATORY": "N",
                "SHOW_FILTER": "Y",
                "SHOW_IN_LIST": "Y",
                "EDIT_FORM_LABEL": "Contract number",
                "LIST_COLUMN_LABEL": "Contract number",
                "LIST_FILTER_LABEL": "Contract number",
                "FIELD_NAME": "CONTRACT_NUMBER",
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
                'crm.requisite.userfield.add',
                [
                    'fields' => [
                        'USER_TYPE_ID'      => 'string',
                        'ENTITY_ID'         => 'CRM_REQUISITE',
                        'SORT'              => 100,
                        'MULTIPLE'          => 'N',
                        'MANDATORY'         => 'N',
                        'SHOW_FILTER'       => 'Y',
                        'SHOW_IN_LIST'      => 'Y',
                        'EDIT_FORM_LABEL'   => 'Contract number',
                        'LIST_COLUMN_LABEL' => 'Contract number',
                        'LIST_FILTER_LABEL' => 'Contract number',
                        'FIELD_NAME'        => 'CONTRACT_NUMBER',
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding user field: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.requisite.userfield.add",
        {
            fields:
            {
              "USER_TYPE_ID": "string",
              "ENTITY_ID": "CRM_REQUISITE",
              "SORT": 100,
              "MULTIPLE": "N",
              "MANDATORY": "N",
              "SHOW_FILTER": "Y",
              "SHOW_IN_LIST": "Y",
              "EDIT_FORM_LABEL": "Contract number",
              "LIST_COLUMN_LABEL": "Contract number",
              "LIST_FILTER_LABEL": "Contract number",
              "FIELD_NAME": "CONTRACT_NUMBER"
          }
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
        'crm.requisite.userfield.add',
        [
            'fields' => [
                'USER_TYPE_ID' => 'string',
                'ENTITY_ID' => 'CRM_REQUISITE',
                'SORT' => 100,
                'MULTIPLE' => 'N',
                'MANDATORY' => 'N',
                'SHOW_FILTER' => 'Y',
                'SHOW_IN_LIST' => 'Y',
                'EDIT_FORM_LABEL' => 'Contract number',
                'LIST_COLUMN_LABEL' => 'Contract number',
                'LIST_FILTER_LABEL' => 'Contract number',
                'FIELD_NAME' => 'CONTRACT_NUMBER'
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
    res, err := client.Core().Call(ctx, "crm.requisite.userfield.add", b24.Params{
    	"fields": b24.Params{
    		"USER_TYPE_ID":      "string",
    		"ENTITY_ID":         "CRM_REQUISITE",
    		"SORT":              100,
    		"MULTIPLE":          "N",
    		"MANDATORY":         "N",
    		"SHOW_FILTER":       "Y",
    		"SHOW_IN_LIST":      "Y",
    		"EDIT_FORM_LABEL":   "Contract number",
    		"LIST_COLUMN_LABEL": "Contract number",
    		"LIST_FILTER_LABEL": "Contract number",
    		"FIELD_NAME":        "CONTRACT_NUMBER",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.requisite.userfield.add: %w", err)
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
            "USER_TYPE_ID": "string",
            "ENTITY_ID": "CRM_REQUISITE",
            "SORT": 100,
            "MULTIPLE": "N",
            "MANDATORY": "N",
            "SHOW_FILTER": "Y",
            "SHOW_IN_LIST": "Y",
            "EDIT_FORM_LABEL": "Contract number",
            "LIST_COLUMN_LABEL": "Contract number",
            "LIST_FILTER_LABEL": "Contract number",
            "FIELD_NAME": "CONTRACT_NUMBER"
        }
    });
    let result: Value = client.call_json("crm.requisite.userfield.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": 235,
    "time": {
        "start": 1717681176.885836,
        "finish": 1717681177.353738,
        "duration": 0.46790218353271484,
        "processing": 0.084564208984375,
        "date_start": "2024-06-06T15:39:36+02:00",
        "date_finish": "2024-06-06T15:39:37+02:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../../../data-types.md) | Identifier of the created custom field ||
|| **time**
[`time`](../../../data-types.md) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "ERROR_CORE",
    "error_description": "The field UF_CRM_CONTRACT_NUMBER for entity CRM_REQUISITE already exists.<br>"
}
```

{% include notitle [Error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

Error texts with the `ERROR_CORE` code are generated by the Bitrix24 core: they are returned in the Bitrix24 language and end with the `<br>` tag.

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `The 'USER_TYPE_ID' field is not found.` | The data type `USER_TYPE_ID` was not passed ||
|| `400` | Empty value | `The 'FIELD_NAME' field is not found.` | The symbolic code `FIELD_NAME` was not passed. If both fields are missing, the method returns both messages separated by a line break ||
|| `400` | Empty value | `Access denied.` | The user does not have permission to modify CRM settings ||
|| `400` | `ERROR_CORE` | `The field UF_CRM_CONTRACT_NUMBER for entity CRM_REQUISITE already exists.<br>` | A requisite custom field with this symbolic code already exists ||
|| `400` | `ERROR_CORE` | `The field name contains invalid symbols. Valid symbols are: A-Z, 0-9 and _.<br>` | `FIELD_NAME` contains characters other than Latin letters, digits, and `_` ||
|| `400` | `ERROR_CORE` | `The field name is too long (exceeds 50 symbols).<br>` | The code, including the `UF_CRM_` prefix, is longer than 50 characters ||
|| `400` | `ERROR_CORE` | `The custom type is invalid.<br>` | A non-existent type was passed in `USER_TYPE_ID` ||
|| `400` | `ERROR_CORE` | `Fail to create new user field.` | The field was not created for another reason ||
|| `400` | `ERROR_CORE` | `Fail to save enumeration field values.` | The field was created, but the `LIST` options were not saved, for example, because of a duplicate `XML_ID` ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-requisite-userfield-update.md)
- [{#T}](./crm-requisite-userfield-get.md)
- [{#T}](./crm-requisite-userfield-list.md)
- [{#T}](./crm-requisite-userfield-delete.md)
- [{#T}](../presets/fields/crm-requisite-preset-field-add.md)