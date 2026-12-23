# Create a section of the universal list lists.section.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "Edit" access permission for the required list

The method `lists.section.add` creates a list section.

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
|| **IBLOCK_SECTION_ID**
[`integer`](../../data-types.md) | Identifier of the parent section.

If the parameter is not provided, the section is created at the root of the list. The default value is `0`.

The parent section can also be passed in `FIELDS.IBLOCK_SECTION_ID`. If both parameters are passed, the value from `FIELDS` is used.

The section must exist in the same list. If the section does not exist or belongs to another list, the method returns the `ACCESS_DENIED` error.

The identifier can be obtained using the [lists.section.get](./lists-section-get.md) method ||
|| **SECTION_CODE***
[`string`](../../data-types.md) | Symbolic code of the section.

The code is not checked for uniqueness: you can create several sections with the same code in a list. If `CODE` is passed in `FIELDS`, the value from `FIELDS` is used ||
|| **FIELDS***
[`array`](../../data-types.md) | Array of fields.

[Detailed description](#parametr-fields) ||
|#

### Parameter FIELDS {#parametr-fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **NAME***
[`string`](../../data-types.md) | Name of the section ||
|| **CODE**
[`string`](../../data-types.md) | Symbolic code of the section. Overrides the value of the `SECTION_CODE` parameter ||
|| **IBLOCK_SECTION_ID**
[`integer`](../../data-types.md) | Identifier of the parent section. Overrides the value of the top-level `IBLOCK_SECTION_ID` parameter ||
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
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":95,"IBLOCK_SECTION_ID":0,"SECTION_CODE":"marketing_documents","FIELDS":{"NAME":"Marketing Department Documents","EXTERNAL_ID":"ext_marketing_docs_001","SORT":500,"ACTIVE":"Y"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.section.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":95,"IBLOCK_SECTION_ID":0,"SECTION_CODE":"marketing_documents","FIELDS":{"NAME":"Marketing Department Documents","EXTERNAL_ID":"ext_marketing_docs_001","SORT":500,"ACTIVE":"Y"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.section.add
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
        method: 'lists.section.add',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ID: 95,
          IBLOCK_SECTION_ID: 0,
          SECTION_CODE: 'marketing_documents',
          FIELDS: {
            NAME: 'Marketing department documents',
            EXTERNAL_ID: 'ext_marketing_docs_001',
            SORT: 500,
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
        console.info('Created section ID:', result)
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
      async function addListsSection() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.section.add',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ID: 95,
              IBLOCK_SECTION_ID: 0,
              SECTION_CODE: 'marketing_documents',
              FIELDS: {
                NAME: 'Marketing department documents',
                EXTERNAL_ID: 'ext_marketing_docs_001',
                SORT: 500,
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
          console.info('Created section ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addListsSection)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "NAME": "Marketing department documents",
        "EXTERNAL_ID": "ext_marketing_docs_001",
        "SORT": 500,
        "ACTIVE": "Y",
    }

    try:
        bitrix_response = client.lists.section.add(
            iblock_type_id='lists',
            iblock_id=95,
            iblock_section_id=0,
            section_code='marketing_documents',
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
                'lists.section.add',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ID' => 95,
                    'IBLOCK_SECTION_ID' => 0,
                    'SECTION_CODE' => 'marketing_documents',
                    'FIELDS' => [
                        'NAME' => 'Marketing Department Documents',
                        'EXTERNAL_ID' => 'ext_marketing_docs_001',
                        'SORT' => 500,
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
        echo 'Error adding section: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'lists.section.add',
        {
            IBLOCK_TYPE_ID: 'lists', 
            IBLOCK_ID: 95,                              
            IBLOCK_SECTION_ID: 0,
            SECTION_CODE: 'marketing_documents',  

            FIELDS: {
                NAME: 'Marketing Department Documents',                     
                EXTERNAL_ID: 'ext_marketing_docs_001', 
                SORT: 500,                         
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
        'lists.section.add',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ID' => 95,
            'IBLOCK_SECTION_ID' => 0,
            'SECTION_CODE' => 'marketing_documents',
            'FIELDS' => [
                'NAME' => 'Marketing Department Documents',
                'EXTERNAL_ID' => 'ext_marketing_docs_001',
                'SORT' => 500,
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
    res, err := client.Core().Call(ctx, "lists.section.add", b24.Params{
    	"IBLOCK_TYPE_ID":    "lists",
    	"IBLOCK_ID":         95,
    	"IBLOCK_SECTION_ID": 0,
    	"SECTION_CODE":      "marketing_documents",
    	"FIELDS": b24.Params{
    		"NAME":        "Marketing Department Documents",
    		"EXTERNAL_ID": "ext_marketing_docs_001",
    		"SORT":        500,
    		"ACTIVE":      "Y",
    	},
    })
    if err != nil {
    	return fmt.Errorf("lists.section.add: %w", err)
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
        "IBLOCK_TYPE_ID": "lists",
        "IBLOCK_ID": 95,
        "IBLOCK_SECTION_ID": 0,
        "SECTION_CODE": "marketing_documents",
        "FIELDS": {
            "NAME": "Marketing Department Documents",
            "EXTERNAL_ID": "ext_marketing_docs_001",
            "SORT": 500,
            "ACTIVE": "Y"
        }
    });
    let result: Value = client.call_json("lists.section.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": 169,
    "time": {
        "start": 1761554216,
        "finish": 1761554216.280577,
        "duration": 0.2805769443511963,
        "processing": 0,
        "date_start": "2025-10-27T11:36:56+02:00",
        "date_finish": "2025-10-27T11:36:56+02:00",
        "operating_reset_at": 1761554816,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../../data-types.md) | Identifier of the created section ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "ERROR_REQUIRED_PARAMETERS_MISSING",
    "error_description": "Required parameter \"NAME\" is missing"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_ID" is missing | Neither `IBLOCK_ID` nor `IBLOCK_CODE` is passed ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "SECTION_CODE" is missing | `SECTION_CODE` is not passed ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "NAME" is missing | The `NAME` field is not passed in `FIELDS` ||
|| `400` | `0` | Incorrect information block type. | The type from `IBLOCK_TYPE_ID` is not passed, does not exist, or does not match the list type, or there is no list with this `IBLOCK_ID` ||
|| `400` | `ACCESS_DENIED` | Insufficient permission to view and edit the list. | The user does not have permission to add sections to the list or to the parent section ||
|| `400` | `ACCESS_DENIED` | Access denied | The parent section from `IBLOCK_SECTION_ID` or `FIELDS.IBLOCK_SECTION_ID` is not found in the list, or is passed as a non-number or a negative number ||
|| `400` | `ACCESS_DENIED` | Access denied | `FIELDS.IBLOCK_ID` contains the identifier of another list ||
|| `400` | `ACCESS_DENIED` | Access denied | The user does not have permission to view lists of the group the list belongs to ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Universal lists or processes are not available on the Bitrix24 plan ||
|| `400` | `ERROR_ADD_SECTION` | Section name is not specified.<br> | An empty string is passed in `FIELDS.NAME`. The method also returns other section field validation errors with this code, and the text ends with the HTML tag `<br>` ||
|| `400` | `0` | Internal error adding list section. Try adding again. | A database error occurred while creating the section. Repeat the request ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning 

- [{#T}](./lists-section-update.md)
- [{#T}](./lists-section-get.md)
- [{#T}](./lists-section-delete.md)
