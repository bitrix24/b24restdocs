# Get Field Parameters or List of Fields lists.field.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "Read" access permission for the required list

The method `lists.field.get` returns data about a field or a list of fields.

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
[`string`](../../data-types.md) | Identifier of the field. For a custom field, it appears as `PROPERTY_PropertyId`. For a system field, it is its symbolic code.

If not specified, all fields of the list are returned ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":"123","FIELD_ID":"PROPERTY_1151"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.field.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":"123","FIELD_ID":"PROPERTY_1151","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.field.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type FieldsGetResult = Record<string, FieldItem>

    type FieldItem = {
      FIELD_ID: string
      SORT: number
      NAME: string
      IS_REQUIRED: string
      MULTIPLE: string
      DEFAULT_VALUE: string
      TYPE: string
      PROPERTY_TYPE: string
      PROPERTY_USER_TYPE: boolean | null
      CODE: string
      ID: string
      LINK_IBLOCK_ID: string | null
      ROW_COUNT: string
      COL_COUNT: string
      USER_TYPE_SETTINGS: unknown | null
      SETTINGS: Record<string, string>
      DISPLAY_VALUES_FORM: Record<string, string>
    }

    try {
      const response = await $b24.actions.v2.call.make<FieldsGetResult>({
        method: 'lists.field.get',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ID: '123',
          FIELD_ID: 'PROPERTY_1151',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(Object.keys(result).map(key => `${key}: ${result[key].NAME}`))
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
      async function fetchFieldData() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.field.get',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ID: '123',
              FIELD_ID: 'PROPERTY_1151',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(Object.keys(result).map(key => `${key}: ${result[key].NAME}`))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchFieldData)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.lists.field.get(
            iblock_type_id="lists",
            iblock_id=123,
            field_id="PROPERTY_1151",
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
                'lists.field.get',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ID' => '123',
                    'FIELD_ID' => 'PROPERTY_1151'
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching field: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'lists.field.get',
        {
            'IBLOCK_TYPE_ID': 'lists', 
            'IBLOCK_ID': '123',        
            'FIELD_ID': 'PROPERTY_1151'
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
        'lists.field.get',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ID' => '123',
            'FIELD_ID' => 'PROPERTY_1151'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "lists.field.get", b24.Params{
    	"IBLOCK_TYPE_ID": "lists",
    	"IBLOCK_ID":      "123",
    	"FIELD_ID":       "PROPERTY_1151",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("lists.field.get: %w", err)
    }

    // The method wraps the response in an object with the "L" key.
    raw, ok := b24.Unwrap(res.Result, "L")
    if !ok {
    	return fmt.Errorf("no L key in the response")
    }

    var item struct {
    	FieldID      string `json:"FIELD_ID"`
    	Sort         int    `json:"SORT"`
    	Name         string `json:"NAME"`
    	IsRequired   string `json:"IS_REQUIRED"`
    	Multiple     string `json:"MULTIPLE"`
    	DefaultValue string `json:"DEFAULT_VALUE"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.FieldID, item.Sort)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "IBLOCK_TYPE_ID": "lists",
        "IBLOCK_ID": "123",
        "FIELD_ID": "PROPERTY_1151"
    });
    let result: Value = client.call_json("lists.field.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "L": {
            "FIELD_ID": "PROPERTY_1151",
            "SORT": 50,
            "NAME": "Task Status",
            "IS_REQUIRED": "N",
            "MULTIPLE": "N",
            "DEFAULT_VALUE": "1671",
            "TYPE": "L",
            "PROPERTY_TYPE": "L",
            "PROPERTY_USER_TYPE": false,
            "CODE": "PROJECT",
            "ID": "1151",
            "LINK_IBLOCK_ID": null,
            "ROW_COUNT": "1",
            "COL_COUNT": "30",
            "USER_TYPE_SETTINGS": null,
            "SETTINGS": {
                "SHOW_ADD_FORM": "Y",
                "SHOW_EDIT_FORM": "Y",
                "ADD_READ_ONLY_FIELD": "N",
                "EDIT_READ_ONLY_FIELD": "Y",
                "SHOW_FIELD_PREVIEW": "N"
            },
            "DISPLAY_VALUES_FORM": {
                "1669": "Planning",
                "1671": "In Active Work",
                "1673": "Testing",
                "1675": "Completed",
                "1677": "Deferred",
                "1679": "Archive"
            }
        }
    },
    "time": {
        "start": 1765375929,
        "finish": 1765375929.696936,
        "duration": 0.6969358921051025,
        "processing": 0,
        "date_start": "2025-12-10T12:12:09+01:00",
        "date_finish": "2025-12-10T12:12:09+01:00",
        "operating_reset_at": 1765376529,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Data of the field or fields of the list.

If `FIELD_ID` is passed, the object key is the field type, for example `L`. If `FIELD_ID` is not passed, the keys are field identifiers, for example `NAME`, `PROPERTY_1151`.

The value of each key is a field object:
- `FIELD_ID` — field identifier
- `SORT` — sorting
- `NAME` — name
- `IS_REQUIRED` — required flag, `Y` or `N`
- `MULTIPLE` — multiplicity flag, `Y` or `N`. Always `N` for system fields
- `DEFAULT_VALUE` — default value. For a List field, the identifier of the default value
- `TYPE` — field type, as in the [lists.field.type.get](./lists-field-type-get.md) method
- `PROPERTY_TYPE`, `PROPERTY_USER_TYPE` — base and custom property type. `false` for system fields
- `SETTINGS` — display settings
- `CODE`, `ID`, `LINK_IBLOCK_ID`, `ROW_COUNT`, `COL_COUNT`, `USER_TYPE_SETTINGS` — symbolic code, property identifier, related list, height, width, and custom type settings. Returned only for custom fields
- `DISPLAY_VALUES_FORM` — object "identifier: name" with value options. Returned for fields of the List, Section binding, Element binding, and Element binding as a list types

For a Counter field, `USER_TYPE_SETTINGS.VALUE` returns the next counter value.

If a field with the specified `FIELD_ID` is not found, the method returns an empty array `[]` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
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
|| `400` | `ACCESS_DENIED` | Insufficient permission to view and edit the list. | The user does not have permission to read the list ||
|| `400` | `ACCESS_DENIED` | Lists are disabled for this workgroup. | The Lists tool is disabled in the group the list belongs to ||
|| `400` | `ACCESS_DENIED` | Access denied | The user does not have permission to view lists of the group the list belongs to ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Universal lists or processes are not available on the Bitrix24 plan ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning 

- [{#T}](./lists-field-add.md)
- [{#T}](./lists-field-update.md)
- [{#T}](./lists-field-delete.md)
- [{#T}](./lists-field-type-get.md)
