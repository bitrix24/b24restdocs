# Get Custom Field of Requisite Template by ID crm.requisite.preset.field.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../../scopes/permissions.md)
>
> Who can execute the method: a user with "read" access permission for contacts and companies

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 method [crm.&lt;type&gt;.requisite.preset.get](../../../rest-v3/requisites/crm-entity-requisite-preset-get-rest-v3.md): the template fields are returned in its response. The REST 3.0 method does not return the IDs of template fields, so use `crm.requisite.preset.field.get` for them.

{% endnote %}

Retrieves the description of a custom field of the requisite template by its identifier.

## Method Parameters

{% include [Note on required parameters](../../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ID***
[`integer`](../../../../data-types.md) | Identifier of the custom field. The value must be greater than `0`. Identifiers can be retrieved using the [crm.requisite.preset.field.list](./crm-requisite-preset-field-list.md) method ||
|| **preset***
[`object`](../../../../data-types.md) | An object containing the identifier of the template from which the information about the custom field is extracted (for example, `{"ID": 27}`) [(detailed description)](#preset) ||
|#

### preset Parameter {#preset}

#|
|| **Name**
`type` | **Description** ||
|| **ID***
[`integer`](../../../../data-types.md) | Identifier of the requisite template. The value must be greater than `0`. Identifiers can be retrieved using the [crm.requisite.preset.list](../crm-requisite-preset-list.md) method ||
|#

## Code Examples

{% include [Note on examples](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":1,"preset":{"ID":27}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.requisite.preset.field.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ID":1,"preset":{"ID":27},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.requisite.preset.field.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PresetFieldResult = {
      ID: number
      FIELD_NAME: string
      FIELD_TITLE: string
      IN_SHORT_LIST: string
      SORT: number
    }

    try {
      const response = await $b24.actions.v2.call.make<PresetFieldResult>({
        method: 'crm.requisite.preset.field.get',
        params: {
          ID: 1,
          preset: {
            ID: 27,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.ID, result.FIELD_NAME, result.FIELD_TITLE, result.SORT)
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
      async function getPresetField() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.requisite.preset.field.get',
            params: {
              ID: 1,
              preset: {
                ID: 27,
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
          console.info(result.ID, result.FIELD_NAME, result.FIELD_TITLE, result.SORT)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getPresetField)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.requisite.preset.field.get(
            bitrix_id=1,
            preset={
                "ID": 27,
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
                'crm.requisite.preset.field.get',
                [
                    'ID'     => 1,
                    'preset' => [
                        'ID' => 27,
                    ],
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
        "crm.requisite.preset.field.get",
        {
            ID: 1,          // Custom field ID
            preset:
            {
                "ID": 27    // Billing template ID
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
        'crm.requisite.preset.field.get',
        [
            'ID' => 1,
            'preset' => ['ID' => 27]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.requisite.preset.field.get", b24.Params{
    	"ID": 1,
    	"preset": b24.Params{
    		"ID": 27,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.requisite.preset.field.get: %w", err)
    }

    var item struct {
    	ID          b24.ID `json:"ID"`
    	FieldName   string `json:"FIELD_NAME"`
    	FieldTitle  string `json:"FIELD_TITLE"`
    	InShortList string `json:"IN_SHORT_LIST"`
    	Sort        int    `json:"SORT"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.FieldName)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"ID": 1, "preset": {"ID": 27}});
    let result: Value = client.call_json("crm.requisite.preset.field.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

The example is based on the Unternehmen requisite template. Retrieve the template ID on your Bitrix24 using [crm.requisite.preset.list](../crm-requisite-preset-list.md).

```json
{
    "result": {
        "ID": 1,
        "FIELD_NAME": "RQ_COMPANY_NAME",
        "FIELD_TITLE": "Name des Unternehmens",
        "IN_SHORT_LIST": "Y",
        "SORT": 510
    },
    "time": {
        "start": 1716826213.057061,
        "finish": 1716826213.541336,
        "duration": 0.48427510261535645,
        "processing": 0.025674104690551758,
        "date_start": "2024-05-27T18:10:13+02:00",
        "date_finish": "2024-05-27T18:10:13+02:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../../data-types.md) | An object containing fields that describe the custom field of the requisite template ||
|| **time**
[`time`](../../../../data-types.md) | Information about the request execution time ||
|#

### Fields Describing the Custom Field of the Requisite Template

#|
||  **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../../../../data-types.md) | Field identifier. Created automatically and unique within the template ||
|| **FIELD_NAME**
[`string`](../../../../data-types.md) | Code of a pre-installed (`RQ_...`) or user-defined (`UF_...`) field ||
|| **FIELD_TITLE**
[`string`](../../../../data-types.md) | An alternative name for the field in the requisite. If an empty value is saved in the template, the method returns the standard field name.

The alternative name is displayed in various forms for filling out requisites. Depending on the specific form, the alternative name may or may not be used ||
|| **SORT**
[`integer`](../../../../data-types.md) | Sorting. The order in the list of template fields ||
|| **IN_SHORT_LIST**
[`char`](../../../../data-types.md) | Show in the short list. Deprecated field, currently not used. Retained for backward compatibility. Can take values `Y` or `N` ||
|#

## Error Handling

HTTP status: **40x**, **50x**

```json
{
    "error": "",
    "error_description": "The PresetField with ID '1' is not found"
}
```

{% include notitle [Error handling](../../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `ID is not defined or invalid.` | The `ID` parameter is not specified, is zero, or is not a positive integer ||
|| `400` | Empty value | `Parameter 'PRESET' is not specified or incorrect.` | The value of the `preset` parameter is not an object ||
|| `400` | Empty value | `PRESET[ID] is not defined or invalid.` | The `preset` parameter is not specified, does not contain `ID`, or `preset.ID` is not a positive integer ||
|| `400` | Empty value | `The Preset with ID '27' is not found` | The template with the specified identifier was not found ||
|| `400` | Empty value | `The PresetField with ID '1' is not found` | The field with the specified identifier was not found in the provided template ||
|| `400` | Empty value | `Access denied.` | No permission to read contacts or companies ||
|#

{% include [System errors](../../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-requisite-preset-field-add.md)
- [{#T}](./crm-requisite-preset-field-update.md)
- [{#T}](./crm-requisite-preset-field-available-to-add.md)
- [{#T}](./crm-requisite-preset-field-list.md)
- [{#T}](./crm-requisite-preset-field-delete.md)
- [{#T}](./crm-requisite-preset-field-fields.md)
- [{#T}](./index.md)