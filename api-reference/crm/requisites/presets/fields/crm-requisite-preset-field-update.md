# Update Custom Field of a Given Requisite Template crm.requisite.preset.field.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../../scopes/permissions.md)
>
> Who can execute the method: a user with "edit" access permission for both contacts and companies

Updates a custom field in the requisite template. Fields not passed in `fields` retain their current values.

## Method Parameters

{% include [Note on required parameters](../../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ID***
[`integer`](../../../../data-types.md) | Identifier of the custom field to be updated. The value must be greater than `0`.

Identifiers of custom fields in the requisite template can be obtained using the [crm.requisite.preset.field.list](./crm-requisite-preset-field-list.md) method. ||
|| **preset***
[`object`](../../../../data-types.md) | An object containing the identifier of the template in which the custom field is updated (e.g., `{"ID": 27}`) [(detailed description)](#preset) ||
|| **fields***
[`object`](../../../../data-types.md) | An object with fields and their values that need to be updated. The [crm.requisite.preset.field.fields](./crm-requisite-preset-field-fields.md) method allows you to get the description of the fields that can be modified [(detailed description)](#fields) ||
|#

### Parameter preset {#preset}

#|
|| **Name**
`type` | **Description** ||
|| **ID***
[`integer`](../../../../data-types.md) | Requisite template identifier. The value must be greater than `0`. Template identifiers can be obtained using the method [crm.requisite.preset.list](../crm-requisite-preset-list.md) ||
|#

### Parameter fields {#fields}

{% include [Note on required parameters](../../../../../_includes/required.md) %}

#|
||  **Name**
`type` | **Description** ||
|| **FIELD_NAME***
[`string`](../../../../data-types.md) | Code of a pre-installed (`RQ_...`) or user-defined (`UF_...`) field. An empty string is not allowed.

The API requires specifying a value in this field. If it does not need to be changed, you can specify the current ||
|| **FIELD_TITLE**
[`string`](../../../../data-types.md) | An alternative name for the field in the requisite.

The alternative name is displayed in various forms for filling out requisites. Depending on the specific form, the alternative name may or may not be used ||
|| **SORT**
[`integer`](../../../../data-types.md) | Sorting. The order in the list of template fields ||
|| **IN_SHORT_LIST**
[`char`](../../../../data-types.md) | Show in the short list. Deprecated field, currently not used. Retained for backward compatibility. Can take values `Y` or `N` ||
|#

## Code Examples

{% include [Note on examples](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":1,"preset":{"ID":27},"fields":{"FIELD_NAME":"RQ_NAME","FIELD_TITLE":"Name","IN_SHORT_LIST":"Y"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.requisite.preset.field.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":1,"preset":{"ID":27},"fields":{"FIELD_NAME":"RQ_NAME","FIELD_TITLE":"Name","IN_SHORT_LIST":"Y"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.requisite.preset.field.update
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
        method: 'crm.requisite.preset.field.update',
        params: {
          ID: 1,
          preset: {
            ID: 27,
          },
          fields: {
            FIELD_NAME: 'RQ_NAME',
            FIELD_TITLE: 'Name',
            IN_SHORT_LIST: 'Y',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Field updated:', result)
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
      async function updatePresetField() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.requisite.preset.field.update',
            params: {
              ID: 1,
              preset: {
                ID: 27,
              },
              fields: {
                FIELD_NAME: 'RQ_NAME',
                FIELD_TITLE: 'Name',
                IN_SHORT_LIST: 'Y',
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
          console.info('Field updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updatePresetField)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.requisite.preset.field.update(
            bitrix_id=1,
            preset={
                "ID": 27,
            },
            fields={
                "FIELD_NAME": "RQ_NAME",
                "FIELD_TITLE": "Name",
                "IN_SHORT_LIST": "Y",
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
                'crm.requisite.preset.field.update',
                [
                    'ID'     => 1,
                    'preset' => [
                        'ID' => 27,
                    ],
                    'fields' => [
                        'FIELD_NAME'    => 'RQ_NAME',
                        'FIELD_TITLE'   => 'Name',
                        'IN_SHORT_LIST' => 'Y',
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
        echo 'Error updating preset field: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.requisite.preset.field.update",
        {
            ID: 1,          // Custom field ID to be changed
            preset:
            {
                "ID": 27    // Requisition template ID
            },
            fields:         // Field values to be changed
            {
                "FIELD_NAME": "RQ_NAME",    // The API requires a value to be specified in this field. If
                                            // no change is needed, leave the previous value.
                "FIELD_TITLE": "Name",
                "IN_SHORT_LIST": "Y",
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

    $result = CRest::call(
        'crm.requisite.preset.field.update',
        [
            'ID' => 1,
            'preset' => ['ID' => 27],
            'fields' => [
                'FIELD_NAME' => 'RQ_NAME',
                'FIELD_TITLE' => 'Name',
                'IN_SHORT_LIST' => 'Y',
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
    res, err := client.Core().Call(ctx, "crm.requisite.preset.field.update", b24.Params{
    	"ID": 1,
    	"preset": b24.Params{
    		"ID": 27,
    	},
    	"fields": b24.Params{
    		"FIELD_NAME":    "RQ_NAME",
    		"FIELD_TITLE":   "Name",
    		"IN_SHORT_LIST": "Y",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.requisite.preset.field.update: %w", err)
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
        "ID": 1,
        "preset": {"ID": 27},
        "fields": {
            "FIELD_NAME": "RQ_NAME",
            "FIELD_TITLE": "Name",
            "IN_SHORT_LIST": "Y"
        }
    });
    let result: Value = client.call_json("crm.requisite.preset.field.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1716898310.398361,
        "finish": 1716898310.936332,
        "duration": 0.537971019744873,
        "processing": 0.09376883506774902,
        "date_start": "2024-05-28T14:11:50+02:00",
        "date_finish": "2024-05-28T14:11:50+02:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../../../data-types.md) | `true` — the custom field was updated. On error, the method returns a response with the `error` and `error_description` fields ||
|| **time**
[`time`](../../../../data-types.md) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "",
    "error_description": "FIELD_NAME is not specified."
}
```

{% include notitle [Error handling](../../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `Parameter 'PRESET' is not specified or incorrect.` | The `preset` parameter value is not an object ||
|| `400` | Empty value | `PRESET[ID] is not defined or invalid.` | The `preset` parameter is not passed, does not contain `ID`, or `preset.ID` is not a positive integer ||
|| `400` | Empty value | `ID is not defined or invalid.` | The custom field identifier is not specified or has an invalid value ||
|| `400` | Empty value | `The Preset with ID '27' is not found` | The template with the specified identifier was not found ||
|| `400` | Empty value | `The PresetField with ID '1' is not found` | The custom field with the specified identifier was not found ||
|| `400` | Empty value | `FIELD_NAME is not specified.` | The required `FIELD_NAME` field is not passed in the `fields` object ||
|| `400` | Empty value | `Error when update preset field.` | An empty `FIELD_NAME` string is passed in the `fields` object ||
|| `400` | Empty value | `Access denied.` | No permission to edit both contacts and companies ||
|#

{% include [System errors](../../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-requisite-preset-field-add.md)
- [{#T}](./crm-requisite-preset-field-available-to-add.md)
- [{#T}](./crm-requisite-preset-field-get.md)
- [{#T}](./crm-requisite-preset-field-list.md)
- [{#T}](./crm-requisite-preset-field-delete.md)
- [{#T}](./crm-requisite-preset-field-fields.md)
- [{#T}](./index.md)