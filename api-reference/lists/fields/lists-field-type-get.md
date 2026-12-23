# Get Available Field Types for Universal List lists.field.type.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "Full access" permission for the required list

The method `lists.field.type.get` returns a list of available field types for the list.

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

In the on-premise version, you can also specify the ID of any existing custom information block type. `IBLOCK_ID` or `IBLOCK_CODE` must point to an information block of this type. Access to the operation is determined by the user's standard permissions for the information block, section, or element

The identifier can be obtained using the method [lists.get.iblock.type.id](../lists/lists-get-iblock-type-id.md) ||
|| **IBLOCK_ID*** 
[`integer`](../../data-types.md) | Identifier of the information block.

The identifier can be obtained using the method [lists.get](../lists/lists-get.md) ||
|| **IBLOCK_CODE*** 
[`string`](../../data-types.md) | Symbolic code of the information block.

The code can be obtained using the method [lists.get](../lists/lists-get.md)

{% note info "" %}

At least one of the parameters must be specified: `IBLOCK_ID` or `IBLOCK_CODE`

{% endnote %} ||
|| **FIELD_ID**
[`string`](../../data-types.md) | Field identifier. For a custom field, it appears as `PROPERTY_PropertyId`. For a system field, it is its symbolic code.

If you specify the identifier of a system field that already exists in the list, its type remains in the result, for example `ACTIVE_FROM`, even though such a field cannot be added again ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":"123"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.field.type.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":"123","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.field.type.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type FieldTypeGetResult = Record<string, string>

    try {
      const response = await $b24.actions.v2.call.make<FieldTypeGetResult>({
        method: 'lists.field.type.get',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ID: '123',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Available field types:', Object.keys(result).length, result)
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
      async function getFieldTypes() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.field.type.get',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ID: '123',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Available field types:', Object.keys(result).length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getFieldTypes)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.lists.field.type.get(
            iblock_type_id="lists",
            iblock_id=123,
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
                'lists.field.type.get',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ID' => '123'
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'lists.field.type.get', 
        {
            'IBLOCK_TYPE_ID': 'lists',
            'IBLOCK_ID': '123'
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
        'lists.field.type.get',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ID' => '123'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "lists.field.type.get", b24.Params{
    	"IBLOCK_TYPE_ID": "lists",
    	"IBLOCK_ID":      "123",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("lists.field.type.get: %w", err)
    }

    var item struct {
    	Sort           string `json:"SORT"`
    	ActiveFrom     string `json:"ACTIVE_FROM"`
    	ActiveTo       string `json:"ACTIVE_TO"`
    	PreviewPicture string `json:"PREVIEW_PICTURE"`
    	PreviewText    string `json:"PREVIEW_TEXT"`
    	DetailPicture  string `json:"DETAIL_PICTURE"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Sort, item.ActiveFrom)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"IBLOCK_TYPE_ID": "lists", "IBLOCK_ID": "123"});
    let result: Value = client.call_json("lists.field.type.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "SORT": "Sorting",
        "ACTIVE_FROM": "Start of activity",
        "ACTIVE_TO": "End of activity",
        "PREVIEW_PICTURE": "Preview image",
        "PREVIEW_TEXT": "Preview text",
        "DETAIL_PICTURE": "Detail image",
        "DETAIL_TEXT": "Detail text",
        "CREATED_BY": "Created by",
        "TIMESTAMP_X": "Modification date",
        "MODIFIED_BY": "Modified by",
        "S": "String",
        "N": "Number",
        "L": "List",
        "F": "File",
        "G": "Binding to sections",
        "E": "Binding to elements",
        "S:Date": "Date",
        "S:DateTime": "Date/Time",
        "S:HTML": "HTML/text",
        "E:EList": "Binding to elements as a list",
        "N:Sequence": "Counter",
        "S:ECrm": "Binding to CRM elements",
        "S:Money": "Money",
        "S:DiskFile": "File (Disk)",
        "S:employee": "Binding to employee"
    },
    "time": {
        "start": 1765379410,
        "finish": 1765379410.123019,
        "duration": 0.12301898002624512,
        "processing": 0,
        "date_start": "2025-12-10T16:10:10+01:00",
        "date_finish": "2025-12-10T16:10:10+01:00",
        "operating_reset_at": 1765380010,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Available field types in the format "type code: name". The type code is passed in `FIELDS.TYPE` of the [lists.field.add](./lists-field-add.md) method.

System fields that already exist in the list are not included in the result, except for the field from `FIELD_ID`. The `NAME` type is not returned: every list has the Name field ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error":"ERROR_REQUIRED_PARAMETERS_MISSING",
    "error_description":"Required parameter \"IBLOCK_TYPE_ID\" is missing"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_TYPE_ID" is missing | `IBLOCK_TYPE_ID` is not passed ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_CODE" is missing | Neither `IBLOCK_ID` nor `IBLOCK_CODE` is passed ||
|| `400` | `ERROR_IBLOCK_NOT_FOUND` | Iblock not found | A list with this `IBLOCK_ID` or `IBLOCK_CODE` is not found ||
|| `400` | `0` | Incorrect information block type. | The type from `IBLOCK_TYPE_ID` does not exist or does not match the list type ||
|| `400` | `ACCESS_DENIED` | Insufficient permission to view and edit the list. | The user does not have permission to change the list. The method requires the same permission as [lists.field.add](./lists-field-add.md) ||
|| `400` | `ACCESS_DENIED` | Lists are disabled for this workgroup. | The Lists tool is disabled in the group the list belongs to ||
|| `400` | `ACCESS_DENIED` | Access denied | The user does not have permission to view lists of the group the list belongs to ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Universal lists or processes are not available on the Bitrix24 plan ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning 

- [{#T}](./lists-field-add.md)
- [{#T}](./lists-field-update.md)
- [{#T}](./lists-field-get.md)
- [{#T}](./lists-field-delete.md)
