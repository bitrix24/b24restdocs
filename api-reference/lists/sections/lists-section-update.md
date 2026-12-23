# Update the section of the universal list lists.section.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "Edit" access permission for the required list

The method `lists.section.update` updates a list section.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **IBLOCK_TYPE_ID***
[`string`](../../data-types.md) | Information block type ID.

Standard types:
- `lists` — universal lists
- `bitrix_processes` — processes
- `lists_socnet` — group lists

In the on-premise version, you can also specify the ID of any existing custom information block type. `IBLOCK_ID` or `IBLOCK_CODE` must point to an information block of this type. Access to the operation is determined by the user's standard permissions for the information block, section, or element ||
|| **IBLOCK_ID***
[`integer`](../../data-types.md) | Identifier of the information block.

The identifier can be obtained using the [lists.get](../lists/lists-get.md) method ||
|| **IBLOCK_CODE*** 
[`string`](../../data-types.md) | Symbolic code of the information block.

The code can be obtained using the [lists.get](../lists/lists-get.md) method

{% note info "" %}

At least one of the parameters must be specified: `IBLOCK_ID` or `IBLOCK_CODE`

{% endnote %} ||
|| **SECTION_ID***
[`integer`](../../data-types.md) | Identifier of the section.

The identifier can be obtained using the [lists.section.get](./lists-section-get.md) method ||
|| **SECTION_CODE***
[`string`](../../data-types.md) | Symbolic code of the section.

The code can be obtained using the [lists.section.get](./lists-section-get.md)

If both `SECTION_ID` and `SECTION_CODE` are passed, the section is searched by `SECTION_ID`, and its symbolic code is changed to the `SECTION_CODE` value

{% note info "" %}

At least one of the parameters must be specified: `SECTION_ID` or `SECTION_CODE` 

{% endnote %} ||
|| **IBLOCK_SECTION_ID**
[`integer`](../../data-types.md) | Identifier of the new parent section. Pass the parameter to move the section. The `0` value moves the section to the root of the list.

The parent section can also be passed in `FIELDS.IBLOCK_SECTION_ID`. If both parameters are passed, the value from `FIELDS` is used.

The target section must exist in the same list, and the user must have permission to add sections to it. A section cannot be moved inside itself or its subsection.

The identifier can be obtained using the [lists.section.get](./lists-section-get.md) method ||
|| **FIELDS***
[`array`](../../data-types.md) | Array of fields.

[Detailed description](#parametr-fields) ||
|# 

### FIELDS Parameter {#parametr-fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **NAME***
[`string`](../../data-types.md) | Name of the section. Pass the field even if the name does not change ||
|| **CODE**
[`string`](../../data-types.md) | New symbolic code of the section. Overrides the value of the `SECTION_CODE` parameter ||
|| **IBLOCK_SECTION_ID**
[`integer`](../../data-types.md) | Identifier of the new parent section. Overrides the value of the top-level `IBLOCK_SECTION_ID` parameter ||
|| **EXTERNAL_ID**
[`string`](../../data-types.md) | External identifier of the section. A synonym of `XML_ID`: the value is written to `XML_ID` and overwrites it, so pass only one of these fields ||
|| **XML_ID**
[`string`](../../data-types.md) | External identifier (XML ID) ||
|| **SORT**
[`integer`](../../data-types.md) | Sorting ||
|| **ACTIVE**
[`string`](../../data-types.md) | Activity status. Possible values:
- `Y` — yes
- `N` — no ||
|| **PICTURE**
[`array`](../../data-types.md) | Deprecated.

Image. An array in the format `["file name", "base64 content"]`, for example `["logo.png", "iVBORw0KGgo..."]`. Specify the file name with the extension.

The `{fileData: [...]}` format does not work: the image is not saved ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Deprecated.

Description ||
|| **DESCRIPTION_TYPE**
[`string`](../../data-types.md) | Deprecated.

Description type. Possible values:
- `text` — text
- `html` — HTML

Defaults to `text` ||
|| **SECTION_PROPERTY**
[`array`](../../data-types.md) | Deprecated.

Binding of list properties to the section for the smart filter. An object where the key is the property identifier and the value is the binding settings. The binding is saved only if section properties are enabled in the information block ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":95,"SECTION_ID":169,"FIELDS":{"NAME":"Updated Marketing Documents","EXTERNAL_ID":"ext_marketing_docs_002","SORT":600,"ACTIVE":"Y"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.section.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":95,"SECTION_ID":169,"FIELDS":{"NAME":"Updated Marketing Documents","EXTERNAL_ID":"ext_marketing_docs_002","SORT":600,"ACTIVE":"Y"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.section.update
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
        method: 'lists.section.update',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ID: 95,
          SECTION_ID: 169,
          FIELDS: {
            NAME: 'Updated marketing documents',
            EXTERNAL_ID: 'ext_marketing_docs_002',
            SORT: 600,
            ACTIVE: 'Y',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Section updated successfully:', result)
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
      async function updateSection() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.section.update',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ID: 95,
              SECTION_ID: 169,
              FIELDS: {
                NAME: 'Updated marketing documents',
                EXTERNAL_ID: 'ext_marketing_docs_002',
                SORT: 600,
                ACTIVE: 'Y',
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
          console.info('Section updated successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateSection)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "NAME": "Updated marketing documents",
        "EXTERNAL_ID": "ext_marketing_docs_002",
        "SORT": 600,
        "ACTIVE": "Y",
    }

    try:
        bitrix_response = client.lists.section.update(
            iblock_type_id='lists',
            iblock_id=95,
            section_id=169,
            fields=fields,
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
                'lists.section.update',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ID' => 95,
                    'SECTION_ID' => 169,
                    'FIELDS' => [
                        'NAME' => 'Updated Marketing Documents',
                        'EXTERNAL_ID' => 'ext_marketing_docs_002',
                        'SORT' => 600,
                        'ACTIVE' => 'Y',
                    ]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating section: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'lists.section.update',
        {
            IBLOCK_TYPE_ID: 'lists',
            IBLOCK_ID: 95,
            SECTION_ID: 169,                       

            FIELDS: {
                NAME: 'Updated Marketing Documents',  
                EXTERNAL_ID: 'ext_marketing_docs_002',
                SORT: 600,
                ACTIVE: 'Y',
            }
        },
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'lists.section.update',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ID' => 95,
            'SECTION_ID' => 169,
            'FIELDS' => [
                'NAME' => 'Updated Marketing Documents',
                'EXTERNAL_ID' => 'ext_marketing_docs_002',
                'SORT' => 600,
                'ACTIVE' => 'Y',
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
    res, err := client.Core().Call(ctx, "lists.section.update", b24.Params{
    	"IBLOCK_TYPE_ID": "lists",
    	"IBLOCK_ID":      95,
    	"SECTION_ID":     169,
    	"FIELDS": b24.Params{
    		"NAME":        "Updated Marketing Documents",
    		"EXTERNAL_ID": "ext_marketing_docs_002",
    		"SORT":        600,
    		"ACTIVE":      "Y",
    	},
    })
    if err != nil {
    	return fmt.Errorf("lists.section.update: %w", err)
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
        "IBLOCK_TYPE_ID": "lists",
        "IBLOCK_ID": 95,
        "SECTION_ID": 169,
        "FIELDS": {
            "NAME": "Updated Marketing Documents",
            "EXTERNAL_ID": "ext_marketing_docs_002",
            "SORT": 600,
            "ACTIVE": "Y"
        }
    });
    let result: Value = client.call_json("lists.section.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1761555629,
        "finish": 1761555630.010893,
        "duration": 1.0108931064605713,
        "processing": 1,
        "date_start": "2025-10-27T12:00:29+02:00",
        "date_finish": "2025-10-27T12:00:30+02:00",
        "operating_reset_at": 1761556229,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../data-types.md) | Returns `true` if the section was successfully updated ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "ERROR_UPDATE_SECTION",
    "error_description": "Cannot move the section inside itself.<br>"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_ID" is missing | Neither `IBLOCK_ID` nor `IBLOCK_CODE` is passed ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "SECTION_CODE" is missing | Neither `SECTION_ID` nor `SECTION_CODE` is passed ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "NAME" is missing | The `NAME` field is not passed in `FIELDS` ||
|| `400` | `ERROR_SECTION_NOT_FOUND` | Section not found | A section with this `SECTION_ID` or `SECTION_CODE` is not found in the list ||
|| `400` | `0` | Incorrect information block type. | The type from `IBLOCK_TYPE_ID` is not passed, does not exist, or does not match the list type ||
|| `400` | `ACCESS_DENIED` | Insufficient permission to view and edit the list. | The user does not have permission to change the section or to add sections to the target section from `IBLOCK_SECTION_ID` ||
|| `400` | `ACCESS_DENIED` | Access denied | The target section from `IBLOCK_SECTION_ID` or `FIELDS.IBLOCK_SECTION_ID` is not found in the list, or is passed as a non-number or a negative number ||
|| `400` | `ACCESS_DENIED` | Access denied | `FIELDS.IBLOCK_ID` contains the identifier of another list ||
|| `400` | `ACCESS_DENIED` | Access denied | The user does not have permission to view lists of the group the list belongs to ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Universal lists or processes are not available on the Bitrix24 plan ||
|| `400` | `ERROR_UPDATE_SECTION` | Cannot move the section inside itself.<br> | The section is moved inside itself or its subsection ||
|| `400` | `ERROR_UPDATE_SECTION` | Section name is not specified.<br> | An empty string is passed in `FIELDS.NAME`. The method also returns other section field validation errors with this code, and the text ends with the HTML tag `<br>` ||
|| `400` | `0` | Internal error updating the list section. Try updating again. | A database error occurred while updating the section. Repeat the request ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning 

- [{#T}](./lists-section-add.md)
- [{#T}](./lists-section-get.md)
- [{#T}](./lists-section-delete.md)
