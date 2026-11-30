# Update Universal List lists.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "Full access" permission for the required list

The `lists.update` method updates the universal list.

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

The identifier can be obtained using the [lists.get.iblock.type.id](./lists-get-iblock-type-id.md) method ||
|| **IBLOCK_ID***
[`integer`](../../data-types.md) | Identifier of the information block.

The identifier can be obtained using the [lists.get](../lists/lists-get.md) method ||
|| **IBLOCK_CODE*** 
[`string`](../../data-types.md) | Symbolic code of the information block.

The code can be obtained using the [lists.get](../lists/lists-get.md) method

{% note info "" %}

At least one of the parameters: `IBLOCK_ID` or `IBLOCK_CODE` must be specified.

{% endnote %} ||
|| **SOCNET_GROUP_ID**
[`integer`](../../data-types.md) | Group identifier. It is not necessary to specify this for changing list settings. Use this parameter if you want to move the list to another group.

The identifier can be obtained using the [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md), [sonet_group.get](../../sonet-group/sonet-group-get.md), and [sonet_group.user.groups](../../sonet-group/sonet-group-user-groups.md) methods ||
|| **FIELDS***
[`array`](../../data-types.md) | Array of list fields.

[Detailed description](#parametr-fields) ||
|| **MESSAGES**
[`array`](../../data-types.md) | Array of labels for list items and sections. Supported values:

- `ELEMENTS_NAME` — name of the items
- `ELEMENT_NAME` — name of the item
- `ELEMENT_ADD` — add item
- `ELEMENT_EDIT` — edit item
- `ELEMENT_DELETE` — delete item
- `SECTIONS_NAME` — name of the sections
- `SECTION_NAME` — name of the section
- `SECTION_ADD` — add section
- `SECTION_EDIT` — edit section
- `SECTION_DELETE` — delete section
||
|| **RIGHTS**
[`array`](../../data-types.md) | Access permission settings for the list. An array in key-value format, where the key is the letter code of the user or department with the identifier, and the value is the letter code of the permission. 

```js
RIGHTS: {
    'U1': 'X', // User with ID=1 — full access
    'D5': 'D'  // Employees of the department with ID=5 — access denied
}
```

User categories:
- `U` — user
- `*` — all users
- `D` — all department employees
- `DR` — all department employees with subdivisions

You can obtain the user identifier using the [user.get](../../user/user-get.md) method, and the department identifier using the [department.get](../../departments/department-get.md) method.

Types of permissions:
- `D` — no access
- `R` — read
- `E` — add
- `S` — view in panel
- `T` — add in panel
- `U` — modify with restrictions
- `W` — modify
- `X` — full access

{% note info "" %}

Access permissions can only be assigned to users or departments that do not already have them. Existing permissions cannot be changed.

{% endnote %}
||
|#

### FIELDS Parameter {#parametr-fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **NAME***
[`string`](../../data-types.md) | Name of the list ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Description of the list ||
|| **SORT**
[`integer`](../../data-types.md) | Sorting ||
|| **PICTURE**
[`array`](../../data-types.md) | Picture. An object in the format `{fileData: [value1, value2]}`, where `value1` is the name of the picture file with the extension, and `value2` is the picture in [base64](../../files/how-to-upload-files.md#how-to-encode-a-file-in-base64) format ||
|| **BIZPROC**
[`string`](../../data-types.md) | Enabling business process support. Possible values:
- `Y` — yes
- `N` — no 
||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":109,"FIELDS":{"NAME":"Updated Task List","DESCRIPTION":"Updated description: list for managing daily tasks","SORT":600,"BIZPROC":"N"},"MESSAGES":{"ELEMENTS_NAME":"Items","ELEMENT_NAME":"Item","ELEMENT_ADD":"Create item","ELEMENT_EDIT":"Edit item","ELEMENT_DELETE":"Delete item","SECTIONS_NAME":"Categories","SECTION_NAME":"Category","SECTION_ADD":"Add category","SECTION_EDIT":"Edit category","SECTION_DELETE":"Delete category"},"RIGHTS":{"D15":"W"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":109,"FIELDS":{"NAME":"Updated Task List","DESCRIPTION":"Updated description: list for managing daily tasks","SORT":600,"BIZPROC":"N"},"MESSAGES":{"ELEMENTS_NAME":"Items","ELEMENT_NAME":"Item","ELEMENT_ADD":"Create item","ELEMENT_EDIT":"Edit item","ELEMENT_DELETE":"Delete item","SECTIONS_NAME":"Categories","SECTION_NAME":"Category","SECTION_ADD":"Add category","SECTION_EDIT":"Edit category","SECTION_DELETE":"Delete category"},"RIGHTS":{"D15":"W"},"auth":"**put_access_token_here**"}' \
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
          IBLOCK_ID: 109,
          FIELDS: {
            NAME: 'Updated task list',
            DESCRIPTION: 'Updated description: list for managing daily tasks',
            SORT: 600,
            BIZPROC: 'N',
          },
          MESSAGES: {
            ELEMENTS_NAME: 'Items',
            ELEMENT_NAME: 'Item',
            ELEMENT_ADD: 'Create item',
            ELEMENT_EDIT: 'Edit item',
            ELEMENT_DELETE: 'Delete item',
            SECTIONS_NAME: 'Categories',
            SECTION_NAME: 'Category',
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
              IBLOCK_ID: 109,
              FIELDS: {
                NAME: 'Updated task list',
                DESCRIPTION: 'Updated description: list for managing daily tasks',
                SORT: 600,
                BIZPROC: 'N',
              },
              MESSAGES: {
                ELEMENTS_NAME: 'Items',
                ELEMENT_NAME: 'Item',
                ELEMENT_ADD: 'Create item',
                ELEMENT_EDIT: 'Edit item',
                ELEMENT_DELETE: 'Delete item',
                SECTIONS_NAME: 'Categories',
                SECTION_NAME: 'Category',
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
        "NAME": "Updated task list",
        "DESCRIPTION": "Updated description: a list for managing daily tasks",
        "SORT": 600,
        "BIZPROC": "N",
    }
    messages = {
        "ELEMENTS_NAME": "Items",
        "ELEMENT_NAME": "Item",
        "ELEMENT_ADD": "Create an item",
        "ELEMENT_EDIT": "Edit the item",
        "ELEMENT_DELETE": "Delete the item",
        "SECTIONS_NAME": "Categories",
        "SECTION_NAME": "Category",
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
            iblock_id=109,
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
                    'IBLOCK_ID' => 109,
                    'FIELDS' => [
                        'NAME' => 'Updated Task List',
                        'DESCRIPTION' => 'Updated description: list for managing daily tasks',
                        'SORT' => 600,
                        'BIZPROC' => 'N'
                    ],
                    'MESSAGES' => [
                        'ELEMENTS_NAME' => 'Items',
                        'ELEMENT_NAME' => 'Item',
                        'ELEMENT_ADD' => 'Create item',
                        'ELEMENT_EDIT' => 'Edit item',
                        'ELEMENT_DELETE' => 'Delete item',
                        'SECTIONS_NAME' => 'Categories',
                        'SECTION_NAME' => 'Category',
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
        processData($result);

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
       IBLOCK_ID: 109,
       FIELDS: {
         NAME: 'Updated Task List',
         DESCRIPTION: 'Updated description: list for managing daily tasks',
         SORT: 600,
         BIZPROC: 'N' 
       },
       MESSAGES: {
         ELEMENTS_NAME: 'Items',
         ELEMENT_NAME: 'Item',
         ELEMENT_ADD: 'Create item',
         ELEMENT_EDIT: 'Edit item',
         ELEMENT_DELETE: 'Delete item',
         SECTIONS_NAME: 'Categories',
         SECTION_NAME: 'Category',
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
            'IBLOCK_ID' => 109,
            'FIELDS' => [
                'NAME' => 'Updated Task List',
                'DESCRIPTION' => 'Updated description: list for managing daily tasks',
                'SORT' => 600,
                'BIZPROC' => 'N'
            ],
            'MESSAGES' => [
                'ELEMENTS_NAME' => 'Items',
                'ELEMENT_NAME' => 'Item',
                'ELEMENT_ADD' => 'Create item',
                'ELEMENT_EDIT' => 'Edit item',
                'ELEMENT_DELETE' => 'Delete item',
                'SECTIONS_NAME' => 'Categories',
                'SECTION_NAME' => 'Category',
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
    	"IBLOCK_ID":      109,
    	"FIELDS": b24.Params{
    		"NAME":        "Updated Task List",
    		"DESCRIPTION": "Updated description: list for managing daily tasks",
    		"SORT":        600,
    		"BIZPROC":     "N",
    	},
    	"MESSAGES": b24.Params{
    		"ELEMENTS_NAME":  "Items",
    		"ELEMENT_NAME":   "Item",
    		"ELEMENT_ADD":    "Create item",
    		"ELEMENT_EDIT":   "Edit item",
    		"ELEMENT_DELETE": "Delete item",
    		"SECTIONS_NAME":  "Categories",
    		"SECTION_NAME":   "Category",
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

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1764687690,
        "finish": 1764687690.350469,
        "duration": 0.35046911239624023,
        "processing": 0,
        "date_start": "2025-12-02T15:01:30+01:00",
        "date_finish": "2025-12-02T15:01:30+01:00",
        "operating_reset_at": 1764688290,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../data-types.md) | Returns `true` if the list was successfully updated ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error":"ERROR_IBLOCK_NOT_FOUND",
    "error_description":"Iblock not found"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter `X` is missing | Required parameter not provided ||
|| `ERROR_IBLOCK_NOT_FOUND` | Iblock not found | List with such `IBLOCK_ID` or `IBLOCK_CODE` not found ||
|| `ERROR_UPDATE_IBLOCK` | — | Error updating the list ||
|| `ACCESS_DENIED` | Access denied | Insufficient permissions to update the list ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning 

- [{#T}](./lists-add.md)
- [{#T}](./lists-get.md)
- [{#T}](./lists-delete.md)
- [{#T}](./lists-get-iblock-type-id.md)
