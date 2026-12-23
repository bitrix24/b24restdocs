# Get User Field by ID crm.requisite.userfield.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with "read" access permission for requisites

The `crm.requisite.userfield.get` method returns a custom requisite field by its identifier.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../data-types.md) | Identifier of the custom requisite field. The identifier can be retrieved using the [crm.requisite.userfield.list](./crm-requisite-userfield-list.md) method ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":235}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.requisite.userfield.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":235,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.requisite.userfield.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type RequisiteUserFieldGetResult = {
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
      EDIT_FORM_LABEL: Record<string, string>
      LIST_COLUMN_LABEL: Record<string, string>
      LIST_FILTER_LABEL: Record<string, string>
      ERROR_MESSAGE: Record<string, string>
      HELP_MESSAGE: Record<string, string>
      SETTINGS: Record<string, unknown>
    }

    try {
      const response = await $b24.actions.v2.call.make<RequisiteUserFieldGetResult>({
        method: 'crm.requisite.userfield.get',
        params: {
          id: 235,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.ID, result.FIELD_NAME, result.USER_TYPE_ID)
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
      async function getRequisiteUserField() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.requisite.userfield.get',
            params: {
              id: 235,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.ID, result.FIELD_NAME, result.USER_TYPE_ID)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getRequisiteUserField)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.requisite.userfield.get(
            bitrix_id=235,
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
        print(f"Unexpected Error: {error}")
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.requisite.userfield.get',
                [
                    'id' => 235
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
        "crm.requisite.userfield.get",
        {
            id: 235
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
        'crm.requisite.userfield.get',
        [
            'id' => 235
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.requisite.userfield.get", b24.Params{
    	"id": 235,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.requisite.userfield.get: %w", err)
    }

    var item struct {
    	ID         b24.ID `json:"ID"`
    	EntityID   string `json:"ENTITY_ID"`
    	FieldName  string `json:"FIELD_NAME"`
    	UserTypeID string `json:"USER_TYPE_ID"`
    	Sort       string `json:"SORT"`
    	Multiple   string `json:"MULTIPLE"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.EntityID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 235});
    let result: Value = client.call_json("crm.requisite.userfield.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "ID": "235",
        "ENTITY_ID": "CRM_REQUISITE",
        "FIELD_NAME": "UF_CRM_CONTRACT_NUMBER",
        "USER_TYPE_ID": "string",
        "XML_ID": null,
        "SORT": "100",
        "MULTIPLE": "N",
        "MANDATORY": "N",
        "SHOW_FILTER": "E",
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
        "EDIT_FORM_LABEL": {
            "en": "Contract number",
            "de": "Vertragsnummer"
        },
        "LIST_COLUMN_LABEL": {
            "en": "Contract number",
            "de": "Vertragsnummer"
        },
        "LIST_FILTER_LABEL": {
            "en": "Contract number",
            "de": "Vertragsnummer"
        },
        "ERROR_MESSAGE": {
            "en": "UF_CRM_CONTRACT_NUMBER",
            "de": "UF_CRM_CONTRACT_NUMBER"
        },
        "HELP_MESSAGE": {
            "en": "UF_CRM_CONTRACT_NUMBER",
            "de": "UF_CRM_CONTRACT_NUMBER"
        }
    },
    "time": {
        "start": 1717686921.82579,
        "finish": 1717686922.874864,
        "duration": 1.0490741729736328,
        "processing": 0.05396890640258789,
        "date_start": "2024-06-06T17:15:21+02:00",
        "date_finish": "2024-06-06T17:15:22+02:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Description of the custom requisite field [(detailed description)](#result) ||
|| **time**
[`time`](../../../data-types.md) | Information about the request execution time ||
|#

#### Result Object {#result}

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
[`object`](../../../data-types.md) | Label in the edit form. An object of the form `{"de": "Vertragsnummer", "en": "Contract number"}`: the key is the language code, the value is the label. The method returns labels for all Bitrix24 languages ||
|| **LIST_COLUMN_LABEL**
[`object`](../../../data-types.md) | Column header in the list. Same format as `EDIT_FORM_LABEL` ||
|| **LIST_FILTER_LABEL**
[`object`](../../../data-types.md) | Field label in the filter. Same format as `EDIT_FORM_LABEL` ||
|| **ERROR_MESSAGE**
[`object`](../../../data-types.md) | Error message shown when filling in the field. Same format as `EDIT_FORM_LABEL` ||
|| **HELP_MESSAGE**
[`object`](../../../data-types.md) | Field hint. Same format as `EDIT_FORM_LABEL` ||
|| **LIST**
[`uf_enum_element[]`](../../../data-types.md#uf_enum_element) | Value options. Returned only for an `enumeration` field. Each element contains the keys:
- `ID` — option identifier
- `SORT` — sort order
- `VALUE` — option text
- `DEF` — default option: `Y` or `N`

The method does not return the external option code `XML_ID`, it is returned by the [crm.requisite.userfield.list](./crm-requisite-userfield-list.md) method ||
|| **SETTINGS**
[`object`](../../../data-types.md) | Field settings, the set of keys depends on the type. The keys are described in the [SETTINGS parameter of the crm.requisite.userfield.add method](./crm-requisite-userfield-add.md#settings) and in the [crm.userfield.settings.fields](../../universal/user-defined-fields/crm-userfield-settings-fields.md) method ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "ERROR_NOT_FOUND",
    "error_description": "The entity with ID '235' is not found."
}
```

{% include notitle [Error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `ID is not defined or invalid.` | The `id` parameter was not passed or is not a positive integer ||
|| `400` | Empty value | `Access denied.` | The user does not have permission to read requisites, or the field with the specified `id` does not belong to requisites ||
|| `400` | `ERROR_NOT_FOUND` | `The entity with ID '235' is not found.` | The custom field with the specified `id` was not found ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-requisite-userfield-add.md)
- [{#T}](./crm-requisite-userfield-update.md)
- [{#T}](./crm-requisite-userfield-list.md)
- [{#T}](./crm-requisite-userfield-delete.md)