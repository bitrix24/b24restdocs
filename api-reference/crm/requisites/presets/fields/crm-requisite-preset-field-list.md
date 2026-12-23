# Get a List of All Customizable Fields for a Specified CRM Requisites Template crm.requisite.preset.field.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../../scopes/permissions.md)
>
> Who can execute the method: a user with "read" access permission for contacts and companies

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 method [crm.&lt;type&gt;.requisite.preset.get](../../../rest-v3/requisites/crm-entity-requisite-preset-get-rest-v3.md): the template fields are returned in its response. The REST 3.0 method does not return the IDs of template fields, so use `crm.requisite.preset.field.list` for them.

{% endnote %}

Retrieves the complete list of customizable fields for the specified requisite template. Pagination is not used.

## Method Parameters

{% include [Note on required parameters](../../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **preset***
[`object`](../../../../data-types.md) | An object with the requisite template identifier (for example, `{"ID": 27}`) [(detailed description)](#preset) ||
|#

### preset Parameter {#preset}

#|
|| **Name**
`type` | **Description** ||
|| **ID***
[`integer`](../../../../data-types.md) | Requisite template identifier. The value must be greater than `0`. Identifiers can be retrieved using the [crm.requisite.preset.list](../crm-requisite-preset-list.md) method ||
|#

## Code Examples

{% include [Note on examples](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"preset":{"ID":27}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.requisite.preset.field.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"preset":{"ID":27},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.requisite.preset.field.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each item returned in result
    type PresetFieldItem = {
      ID: number
      FIELD_NAME: string
      FIELD_TITLE: string
      IN_SHORT_LIST: string
      SORT: number
    }

    try {
      const response = await $b24.actions.v2.call.make<PresetFieldItem[] | Record<string, PresetFieldItem>>({
        method: 'crm.requisite.preset.field.list',
        params: {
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
        const items = Array.isArray(result) ? result : Object.values(result)
        console.info('Preset fields:', items.length, items)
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
      async function listPresetFields() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.requisite.preset.field.list',
            params: {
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
          const items = Array.isArray(result) ? result : Object.values(result)
          console.info('Preset fields:', items.length, items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listPresetFields)
    </script>
    ```

- Python

    Example

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.requisite.preset.field.list(
            preset={
                "ID": 27,
            },
        ).response
        result = bitrix_response.result
        items = list(result.values()) if isinstance(result, dict) else result
        print(items)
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
                'crm.requisite.preset.field.list',
                [
                    'preset' => [
                        'ID' => 27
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
    BX24.callMethod(
        "crm.requisite.preset.field.list",
        {
            preset:
            {
                "ID": 27
            }
        },
        function(response)
        {
            if(response.error())
                console.error(response.error());
            else
            {
                const result = response.data();
                const items = Array.isArray(result) ? result : Object.values(result);
                console.dir(items);
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.requisite.preset.field.list',
        [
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
    res, err := client.Core().Call(ctx, "crm.requisite.preset.field.list", b24.Params{
    	"preset": b24.Params{
    		"ID": 27,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.requisite.preset.field.list: %w", err)
    }

    type PresetFieldItem struct {
    	ID          b24.ID `json:"ID"`
    	FieldName   string `json:"FIELD_NAME"`
    	FieldTitle  string `json:"FIELD_TITLE"`
    	InShortList string `json:"IN_SHORT_LIST"`
    	Sort        int    `json:"SORT"`
    }
    var items []PresetFieldItem
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	var keyedItems map[string]PresetFieldItem
    	if err := json.Unmarshal(res.Result, &keyedItems); err != nil {
    		return fmt.Errorf("parse response: %w", err)
    	}
    	for _, it := range keyedItems {
    		items = append(items, it)
    	}
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.FieldName)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"preset": {"ID": 27}});
    let page = client.call("crm.requisite.preset.field.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

The example is based on the Unternehmen requisite template. Retrieve the template ID on your Bitrix24 using [crm.requisite.preset.list](../crm-requisite-preset-list.md).

```json
{
    "result": [
        {
            "ID": 1,
            "FIELD_NAME": "RQ_COMPANY_NAME",
            "FIELD_TITLE": "",
            "IN_SHORT_LIST": "Y",
            "SORT": 510
        },
        {
            "ID": 2,
            "FIELD_NAME": "RQ_VAT_ID",
            "FIELD_TITLE": "",
            "IN_SHORT_LIST": "N",
            "SORT": 520
        },
        {
            "ID": 3,
            "FIELD_NAME": "RQ_USRLE",
            "FIELD_TITLE": "",
            "IN_SHORT_LIST": "N",
            "SORT": 530
        },
        {
            "ID": 4,
            "FIELD_NAME": "RQ_INN",
            "FIELD_TITLE": "",
            "IN_SHORT_LIST": "Y",
            "SORT": 540
        },
        {
            "ID": 5,
            "FIELD_NAME": "RQ_ADDR",
            "FIELD_TITLE": "",
            "IN_SHORT_LIST": "N",
            "SORT": 550
        }
    ],
    "time": {
        "start": 1716895759.934609,
        "finish": 1716895760.407579,
        "duration": 0.47297000885009766,
        "processing": 0.023286104202270508,
        "date_start": "2024-05-28T13:29:19+02:00",
        "date_finish": "2024-05-28T13:29:20+02:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`array`](../../../../data-types.md) or [`object`](../../../../data-types.md) | A collection of objects describing the [customizable fields](#fields) of the requisite template. If fields were deleted from the template, an object with numeric keys is returned — iterate over its values, not its indices ||
|| **time**
[`time`](../../../../data-types.md) | Information about the request execution time ||
|#

### Fields Describing the Customizable Field of the Requisites Template {#fields}

#|
||  **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../../../../data-types.md) | Field identifier. Created automatically and unique within the template ||
|| **FIELD_NAME**
[`string`](../../../../data-types.md) | Code of the pre-installed (`RQ_...`) or user-defined (`UF_...`) field ||
|| **FIELD_TITLE**
[`string`](../../../../data-types.md) | An alternative name for the field in the requisite. An empty value means the standard field name.

The alternative name is displayed in various forms for filling out requisites. Depending on the specific form, the alternative name may or may not be used ||
|| **SORT**
[`integer`](../../../../data-types.md) | Sorting. The order in the list of template fields ||
|| **IN_SHORT_LIST**
[`char`](../../../../data-types.md) | Show in the short list. Deprecated field, currently not used. Retained for backward compatibility. Can take values `Y` or `N` ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "",
    "error_description": "The Preset with ID '27' is not found"
}
```

{% include notitle [Error handling](../../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `The Preset with ID '27' is not found` | Template with the specified identifier not found ||
|| `400` | Empty value | `PRESET[ID] is not defined or invalid.` | The `preset` parameter was not passed, has no `ID`, or `preset.ID` is not a positive integer ||
|| `400` | Empty value | `Parameter 'PRESET' is not specified or incorrect.` | The value of the `preset` parameter is not an object ||
|| `400` | Empty value | `Access denied.` | Insufficient permissions to read contacts and companies ||
|| `400` | Empty value | `Failed to get list. General error.` | General error retrieving the list of fields ||
|#

{% include [System errors](../../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-requisite-preset-field-add.md)
- [{#T}](./crm-requisite-preset-field-update.md)
- [{#T}](./crm-requisite-preset-field-available-to-add.md)
- [{#T}](./crm-requisite-preset-field-get.md)
- [{#T}](./crm-requisite-preset-field-delete.md)
- [{#T}](./crm-requisite-preset-field-fields.md)
- [{#T}](./index.md)
