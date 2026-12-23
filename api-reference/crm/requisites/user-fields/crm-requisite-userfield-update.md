# Update Custom Field of CRM Requisite crm.requisite.userfield.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: administrator, user with the "Allow to modify settings" access permission in CRM

The `crm.requisite.userfield.update` method updates a custom requisite field.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../data-types.md) | Identifier of the custom requisite field. The identifier can be retrieved using the [crm.requisite.userfield.list](./crm-requisite-userfield-list.md) method ||
|| **fields***
[`object`](../../../data-types.md) | Object with the custom field properties to change. Pass only the fields to change: fields that are not passed retain their values. [Field description](#fields)

If `fields` is not passed, the method returns `true` and changes nothing ||
|#

### Parameter fields {#fields}

The `ENTITY_ID`, `FIELD_NAME`, `USER_TYPE_ID`, and `MULTIPLE` fields are set at creation. The method does not change them and does not return an error if they are passed.

#|
|| **Name**
`type` | **Description** ||
|| **XML_ID**
[`string`](../../../data-types.md) | External field code for exchange with external systems ||
|| **SORT**
[`integer`](../../../data-types.md) | Field sort order ||
|| **MANDATORY**
[`char`](../../../data-types.md) | Required field indicator. Possible values:
- `Y` — required
- `N` — optional
||
|| **SHOW_FILTER**
[`char`](../../../data-types.md) | Whether to show the field in the list filter. Possible values:
- `Y` — show, the method saves the filter mode `E` — mask search
- `N` — do not show

Any other value, including `I`, `E`, and `S`, is saved by the method as `N` ||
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
[`string`](../../../data-types.md) or [`object`](../../../data-types.md) | Label in the edit form:
- a string sets one label for all languages
- an object of the form `{"de": "Kategorie", "en": "Category"}` sets labels per language. The method clears labels in languages missing from the object
||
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
- `ID` — identifier of the option to change or delete. The identifiers can be retrieved using the [crm.requisite.userfield.list](./crm-requisite-userfield-list.md) method. An element without `ID` is added as a new option
- `VALUE` — option text
- `SORT` — sort order
- `DEF` — default option: `Y` or `N`
- `XML_ID` — external option code. If `XML_ID` is not passed when changing an option, Bitrix24 replaces it with a newly generated value
- `DEL` — `Y` to delete the option

Options not passed in `LIST` remain unchanged. For more details, see the [crm.userfield.enumeration.fields](../../universal/user-defined-fields/crm-userfield-enumeration-fields.md) method ||
|| **SETTINGS**
[`object`](../../../data-types.md) | Field settings, depend on the type. The method changes only the passed keys, other settings are retained. The keys for the `string`, `boolean`, `double`, `datetime`, and `enumeration` types are described in the [SETTINGS parameter of the crm.requisite.userfield.add method](./crm-requisite-userfield-add.md#settings). For the `string` type, the `ROWS` value is limited to the range from `1` to `50` ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":235,"fields":{"EDIT_FORM_LABEL":"Category","LIST_COLUMN_LABEL":"Category","LIST_FILTER_LABEL":"Category"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.requisite.userfield.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":235,"fields":{"EDIT_FORM_LABEL":"Category","LIST_COLUMN_LABEL":"Category","LIST_FILTER_LABEL":"Category"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.requisite.userfield.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'crm.requisite.userfield.update',
        params: {
          id: 235,
          fields: {
            EDIT_FORM_LABEL: 'Category',
            LIST_COLUMN_LABEL: 'Category',
            LIST_FILTER_LABEL: 'Category',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('User field updated:', result)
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
      async function updateRequisiteUserField() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.requisite.userfield.update',
            params: {
              id: 235,
              fields: {
                EDIT_FORM_LABEL: 'Category',
                LIST_COLUMN_LABEL: 'Category',
                LIST_FILTER_LABEL: 'Category',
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
          console.info('User field updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateRequisiteUserField)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.requisite.userfield.update(
            bitrix_id=235,
            fields={
                "EDIT_FORM_LABEL": "Category",
                "LIST_COLUMN_LABEL": "Category",
                "LIST_FILTER_LABEL": "Category",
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
    $title = "Category";
    
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.requisite.userfield.update',
                [
                    'id' => 235,
                    'fields' => [
                        'EDIT_FORM_LABEL'   => $title,
                        'LIST_COLUMN_LABEL' => $title,
                        'LIST_FILTER_LABEL' => $title
                    ]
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
    const title = "Category";
    BX24.callMethod(
        "crm.requisite.userfield.update",
        {
            id: 235,
            fields:
            {
                "EDIT_FORM_LABEL": title,
                "LIST_COLUMN_LABEL": title,
                "LIST_FILTER_LABEL": title
            }
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
            {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $title = "Category";

    $result = CRest::call(
        'crm.requisite.userfield.update',
        [
            'id' => 235,
            'fields' =>
            [
                'EDIT_FORM_LABEL' => $title,
                'LIST_COLUMN_LABEL' => $title,
                'LIST_FILTER_LABEL' => $title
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
    res, err := client.Core().Call(ctx, "crm.requisite.userfield.update", b24.Params{
    	"id": 235,
    	"fields": b24.Params{
    		"EDIT_FORM_LABEL":   "Category",
    		"LIST_COLUMN_LABEL": "Category",
    		"LIST_FILTER_LABEL": "Category",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.requisite.userfield.update: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("done:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 235,
        "fields": {
            "EDIT_FORM_LABEL": "Category",
            "LIST_COLUMN_LABEL": "Category",
            "LIST_FILTER_LABEL": "Category"
        }
    });
    let result: Value = client.call_json("crm.requisite.userfield.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1717769551.504986,
        "finish": 1717769551.817433,
        "duration": 0.31244707107543945,
        "processing": 0.04784202575683594,
        "date_start": "2024-06-07T16:12:31+02:00",
        "date_finish": "2024-06-07T16:12:31+02:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../../data-types.md) | Update result. On success, the method returns `true`; on failure, an error description ||
|| **time**
[`time`](../../../data-types.md) | Information about the request execution time ||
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
|| `400` | Empty value | `Parameter 'fields' must be array.` | The `fields` parameter was not passed as an object ||
|| `400` | Empty value | `Access denied.` | The user does not have permission to modify CRM settings, or the field with the specified `id` does not belong to requisites ||
|| `400` | `ERROR_NOT_FOUND` | `The entity with ID '235' is not found.` | The custom field with the specified `id` was not found ||
|| `400` | `ERROR_CORE` | `Fail to update user field.` | The field was not updated ||
|| `400` | `ERROR_CORE` | `Fail to save enumeration field values.` | The `LIST` options were not saved, for example, because of a duplicate `XML_ID` ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-requisite-userfield-add.md)
- [{#T}](./crm-requisite-userfield-get.md)
- [{#T}](./crm-requisite-userfield-list.md)
- [{#T}](./crm-requisite-userfield-delete.md)