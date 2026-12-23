# Update List Element lists.element.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "Edit" permission for the required list

The method `lists.element.update` updates a list element.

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

The identifier can be obtained using the [lists.get](../lists/lists-get.md) method. ||
|| **IBLOCK_CODE***
[`string`](../../data-types.md) | Symbolic code of the information block.

The code can be obtained using the [lists.get](../lists/lists-get.md) method.

{% note info "" %}

At least one of the parameters must be specified: `IBLOCK_ID` or `IBLOCK_CODE`.

{% endnote %} ||
|| **ELEMENT_ID***
[`integer`](../../data-types.md) | Identifier of the element.

The identifier can be obtained using the [lists.element.get](./lists-element-get.md) method. ||
|| **ELEMENT_CODE***
[`string`](../../data-types.md) | Symbolic code of the element.

If both `ELEMENT_ID` and `ELEMENT_CODE` are passed, the element is searched for by both values. If the code does not match the current one, the method returns the `ERROR_ELEMENT_NOT_FOUND` error, so you cannot assign a new code to an element with this method.

If the element has a code, pass it in every call: when searching only by `ELEMENT_ID`, the method saves the element with an empty code.

The code can be obtained using the [lists.element.get](./lists-element-get.md) method.

{% note info "" %}

At least one of the parameters must be specified: `ELEMENT_ID` or `ELEMENT_CODE`.

{% endnote %} ||
|| **FIELDS***
[`object`](../../data-types.md) | Element field values in the format `{"field": "value"}` [(detailed description)](#parametr-fields) ||
|| **SOCNET_GROUP_ID**
[`integer`](../../data-types.md) | Identifier of the workgroup or project. Required for the `lists_socnet` type, and the Lists tool must be enabled in the group. Do not pass the parameter for the `lists` and `bitrix_processes` types, otherwise the method returns an access error.

The identifier can be obtained using the [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md), [sonet_group.get](../../sonet-group/sonet-group-get.md), and [sonet_group.user.groups](../../sonet-group/sonet-group-user-groups.md) methods ||
|#

### FIELDS Parameter {#parametr-fields}

#|
|| **Name**
`type` | **Description** ||
|| **NAME***
[`string`](../../data-types.md) | Name of the element ||
|| **PREVIEW_PICTURE**
[`array`](../../data-types.md) \| [`integer`](../../data-types.md) | Preview image, if the field is added to the list. Pass an array of the file name and its contents in [base64](../../files/how-to-upload-files.md), for example `["image.png", "iVBORw0KGgo..."]`.

If the field is not passed, the current image is retained. You can pass a file ID only if it matches the current field value — the image then stays unchanged. Any other ID causes the `ERROR_ELEMENT_FIELD_VALUE` error ||
|| **DETAIL_PICTURE**
[`array`](../../data-types.md) \| [`integer`](../../data-types.md) | Detail image, if the field is added to the list. Passed the same way as `PREVIEW_PICTURE` ||
|| **PREVIEW_PICTURE_DEL**
[`string`](../../data-types.md) | Deletes the preview image. Pass `Y` ||
|| **DETAIL_PICTURE_DEL**
[`string`](../../data-types.md) | Deletes the detail image. Pass `Y` ||
|| **IBLOCK_SECTION_ID**
[`integer`](../../data-types.md) | Identifier of the section to move the element to. `0` moves it to the root of the list.

If the field is not passed, the element stays in its current section.

The identifier can be obtained using the [lists.section.get](../sections/lists-section-get.md) method ||
|| **PROPERTY_PropertyId**
[`string`](../../data-types.md) \| [`array`](../../data-types.md) \| [`object`](../../data-types.md) | Custom property value, where `PropertyId` is the numeric property identifier, for example `PROPERTY_951`.

For a multiple property, pass an array, even if there is only one value. To replace a specific value of a multiple property, pass an object: the key is the value identifier from the [lists.element.get](./lists-element-get.md#property) response, and the value is the new value, for example `{"3743": "15"}`. Values that are not in the object are deleted.

Value formats for each property type are described in the [lists.element.add](./lists-element-add.md#parametr-fields) method.

A File property retains its current files even if it is not passed. Pass new files as an array of the name and the contents in base64. Deletion is described in the article [How to Update and Delete Files](../../files/how-to-update-files.md#lists-element-update) ||
|#

{% note warning "" %}

The method completely overwrites the element. Values of fields and properties not passed in `FIELDS` are cleared. The exceptions are the element section, the `PREVIEW_PICTURE` and `DETAIL_PICTURE` images, and File properties. File (Drive) properties are cleared like all others. To change a single field, retrieve the current values using the [lists.element.get](./lists-element-get.md) method and pass them together with the new value.

{% endnote %}

{% note info "" %}

In addition to `NAME`, pass all fields marked as required in the list. The types and identifiers of properties are returned by the [lists.field.get](../fields/lists-field-get.md) method.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":47,"ELEMENT_CODE":"laptop_purchase","FIELDS":{"NAME":"Laptop purchase for the sales department","PROPERTY_951":["15"],"PROPERTY_1003":"2024-12-31 23:59:59"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.element.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":47,"ELEMENT_CODE":"laptop_purchase","FIELDS":{"NAME":"Laptop purchase for the sales department","PROPERTY_951":["15"],"PROPERTY_1003":"2024-12-31 23:59:59"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.element.update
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
        method: 'lists.element.update',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ID: 47,
          ELEMENT_CODE: 'laptop_purchase',
          FIELDS: {
            NAME: 'Laptop purchase for the sales department',
            PROPERTY_951: ['15'],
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
        console.info('Element updated successfully:', result)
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
      async function updateElement() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.element.update',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ID: 47,
              ELEMENT_CODE: 'laptop_purchase',
              FIELDS: {
                NAME: 'Laptop purchase for the sales department',
                PROPERTY_951: ['15'],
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
          console.info('Element updated successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateElement)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "NAME": "Laptop purchase for the sales department",
        "PROPERTY_951": [
            "15",
        ],
        "PROPERTY_1003": "2024-12-31 23:59:59",
    }

    try:
        bitrix_response = client.lists.element.update(
            iblock_type_id="lists",
            iblock_id=47,
            element_code="laptop_purchase",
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
                'lists.element.update',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ID' => 47,
                    'ELEMENT_CODE' => 'laptop_purchase',
                    'FIELDS' => [
                        'NAME' => 'Laptop purchase for the sales department',
                        'PROPERTY_951' => ["15"],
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
        echo 'Error updating element: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'lists.element.update',
        {
            IBLOCK_TYPE_ID: 'lists',
            IBLOCK_ID: 47,
            ELEMENT_CODE: 'laptop_purchase',
            FIELDS: {
                NAME: 'Laptop purchase for the sales department',
                PROPERTY_951: ["15"],
                PROPERTY_1003: "2024-12-31 23:59:59"
            }
        },
        function(res) {
            if (res.error()) {
                console.error('Update error:', res.error());
            } else {
                console.log('Element successfully updated:', res.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'lists.element.update',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ID' => 47,
            'ELEMENT_CODE' => 'laptop_purchase',
            'FIELDS' => [
                'NAME' => 'Laptop purchase for the sales department',
                'PROPERTY_951' => ["15"],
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
    res, err := client.Core().Call(ctx, "lists.element.update", b24.Params{
    	"IBLOCK_TYPE_ID": "lists",
    	"IBLOCK_ID":      47,
    	"ELEMENT_CODE":   "laptop_purchase",
    	"FIELDS": b24.Params{
    		"NAME":          "Laptop purchase for the sales department",
    		"PROPERTY_951":  []string{"15"},
    		"PROPERTY_1003": "2024-12-31 23:59:59",
    	},
    })
    if err != nil {
    	return fmt.Errorf("lists.element.update: %w", err)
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
        "IBLOCK_ID": 47,
        "ELEMENT_CODE": "laptop_purchase",
        "FIELDS": {
            "NAME": "Laptop purchase for the sales department",
            "PROPERTY_951": ["15"],
            "PROPERTY_1003": "2024-12-31 23:59:59"
        }
    });
    let result: Value = client.call_json("lists.element.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1763658078,
        "finish": 1763658078.767221,
        "duration": 0.7672209739685059,
        "processing": 0,
        "date_start": "2025-11-19T15:01:18+01:00",
        "date_finish": "2025-11-19T15:01:18+01:00",
        "operating_reset_at": 1763658678,
        "operating": 0.1465599536895752
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../data-types.md) | Returns `true` if the element was successfully updated. ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time. ||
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
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "ELEMENT_ID" is missing | Neither `ELEMENT_ID` nor `ELEMENT_CODE` is passed ||
|| `400` | `ERROR_IBLOCK_NOT_FOUND` | Iblock not found | The list with the specified `IBLOCK_ID` or `IBLOCK_CODE` is not found ||
|| `400` | `0` | Incorrect information block type. | The type from `IBLOCK_TYPE_ID` does not exist or does not match the list type, or `SOCNET_GROUP_ID` is passed for a list whose type is not `lists_socnet` ||
|| `400` | `ACCESS_DENIED` | Insufficient permission to view and edit the list. | The user does not have permission to edit the element ||
|| `400` | `ACCESS_DENIED` | Access denied | The `FIELDS.IBLOCK_SECTION_ID` section is not found in the list, is not passed as a number, or the user does not have permission to add elements to this section ||
|| `400` | `ACCESS_DENIED` | Lists are disabled for this workgroup. | The Lists tool is disabled in the group from `SOCNET_GROUP_ID` ||
|| `400` | `ACCESS_DENIED` | Access denied | The user does not have permission to view the lists of the group from `SOCNET_GROUP_ID` or of the group the list belongs to ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Universal lists or processes are not available on the Bitrix24 plan ||
|| `400` | `ERROR_ELEMENT_PARAM_VALUE` | Value of the "ELEMENT_CODE" is not correct | An array or an object is passed in `ELEMENT_CODE` instead of a string ||
|| `400` | `ERROR_ELEMENT_NOT_FOUND` | Element not found | The element with the specified `ELEMENT_ID` or `ELEMENT_CODE` is not found. If both parameters are passed, they point to different elements or the element code differs from `ELEMENT_CODE` ||
|| `400` | `ERROR_ELEMENT_FIELD_VALUE` | The field "Name" is required | The `NAME` field or another required list field is not passed. The error text contains the field name ||
|| `400` | `ERROR_ELEMENT_FIELD_VALUE` | Value of the "Amount" field is not correct | A non-numeric value is passed to a Number property, or an unavailable object is passed to a Link to CRM elements property ||
|| `400` | `ERROR_ELEMENT_FIELD_VALUE` | Wrong format value of field `PROPERTY_1339`. | Several values are passed to a single String, Number, List, or Link to elements property, or the property value is passed as a nested array. The error text contains the property key ||
|| `400` | `ERROR_ELEMENT_FIELD_VALUE` | Writing file values by ID is not supported | A file ID that does not match the current field value was passed in `PREVIEW_PICTURE`, `DETAIL_PICTURE`, or a File property. Pass the file as an array of the name and the contents in base64 ||
|| `400` | `ERROR_UPDATE_ELEMENT` | Invalid "Bind to user" field format | The value failed validation on save, for example a value that is not a user identifier is passed to a Link to employee property. The error text contains the field type name and ends with the HTML tag `<br>` ||
|| `400` | `ERROR_ADD_ELEMENT` | Workflow constants need to be configured | The list has a workflow that starts automatically when an element is updated, and its constants are not configured ||
|| `400` | `0` | You do not have enough permissions to edit this record in its current bizproc state | The current workflow status does not allow the user to edit the element. The changes are not saved ||
|| `400` | `0` | Internal error updating list element. Try updating again. | Internal error while saving the element. Repeat the request ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./lists-element-add.md)
- [{#T}](./lists-element-get.md)
- [{#T}](./lists-element-delete.md)
- [{#T}](./lists-element-get-file-url.md)
