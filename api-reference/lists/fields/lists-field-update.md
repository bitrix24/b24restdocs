# Update the Universal List Field lists.field.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "Full access" permission for the required list

The method `lists.field.update` updates a list field.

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
  
The identifier can be obtained using the [lists.get.iblock.type.id](../lists/lists-get-iblock-type-id.md) method. ||
|| **IBLOCK_ID***
[`integer`](../../data-types.md) | Identifier of the information block.

The identifier can be obtained using the [lists.get](../lists/lists-get.md) method. ||
|| **IBLOCK_CODE*** 
[`string`](../../data-types.md) | Symbolic code of the information block.

The code can be obtained using the [lists.get](../lists/lists-get.md) method.

{% note info "" %}

At least one of the parameters: `IBLOCK_ID` or `IBLOCK_CODE` must be specified.

{% endnote %} ||
|| **FIELDS***
[`array`](../../data-types.md) | Array of parameters.

[Detailed description](#parametr-fields) ||
|| **FIELD_ID***
[`string`](../../data-types.md) | Identifier of the field. For a custom field, it appears as `PROPERTY_PropertyId`. For a system field, it is its symbolic code.

The identifier can be obtained using the [lists.field.get](./lists-field-get.md) method. ||
|#

### Parameter FIELDS {#parametr-fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **NAME***
[`string`](../../data-types.md) | Field name ||
|| **TYPE***
[`string`](../../data-types.md) | Field type. The type cannot be changed; please provide the one that was specified when the field was created.

Custom fields:
- `S` — String
- `N` — Number
- `L` — List
- `F` — File
- `G` — Section binding
- `E` — Element binding
- `S:Date` — Date
- `S:DateTime` — Date/Time
- `S:HTML` — HTML/text
- `E:EList` — Element binding in list form
- `N:Sequence` — Counter
- `S:ECrm` — CRM element binding 
- `S:Money` — Money
- `S:DiskFile` — File (Disk)
- `S:employee` — Employee binding

System fields:
- `SORT` — Sorting
- `ACTIVE_FROM` — Start of activity
- `ACTIVE_TO` — End of activity
- `PREVIEW_PICTURE` — Preview image
- `PREVIEW_TEXT` — Preview text
- `DETAIL_PICTURE` — Detailed image
- `DETAIL_TEXT` — Detailed text
- `DATE_CREATE` — Creation date
- `CREATED_BY` — Created by
- `TIMESTAMP_X` — Modification date
- `MODIFIED_BY` — Modified by

Values in the fields Creation date, Modification date, Created by, and Modified by are filled automatically. ||
|| **IS_REQUIRED**
[`string`](../../data-types.md) | Field required flag. Possible values:
- `Y` — yes
- `N` — no

For a system field, if `IS_REQUIRED` is not passed, the field stops being required: the value is reset to `N` ||
|| **MULTIPLE**
[`string`](../../data-types.md) | Field multiplicity flag. Possible values:
- `Y` — yes
- `N` — no  

System fields cannot be multiple. ||
|| **SORT**
[`integer`](../../data-types.md) | Sorting.

If not passed, the field is moved to the beginning of the list of fields. To keep its position, pass the current `SORT` value from the [lists.field.get](./lists-field-get.md) method ||
|| **DEFAULT_VALUE** | Default value. If the `ADD_READ_ONLY_FIELD` setting is enabled in `SETTINGS`, this parameter becomes required.

For fields of the Date and Date/Time types, pass the date in the Bitrix24 format. If the date is incorrect, the method returns the `ERROR_SAVE_FIELD` error ||
|| **LIST**
[`array`](../../data-types.md) | Values for the List type field. An array in the format `{'ID': { 'VALUE': 'Value_1', 'SORT': 10, 'DEF': 'N' }}`, where `'ID'` — identifier, `VALUE` — displayed text, `SORT` — sorting order, `DEF` — default value indicator.

Values with the passed identifiers are updated, and values that are not passed remain unchanged. To delete a value, pass an empty `VALUE` for its identifier. Identifiers of values of another field are not processed.

The identifiers can be obtained using the [lists.field.get](./lists-field-get.md) method in the `DISPLAY_VALUES_FORM` object ||
|| **LIST_TEXT_VALUES**
[`string`](../../data-types.md) | An alternative way to specify values for the List type field. A string where values are separated by the newline character `\n`.

If you pass `LIST_TEXT_VALUES` without `LIST`, the lines are added as new values even if the field already has such a value, and duplicates appear in the field. To avoid duplicates, pass the current field values in `LIST`

{% note info "" %}

When updating a List type field, you can use either `LIST`, `LIST_TEXT_VALUES`, or both parameters together. In this case, the values from the string will be added to those already in the array.

{% endnote %} ||
|| **LIST_DEF**
[`array`](../../data-types.md) | Default values for the List type field. An array of identifiers from `LIST`.

Only identifiers that are present among the `LIST` keys are taken into account. If `LIST_DEF` is passed, the `DEF` flag from `LIST` is ignored: the system sets `DEF` = `N` for values that are not in `LIST_DEF` ||
|| **CODE**
[`string`](../../data-types.md) | Symbolic code of the field. If not passed, the current code is kept. Not used for system fields.

The code must be unique within the list ||
|| **SETTINGS**
[`array`](../../data-types.md) | Display and behavior settings.

Supported values:
- `SHOW_ADD_FORM` — show in the add form
- `SHOW_EDIT_FORM` — show in the edit form
- `ADD_READ_ONLY_FIELD` — read-only (add form)
- `EDIT_READ_ONLY_FIELD` — read-only (edit form)
- `SHOW_FIELD_PREVIEW` — show the field when generating a link to the list item
  
To enable a setting, use `Y`, to disable it — `N`.

`SETTINGS` is replaced entirely: pass all keys, otherwise the settings that are not passed will not be kept ||
|| **USER_TYPE_SETTINGS**
[`array`](../../data-types.md) | Settings of the CRM element binding field `S:ECrm` in the format `{'VISIBLE': 'N', 'LEAD': 'N', 'CONTACT': 'Y', 'COMPANY': 'N', 'DEAL': 'N', 'DYNAMIC_174': 'Y'}`, where `VISIBLE` — visibility in the CRM card, `LEAD` — lead, `CONTACT` — contact, `COMPANY` — company, `DEAL` — deal, `SMART_INVOICE` — invoice, `DYNAMIC_<entityTypeId>` — SPA with the specified type identifier. To allow linking to an object, pass `Y`. Keys that are not passed get the `N` value.

For fields of other types, settings are not applied via REST ||
|| **ROW_COUNT**
[`integer`](../../data-types.md) | Height of the field. ||
|| **COL_COUNT**
[`integer`](../../data-types.md) | Width of the field. ||
|| **LINK_IBLOCK_ID**
[`integer`](../../data-types.md) | Identifier of the related list. Required for types Binding to sections, Binding to elements, and Binding to elements in list form.

Specify a list of the same information block type as in `IBLOCK_TYPE_ID`. For the Binding to sections type, you cannot specify the current list. If the list does not fit, the method returns the `ERROR_SAVE_FIELD` error ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":"123","FIELD_ID":"PROPERTY_1151","FIELDS":{"NAME":"Task Status","SORT":"50","IS_REQUIRED":"N","MULTIPLE":"N","TYPE":"L","LIST":{"1669":{"VALUE":"Planning","SORT":10},"1671":{"VALUE":"In Progress","SORT":20},"1673":{"VALUE":"Testing","SORT":30},"1675":{"VALUE":"Completed","SORT":40},"1677":{"VALUE":"Deferred","SORT":50}},"LIST_TEXT_VALUES":"Archive","LIST_DEF":["1671"],"SETTINGS":{"SHOW_ADD_FORM":"Y","SHOW_EDIT_FORM":"Y","ADD_READ_ONLY_FIELD":"N","EDIT_READ_ONLY_FIELD":"Y","SHOW_FIELD_PREVIEW":"N"}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.field.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":"123","FIELD_ID":"PROPERTY_1151","FIELDS":{"NAME":"Task Status","SORT":"50","IS_REQUIRED":"N","MULTIPLE":"N","TYPE":"L","LIST":{"1669":{"VALUE":"Planning","SORT":10},"1671":{"VALUE":"In Progress","SORT":20},"1673":{"VALUE":"Testing","SORT":30},"1675":{"VALUE":"Completed","SORT":40},"1677":{"VALUE":"Deferred","SORT":50}},"LIST_TEXT_VALUES":"Archive","LIST_DEF":["1671"],"SETTINGS":{"SHOW_ADD_FORM":"Y","SHOW_EDIT_FORM":"Y","ADD_READ_ONLY_FIELD":"N","EDIT_READ_ONLY_FIELD":"Y","SHOW_FIELD_PREVIEW":"N"}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.field.update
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
        method: 'lists.field.update',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ID: '123',
          FIELD_ID: 'PROPERTY_1151',
          FIELDS: {
            NAME: 'Task status',
            SORT: '50',
            IS_REQUIRED: 'N',
            MULTIPLE: 'N',
            TYPE: 'L',
            LIST: {
              '1669': { VALUE: 'Planning', SORT: 10 },
              '1671': { VALUE: 'In progress', SORT: 20 },
              '1673': { VALUE: 'Testing', SORT: 30 },
              '1675': { VALUE: 'Done', SORT: 40 },
              '1677': { VALUE: 'On hold', SORT: 50 },
            },
            LIST_TEXT_VALUES: 'Archive',
            LIST_DEF: ['1671'],
            SETTINGS: {
              SHOW_ADD_FORM: 'Y',
              SHOW_EDIT_FORM: 'Y',
              ADD_READ_ONLY_FIELD: 'N',
              EDIT_READ_ONLY_FIELD: 'Y',
              SHOW_FIELD_PREVIEW: 'N',
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Field updated successfully:', result)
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
      async function updateListField() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.field.update',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ID: '123',
              FIELD_ID: 'PROPERTY_1151',
              FIELDS: {
                NAME: 'Task status',
                SORT: '50',
                IS_REQUIRED: 'N',
                MULTIPLE: 'N',
                TYPE: 'L',
                LIST: {
                  '1669': { VALUE: 'Planning', SORT: 10 },
                  '1671': { VALUE: 'In progress', SORT: 20 },
                  '1673': { VALUE: 'Testing', SORT: 30 },
                  '1675': { VALUE: 'Done', SORT: 40 },
                  '1677': { VALUE: 'On hold', SORT: 50 },
                },
                LIST_TEXT_VALUES: 'Archive',
                LIST_DEF: ['1671'],
                SETTINGS: {
                  SHOW_ADD_FORM: 'Y',
                  SHOW_EDIT_FORM: 'Y',
                  ADD_READ_ONLY_FIELD: 'N',
                  EDIT_READ_ONLY_FIELD: 'Y',
                  SHOW_FIELD_PREVIEW: 'N',
                },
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
          console.info('Field updated successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateListField)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "NAME": "Task status",
        "SORT": "50",
        "IS_REQUIRED": "N",
        "MULTIPLE": "N",
        "TYPE": "L",
        "LIST": {
            "1669": {
                "VALUE": "Planning",
                "SORT": 10,
            },
            "1671": {
                "VALUE": "In active work",
                "SORT": 20,
            },
            "1673": {
                "VALUE": "Testing",
                "SORT": 30,
            },
            "1675": {
                "VALUE": "Completed",
                "SORT": 40,
            },
            "1677": {
                "VALUE": "Postponed",
                "SORT": 50,
            },
        },
        "LIST_TEXT_VALUES": "Archive",
        "LIST_DEF": [
            "1671",
        ],
        "SETTINGS": {
            "SHOW_ADD_FORM": "Y",
            "SHOW_EDIT_FORM": "Y",
            "ADD_READ_ONLY_FIELD": "N",
            "EDIT_READ_ONLY_FIELD": "Y",
            "SHOW_FIELD_PREVIEW": "N",
        },
    }

    try:
        bitrix_response = client.lists.field.update(
            iblock_type_id="lists",
            iblock_id=123,
            field_id="PROPERTY_1151",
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
                'lists.field.update',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ID' => '123',
                    'FIELD_ID' => 'PROPERTY_1151',
                    'FIELDS' => [
                        'NAME' => 'Task Status',
                        'SORT' => '50',
                        'IS_REQUIRED' => 'N',
                        'MULTIPLE' => 'N',
                        'TYPE' => 'L',
                        'LIST' => [
                            '1669' => ['VALUE' => 'Planning', 'SORT' => 10],
                            '1671' => ['VALUE' => 'In Progress', 'SORT' => 20],
                            '1673' => ['VALUE' => 'Testing', 'SORT' => 30],
                            '1675' => ['VALUE' => 'Completed', 'SORT' => 40],
                            '1677' => ['VALUE' => 'Deferred', 'SORT' => 50]
                        ],
                        'LIST_TEXT_VALUES' => 'Archive',
                        'LIST_DEF' => ['1671'],
                        'SETTINGS' => [
                            'SHOW_ADD_FORM' => 'Y',
                            'SHOW_EDIT_FORM' => 'Y',
                            'ADD_READ_ONLY_FIELD' => 'N',
                            'EDIT_READ_ONLY_FIELD' => 'Y',
                            'SHOW_FIELD_PREVIEW' => 'N'
                        ]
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
        echo 'Error updating field: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'lists.field.update',
        {
            'IBLOCK_TYPE_ID': 'lists',
            'IBLOCK_ID': '123',
            'FIELD_ID': 'PROPERTY_1151',
            'FIELDS': {
                'NAME': 'Task Status',
                'SORT': '50',
                'IS_REQUIRED': 'N',
                'MULTIPLE': 'N',
                'TYPE': 'L', // The type cannot be changed; use the one that exists
                'LIST': {
                    '1669': { 'VALUE': 'Planning', 'SORT': 10 },
                    '1671': { 'VALUE': 'In Progress', 'SORT': 20 },
                    '1673': { 'VALUE': 'Testing', 'SORT': 30 },
                    '1675': { 'VALUE': 'Completed', 'SORT': 40 },
                    '1677': { 'VALUE': 'Deferred', 'SORT': 50 }
                },
                'LIST_TEXT_VALUES': 'Archive',
                'LIST_DEF': ['1671'],
                'SETTINGS': {
                    'SHOW_ADD_FORM': 'Y',
                    'SHOW_EDIT_FORM': 'Y',
                    'ADD_READ_ONLY_FIELD': 'N',
                    'EDIT_READ_ONLY_FIELD': 'Y',
                    'SHOW_FIELD_PREVIEW': 'N'
                }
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
        'lists.field.update',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ID' => '123',
            'FIELD_ID' => 'PROPERTY_1151',
            'FIELDS' => [
                'NAME' => 'Task Status',
                'SORT' => '50',
                'IS_REQUIRED' => 'N',
                'MULTIPLE' => 'N',
                'TYPE' => 'L',
                'LIST' => [
                    '1669' => ['VALUE' => 'Planning', 'SORT' => 10],
                    '1671' => ['VALUE' => 'In Progress', 'SORT' => 20],
                    '1673' => ['VALUE' => 'Testing', 'SORT' => 30],
                    '1675' => ['VALUE' => 'Completed', 'SORT' => 40],
                    '1677' => ['VALUE' => 'Deferred', 'SORT' => 50]
                ],
                'LIST_TEXT_VALUES' => 'Archive',
                'LIST_DEF' => ['1671'],
                'SETTINGS' => [
                    'SHOW_ADD_FORM' => 'Y',
                    'SHOW_EDIT_FORM' => 'Y',
                    'ADD_READ_ONLY_FIELD' => 'N',
                    'EDIT_READ_ONLY_FIELD' => 'Y',
                    'SHOW_FIELD_PREVIEW' => 'N'
                ]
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
    res, err := client.Core().Call(ctx, "lists.field.update", b24.Params{
    	"IBLOCK_TYPE_ID": "lists",
    	"IBLOCK_ID":      "123",
    	"FIELD_ID":       "PROPERTY_1151",
    	"FIELDS": b24.Params{
    		"NAME":        "Task Status",
    		"SORT":        "50",
    		"IS_REQUIRED": "N",
    		"MULTIPLE":    "N",
    		"TYPE":        "L",
    		"LIST": b24.Params{
    			"1669": b24.Params{
    				"VALUE": "Planning",
    				"SORT":  10,
    			},
    			"1671": b24.Params{
    				"VALUE": "In Progress",
    				"SORT":  20,
    			},
    			"1673": b24.Params{
    				"VALUE": "Testing",
    				"SORT":  30,
    			},
    			"1675": b24.Params{
    				"VALUE": "Completed",
    				"SORT":  40,
    			},
    			"1677": b24.Params{
    				"VALUE": "Deferred",
    				"SORT":  50,
    			},
    		},
    		"LIST_TEXT_VALUES": "Archive",
    		"LIST_DEF":         []string{"1671"},
    		"SETTINGS": b24.Params{
    			"SHOW_ADD_FORM":        "Y",
    			"SHOW_EDIT_FORM":       "Y",
    			"ADD_READ_ONLY_FIELD":  "N",
    			"EDIT_READ_ONLY_FIELD": "Y",
    			"SHOW_FIELD_PREVIEW":   "N",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("lists.field.update: %w", err)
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
        "IBLOCK_ID": "123",
        "FIELD_ID": "PROPERTY_1151",
        "FIELDS": {
            "NAME": "Task Status",
            "SORT": "50",
            "IS_REQUIRED": "N",
            "MULTIPLE": "N",
            "TYPE": "L",
            "LIST": {
                "1669": {"VALUE": "Planning", "SORT": 10},
                "1671": {"VALUE": "In Progress", "SORT": 20},
                "1673": {"VALUE": "Testing", "SORT": 30},
                "1675": {"VALUE": "Completed", "SORT": 40},
                "1677": {"VALUE": "Deferred", "SORT": 50}
            },
            "LIST_TEXT_VALUES": "Archive",
            "LIST_DEF": ["1671"],
            "SETTINGS": {
                "SHOW_ADD_FORM": "Y",
                "SHOW_EDIT_FORM": "Y",
                "ADD_READ_ONLY_FIELD": "N",
                "EDIT_READ_ONLY_FIELD": "Y",
                "SHOW_FIELD_PREVIEW": "N"
            }
        }
    });
    let result: Value = client.call_json("lists.field.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1765371241,
        "finish": 1765371241.084551,
        "duration": 0.08455109596252441,
        "processing": 0,
        "date_start": "2025-12-09T16:54:01+01:00",
        "date_finish": "2025-12-09T16:54:01+01:00",
        "operating_reset_at": 1765371841,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../data-types.md) | Returns `true` if the field was successfully updated. ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time. ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error":"ERROR_UPDATE_FIELD",
    "error_description":"Error updating the field."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_TYPE_ID" is missing | `IBLOCK_TYPE_ID` is not passed ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_CODE" is missing | Neither `IBLOCK_ID` nor `IBLOCK_CODE` is passed ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "FIELD_ID" is missing | `FIELD_ID` is not passed ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "NAME" is missing | The `NAME` field is not passed in `FIELDS` ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "TYPE" is missing | The `TYPE` field is not passed in `FIELDS` ||
|| `400` | `ERROR_IBLOCK_NOT_FOUND` | Iblock not found | A list with this `IBLOCK_ID` or `IBLOCK_CODE` is not found ||
|| `400` | `0` | Incorrect information block type. | The type from `IBLOCK_TYPE_ID` does not exist or does not match the list type ||
|| `400` | `ACCESS_DENIED` | Insufficient permission to view and edit the list. | The user does not have permission to change the list ||
|| `400` | `ACCESS_DENIED` | Lists are disabled for this workgroup. | The Lists tool is disabled in the group the list belongs to ||
|| `400` | `ACCESS_DENIED` | Access denied | The user does not have permission to view lists of the group the list belongs to ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Universal lists or processes are not available on the Bitrix24 plan ||
|| `400` | `ERROR_UPDATE_FIELD` | Field type can not be changed | `TYPE` does not match the field type. The field type cannot be changed ||
|| `400` | `ERROR_UPDATE_FIELD` | Error update the field | A field with this `FIELD_ID` is not found in the list, or the field could not be saved ||
|| `400` | `150` | A field with this code already exists | The list already has another field with this `CODE` ||
|| `400` | `ERROR_SAVE_FIELD` | The default value of the field "Deadline" is required | The `ADD_READ_ONLY_FIELD` setting is enabled but `DEFAULT_VALUE` is not passed, an incorrect date is passed in `DEFAULT_VALUE` of a Date or Date/Time field, `LINK_IBLOCK_ID` is not passed or points to a list of another type, or the current list is specified for the Binding to sections type. The error text contains the field name ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning 

- [{#T}](./lists-field-add.md)
- [{#T}](./lists-field-get.md)
- [{#T}](./lists-field-delete.md)
- [{#T}](./lists-field-type-get.md)
