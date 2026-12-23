# Update the Composition of Participants in humanresources.node.member.set

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "Add Employees to Department" or "Add Participants to Team" access permission.

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The method `humanresources.node.member.set` sets the full composition of participants in a department or team by roles: it adds new participants, changes roles, and removes those not included in the request.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **nodeId***
[`integer`](../../data-types.md) | Identifier of the department or team.

The identifier can be obtained using the [humanresources.node.list](../node/humanresources-node-list.md) method ||
|| **userIds***
[`object`](../../data-types.md) | An object where the key is a role code and the value is an array of user identifiers, for example `{"MEMBER_HEAD": [7], "MEMBER_EMPLOYEE": [18, 25]}`. [Description of the object structure](#userids)

The method adds new participants, updates roles of existing ones, and removes users from the department or team who are not present in the input `userIds` object. If a role is not passed, participants with this role are removed as well. Users are not removed from other departments and teams.

The method works only with users who already belong to at least one department in the company structure. The method skips other identifiers, such as non-existent ones, without an error.

An employee cannot be removed from a department if it is their only department. In this case, the method returns the `MEMBER_DELETE_FAILED` error and removes no one. New participants and changed roles are still retained.

User identifiers can be obtained using the [user.get](../../user/user-get.md) method ||
|#

### Parameter userIds {#userids}

Pass roles that match the object type in `nodeId`: for a department — `MEMBER_HEAD`, `MEMBER_DEPUTY_HEAD`, `MEMBER_EMPLOYEE`; for a team — `MEMBER_TEAM_HEAD`, `MEMBER_TEAM_DEPUTY_HEAD`, `MEMBER_TEAM_EMPLOYEE`. A role of the other type returns the `INVALID_ROLE` error. Each key is optional, and its value is an array of user identifiers.

#|
|| **Name**
`type` | **Description** ||
|| **MEMBER_HEAD**
[`array`](../../data-types.md) | Identifiers of department heads ||
|| **MEMBER_DEPUTY_HEAD**
[`array`](../../data-types.md) | Identifiers of deputy department heads ||
|| **MEMBER_EMPLOYEE**
[`array`](../../data-types.md) | Identifiers of department employees ||
|| **MEMBER_TEAM_HEAD**
[`array`](../../data-types.md) | Identifiers of team leaders ||
|| **MEMBER_TEAM_DEPUTY_HEAD**
[`array`](../../data-types.md) | Identifiers of deputy team leaders ||
|| **MEMBER_TEAM_EMPLOYEE**
[`array`](../../data-types.md) | Identifiers of team participants ||
|#

{% note warning "" %}

If no employees remain in `userIds` after validation — for example, all arrays are empty or contain only non-existent users — the method removes all participants from the department or team. Before calling the method, make sure the request includes everyone who should remain

{% endnote %}

## Code Examples

{% include [Note on Examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/humanresources.node.member.set`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"nodeId":15,"userIds":{"MEMBER_HEAD":[7],"MEMBER_DEPUTY_HEAD":[12],"MEMBER_EMPLOYEE":[18,25,31]}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.node.member.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"nodeId":15,"userIds":{"MEMBER_HEAD":[7],"MEMBER_DEPUTY_HEAD":[12],"MEMBER_EMPLOYEE":[18,25,31]},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.node.member.set
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NodeMemberSetResult = {
      success: boolean
    }

    try {
      const response = await $b24.actions.v3.call.make<NodeMemberSetResult>({
        method: 'humanresources.node.member.set',
        params: {
          nodeId: 15,
          userIds: {
            MEMBER_HEAD: [7],
            MEMBER_DEPUTY_HEAD: [12],
            MEMBER_EMPLOYEE: [18, 25, 31],
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.success)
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
      async function setNodeMembers() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.node.member.set',
            params: {
              nodeId: 15,
              userIds: {
                MEMBER_HEAD: [7],
                MEMBER_DEPUTY_HEAD: [12],
                MEMBER_EMPLOYEE: [18, 25, 31],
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
          console.info(result.success)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', setNodeMembers)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    user_ids = {
        "MEMBER_HEAD": [
            7,
        ],
        "MEMBER_DEPUTY_HEAD": [
            12,
        ],
        "MEMBER_EMPLOYEE": [
            18,
            25,
            31,
        ],
    }

    try:
        bitrix_response = client.humanresources.node.member.set(
            node_id=15,
            user_ids=user_ids,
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
                'humanresources.node.member.set',
                [
                    'nodeId' => 15,
                    'userIds' => [
                        'MEMBER_HEAD' => [7],
                        'MEMBER_DEPUTY_HEAD' => [12],
                        'MEMBER_EMPLOYEE' => [18, 25, 31],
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
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'humanresources.node.member.set',
        {
            nodeId: 15,
            userIds: {
                MEMBER_HEAD: [7],
                MEMBER_DEPUTY_HEAD: [12],
                MEMBER_EMPLOYEE: [18, 25, 31]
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
        'humanresources.node.member.set',
        [
            'nodeId' => 15,
            'userIds' => [
                'MEMBER_HEAD' => [7],
                'MEMBER_DEPUTY_HEAD' => [12],
                'MEMBER_EMPLOYEE' => [18, 25, 31]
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
    res, err := client.Core().Call(ctx, "humanresources.node.member.set", b24.Params{
    	"nodeId": 15,
    	"userIds": b24.Params{
    		"MEMBER_HEAD":        []int{7},
    		"MEMBER_DEPUTY_HEAD": []int{12},
    		"MEMBER_EMPLOYEE":    []int{18, 25, 31},
    	},
    })
    if err != nil {
    	return fmt.Errorf("humanresources.node.member.set: %w", err)
    }

    var item struct {
    	Success bool `json:"success"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Success)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "nodeId": 15,
        "userIds": {
            "MEMBER_HEAD": [7],
            "MEMBER_DEPUTY_HEAD": [12],
            "MEMBER_EMPLOYEE": [18, 25, 31]
        }
    });
    let result: Value = client.call_json("humanresources.node.member.set", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "success": true
    },
    "time": {
        "start": 1780405900,
        "finish": 1780405900.242662,
        "duration": 0.2426619529724121,
        "processing": 0.19870305061340332,
        "date_start": "2026-06-02T16:11:40+02:00",
        "date_finish": "2026-06-02T16:11:40+02:00",
        "operating_reset_at": 1780406500,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object containing the result of the operation ||
|| **success**
[`boolean`](../../data-types.md) | Value `true` if the request passed validation and the method saved the changes. The method returns `true` even if some identifiers are skipped because the users do not belong to any department ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating request object.",
        "validation": [
            {
                "message": "Invalid roles: MEMBER_OWNER. Allowed: MEMBER_HEAD, MEMBER_DEPUTY_HEAD, MEMBER_EMPLOYEE.",
                "field": "INVALID_ROLE"
            }
        ]
    }
}
```

{% include notitle [error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

Errors are checked in the following order: required parameters, existence of the department or team, user permissions, role validity.

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

The `field` key of the `validation` object contains a reason code, not the parameter name.

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `MISSING_NODEID` | Parameter "nodeId" is required. | Provide the identifier of the department or team ||
|| `MISSING_USERIDS` | Parameter "userIds" is required and must be a non-empty array. | Provide an object with roles and user lists ||
|| `INVALID_ROLE` | Invalid roles: MEMBER_OWNER. Allowed: MEMBER_HEAD, MEMBER_DEPUTY_HEAD, MEMBER_EMPLOYEE. | A key of the `userIds` object does not match the object type in `nodeId`. Provide only the roles listed after `Allowed` ||
|| `MEMBER_DELETE_FAILED` | Cannot remove employee from their only department. | This department is the only one for an employee who is not listed in `userIds`. Add the employee to another department using the [humanresources.node.member.add](./humanresources-node-member-add.md) method or move them using the [humanresources.node.member.move](./humanresources-node-member-move.md) method, then repeat the request. New participants and changed roles from the first request are already retained, and the repeated request will not change them ||
|| `MEMBER_DELETE_FAILED` | Could not remove the employee because their data is being updated. Please try again later. | Another operation is changing the employee's data at the moment. Repeat the request later ||
|#

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Access denied | Check that the user has permission to modify the composition of participants in this department or team ||
|#

Error Code: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Insufficient access permissions: required scope is missing | Add the `humanresources` scope to the webhook or application ||
|#

#### Data Not Found Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Entity with ID `15` was not found | Provide the identifier of an existing department or team. A string instead of a number in `nodeId` is converted to `0`, and the method returns this error as well ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./humanresources-node-member-add.md)
- [{#T}](./humanresources-node-member-remove.md)
- [{#T}](./index.md)
