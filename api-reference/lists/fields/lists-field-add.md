# Create a Field for Universal List lists.field.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "Full access" permission for the required list

The method `lists.field.add` creates a list field.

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

At least one of the parameters: `IBLOCK_ID` or `IBLOCK_CODE` must be specified.

{% endnote %} ||
|| **FIELDS***
[`array`](../../data-types.md) | Array of parameters.

[Detailed description](#parametr-fields) ||
|#

{% note info "" %}

You can find the available field types for the universal list using the method [lists.field.type.get](./lists-field-type-get.md)

{% endnote %}

### Parameter FIELDS {#parametr-fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **NAME***
[`string`](../../data-types.md) | Field name ||
|| **TYPE***
[`string`](../../data-types.md) | Field type. Once created, the field type cannot be changed.

Custom fields:
- `S` — String
- `N` — Number
- `L` — List
- `F` — File
- `G` — Section binding
- `E` — Element binding
- `S:Date` — Date
- `S:DateTime` — Date/Time
- `S:HTML` — HTML/Text
- `E:EList` — Element binding as a list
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
  
Values in the fields Creation date, Modification date, Created by, and Modified by are filled automatically.

{% note info "" %}

System fields are not added to the new list by default. To display them in the list interface, they must also be explicitly created.

{% endnote %}
||
|| **IS_REQUIRED**
[`string`](../../data-types.md) | Field required flag. Possible values:
- `Y` — yes
- `N` — no
  
Default — `N` ||
|| **MULTIPLE**
[`string`](../../data-types.md) | Field multiplicity flag. Possible values:
- `Y` — yes
- `N` — no  

Default — `N`.

System fields cannot be multiple ||
|| **SORT**
[`integer`](../../data-types.md) | Sorting.

If not passed, the field is placed first in the list of fields, and the positions of all fields are recalculated in steps of 10 ||
|| **DEFAULT_VALUE** | Default value. If the `ADD_READ_ONLY_FIELD` setting is enabled in `SETTINGS`, this parameter becomes required.

For fields of the Date and Date/Time types, pass the date in the Bitrix24 format. If the date is incorrect, the method returns the `ERROR_SAVE_FIELD` error ||
|| **LIST**
[`array`](../../data-types.md) | Values for the List type field. An array in the format `{'ID': { 'VALUE': 'Value_1', 'SORT': 10, 'DEF': 'N' }}`, where `'ID'` — temporary identifier, `VALUE` — displayed text, `SORT` — sorting order, `DEF` — default value indicator.

Pass temporary identifiers as strings, for example `n0`, `n1`. If you pass small numeric keys, for example `1`, `2`, `3`, some of the values will not be saved.

After creating the field, the system will replace temporary identifiers with permanent ones ||
|| **LIST_TEXT_VALUES**
[`string`](../../data-types.md) | An alternative way to specify values for the List type field. A string where values are separated by the newline character `\n`

{% note info "" %}

When creating a List type field, you can use either `LIST`, `LIST_TEXT_VALUES`, or both parameters together. In this case, the values from the string will be added to those already present in the array.

{% endnote %} ||
|| **LIST_DEF**
[`array`](../../data-types.md) | Default values for the List type field. An array of temporary identifiers from `LIST`, for example `["10"]`.

Only identifiers that are positive integers and are present among the `LIST` keys are taken into account. If `LIST_DEF` is passed, the `DEF` flag from `LIST` is ignored: the system sets `DEF` = `N` for values that are not in `LIST_DEF`. If the `LIST` keys are strings, for example `n0`, set the default value with `DEF` in `LIST` ||
|| **CODE**
[`string`](../../data-types.md) | Symbolic code of the field. Required for custom fields: without it, the method returns the `Please fill the code fields` error, but the field is still created. Before calling the method again, check the list fields with the [lists.field.get](./lists-field-get.md) method. Not used for system fields.

The code must be unique within the list, can contain only Latin letters, digits, and the underscore, and cannot start with a digit ||
|| **SETTINGS**
[`array`](../../data-types.md) | Display and behavior settings.

Supported values:
- `SHOW_ADD_FORM` — show in the add form
- `SHOW_EDIT_FORM` — show in the edit form
- `ADD_READ_ONLY_FIELD` — read-only (add form)
- `EDIT_READ_ONLY_FIELD` — read-only (edit form)
- `SHOW_FIELD_PREVIEW` — show field when generating a link to the list item
  
To enable a setting, use `Y`, to disable — `N`.

Default: `SHOW_ADD_FORM` — `Y`, `SHOW_EDIT_FORM` — `Y`, `ADD_READ_ONLY_FIELD` — `N`, `EDIT_READ_ONLY_FIELD` — `N`, `SHOW_FIELD_PREVIEW` — `N` ||
|| **USER_TYPE_SETTINGS**
[`array`](../../data-types.md) | Settings of the CRM element binding field `S:ECrm` in the format `{'VISIBLE': 'N', 'LEAD': 'N', 'CONTACT': 'Y', 'COMPANY': 'N', 'DEAL': 'N', 'DYNAMIC_174': 'Y'}`, where `VISIBLE` — visibility in the CRM card, `LEAD` — lead, `CONTACT` — contact, `COMPANY` — company, `DEAL` — deal, `SMART_INVOICE` — invoice, `DYNAMIC_<entityTypeId>` — SPA with the specified type identifier. To allow linking to an object, pass `Y`. Keys that are not passed get the `N` value.

For fields of other types, settings are not applied via REST ||
|| **ROW_COUNT**
[`integer`](../../data-types.md) | Height of the field.

Default — `1` ||
|| **COL_COUNT**
[`integer`](../../data-types.md) | Width of the field.

Default — `30` ||
|| **LINK_IBLOCK_ID**
[`integer`](../../data-types.md) | Identifier of the related list. Required for types Binding to sections, Binding to elements, and Binding to elements as a list.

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
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":"123","FIELDS":{"NAME":"Project","IS_REQUIRED":"Y","MULTIPLE":"N","TYPE":"L","SORT":"10","CODE":"PROJECT","LIST":{"10":{"VALUE":"Planning","SORT":10,"DEF":"Y"},"20":{"VALUE":"In Development","SORT":20,"DEF":"N"}},"LIST_TEXT_VALUES":"Testing\nCompleted\nDeferred","SETTINGS":{"SHOW_ADD_FORM":"Y","SHOW_EDIT_FORM":"Y","ADD_READ_ONLY_FIELD":"N","EDIT_READ_ONLY_FIELD":"N","SHOW_FIELD_PREVIEW":"N"}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.field.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":"123","FIELDS":{"NAME":"Project","IS_REQUIRED":"Y","MULTIPLE":"N","TYPE":"L","SORT":"10","CODE":"PROJECT","LIST":{"10":{"VALUE":"Planning","SORT":10,"DEF":"Y"},"20":{"VALUE":"In Development","SORT":20,"DEF":"N"}},"LIST_TEXT_VALUES":"Testing\nCompleted\nDeferred","SETTINGS":{"SHOW_ADD_FORM":"Y","SHOW_EDIT_FORM":"Y","ADD_READ_ONLY_FIELD":"N","EDIT_READ_ONLY_FIELD":"N","SHOW_FIELD_PREVIEW":"N"}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.field.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<string>({
        method: 'lists.field.add',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ID: '123',
          FIELDS: {
            NAME: 'Project',
            IS_REQUIRED: 'Y',
            MULTIPLE: 'N',
            TYPE: 'L',
            SORT: '10',
            CODE: 'PROJECT',
            LIST: {
              '10': { VALUE: 'Planning', SORT: 10, DEF: 'Y' },
              '20': { VALUE: 'In progress', SORT: 20, DEF: 'N' },
            },
            LIST_TEXT_VALUES: 'Testing\nCompleted\nPostponed',
            SETTINGS: {
              SHOW_ADD_FORM: 'Y',
              SHOW_EDIT_FORM: 'Y',
              ADD_READ_ONLY_FIELD: 'N',
              EDIT_READ_ONLY_FIELD: 'N',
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
        console.info('Created field ID:', result)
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
      async function addListField() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.field.add',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ID: '123',
              FIELDS: {
                NAME: 'Project',
                IS_REQUIRED: 'Y',
                MULTIPLE: 'N',
                TYPE: 'L',
                SORT: '10',
                CODE: 'PROJECT',
                LIST: {
                  '10': { VALUE: 'Planning', SORT: 10, DEF: 'Y' },
                  '20': { VALUE: 'In progress', SORT: 20, DEF: 'N' },
                },
                LIST_TEXT_VALUES: 'Testing\nCompleted\nPostponed',
                SETTINGS: {
                  SHOW_ADD_FORM: 'Y',
                  SHOW_EDIT_FORM: 'Y',
                  ADD_READ_ONLY_FIELD: 'N',
                  EDIT_READ_ONLY_FIELD: 'N',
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
          console.info('Created field ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addListField)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "NAME": "Project",
        "IS_REQUIRED": "Y",
        "MULTIPLE": "N",
        "TYPE": "L",
        "SORT": "10",
        "CODE": "PROJECT",
        "LIST": {
            "10": {
                "VALUE": "Planning",
                "SORT": 10,
                "DEF": "Y",
            },
            "20": {
                "VALUE": "In development",
                "SORT": 20,
                "DEF": "N",
            },
        },
        "LIST_TEXT_VALUES": "Testing\nCompleted\nPostponed",
        "SETTINGS": {
            "SHOW_ADD_FORM": "Y",
            "SHOW_EDIT_FORM": "Y",
            "ADD_READ_ONLY_FIELD": "N",
            "EDIT_READ_ONLY_FIELD": "N",
            "SHOW_FIELD_PREVIEW": "N",
        },
    }

    try:
        bitrix_response = client.lists.field.add(
            iblock_type_id="lists",
            iblock_id=123,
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
                'lists.field.add',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ID' => '123',
                    'FIELDS' => [
                        'NAME' => 'Project',
                        'IS_REQUIRED' => 'Y',
                        'MULTIPLE' => 'N',
                        'TYPE' => 'L',
                        'SORT' => '10',
                        'CODE' => 'PROJECT',
                        'LIST' => [
                            '10' => ['VALUE' => 'Planning', 'SORT' => 10, 'DEF' => 'Y'],
                            '20' => ['VALUE' => 'In Development', 'SORT' => 20, 'DEF' => 'N']
                        ],
                        'LIST_TEXT_VALUES' => 'Testing\nCompleted\nDeferred',
                        'SETTINGS' => [
                            'SHOW_ADD_FORM' => 'Y',
                            'SHOW_EDIT_FORM' => 'Y',
                            'ADD_READ_ONLY_FIELD' => 'N',
                            'EDIT_READ_ONLY_FIELD' => 'N',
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
        echo 'Error adding field: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'lists.field.add',
        {
            'IBLOCK_TYPE_ID': 'lists',
            'IBLOCK_ID': '123',
            'FIELDS': {
                'NAME': 'Project',
                'IS_REQUIRED': 'Y',
                'MULTIPLE': 'N',
                'TYPE': 'L',
                'SORT': '10',
                'CODE': 'PROJECT',
                'LIST': {
                    '10': { 'VALUE': 'Planning', 'SORT': 10, 'DEF': 'Y' },
                    '20': { 'VALUE': 'In Development', 'SORT': 20, 'DEF': 'N' }
                },
                'LIST_TEXT_VALUES': 'Testing\nCompleted\nDeferred',
                'SETTINGS': {
                    'SHOW_ADD_FORM': 'Y',
                    'SHOW_EDIT_FORM': 'Y',
                    'ADD_READ_ONLY_FIELD': 'N',
                    'EDIT_READ_ONLY_FIELD': 'N',
                    'SHOW_FIELD_PREVIEW': 'N'
                }
            }
        },
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.log(result.data());
                // The final list will contain 5 options:
                // 1. Planning (default), 2. In Development,
                // 3. Testing, 4. Completed, 5. Deferred
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'lists.field.add',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ID' => '123',
            'FIELDS' => [
                'NAME' => 'Project',
                'IS_REQUIRED' => 'Y',
                'MULTIPLE' => 'N',
                'TYPE' => 'L',
                'SORT' => '10',
                'CODE' => 'PROJECT',
                'LIST' => [
                    '10' => ['VALUE' => 'Planning', 'SORT' => 10, 'DEF' => 'Y'],
                    '20' => ['VALUE' => 'In Development', 'SORT' => 20, 'DEF' => 'N']
                ],
                'LIST_TEXT_VALUES' => 'Testing\nCompleted\nDeferred',
                'SETTINGS' => [
                    'SHOW_ADD_FORM' => 'Y',
                    'SHOW_EDIT_FORM' => 'Y',
                    'ADD_READ_ONLY_FIELD' => 'N',
                    'EDIT_READ_ONLY_FIELD' => 'N',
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
    res, err := client.Core().Call(ctx, "lists.field.add", b24.Params{
    	"IBLOCK_TYPE_ID": "lists",
    	"IBLOCK_ID":      "123",
    	"FIELDS": b24.Params{
    		"NAME":        "Project",
    		"IS_REQUIRED": "Y",
    		"MULTIPLE":    "N",
    		"TYPE":        "L",
    		"SORT":        "10",
    		"CODE":        "PROJECT",
    		"LIST": b24.Params{
    			"10": b24.Params{
    				"VALUE": "Planning",
    				"SORT":  10,
    				"DEF":   "Y",
    			},
    			"20": b24.Params{
    				"VALUE": "In Development",
    				"SORT":  20,
    				"DEF":   "N",
    			},
    		},
    		"LIST_TEXT_VALUES": "Testing\nCompleted\nDeferred",
    		"SETTINGS": b24.Params{
    			"SHOW_ADD_FORM":        "Y",
    			"SHOW_EDIT_FORM":       "Y",
    			"ADD_READ_ONLY_FIELD":  "N",
    			"EDIT_READ_ONLY_FIELD": "N",
    			"SHOW_FIELD_PREVIEW":   "N",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("lists.field.add: %w", err)
    }

    var value string
    if err := json.Unmarshal(res.Result, &value); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("result:", value)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "IBLOCK_TYPE_ID": "lists",
        "IBLOCK_ID": "123",
        "FIELDS": {
            "NAME": "Project",
            "IS_REQUIRED": "Y",
            "MULTIPLE": "N",
            "TYPE": "L",
            "SORT": "10",
            "CODE": "PROJECT",
            "LIST": {
                "10": {"VALUE": "Planning", "SORT": 10, "DEF": "Y"},
                "20": {"VALUE": "In Development", "SORT": 20, "DEF": "N"}
            },
            "LIST_TEXT_VALUES": "Testing\nCompleted\nDeferred",
            "SETTINGS": {
                "SHOW_ADD_FORM": "Y",
                "SHOW_EDIT_FORM": "Y",
                "ADD_READ_ONLY_FIELD": "N",
                "EDIT_READ_ONLY_FIELD": "N",
                "SHOW_FIELD_PREVIEW": "N"
            }
        }
    });
    let result: Value = client.call_json("lists.field.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": "PROPERTY_1151",
    "time": {
        "start": 1765317940,
        "finish": 1765317940.172892,
        "duration": 0.17289209365844727,
        "processing": 0,
        "date_start": "2025-12-09T14:05:40+01:00",
        "date_finish": "2025-12-09T14:05:40+01:00",
        "operating_reset_at": 1765318540,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`string`](../../data-types.md) | Identifier of the created field with the prefix `PROPERTY_`.

If a system field is created, its symbolic code is returned ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error":"ERROR_SAVE_FIELD",
    "error_description":"Please fill the code fields"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_TYPE_ID" is missing | `IBLOCK_TYPE_ID` is not passed ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_CODE" is missing | Neither `IBLOCK_ID` nor `IBLOCK_CODE` is passed ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "NAME" is missing | The `NAME` field is not passed in `FIELDS` ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "TYPE" is missing | The `TYPE` field is not passed in `FIELDS` ||
|| `400` | `ERROR_IBLOCK_NOT_FOUND` | Iblock not found | A list with this `IBLOCK_ID` or `IBLOCK_CODE` is not found ||
|| `400` | `0` | Incorrect information block type. | The type from `IBLOCK_TYPE_ID` does not exist or does not match the list type ||
|| `400` | `ACCESS_DENIED` | Insufficient permission to view and edit the list. | The user does not have permission to change the list ||
|| `400` | `ACCESS_DENIED` | Lists are disabled for this workgroup. | The Lists tool is disabled in the group the list belongs to ||
|| `400` | `ACCESS_DENIED` | Access denied | The user does not have permission to view lists of the group the list belongs to ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Universal lists or processes are not available on the Bitrix24 plan ||
|| `400` | `ERROR_SAVE_FIELD` | Please fill the code fields | `CODE` is not passed for a custom field. The field is still created without a code ||
|| `400` | `ERROR_SAVE_FIELD` | Property already exists | The list already has a field with this `CODE` ||
|| `400` | `ERROR_ARGUMENT` | Property code cannot start with digit.: ...<br>Property code can contain only Latin letter, digits, and the underscore symbol.: ...<br> | `CODE` starts with a digit or contains invalid characters. The error text contains all violated rules, each ending with the HTML tag `<br>` ||
|| `400` | `ERROR_SAVE_FIELD` | The default value of the field "Deadline" is required | The `ADD_READ_ONLY_FIELD` setting is enabled but `DEFAULT_VALUE` is not passed, an incorrect date is passed in `DEFAULT_VALUE` of a Date or Date/Time field, `LINK_IBLOCK_ID` is not passed or points to a list of another type, or the current list is specified for the Binding to sections type. The error text contains the field name ||
|| `400` | `ERROR_SAVE_FIELD` | Error saving the field | The system field from `TYPE` already exists in the list, an unknown `TYPE` is passed, or the field could not be saved ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning 

- [{#T}](./lists-field-update.md)
- [{#T}](./lists-field-get.md)
- [{#T}](./lists-field-delete.md)
- [{#T}](./lists-field-type-get.md)
