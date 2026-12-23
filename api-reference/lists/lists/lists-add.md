# Create a Universal List lists.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Who can execute the method: a Bitrix24 administrator or a user with permission to manage lists of this type; for group lists, the group owner

The `lists.add` method creates a universal list and returns its identifier.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **IBLOCK_TYPE_ID***
[`string`](../../data-types.md) | Identifier of the information block type. Possible values:
- `lists` — universal lists
- `bitrix_processes` — processes
- `lists_socnet` — workgroup and project lists, requires the `SOCNET_GROUP_ID` parameter ||
|| **IBLOCK_CODE***
[`string`](../../data-types.md) | Symbolic code of the new list. The code must be unique among all information blocks of any type in Bitrix24; the check is case-insensitive.

You can pass the list by its code in the `IBLOCK_CODE` parameter of other `lists.*` methods ||
|| **SOCNET_GROUP_ID**
[`integer`](../../data-types.md) | Identifier of the workgroup or project. Required for the `lists_socnet` type; the Lists tool must be enabled in the group. Do not pass this parameter for the `lists` and `bitrix_processes` types, otherwise the method returns an access error.

The identifier can be obtained using the methods [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md), [sonet_group.get](../../sonet-group/sonet-group-get.md), and [sonet_group.user.groups](../../sonet-group/sonet-group-user-groups.md) ||
|| **FIELDS***
[`object`](../../data-types.md) | Object with list fields. The `NAME` field is required [(detailed description)](#parametr-fields) ||
|| **MESSAGES**
[`object`](../../data-types.md) | Object with labels for list elements and sections in the `{"key": "label"}` format. The labels are displayed in the list interface. Supported keys:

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

You can obtain the user identifier using the method [user.get](../../user/user-get.md), and the department identifier using the method [department.get](../../departments/department-get.md).

Permission letters:
- `D` — no access
- `R` — read
- `E` — add
- `S` — view in panel
- `T` — add in panel
- `U` — modify with restrictions
- `W` — modify
- `X` — full access

Permission values must be strings. The method skips non-string values, such as `{"U1": ["X"]}`, without an error.

By default, if the parameter is not passed or no string permissions remain in it, the user who called the method receives the `X` permission ||
|#

### Parameter FIELDS {#parametr-fields}

#|
|| **Name**
`type` | **Description** ||
|| **NAME***
[`string`](../../data-types.md) | Name of the list. An empty string is not allowed ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Description of the list. The default is an empty string ||
|| **SORT**
[`integer`](../../data-types.md) | Sort index of the list. The default is `500` ||
|| **ACTIVE**
[`string`](../../data-types.md) | List activity. Possible values:
- `Y` — active
- `N` — inactive, the [lists.get](./lists-get.md) method does not return such a list

The default is `Y` ||
|| **PICTURE**
[`array`](../../data-types.md) | Picture of the list in the `["file name with extension", "content in Base64"]` format, for example `["logo.png", "iVBORw0KGgo..."]`. For details on the format, see [How to Upload Files](../../files/how-to-upload-files.md#array).

The method does not accept an object of the `{"fileData": [...]}` form: the picture is not saved, and no error is returned ||
|| **BIZPROC**
[`string`](../../data-types.md) | Enables business processes for list elements. Possible values:
- `Y` — yes
- `N` — no

The default is `N` ||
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
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_CODE":"contracts","FIELDS":{"NAME":"Contracts","DESCRIPTION":"Register of contracts with counterparties","SORT":300,"BIZPROC":"Y"},"MESSAGES":{"ELEMENTS_NAME":"Contracts","ELEMENT_NAME":"Contract","ELEMENT_ADD":"Add contract","ELEMENT_EDIT":"Edit contract","ELEMENT_DELETE":"Delete contract","SECTIONS_NAME":"Sections","SECTION_ADD":"Add section","SECTION_EDIT":"Edit section","SECTION_DELETE":"Delete section"},"RIGHTS":{"U1271":"X"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_CODE":"contracts","FIELDS":{"NAME":"Contracts","DESCRIPTION":"Register of contracts with counterparties","SORT":300,"BIZPROC":"Y"},"MESSAGES":{"ELEMENTS_NAME":"Contracts","ELEMENT_NAME":"Contract","ELEMENT_ADD":"Add contract","ELEMENT_EDIT":"Edit contract","ELEMENT_DELETE":"Delete contract","SECTIONS_NAME":"Sections","SECTION_ADD":"Add section","SECTION_EDIT":"Edit section","SECTION_DELETE":"Delete section"},"RIGHTS":{"U1271":"X"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.add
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
        method: 'lists.add',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_CODE: 'contracts',
          FIELDS: {
            NAME: 'Contracts',
            DESCRIPTION: 'Register of contracts with counterparties',
            SORT: 300,
            BIZPROC: 'Y',
          },
          MESSAGES: {
            ELEMENTS_NAME: 'Contracts',
            ELEMENT_NAME: 'Contract',
            ELEMENT_ADD: 'Add contract',
            ELEMENT_EDIT: 'Edit contract',
            ELEMENT_DELETE: 'Delete contract',
            SECTIONS_NAME: 'Sections',
            SECTION_ADD: 'Add section',
            SECTION_EDIT: 'Edit section',
            SECTION_DELETE: 'Delete section',
          },
          RIGHTS: {
            'U1271': 'X',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created list with ID:', result)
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
      async function addList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.add',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_CODE: 'contracts',
              FIELDS: {
                NAME: 'Contracts',
                DESCRIPTION: 'Register of contracts with counterparties',
                SORT: 300,
                BIZPROC: 'Y',
              },
              MESSAGES: {
                ELEMENTS_NAME: 'Contracts',
                ELEMENT_NAME: 'Contract',
                ELEMENT_ADD: 'Add contract',
                ELEMENT_EDIT: 'Edit contract',
                ELEMENT_DELETE: 'Delete contract',
                SECTIONS_NAME: 'Sections',
                SECTION_ADD: 'Add section',
                SECTION_EDIT: 'Edit section',
                SECTION_DELETE: 'Delete section',
              },
              RIGHTS: {
                'U1271': 'X',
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
          console.info('Created list with ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "NAME": "Contracts",
        "DESCRIPTION": "Register of contracts with counterparties",
        "SORT": 300,
        "BIZPROC": "Y",
    }
    messages = {
        "ELEMENTS_NAME": "Contracts",
        "ELEMENT_NAME": "Contract",
        "ELEMENT_ADD": "Add a contract",
        "ELEMENT_EDIT": "Edit the contract",
        "ELEMENT_DELETE": "Delete the contract",
        "SECTIONS_NAME": "Sections",
        "SECTION_ADD": "Add a section",
        "SECTION_EDIT": "Edit the section",
        "SECTION_DELETE": "Delete the section",
    }
    rights = {
        "U1271": "X",
    }

    try:
        bitrix_response = client.lists.add(
            iblock_type_id="lists",
            iblock_code="contracts",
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
                'lists.add',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_CODE' => 'contracts',
                    'FIELDS' => [
                        'NAME' => 'Contracts',
                        'DESCRIPTION' => 'Register of contracts with counterparties',
                        'SORT' => 300,
                        'BIZPROC' => 'Y'
                    ],
                    'MESSAGES' => [
                        'ELEMENTS_NAME' => 'Contracts',
                        'ELEMENT_NAME' => 'Contract',
                        'ELEMENT_ADD' => 'Add contract',
                        'ELEMENT_EDIT' => 'Edit contract',
                        'ELEMENT_DELETE' => 'Delete contract',
                        'SECTIONS_NAME' => 'Sections',
                        'SECTION_ADD' => 'Add section',
                        'SECTION_EDIT' => 'Edit section',
                        'SECTION_DELETE' => 'Delete section'
                    ],
                    'RIGHTS' => [
                        'U1271' => 'X'
                    ]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
      'lists.add',
      {
         IBLOCK_TYPE_ID: 'lists',
         IBLOCK_CODE: 'contracts',
         FIELDS: {
           NAME: 'Contracts',
           DESCRIPTION: 'Register of contracts with counterparties',
           SORT: 300,
           BIZPROC: 'Y'
         },
         MESSAGES: {
           ELEMENTS_NAME: 'Contracts',
           ELEMENT_NAME: 'Contract',
           ELEMENT_ADD: 'Add contract',
           ELEMENT_EDIT: 'Edit contract',
           ELEMENT_DELETE: 'Delete contract',
           SECTIONS_NAME: 'Sections',
           SECTION_ADD: 'Add section',
           SECTION_EDIT: 'Edit section',
           SECTION_DELETE: 'Delete section'
         },
         RIGHTS: {
           'U1271': 'X',     // user with ID=1271 — full access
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
        'lists.add',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_CODE' => 'contracts',
            'FIELDS' => [
                'NAME' => 'Contracts',
                'DESCRIPTION' => 'Register of contracts with counterparties',
                'SORT' => 300,
                'BIZPROC' => 'Y'
            ],
            'MESSAGES' => [
                'ELEMENTS_NAME' => 'Contracts',
                'ELEMENT_NAME' => 'Contract',
                'ELEMENT_ADD' => 'Add contract',
                'ELEMENT_EDIT' => 'Edit contract',
                'ELEMENT_DELETE' => 'Delete contract',
                'SECTIONS_NAME' => 'Sections',
                'SECTION_ADD' => 'Add section',
                'SECTION_EDIT' => 'Edit section',
                'SECTION_DELETE' => 'Delete section'
            ],
            'RIGHTS' => [
                'U1271' => 'X'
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
    res, err := client.Core().Call(ctx, "lists.add", b24.Params{
    	"IBLOCK_TYPE_ID": "lists",
    	"IBLOCK_CODE":    "contracts",
    	"FIELDS": b24.Params{
    		"NAME":        "Contracts",
    		"DESCRIPTION": "Register of contracts with counterparties",
    		"SORT":        300,
    		"BIZPROC":     "Y",
    	},
    	"MESSAGES": b24.Params{
    		"ELEMENTS_NAME":  "Contracts",
    		"ELEMENT_NAME":   "Contract",
    		"ELEMENT_ADD":    "Add contract",
    		"ELEMENT_EDIT":   "Edit contract",
    		"ELEMENT_DELETE": "Delete contract",
    		"SECTIONS_NAME":  "Sections",
    		"SECTION_ADD":    "Add section",
    		"SECTION_EDIT":   "Edit section",
    		"SECTION_DELETE": "Delete section",
    	},
    	"RIGHTS": b24.Params{
    		"U1271": "X",
    	},
    })
    if err != nil {
    	return fmt.Errorf("lists.add: %w", err)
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
        "IBLOCK_CODE": "contracts",
        "FIELDS": {
            "NAME": "Contracts",
            "DESCRIPTION": "Register of contracts with counterparties",
            "SORT": 300,
            "BIZPROC": "Y"
        },
        "MESSAGES": {
            "ELEMENTS_NAME": "Contracts",
            "ELEMENT_NAME": "Contract",
            "ELEMENT_ADD": "Add contract",
            "ELEMENT_EDIT": "Edit contract",
            "ELEMENT_DELETE": "Delete contract",
            "SECTIONS_NAME": "Sections",
            "SECTION_ADD": "Add section",
            "SECTION_EDIT": "Edit section",
            "SECTION_DELETE": "Delete section"
        },
        "RIGHTS": {"U1271": "X"}
    });
    let result: Value = client.call_json("lists.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": 253,
    "time": {
        "start": 1796745415,
        "finish": 1796745415.094989,
        "duration": 0.09498906135559082,
        "processing": 0,
        "date_start": "2026-12-08T16:56:55+01:00",
        "date_finish": "2026-12-08T16:56:55+01:00",
        "operating_reset_at": 1796746015,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../../data-types.md) | Identifier of the created list. Pass it in the `IBLOCK_ID` parameter of `lists.*` methods ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "ERROR_IBLOCK_ALREADY_EXISTS",
    "error_description": "Iblock already exists"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_CODE" is missing | `IBLOCK_CODE` is not passed ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "NAME" is missing | The `NAME` field is not passed in `FIELDS`. If both `IBLOCK_CODE` and `NAME` are missing, the method reports only the missing `NAME` ||
|| `400` | `ERROR_IBLOCK_ALREADY_EXISTS` | Iblock already exists | An information block with this `IBLOCK_CODE` already exists. The check covers all information block types and is case-insensitive ||
|| `400` | `ERROR_ADD_IBLOCK` | Block name is not specified.<br> | An empty string is passed in `NAME`. The method also returns other information block field validation errors with this code ||
|| `400` | `ACCESS_DENIED` | Insufficient permission to view and edit the list. | Possible reasons:
- `IBLOCK_TYPE_ID` is not passed, or the passed type is not registered in the Universal Lists module
- for the `lists_socnet` type, `SOCNET_GROUP_ID` is not passed, the Lists tool is disabled in the group, or the user is not the group owner
- `SOCNET_GROUP_ID` is passed for the `lists` or `bitrix_processes` type
- the user does not have permission to manage lists of this type ||
|| `400` | `ACCESS_DENIED` | Access denied | The user does not have permission to view lists of the group from `SOCNET_GROUP_ID` ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Universal lists or processes are not available on the Bitrix24 plan ||
|| `400` | `0` | Internal error adding list. Try adding again. | A database error occurred while creating the list. Repeat the request ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./lists-update.md)
- [{#T}](./lists-get.md)
- [{#T}](./lists-delete.md)
- [{#T}](./lists-get-iblock-type-id.md)
- [{#T}](../fields/lists-field-add.md)
- [{#T}](../sections/lists-section-add.md)
- [{#T}](../elements/lists-element-add.md)
