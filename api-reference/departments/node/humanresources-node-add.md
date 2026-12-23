# Create Department humanresources.node.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "Add new departments" or "Add new teams" permission

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The method `humanresources.node.add` creates a new department or team.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **type***
[`string`](../../data-types.md) | The type of the structure element being created.

Possible values:

- `DEPARTMENT` — department
- `TEAM` — team ||
|| **name***
[`string`](../../data-types.md) | The name of the department or team ||
|| **parentId***
[`integer`](../../data-types.md) | Identifier of the parent department or team. A department can only be created inside another department, and a team can be created inside a department or another team.

The identifier can be obtained using the [humanresources.node.list](./humanresources-node-list.md) method. ||
|| **description**
[`string`](../../data-types.md) | Description of the department or team ||
|| **colorName**
[`string`](../../data-types.md) | The color of the team.

Possible values:

- `blue` — blue
- `green` — green
- `cyan` — cyan
- `orange` — orange
- `purple` — purple
- `pink` — pink

The method does not validate the value: it stores any other string without an error ||
|| **userIds**
[`object`](../../data-types.md) | Users to be added to the department or team. [Description of the object structure](#userids)

User identifiers can be obtained using the [user.get](../../user/user-get.md) method. If there is no user with the given identifier, the method does not add them and does not return an error ||
|| **moveUsersToNode**
[`boolean`](../../data-types.md) | Determines whether to transfer users from `userIds` to the new department.

Possible values:

- `true` — users will be removed from the previous department and moved to the new department
- `false` — users will only be added to the new department

Default: `false`

Use if `type` is `DEPARTMENT`. ||
|| **createChat**
[`boolean`](../../data-types.md) | Determines whether to create a new chat for the department or team.

Possible values:

- `true` — create a chat
- `false` — do not create a chat

Default: `false` ||
|| **bindingChatIds**
[`array`](../../data-types.md) | An array of identifiers of existing chats to be linked to the department or team.

Chat identifiers can be obtained using the [im.recent.list](../../chats/im-recent-list.md) method. ||
|| **createChannel**
[`boolean`](../../data-types.md) | Determines whether to create a new channel for the department or team.

Possible values:

- `true` — create a channel
- `false` — do not create a channel

Default: `false` ||
|| **bindingChannelIds**
[`array`](../../data-types.md) | An array of identifiers of existing channels to be linked to the department or team.

Channel identifiers can be obtained using the [im.recent.list](../../chats/im-recent-list.md) method. ||
|| **createCollab**
[`boolean`](../../data-types.md) | Determines whether to create a new collaboration for the department or team if collaborations are available in the plan.

Possible values:

- `true` — create a collaboration
- `false` — do not create a collaboration

Default: `false` ||
|| **bindingCollabIds**
[`array`](../../data-types.md) | An array of identifiers of existing collaborations to be linked to the department or team.

Collaboration identifiers can be obtained using the [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md) method. ||
|| **settings**
[`object`](../../data-types.md) | Roles that approve workflow results and receive work reports. [Description of the object structure](#settings).

The method stores any roles, even invalid ones. If you need validation, specify the settings after creation with the [humanresources.node.settings.update](./humanresources-node-settings-update.md) method: it returns an error if a role is not suitable. Its key names and value format are different ||
|#

### Parameter userIds {#userids}

#|
|| **Name**
`type` | **Description** ||
|| **MEMBER_HEAD**
[`array`](../../data-types.md) | Identifiers of department heads ||
|| **MEMBER_DEPUTY_HEAD**
[`array`](../../data-types.md) | Identifiers of deputy heads of the department ||
|| **MEMBER_EMPLOYEE**
[`array`](../../data-types.md) | Identifiers of department employees ||
|| **MEMBER_TEAM_HEAD**
[`array`](../../data-types.md) | Identifiers of team leaders ||
|| **MEMBER_TEAM_DEPUTY_HEAD**
[`array`](../../data-types.md) | Identifiers of deputy team leaders ||
|| **MEMBER_TEAM_EMPLOYEE**
[`array`](../../data-types.md) | Identifiers of team members ||
|#

### Parameter settings {#settings}

Pass the `BUSINESS_PROC_AUTHORITY` and `REPORTS_AUTHORITY` keys in the object. If a key is unknown, the method returns the `Invalid setting type.` error and does not create the department or team.

Pass roles as an array under the `values` key, for example, `{"BUSINESS_PROC_AUTHORITY": {"values": ["HEAD", "DEPUTY_HEAD"]}}`. If you pass an array without `values`, the method creates the department or team but does not store the setting and does not return an error.

#|
|| **Name**
`type` | **Description** ||
|| **BUSINESS_PROC_AUTHORITY**
[`object`](../../data-types.md) | Roles that approve workflow results of the department or team. Pass them in the `values` array.

Allowed roles:

- for a department — `HEAD`, `DEPUTY_HEAD`
- for a team — `HEAD`, `TEAM_HEAD`, `TEAM_EMPLOYEE` ||
|| **REPORTS_AUTHORITY**
[`object`](../../data-types.md) | Roles that receive work reports from employees of the department or team. Pass them in the `values` array.

Allowed roles:

- for a department — `HEAD`, `DEPUTY_HEAD`
- for a team — `HEAD`, `DEPUTY_HEAD`, `ALL_DEPARTMENT_HEADS`, `TEAM_HEAD`, `TEAM_DEPUTY`, `TEAM_EMPLOYEE` ||
|#

For the meaning of each role, see [Roles in Settings](./humanresources-node-settings-update.md#roles). The [humanresources.node.settings.get](./humanresources-node-settings-get.md) method returns the stored settings.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/humanresources.node.add`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"type":"DEPARTMENT","name":"Marketing Department","parentId":1,"description":"Responsible for promotion","userIds":{"MEMBER_HEAD":[7],"MEMBER_EMPLOYEE":[12,15]},"moveUsersToNode":true,"createChat":true,"bindingChatIds":[31],"settings":{"BUSINESS_PROC_AUTHORITY":{"values":["HEAD","DEPUTY_HEAD"]},"REPORTS_AUTHORITY":{"values":["HEAD"]}}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.node.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"type":"DEPARTMENT","name":"Marketing Department","parentId":1,"description":"Responsible for promotion","userIds":{"MEMBER_HEAD":[7],"MEMBER_EMPLOYEE":[12,15]},"moveUsersToNode":true,"createChat":true,"bindingChatIds":[31],"settings":{"BUSINESS_PROC_AUTHORITY":{"values":["HEAD","DEPUTY_HEAD"]},"REPORTS_AUTHORITY":{"values":["HEAD"]}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.node.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NodeAddResult = {
      id: number
      name: string
      type: string
      structureId: number
      parentId: number
      description: string
      accessCode: string | null
      userCount: number
      colorName: string | null
      xmlId: string | null
      createdAt: ISODate | null
      updatedAt: ISODate | null
      members: Array<{
        userId: number
        name: string
        workPosition: string | null
        role: string
        avatar: string
        url: string
      }>
    }

    try {
      const response = await $b24.actions.v3.call.make<NodeAddResult>({
        method: 'humanresources.node.add',
        params: {
          type: 'DEPARTMENT',
          name: 'Marketing department',
          parentId: 1,
          description: 'Handles promotion',
          userIds: {
            MEMBER_HEAD: [7],
            MEMBER_EMPLOYEE: [12, 15],
          },
          moveUsersToNode: true,
          createChat: true,
          bindingChatIds: [31],
          settings: {
            BUSINESS_PROC_AUTHORITY: { values: ['HEAD', 'DEPUTY_HEAD'] },
            REPORTS_AUTHORITY: { values: ['HEAD'] },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Node created:', result.id, result.name, result.type)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function addNode() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.node.add',
            params: {
              type: 'DEPARTMENT',
              name: 'Marketing department',
              parentId: 1,
              description: 'Handles promotion',
              userIds: {
                MEMBER_HEAD: [7],
                MEMBER_EMPLOYEE: [12, 15],
              },
              moveUsersToNode: true,
              createChat: true,
              bindingChatIds: [31],
              settings: {
                BUSINESS_PROC_AUTHORITY: { values: ['HEAD', 'DEPUTY_HEAD'] },
                REPORTS_AUTHORITY: { values: ['HEAD'] },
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
          console.info('Node created:', result.id, result.name, result.type)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addNode)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    user_ids = {
        "MEMBER_HEAD": [
            7,
        ],
        "MEMBER_EMPLOYEE": [
            12,
            15,
        ],
    }

    settings = {
        "BUSINESS_PROC_AUTHORITY": {
            "values": [
                "HEAD",
                "DEPUTY_HEAD",
            ],
        },
        "REPORTS_AUTHORITY": {
            "values": [
                "HEAD",
            ],
        },
    }

    try:
        bitrix_response = client.humanresources.node.add(
            type='DEPARTMENT',
            name='Marketing department',
            parent_id=1,
            description='Responsible for promotion',
            user_ids=user_ids,
            move_users_to_node=True,
            create_chat=True,
            binding_chat_ids=[
                31,
            ],
            settings=settings,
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
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'humanresources.node.add',
                [
                    'type' => 'DEPARTMENT',
                    'name' => 'Marketing Department',
                    'parentId' => 1,
                    'description' => 'Responsible for promotion',
                    'userIds' => [
                        'MEMBER_HEAD' => [7],
                        'MEMBER_EMPLOYEE' => [12, 15],
                    ],
                    'moveUsersToNode' => true,
                    'createChat' => true,
                    'bindingChatIds' => [31],
                    'settings' => [
                        'BUSINESS_PROC_AUTHORITY' => ['values' => ['HEAD', 'DEPUTY_HEAD']],
                        'REPORTS_AUTHORITY' => ['values' => ['HEAD']],
                    ],
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error creating department: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'humanresources.node.add',
        {
            type: 'DEPARTMENT',
            name: 'Marketing Department',
            parentId: 1,
            description: 'Responsible for promotion',
            userIds: {
                MEMBER_HEAD: [7],
                MEMBER_EMPLOYEE: [12, 15]
            },
            moveUsersToNode: true,
            createChat: true,
            bindingChatIds: [31],
            settings: {
                BUSINESS_PROC_AUTHORITY: { values: ['HEAD', 'DEPUTY_HEAD'] },
                REPORTS_AUTHORITY: { values: ['HEAD'] }
            }
        },
        function(result){
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'humanresources.node.add',
        [
            'type' => 'DEPARTMENT',
            'name' => 'Marketing Department',
            'parentId' => 1,
            'description' => 'Responsible for promotion',
            'userIds' => [
                'MEMBER_HEAD' => [7],
                'MEMBER_EMPLOYEE' => [12, 15]
            ],
            'moveUsersToNode' => true,
            'createChat' => true,
            'bindingChatIds' => [31],
            'settings' => [
                'BUSINESS_PROC_AUTHORITY' => ['values' => ['HEAD', 'DEPUTY_HEAD']],
                'REPORTS_AUTHORITY' => ['values' => ['HEAD']]
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "humanresources.node.add", b24.Params{
    	"type":        "DEPARTMENT",
    	"name":        "Marketing Department",
    	"parentId":    1,
    	"description": "Responsible for promotion",
    	"userIds": b24.Params{
    		"MEMBER_HEAD":     []int{7},
    		"MEMBER_EMPLOYEE": []int{12, 15},
    	},
    	"moveUsersToNode": true,
    	"createChat":      true,
    	"bindingChatIds":  []int{31},
    	"settings": b24.Params{
    		"BUSINESS_PROC_AUTHORITY": b24.Params{"values": []string{"HEAD", "DEPUTY_HEAD"}},
    		"REPORTS_AUTHORITY":       b24.Params{"values": []string{"HEAD"}},
    	},
    })
    if err != nil {
    	return fmt.Errorf("humanresources.node.add: %w", err)
    }

    var item struct {
    	ID          b24.ID `json:"id"`
    	Name        string `json:"name"`
    	Type        string `json:"type"`
    	StructureID b24.ID `json:"structureId"`
    	ParentID    b24.ID `json:"parentId"`
    	Description string `json:"description"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.Name)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "type": "DEPARTMENT",
        "name": "Marketing Department",
        "parentId": 1,
        "description": "Responsible for promotion",
        "userIds": {"MEMBER_HEAD": [7], "MEMBER_EMPLOYEE": [12, 15]},
        "moveUsersToNode": true,
        "createChat": true,
        "bindingChatIds": [31],
        "createChannel": false,
        "createCollab": false,
        "settings": {
            "BUSINESS_PROC_AUTHORITY": {"values": ["HEAD", "DEPUTY_HEAD"]},
            "REPORTS_AUTHORITY": {"values": ["HEAD"]}
        }
    });
    let result: Value = client.call_json("humanresources.node.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "id": 44,
        "name": "Marketing Department",
        "type": "DEPARTMENT",
        "structureId": 1,
        "parentId": 1,
        "description": "Responsible for promotion",
        "accessCode": null,
        "userCount": 3,
        "colorName": null,
        "xmlId": null,
        "createdAt": null,
        "updatedAt": null,
        "members": [
            {
                "userId": 7,
                "name": "Anna Smith",
                "workPosition": "Head of Marketing Department",
                "role": "MEMBER_HEAD",
                "avatar": "https://example.bitrix24.com/upload/main/1/avatar.jpg",
                "url": "/company/personal/user/7/"
            },
            {
                "userId": 12,
                "name": "John Doe",
                "workPosition": "Marketer",
                "role": "MEMBER_EMPLOYEE",
                "avatar": "",
                "url": "/company/personal/user/12/"
            },
            {
                "userId": 15,
                "name": "Maria Weber",
                "workPosition": null,
                "role": "MEMBER_EMPLOYEE",
                "avatar": "",
                "url": "/company/personal/user/15/"
            }
        ]
    },
    "time": {
        "start": 1780388120,
        "finish": 1780388120.645321,
        "duration": 0.6453211307525635,
        "processing": 0.6032140254974365,
        "date_start": "2026-06-02T11:15:20+02:00",
        "date_finish": "2026-06-02T11:15:20+02:00",
        "operating_reset_at": 1780388720,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object containing data of the created structure element ||
|| **id**
[`integer`](../../data-types.md) | Identifier of the created department or team ||
|| **name**
[`string`](../../data-types.md) | Name of the department or team ||
|| **type**
[`string`](../../data-types.md) | Type of the structure element: `DEPARTMENT` — department, `TEAM` — team ||
|| **structureId**
[`integer`](../../data-types.md) | Identifier of the company structure ||
|| **parentId**
[`integer`](../../data-types.md) | Identifier of the parent department or team ||
|| **description**
[`string`](../../data-types.md) | Description of the department or team. If not specified, the value is an empty string ||
|| **accessCode**
[`string`](../../data-types.md) | Code that identifies the department or team when access permissions are assigned, for example, `SN44`. It may be `null` immediately after creation; in this case, retrieve the code with the [humanresources.node.get](./humanresources-node-get.md) method ||
|| **userCount**
[`integer`](../../data-types.md) | Number of users in the department or team ||
|| **colorName**
[`string`](../../data-types.md) | Team color. If not specified, the value is `null` ||
|| **xmlId**
[`string`](../../data-types.md) | External identifier of the department or team. If not specified, the value is `null` ||
|| **createdAt**
[`datetime`](../../data-types.md) | Date and time when the department or team was created. The value may be `null` immediately after creation ||
|| **updatedAt**
[`datetime`](../../data-types.md) | Date and time when the department or team was last updated. The value may be `null` immediately after creation ||
|| **members**
[`array`](../../data-types.md) | Users added to the department or team [(detailed description)](#members). If there are none, the value is `[]` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Members Array Element {#members}

#|
|| **Name**
`type` | **Description** ||
|| **userId**
[`integer`](../../data-types.md) | User identifier ||
|| **name**
[`string`](../../data-types.md) | User's first and last name ||
|| **workPosition**
[`string`](../../data-types.md) | Job title. If not specified, the value is `null` or an empty string ||
|| **role**
[`string`](../../data-types.md) | User role in the department or team. The values match the keys of the [userIds](#userids) object, for example, `MEMBER_HEAD` ||
|| **avatar**
[`string`](../../data-types.md) | Link to the user's photo. If there is no photo, the value is an empty string ||
|| **url**
[`string`](../../data-types.md) | Relative link to the user's profile, for example `/company/personal/user/7/` ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating the request object",
        "validation": [
            {
                "message": "Parameter \"name\" is required.",
                "field": "MISSING_NAME"
            }
        ]
    }
}
```

{% include notitle [error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

The `field` key of the `validation` object may contain a reason code, for example, `MISSING_NAME`, instead of the parameter name.

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `MISSING_NAME` | Parameter "name" is required. | Pass the name of the department or team ||
|| `MISSING_PARENTID` | Parameter "parentId" is required. | Pass the identifier of the parent department or team ||
|| `MISSING_TYPE` | Parameter "type" is required. | Pass `type` with the value `DEPARTMENT` or `TEAM` ||
|| `INVALID_TYPE` | Invalid "type" value. Allowed: DEPARTMENT, TEAM. | Use `DEPARTMENT` for a department or `TEAM` for a team ||
|| `-` | The parent type does not match the type of the node being created. | A department cannot be created inside a team. Pass a department identifier in `parentId` ||
|| `settings` | Invalid setting type. | Pass only the `BUSINESS_PROC_AUTHORITY` and `REPORTS_AUTHORITY` keys in `settings` ||
|| `STRUCTURE_NOT_FOUND` | Default structure not found. | Check that the company structure has been created and is accessible ||
|#

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP Status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Access denied | Check that the user has permission to create a department or team under the specified parent ||
|#

Error Code: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`, HTTP Status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Insufficient permissions: required scope is missing | Check the `humanresources` scope ||
|#

#### Data Not Found Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Entity with ID `#ID#` was not found | There is no department or team with the identifier from `parentId`. Check the identifier using the [humanresources.node.list](./humanresources-node-list.md) method. If the ID in the error text is `0`, zero or a non-numeric value was passed in `parentId` ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./humanresources-node-get.md)
- [{#T}](./humanresources-node-edit.md)
- [{#T}](./humanresources-node-list.md)
- [{#T}](./index.md)
