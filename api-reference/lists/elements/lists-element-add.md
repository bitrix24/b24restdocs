# Create a List Element lists.element.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "Add" or "Edit" access permission for the required list

The method `lists.element.add` creates a list element.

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
- `lists_socnet` — workgroup and project lists, requires the `SOCNET_GROUP_ID` parameter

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
|| **ELEMENT_CODE***
[`string`](../../data-types.md) | Symbolic code of the element. Must be unique within the list: if an element with this code already exists, the method returns the `ERROR_ELEMENT_ALREADY_EXISTS` error.

The code lets you retrieve, update, and delete the element without its identifier ||
|| **FIELDS***
[`object`](../../data-types.md) | Element field values in the format `{"field": "value"}` [(detailed description)](#parametr-fields) ||
|| **IBLOCK_SECTION_ID**
[`integer`](../../data-types.md) | Identifier of the section to which the element is added.

The default value is `0`, the element is created at the root of the list. The section can also be passed in `FIELDS.IBLOCK_SECTION_ID`, in which case the value from `FIELDS` takes precedence.

The identifier can be obtained using the [lists.section.get](../sections/lists-section-get.md) method ||
|| **SOCNET_GROUP_ID**
[`integer`](../../data-types.md) | Identifier of the workgroup or project. Required for the `lists_socnet` type, and the Lists tool must be enabled in the group. Do not pass the parameter for the `lists` and `bitrix_processes` types, otherwise the method returns an access error.

The identifier can be obtained using the [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md), [sonet_group.get](../../sonet-group/sonet-group-get.md), and [sonet_group.user.groups](../../sonet-group/sonet-group-user-groups.md) methods ||
|| **LIST_ELEMENT_URL**
[`string`](../../data-types.md) | Template of the element page address. It is retained for the entire list and used in links to elements, for example in workflows.

Supports replacements: `#list_id#`, `#section_id#`, `#element_id#`, `#group_id#` ||
|#

### FIELDS Parameter {#parametr-fields}

#|
|| **Name**
`type` | **Description** ||
|| **NAME***
[`string`](../../data-types.md) | Name of the element ||
|| **PREVIEW_PICTURE**
[`array`](../../data-types.md) | Preview image, if the field is added to the list. Pass an array of the file name and its contents in [base64](../../files/how-to-upload-files.md), for example `["image.png", "iVBORw0KGgo..."]`. The method does not accept a file ID and returns the `ERROR_ELEMENT_FIELD_VALUE` error ||
|| **DETAIL_PICTURE**
[`array`](../../data-types.md) | Detail image, if the field is added to the list. Passed the same way as `PREVIEW_PICTURE` ||
|| **IBLOCK_SECTION_ID**
[`integer`](../../data-types.md) | Section identifier. If passed, it replaces the method parameter of the same name ||
|| **PROPERTY_PropertyId**
[`string`](../../data-types.md) \| [`array`](../../data-types.md) | Custom property value, where `PropertyId` is the numeric property identifier, for example `PROPERTY_951`. The method does not accept the symbolic property code in the key.

For a multiple property, pass an array, even if there is only one value.

The value format depends on the property type:
- `S` String, `S:HTML` HTML/text — a string
- `N` Number — a number or a string with a number, a comma is allowed as the decimal separator
- `L` List — the identifier of the value option
- `S:Date` Date, `S:DateTime` Date/Time — a date in ISO 8601 format, for example `2024-12-31T23:59:59+01:00`, or `2024-12-31 23:59:59`
- `S:Money` Money — a string ```amount|currency```, for example ```1500.50|EUR```
- `S:map_yandex` Binding to a maps service — a string `latitude,longitude`, for example `52.520008,13.404954`
- `S:employee` Link to employee — the user identifier
- `E` Link to elements — the identifier of an element from another list
- `S:ECrm` Link to CRM elements — the object identifier or the identifier with a prefix, [details](./index.md#relations)
- `F` File — an array of the file name and its contents in [base64](../../files/how-to-upload-files.md), for example `["contract.pdf", "JVBERi0xLjQ..."]`. The method does not accept a file ID
- `S:DiskFile` File (Drive) — the Drive file identifier with the `n` prefix, for example `n4213`

The types and identifiers of list properties are returned by the [lists.field.get](../fields/lists-field-get.md) method ||
|#

{% note info "" %}

In addition to `NAME`, pass all fields marked as required in the list. If a required field is empty, the method returns the `ERROR_ELEMENT_FIELD_VALUE` error with the field name.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":47,"ELEMENT_CODE":"laptop_purchase","LIST_ELEMENT_URL":"#list_id#/element/#section_id#/#element_id#/","FIELDS":{"NAME":"Laptop purchase","PROPERTY_951":["15","27"],"PROPERTY_1003":"2024-12-31 23:59:59"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.element.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":47,"ELEMENT_CODE":"laptop_purchase","LIST_ELEMENT_URL":"#list_id#/element/#section_id#/#element_id#/","FIELDS":{"NAME":"Laptop purchase","PROPERTY_951":["15","27"],"PROPERTY_1003":"2024-12-31 23:59:59"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.element.add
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
        method: 'lists.element.add',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ID: 47,
          ELEMENT_CODE: 'laptop_purchase',
          LIST_ELEMENT_URL: '#list_id#/element/#section_id#/#element_id#/',
          FIELDS: {
            NAME: 'Laptop purchase',
            PROPERTY_951: ['15', '27'],
            PROPERTY_1003: '2024-12-31 23:59:59',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created element ID:', result)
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
      async function addListElement() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.element.add',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ID: 47,
              ELEMENT_CODE: 'laptop_purchase',
              LIST_ELEMENT_URL: '#list_id#/element/#section_id#/#element_id#/',
              FIELDS: {
                NAME: 'Laptop purchase',
                PROPERTY_951: ['15', '27'],
                PROPERTY_1003: '2024-12-31 23:59:59',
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
          console.info('Created element ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addListElement)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "NAME": "Laptop purchase",
        "PROPERTY_951": [
            "15",
            "27",
        ],
        "PROPERTY_1003": "2024-12-31 23:59:59",
    }

    try:
        bitrix_response = client.lists.element.add(
            iblock_type_id="lists",
            iblock_id=47,
            element_code="laptop_purchase",
            list_element_url="#list_id#/element/#section_id#/#element_id#/",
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
                'lists.element.add',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ID' => 47,
                    'ELEMENT_CODE' => 'laptop_purchase',
                    'LIST_ELEMENT_URL' => '#list_id#/element/#section_id#/#element_id#/',
                    'FIELDS' => [
                        'NAME' => 'Laptop purchase',
                        'PROPERTY_951' => ["15", "27"],
                        'PROPERTY_1003' => "2024-12-31 23:59:59"
                    ]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding element: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'lists.element.add',
        {
            IBLOCK_TYPE_ID: 'lists',
            IBLOCK_ID: 47,
            ELEMENT_CODE: 'laptop_purchase',
            LIST_ELEMENT_URL: '#list_id#/element/#section_id#/#element_id#/',
            FIELDS: {
                NAME: 'Laptop purchase',
                PROPERTY_951: ["15", "27"], // Link to employee property (multiple)
                PROPERTY_1003: "2024-12-31 23:59:59" // Custom property of type Date/Time
            }
        },
        function(res) {
            if (res.error()) {
                console.error(res.error());
            } else {
                console.log(res.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'lists.element.add',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ID' => 47,
            'ELEMENT_CODE' => 'laptop_purchase',
            'LIST_ELEMENT_URL' => '#list_id#/element/#section_id#/#element_id#/',
            'FIELDS' => [
                'NAME' => 'Laptop purchase',
                'PROPERTY_951' => ["15", "27"],
                'PROPERTY_1003' => "2024-12-31 23:59:59"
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
    res, err := client.Core().Call(ctx, "lists.element.add", b24.Params{
    	"IBLOCK_TYPE_ID":   "lists",
    	"IBLOCK_ID":        47,
    	"ELEMENT_CODE":     "laptop_purchase",
    	"LIST_ELEMENT_URL": "#list_id#/element/#section_id#/#element_id#/",
    	"FIELDS": b24.Params{
    		"NAME":          "Laptop purchase",
    		"PROPERTY_951":  []string{"15", "27"},
    		"PROPERTY_1003": "2024-12-31 23:59:59",
    	},
    })
    if err != nil {
    	return fmt.Errorf("lists.element.add: %w", err)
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
        "IBLOCK_ID": 47,
        "ELEMENT_CODE": "laptop_purchase",
        "LIST_ELEMENT_URL": "#list_id#/element/#section_id#/#element_id#/",
        "FIELDS": {
            "NAME": "Laptop purchase",
            "PROPERTY_951": ["15", "27"],
            "PROPERTY_1003": "2024-12-31 23:59:59"
        }
    });
    let result: Value = client.call_json("lists.element.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": 6999,
    "time": {
        "start": 1763654360,
        "finish": 1763654360.814629,
        "duration": 0.814629077911377,
        "processing": 0,
        "date_start": "2025-11-19T13:59:20+02:00",
        "date_finish": "2025-11-19T13:59:20+02:00",
        "operating_reset_at": 1763654960,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../../data-types.md) | Identifier of the created element ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "ERROR_ELEMENT_FIELD_VALUE",
    "error_description": "Writing file values by ID is not supported"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_TYPE_ID" is missing | The `IBLOCK_TYPE_ID` parameter is not passed ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_CODE" is missing | Neither `IBLOCK_ID` nor `IBLOCK_CODE` is passed ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "ELEMENT_CODE" is missing | The `ELEMENT_CODE` parameter is not passed ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "NAME" is missing | The `NAME` field is not passed in `FIELDS` ||
|| `400` | `ERROR_IBLOCK_NOT_FOUND` | Iblock not found | The list with the specified `IBLOCK_ID` or `IBLOCK_CODE` is not found ||
|| `400` | `0` | Incorrect information block type. | The type from `IBLOCK_TYPE_ID` does not exist or does not match the list type, or `SOCNET_GROUP_ID` is passed for a list whose type is not `lists_socnet` ||
|| `400` | `ACCESS_DENIED` | Insufficient permission to view and edit the list. | The user does not have permission to add elements to the list ||
|| `400` | `ACCESS_DENIED` | Access denied | The `IBLOCK_SECTION_ID` section is not found in the list or is not passed as a number ||
|| `400` | `ACCESS_DENIED` | Lists are disabled for this workgroup. | The Lists tool is disabled in the group from `SOCNET_GROUP_ID` ||
|| `400` | `ACCESS_DENIED` | Access denied | The user does not have permission to view the lists of the group from `SOCNET_GROUP_ID` or of the group the list belongs to ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Universal lists or processes are not available on the Bitrix24 plan ||
|| `400` | `ERROR_ELEMENT_PARAM_VALUE` | Value of the "ELEMENT_CODE" is not correct | An array or an object is passed in `ELEMENT_CODE` instead of a string ||
|| `400` | `ERROR_ELEMENT_ALREADY_EXISTS` | Element already exists | The list already contains an element with this `ELEMENT_CODE` ||
|| `400` | `ERROR_ELEMENT_FIELD_VALUE` | The field "Responsible" is required | A required list field is empty. The error text contains the field name ||
|| `400` | `ERROR_ELEMENT_FIELD_VALUE` | Value of the "Amount" field is not correct | A non-numeric value is passed to a Number property, or an unavailable object is passed to a Link to CRM elements property ||
|| `400` | `ERROR_ELEMENT_FIELD_VALUE` | Wrong format value of field `PROPERTY_1339`. | Several values are passed to a single String, Number, List, or Link to elements property, or the property value is passed as a nested array. The error text contains the property key ||
|| `400` | `ERROR_ELEMENT_FIELD_VALUE` | Writing file values by ID is not supported | A file ID was passed in `PREVIEW_PICTURE`, `DETAIL_PICTURE`, or a File property. Pass the file as an array of the name and the contents in base64 ||
|| `400` | `ERROR_ADD_ELEMENT` | Invalid "Bind to user" field format | The value failed validation on save, for example a value that is not a user identifier is passed to a Link to employee property. The error text contains the field type name and ends with the HTML tag `<br>` ||
|| `400` | `ERROR_ADD_ELEMENT` | Workflow constants need to be configured | The list has a workflow that starts automatically when an element is created, and its constants are not configured ||
|| `400` | `0` | Internal error adding list element. Try adding again. | Internal error while saving the element. Repeat the request ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./lists-element-update.md)
- [{#T}](./lists-element-get.md)
- [{#T}](./lists-element-delete.md)
- [{#T}](./lists-element-get-file-url.md)
- [{#T}](../fields/lists-field-get.md)
