# Get Description for Custom Fields crm.userfield.fields

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `crm.userfield.fields` returns a description of the characteristics of a CRM custom field: the value type of each characteristic and flags that show whether it is set on creation and whether it can be changed later.

Use this description to build `fields` for the `crm.*.userfield.add` and `crm.*.userfield.update` methods, for example [crm.deal.userfield.add](../../deals/user-defined-fields/crm-deal-userfield-add.md). Which method creates a field of the required type is described in [How to Choose a Section](./index.md#how-to-choose).

## Method Parameters

No parameters.

## Code Examples

{% include [Footnote on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.userfield.fields
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.userfield.fields
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type FieldDescriptor = {
      type: string
      title: string
      isReadOnly?: boolean
      isImmutable?: boolean
      isMultiple?: boolean
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type UserfieldFieldsResult = Record<string, FieldDescriptor>

    try {
      const response = await $b24.actions.v2.call.make<UserfieldFieldsResult>({
        method: 'crm.userfield.fields',
        params: {},
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(Object.keys(result))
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
      async function fetchUserfieldFields() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.userfield.fields',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(Object.keys(result))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchUserfieldFields)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.userfield.fields().response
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
                'crm.userfield.fields',
                []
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
        "crm.userfield.fields",
        {},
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
        'crm.userfield.fields',
        []
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.userfield.fields", nil, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.userfield.fields: %w", err)
    }

    keys, ok := b24.Keys(res.Result)
    if !ok {
    	return fmt.Errorf("expected an object in the response")
    }
    fmt.Println("fields in response:", len(keys))
    ```

- Rust

    ```rust
    // REST v1
    let result: Value = client.call_json("crm.userfield.fields", &()).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "ID": {
            "type": "int",
            "title": "ID",
            "isReadOnly": true
        },
        "ENTITY_ID": {
            "type": "string",
            "title": "Object",
            "isImmutable": true
        },
        "FIELD_NAME": {
            "type": "string",
            "title": "Code",
            "isImmutable": true
        },
        "USER_TYPE_ID": {
            "type": "string",
            "title": "Data Type",
            "isImmutable": true
        },
        "XML_ID": {
            "type": "string",
            "title": "External ID (XML ID)"
        },
        "SORT": {
            "type": "int",
            "title": "Sorting"
        },
        "MULTIPLE": {
            "type": "char",
            "title": "Multiple"
        },
        "MANDATORY": {
            "type": "char",
            "title": "Mandatory"
        },
        "SHOW_FILTER": {
            "type": "char",
            "title": "Show in list filter"
        },
        "SHOW_IN_LIST": {
            "type": "char",
            "title": "Show in list"
        },
        "EDIT_IN_LIST": {
            "type": "char",
            "title": "Allow user editing"
        },
        "IS_SEARCHABLE": {
            "type": "char",
            "title": "Field values are searchable"
        },
        "EDIT_FORM_LABEL": {
            "type": "string",
            "title": "Label in edit form"
        },
        "LIST_COLUMN_LABEL": {
            "type": "string",
            "title": "Header in list"
        },
        "LIST_FILTER_LABEL": {
            "type": "string",
            "title": "Filter label in list"
        },
        "ERROR_MESSAGE": {
            "type": "string",
            "title": "Error message"
        },
        "HELP_MESSAGE": {
            "type": "string",
            "title": "Help"
        },
        "LIST": {
            "type": "uf_enum_element",
            "title": "List elements",
            "isMultiple": true
        },
        "SETTINGS": {
            "type": "object",
            "title": "Additional settings (dependent on type)"
        }
    },
    "time": {
        "start": 1773992295,
        "finish": 1773992295.958088,
        "duration": 0.9580879211425781,
        "processing": 0,
        "date_start": "2026-03-20T10:38:15+02:00",
        "date_finish": "2026-03-20T10:38:15+02:00",
        "operating_reset_at": 1773992895,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Object with a description of characteristics [(detailed description)](#result) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### The result Object {#result}

A key of the `result` object is the code of a custom field characteristic, and the value is the characteristic description [(detailed description)](#descriptor). The table shows the value type that the characteristic accepts in `crm.*.userfield.*`.

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../../../data-types.md) | Field identifier. Read-only ||
|| **ENTITY_ID**
[`string`](../../../data-types.md) | Code of the CRM object to which the field is linked, for example `CRM_DEAL`. The `crm.*.userfield.add` method fills in the code based on the object in the method name, so you do not need to pass it ||
|| **FIELD_NAME**
[`string`](../../../data-types.md) | Field code in the `UF_CRM_*` format. Required on creation. The code is converted to uppercase, and the missing `UF_CRM_` prefix is added: `PRIORITY` becomes `UF_CRM_PRIORITY`. The code cannot be changed ||
|| **USER_TYPE_ID**
[`string`](../../../data-types.md) | Field data type from the [crm.userfield.types](./crm-userfield-types.md) response. Set on creation and cannot be changed ||
|| **XML_ID**
[`string`](../../../data-types.md) | External identifier ||
|| **SORT**
[`integer`](../../../data-types.md) | Sorting order ||
|| **MULTIPLE**
[`char`](../../../data-types.md) | Multiple field flag: `Y` or `N`, `N` by default. Set on creation and not changed by `update` ||
|| **MANDATORY**
[`char`](../../../data-types.md) | Required field flag: `Y` or `N` ||
|| **SHOW_FILTER**
[`char`](../../../data-types.md) | Display in list filter flag. Pass `Y` or `N` when writing. In the `crm.*.userfield.get` and `crm.*.userfield.list` response, `E` (mask search) is returned instead of `Y`. For fields of the `employee` type, `I` (exact match) is returned ||
|| **SHOW_IN_LIST**
[`char`](../../../data-types.md) | Display in list flag: `Y` or `N` ||
|| **EDIT_IN_LIST**
[`char`](../../../data-types.md) | Whether the user is allowed to edit the value: `Y` or `N` ||
|| **IS_SEARCHABLE**
[`char`](../../../data-types.md) | Whether field values are included in search: `Y` or `N` ||
|| **EDIT_FORM_LABEL**
[`string`](../../../data-types.md) or [`lang_map`](../../data-types.md#data-types) | Label in the edit form. A string or an object with labels by language ||
|| **LIST_COLUMN_LABEL**
[`string`](../../../data-types.md) or [`lang_map`](../../data-types.md#data-types) | Column header in the list ||
|| **LIST_FILTER_LABEL**
[`string`](../../../data-types.md) or [`lang_map`](../../data-types.md#data-types) | Field label in the list filter ||
|| **ERROR_MESSAGE**
[`string`](../../../data-types.md) or [`lang_map`](../../data-types.md#data-types) | Error message ||
|| **HELP_MESSAGE**
[`string`](../../../data-types.md) or [`lang_map`](../../data-types.md#data-types) | Hint text ||
|| **LIST**
[`uf_enum_element[]`](../../../data-types.md#uf_enum_element) | List elements for an `enumeration` type field. The description of element fields is returned by the [crm.userfield.enumeration.fields](./crm-userfield-enumeration-fields.md) method ||
|| **SETTINGS**
[`object`](../../../data-types.md) | Settings that depend on the field type. The set for each type is returned by the [crm.userfield.settings.fields](./crm-userfield-settings-fields.md) method ||
|#

#### Characteristic Description {#descriptor}

#|
|| **Name**
`type` | **Description** ||
|| **type**
[`string`](../../../data-types.md) | Value type: `int`, `string`, `char`, `object`, or `uf_enum_element` ||
|| **title**
[`string`](../../../data-types.md) | Characteristic name in the Bitrix24 interface language ||
|| **isReadOnly**
[`boolean`](../../../data-types.md) | The value is set by the system and cannot be passed. Only `ID` has this key ||
|| **isImmutable**
[`boolean`](../../../data-types.md) | The value is set when the field is created and is not changed by `update`. `ENTITY_ID`, `FIELD_NAME`, and `USER_TYPE_ID` have this key ||
|| **isMultiple**
[`boolean`](../../../data-types.md) | The value is passed as an array. Only `LIST` has this key ||
|#

## Error Handling

The method has no errors of its own: it does not check CRM permissions and takes no parameters.

{% include notitle [error handling](../../../../_includes/error-info.md) %}

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-userfield-types.md)
- [{#T}](./crm-userfield-settings-fields.md)
- [{#T}](./crm-userfield-enumeration-fields.md)
- [{#T}](../../deals/user-defined-fields/crm-deal-userfield-add.md)
- [{#T}](./index.md)