# Get Department Participants humanresources.node.member.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "View departments" or "View teams" permission

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The method `humanresources.node.member.list` returns the participants of a department or team: user identifier, name, position, role, avatar, and profile link.

The list includes only direct participants: the method does not return employees of child departments and teams. Participants are listed in the order in which they were added to the department or team, and this order does not change between requests.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **nodeId***
[`integer`](../../data-types.md) | Identifier of the department or team, a positive number.

The identifier can be obtained using the [humanresources.node.list](../node/humanresources-node-list.md) method ||
|| **select**
[`array`](../../data-types.md) | Fields to return.

Possible values:

- `userId` — user identifier
- `name` — first and last name
- `workPosition` — position
- `role` — role in the department or team
- `avatar` — photo link
- `url` — profile link

If the parameter is not provided, the method returns all fields ||
|| **pagination**
[`object`](../../data-types.md) | Pagination. [Object description](#pagination) ||
|#

The method accepts no other parameters: for example, `filter` causes the `Only nodeId, pagination and select are allowed.` error.

### Pagination Parameter {#pagination}

#|
|| **Name**
`type` | **Description** ||
|| **limit**
[`integer`](../../data-types.md) | Number of participants per page. Values greater than `1000` are reduced to `1000`.

Default: `50` ||
|| **page**
[`integer`](../../data-types.md) | Page number, starting from `1`. If `page` is provided, the `offset` parameter is ignored ||
|| **offset**
[`integer`](../../data-types.md) | Number of participants to skip from the beginning of the list ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/humanresources.node.member.list`

{% endnote %}

The examples retrieve the first page of participants of department `15`: up to 50 people with their identifier, name, position, and role.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"nodeId":15,"select":["userId","name","workPosition","role"],"pagination":{"limit":50,"page":1}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.node.member.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -H "Authorization: Bearer **put_access_token_here**" \
    -d '{"nodeId":15,"select":["userId","name","workPosition","role"],"pagination":{"limit":50,"page":1}}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.node.member.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NodeMember = {
      userId: number
      name: string | null
      workPosition: string | null
      role: string | null
    }

    type NodeMemberListResult = {
      items: NodeMember[]
    }

    try {
      const response = await $b24.actions.v3.call.make<NodeMemberListResult>({
        method: 'humanresources.node.member.list',
        params: {
          nodeId: 15,
          select: ['userId', 'name', 'workPosition', 'role'],
          pagination: {
            limit: 50,
            page: 1,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        for (const member of result.items) {
          console.info(member.userId, member.name, member.role)
        }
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
      async function listNodeMembers() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.node.member.list',
            params: {
              nodeId: 15,
              select: ['userId', 'name', 'workPosition', 'role'],
              pagination: {
                limit: 50,
                page: 1,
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
          result.items.forEach((member) => {
            console.info(member.userId, member.name, member.role)
          })
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listNodeMembers)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via the client token's `call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "humanresources.node.member.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "nodeId": 15,
                "select": ["userId", "name", "workPosition", "role"],
                "pagination": {
                    "limit": 50,
                    "page": 1,
                },
            },
            prefer_version=3,
        )
        for member in response["result"]["items"]:
            print(member["userId"], member["name"], member["role"])
    except BitrixAPIError as error:
        print(
            "Bitrix API error",
            f"code: {error.code}",
            f"message: {error.error.message}",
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
                'humanresources.node.member.list',
                [
                    'nodeId' => 15,
                    'select' => ['userId', 'name', 'workPosition', 'role'],
                    'pagination' => [
                        'limit' => 50,
                        'page' => 1,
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
        echo 'Error getting node members: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'humanresources.node.member.list',
        {
            nodeId: 15,
            select: ['userId', 'name', 'workPosition', 'role'],
            pagination: {
                limit: 50,
                page: 1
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
        'humanresources.node.member.list',
        [
            'nodeId' => 15,
            'select' => ['userId', 'name', 'workPosition', 'role'],
            'pagination' => [
                'limit' => 50,
                'page' => 1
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
    res, err := client.Core().Call(ctx, "humanresources.node.member.list", b24.Params{
    	"nodeId": 15,
    	"select": []string{"userId", "name", "workPosition", "role"},
    	"pagination": b24.Params{
    		"limit": 50,
    		"page":  1,
    	},
    })
    if err != nil {
    	return fmt.Errorf("humanresources.node.member.list: %w", err)
    }

    var list struct {
    	Items []struct {
    		UserID       b24.ID  `json:"userId"`
    		Name         *string `json:"name"`
    		WorkPosition *string `json:"workPosition"`
    		Role         *string `json:"role"`
    	} `json:"items"`
    }
    if err := json.Unmarshal(res.Result, &list); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, member := range list.Items {
    	fmt.Println(member.UserID)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "nodeId": 15,
        "select": ["userId", "name", "workPosition", "role"],
        "pagination": {"limit": 50, "page": 1}
    });
    let result: Value = client.call_json("humanresources.node.member.list", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "items": [
            {
                "userId": 7,
                "name": "Anna Schmidt",
                "workPosition": "Head of Sales Department",
                "role": "MEMBER_HEAD"
            },
            {
                "userId": 12,
                "name": "Klaus Weber",
                "workPosition": null,
                "role": "MEMBER_EMPLOYEE"
            }
        ]
    },
    "time": {
        "start": 1797329860,
        "finish": 1797329860.284512,
        "duration": 0.2845120429992676,
        "processing": 0.2311549186706543,
        "date_start": "2026-12-15T13:17:40+01:00",
        "date_finish": "2026-12-15T13:17:40+01:00",
        "operating_reset_at": 1797330460,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object containing the response data ||
|| **items**
[`array`](../../data-types.md) | Participants of the department or team [(detailed description)](#items). If there are no participants or the page is empty — `[]`. The response does not contain the total number of participants ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Items Array Element {#items}

#|
|| **Name**
`type` | **Description** ||
|| **userId**
[`integer`](../../data-types.md) | User identifier ||
|| **name**
[`string`](../../data-types.md) | User's first and last name ||
|| **workPosition**
[`string`](../../data-types.md) | Position. If not filled in — `null` ||
|| **role**
[`string`](../../data-types.md) | Participant's role. For a participant with several roles, the highest one is returned: head, then deputy head, then employee.

Department roles:

- `MEMBER_HEAD` — department head
- `MEMBER_DEPUTY_HEAD` — deputy head of the department
- `MEMBER_EMPLOYEE` — department employee

Team roles:

- `MEMBER_TEAM_HEAD` — team leader
- `MEMBER_TEAM_DEPUTY_HEAD` — deputy team leader
- `MEMBER_TEAM_EMPLOYEE` — team member ||
|| **avatar**
[`string`](../../data-types.md) | Link to the user's photo or to the default avatar ||
|| **url**
[`string`](../../data-types.md) | Relative link to the user's profile, for example `/company/personal/user/7/` ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Entity with ID `15` was not found"
    }
}
```

{% include notitle [error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `nodeId` | Required field `nodeId` is not specified | Add `nodeId` to the request body ||
|| `nodeId` | Field `nodeId` requires data type `positive integer` for this request | Provide the identifier as a positive integer ||
|| `-` | Only nodeId, pagination and select are allowed. | Remove other parameters from the request, for example `filter` or `order` ||
|#

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP Status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Access denied | The user does not have permission to view the department or team ||
|#

Error Code: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`, HTTP Status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Insufficient access permissions: required scope is missing | Check the `humanresources` scope ||
|#

#### Data Not Found Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Entity with ID `#ID#` was not found | There is no department or team with this `nodeId`. Check the identifier using the [humanresources.node.list](../node/humanresources-node-list.md) method ||
|#

#### Errors in the `select` Parameter

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `select` | Unknown field `#FIELD#` found in entity `NodeMemberDto` | Provide only the `userId`, `name`, `workPosition`, `role`, `avatar`, `url` fields in `select` ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./humanresources-node-member-add.md)
- [{#T}](./humanresources-node-member-set.md)
- [{#T}](./index.md)
