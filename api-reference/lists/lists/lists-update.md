# Update Universal List lists.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Who can execute the method: a Bitrix24 administrator, a user with permission to manage lists of this type, or a user with "Full access" permission to the list

The `lists.update` method changes the settings and labels of a universal list and adds access permissions to it.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **IBLOCK_TYPE_ID***
[`string`](../../data-types.md) | Identifier of the information block type the list belongs to.

Standard types:
- `lists` — universal lists
- `bitrix_processes` — processes
- `lists_socnet` — workgroup and project lists

The type must match the type of the list. In the on-premise version, you can specify any existing information block type; in that case, access is determined by the user's permissions for the information block.

You can retrieve the list type using the [lists.get.iblock.type.id](./lists-get-iblock-type-id.md) method ||
|| **IBLOCK_ID**
[`integer`](../../data-types.md) | Identifier of the list. Required if `IBLOCK_CODE` is not passed.

The identifier can be obtained from the result of the [lists.add](./lists-add.md) method or using the [lists.get](./lists-get.md) method ||
|| **IBLOCK_CODE**
[`string`](../../data-types.md) | Symbolic code of the list. Required if `IBLOCK_ID` is not passed. The method cannot change the code.

The code can be obtained using the [lists.get](./lists-get.md) method.

If both parameters are passed, they must refer to the same list ||
|| **SOCNET_GROUP_ID**
[`integer`](../../data-types.md) | Identifier of the workgroup or project that a list of the `lists_socnet` type belongs to. A list cannot be moved to another group: if you pass a different group, the method returns an access error.

Do not pass this parameter for the `lists` and `bitrix_processes` types.

The identifier can be obtained using the [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md), [sonet_group.get](../../sonet-group/sonet-group-get.md), and [sonet_group.user.groups](../../sonet-group/sonet-group-user-groups.md) methods ||
|| **FIELDS**
[`object`](../../data-types.md) | Object with the list fields to change. Fields that are not passed keep their current values [(detailed description)](#parametr-fields) ||
|| **MESSAGES**
[`object`](../../data-types.md) | Object with labels for list elements and sections in the `{"key": "label"}` format. Labels that are not passed remain unchanged. Supported keys:

- `ELEMENTS_NAME` — plural name of the elements, for example "Contracts"
- `ELEMENT_NAME` — name of a single element, for example "Contract"
- `ELEMENT_ADD` — label of the add element button
- `ELEMENT_EDIT` — label of the edit element action
- `ELEMENT_DELETE` — label of the delete element action
- `SECTIONS_NAME` — plural name of the sections
- `SECTION_NAME` — name of a single section. Currently, the method does not save this key
- `SECTION_ADD` — label of the add section button
- `SECTION_EDIT` — label of the edit section action
- `SECTION_DELETE` — label of the delete section action

The method skips other keys without an error ||
|| **RIGHTS**
[`object`](../../data-types.md) | Access permissions for the list in the `{"access code": "permission letter"}` format.

```js
RIGHTS: {
    'U1': 'X', // User with ID=1 — full access
    'D5': 'D'  // Employees of the department with ID=5 — access denied
}
```

Access codes:
- `U{ID}` — user
- `G2` — all users
- `D{ID}` — department employees
- `DR{ID}` — employees of the department and its subdepartments

You can obtain the user identifier using the [user.get](../../user/user-get.md) method, and the department identifier using the [department.get](../../departments/department-get.md) method.

Permission letters:
- `D` — no access
- `R` — read
- `E` — add
- `S` — view in panel
- `T` — add in panel
- `U` — modify with restrictions
- `W` — modify
- `X` — full access

The method adds the passed permissions to the current ones. Permissions that are already assigned cannot be changed or removed. The method skips non-string values, such as `{"U1": ["X"]}`, without an error.

If the parameter is not passed, the method adds the `X` permission for the user who called the method ||
|#

### FIELDS Parameter {#parametr-fields}

#|
|| **Name**
`type` | **Description** ||
|| **NAME**
[`string`](../../data-types.md) | Name of the list. An empty string is not allowed ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Description of the list ||
|| **SORT**
[`integer`](../../data-types.md) | Sort index of the list ||
|| **ACTIVE**
[`string`](../../data-types.md) | List activity. Possible values:
- `Y` — active
- `N` — inactive, the [lists.get](./lists-get.md) method stops returning the list ||
|| **PICTURE**
[`array`](../../data-types.md) | Picture of the list in the `["file name with extension", "content in Base64"]` format, for example `["logo.png", "iVBORw0KGgo..."]`. For details on the format, see [How to Upload Files](../../files/how-to-upload-files.md#array).

The method does not accept an object of the `{"fileData": [...]}` form: the picture does not change, and no error is returned ||
|| **BIZPROC**
[`string`](../../data-types.md) | Enables business processes for list elements. Possible values:
- `Y` — yes
- `N` — no ||
|#

The method skips other fields in `FIELDS` without an error. Parameter and key names are accepted in any case.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":253,"FIELDS":{"NAME":"Contracts with counterparties","DESCRIPTION":"Register of contracts with suppliers and customers","SORT":600,"BIZPROC":"N"},"MESSAGES":{"ELEMENTS_NAME":"Contracts","ELEMENT_NAME":"Contract","ELEMENT_ADD":"Create contract","ELEMENT_EDIT":"Edit contract","ELEMENT_DELETE":"Delete contract","SECTIONS_NAME":"Categories","SECTION_ADD":"Add category","SECTION_EDIT":"Edit category","SECTION_DELETE":"Delete category"},"RIGHTS":{"D15":"W"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":253,"FIELDS":{"NAME":"Contracts with counterparties","DESCRIPTION":"Register of contracts with suppliers and customers","SORT":600,"BIZPROC":"N"},"MESSAGES":{"ELEMENTS_NAME":"Contracts","ELEMENT_NAME":"Contract","ELEMENT_ADD":"Create contract","ELEMENT_EDIT":"Edit contract","ELEMENT_DELETE":"Delete contract","SECTIONS_NAME":"Categories","SECTION_ADD":"Add category","SECTION_EDIT":"Edit category","SECTION_DELETE":"Delete category"},"RIGHTS":{"D15":"W"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.update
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
        method: 'lists.update',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ID: 253,
          FIELDS: {
            NAME: 'Contracts with counterparties',
            DESCRIPTION: 'Register of contracts with suppliers and customers',
            SORT: 600,
            BIZPROC: 'N',
          },
          MESSAGES: {
            ELEMENTS_NAME: 'Contracts',
            ELEMENT_NAME: 'Contract',
            ELEMENT_ADD: 'Create contract',
            ELEMENT_EDIT: 'Edit contract',
            ELEMENT_DELETE: 'Delete contract',
            SECTIONS_NAME: 'Categories',
            SECTION_ADD: 'Add category',
            SECTION_EDIT: 'Edit category',
            SECTION_DELETE: 'Delete category',
          },
          RIGHTS: {
            'D15': 'W',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('List updated successfully:', result)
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
      async function updateList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.update',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ID: 253,
              FIELDS: {
                NAME: 'Contracts with counterparties',
                DESCRIPTION: 'Register of contracts with suppliers and customers',
                SORT: 600,
                BIZPROC: 'N',
              },
              MESSAGES: {
                ELEMENTS_NAME: 'Contracts',
                ELEMENT_NAME: 'Contract',
                ELEMENT_ADD: 'Create contract',
                ELEMENT_EDIT: 'Edit contract',
                ELEMENT_DELETE: 'Delete contract',
                SECTIONS_NAME: 'Categories',
                SECTION_ADD: 'Add category',
                SECTION_EDIT: 'Edit category',
                SECTION_DELETE: 'Delete category',
              },
              RIGHTS: {
                'D15': 'W',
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
          console.info('List updated successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "NAME": "Contracts with counterparties",
        "DESCRIPTION": "Register of contracts with suppliers and customers",
        "SORT": 600,
        "BIZPROC": "N",
    }
    messages = {
        "ELEMENTS_NAME": "Contracts",
        "ELEMENT_NAME": "Contract",
        "ELEMENT_ADD": "Create a contract",
        "ELEMENT_EDIT": "Edit the contract",
        "ELEMENT_DELETE": "Delete the contract",
        "SECTIONS_NAME": "Categories",
        "SECTION_ADD": "Add a category",
        "SECTION_EDIT": "Edit the category",
        "SECTION_DELETE": "Delete the category",
    }
    rights = {
        "D15": "W",
    }

    try:
        bitrix_response = client.lists.update(
            iblock_type_id="lists",
            iblock_id=253,
            fields=fields,
            messages=messages,
            rights=rights,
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
                'lists.update',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ID' => 253,
                    'FIELDS' => [
                        'NAME' => 'Contracts with counterparties',
                        'DESCRIPTION' => 'Register of contracts with suppliers and customers',
                        'SORT' => 600,
                        'BIZPROC' => 'N'
                    ],
                    'MESSAGES' => [
                        'ELEMENTS_NAME' => 'Contracts',
                        'ELEMENT_NAME' => 'Contract',
                        'ELEMENT_ADD' => 'Create contract',
                        'ELEMENT_EDIT' => 'Edit contract',
                        'ELEMENT_DELETE' => 'Delete contract',
                        'SECTIONS_NAME' => 'Categories',
                        'SECTION_ADD' => 'Add category',
                        'SECTION_EDIT' => 'Edit category',
                        'SECTION_DELETE' => 'Delete category'
                    ],
                    'RIGHTS' => [
                        'D15' => 'W'
                    ]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
    'lists.update',
    {
       IBLOCK_TYPE_ID: 'lists',
       IBLOCK_ID: 253,
       FIELDS: {
         NAME: 'Contracts with counterparties',
         DESCRIPTION: 'Register of contracts with suppliers and customers',
         SORT: 600,
         BIZPROC: 'N' 
       },
       MESSAGES: {
         ELEMENTS_NAME: 'Contracts',
         ELEMENT_NAME: 'Contract',
         ELEMENT_ADD: 'Create contract',
         ELEMENT_EDIT: 'Edit contract',
         ELEMENT_DELETE: 'Delete contract',
         SECTIONS_NAME: 'Categories',
         SECTION_ADD: 'Add category',
         SECTION_EDIT: 'Edit category',
         SECTION_DELETE: 'Delete category'
       },
       RIGHTS: {
         'D15': 'W',    // employees of department with ID=15 — modification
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
        'lists.update',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ID' => 253,
            'FIELDS' => [
                'NAME' => 'Contracts with counterparties',
                'DESCRIPTION' => 'Register of contracts with suppliers and customers',
                'SORT' => 600,
                'BIZPROC' => 'N'
            ],
            'MESSAGES' => [
                'ELEMENTS_NAME' => 'Contracts',
                'ELEMENT_NAME' => 'Contract',
                'ELEMENT_ADD' => 'Create contract',
                'ELEMENT_EDIT' => 'Edit contract',
                'ELEMENT_DELETE' => 'Delete contract',
                'SECTIONS_NAME' => 'Categories',
                'SECTION_ADD' => 'Add category',
                'SECTION_EDIT' => 'Edit category',
                'SECTION_DELETE' => 'Delete category'
            ],
            'RIGHTS' => [
                'D15' => 'W'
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
    res, err := client.Core().Call(ctx, "lists.update", b24.Params{
    	"IBLOCK_TYPE_ID": "lists",
    	"IBLOCK_ID":      253,
    	"FIELDS": b24.Params{
    		"NAME":        "Contracts with counterparties",
    		"DESCRIPTION": "Register of contracts with suppliers and customers",
    		"SORT":        600,
    		"BIZPROC":     "N",
    	},
    	"MESSAGES": b24.Params{
    		"ELEMENTS_NAME":  "Contracts",
    		"ELEMENT_NAME":   "Contract",
    		"ELEMENT_ADD":    "Create contract",
    		"ELEMENT_EDIT":   "Edit contract",
    		"ELEMENT_DELETE": "Delete contract",
    		"SECTIONS_NAME":  "Categories",
    		"SECTION_ADD":    "Add category",
    		"SECTION_EDIT":   "Edit category",
    		"SECTION_DELETE": "Delete category",
    	},
    	"RIGHTS": b24.Params{
    		"D15": "W",
    	},
    })
    if err != nil {
    	return fmt.Errorf("lists.update: %w", err)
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
        "IBLOCK_ID": 253,
        "FIELDS": {
            "NAME": "Contracts with counterparties",
            "DESCRIPTION": "Register of contracts with suppliers and customers",
            "SORT": 600,
            "BIZPROC": "N"
        },
        "MESSAGES": {
            "ELEMENTS_NAME": "Contracts",
            "ELEMENT_NAME": "Contract",
            "ELEMENT_ADD": "Create contract",
            "ELEMENT_EDIT": "Edit contract",
            "ELEMENT_DELETE": "Delete contract",
            "SECTIONS_NAME": "Categories",
            "SECTION_ADD": "Add category",
            "SECTION_EDIT": "Edit category",
            "SECTION_DELETE": "Delete category"
        },
        "RIGHTS": {"D15": "W"}
    });
    let result: Value = client.call_json("lists.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1796745459,
        "finish": 1796745459.559218,
        "duration": 0.5592179298400879,
        "processing": 0,
        "date_start": "2026-12-08T16:57:39+01:00",
        "date_finish": "2026-12-08T16:57:39+01:00",
        "operating_reset_at": 1796746059,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../data-types.md) | Returns `true` if the list is updated. You can check the new values using the [lists.get](./lists-get.md) method ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "ERROR_IBLOCK_NOT_FOUND",
    "error_description": "Iblock not found"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_CODE" is missing | Neither `IBLOCK_ID` nor `IBLOCK_CODE` is passed ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_TYPE_ID" is missing | `IBLOCK_TYPE_ID` is not passed ||
|| `400` | `ERROR_IBLOCK_NOT_FOUND` | Iblock not found | A list with this `IBLOCK_ID` or `IBLOCK_CODE` is not found, or `IBLOCK_ID` and `IBLOCK_CODE` refer to different lists ||
|| `400` | `0` | Incorrect information block type. | The type from `IBLOCK_TYPE_ID` does not exist or does not match the list type, or `SOCNET_GROUP_ID` is passed for a list that is not of the `lists_socnet` type ||
|| `400` | `ERROR_UPDATE_IBLOCK` | Block name is not specified.<br> | An empty string is passed in `NAME`. The method also returns other information block field validation errors with this code ||
|| `400` | `ACCESS_DENIED` | Insufficient permission to view and edit the list. | The user does not have permission to change the list, or `SOCNET_GROUP_ID` contains a group other than the one the list belongs to ||
|| `400` | `ACCESS_DENIED` | Lists are disabled for this workgroup. | The Lists tool is disabled in the group from `SOCNET_GROUP_ID` ||
|| `400` | `ACCESS_DENIED` | Access denied | The user does not have permission to view lists of the group the list belongs to ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Universal lists or processes are not available on the Bitrix24 plan ||
|| `400` | `0` | Internal error updating the list. Try updating again. | A database error occurred while updating the list. Repeat the request ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./lists-add.md)
- [{#T}](./lists-get.md)
- [{#T}](./lists-delete.md)
- [{#T}](./lists-get-iblock-type-id.md)
- [{#T}](../fields/lists-field-update.md)
