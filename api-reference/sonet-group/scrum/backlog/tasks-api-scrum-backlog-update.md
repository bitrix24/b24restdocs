# Update backlog tasks.api.scrum.backlog.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`task`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to view and edit project tasks

The method `tasks.api.scrum.backlog.update` updates the backlog.

Changing `fields.groupId` moves the backlog to another group. The move requires permissions to view and edit tasks in both the source and target groups, as well as permission to manage sprints. The target group must be a Scrum without its own backlog, and the backlog being moved must contain no tasks.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../data-types.md) | Backlog identifier. 

You can obtain it using the method [tasks.api.scrum.backlog.get](./tasks-api-scrum-backlog-get.md) ||
|| **fields***
[`object`](../../../data-types.md) | Backlog fields to update [(detailed description)](#fields) ||
|#

### Fields Parameter {#fields}

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **groupId**
[`integer`](../../../data-types.md) | Identifier of the group to which the backlog belongs.

The group identifier can be obtained when creating a new group [sonet_group.create](../../sonet-group-create.md) or when retrieving a list of existing groups [socialnetwork.api.workgroup.list](../../socialnetwork-api-workgroup-list.md) ||
|| **createdBy**
[`integer`](../../../data-types.md) | Identifier of the user who will create the backlog ||
|| **modifiedBy**
[`integer`](../../../data-types.md) | Identifier of the user who will modify the backlog ||
|#

The method returns the passed `createdBy` value but does not store it when updating the backlog: the next [tasks.api.scrum.backlog.get](./tasks-api-scrum-backlog-get.md) call returns the previous value. If `modifiedBy` is omitted, the `update` response contains `0`, while the stored value remains unchanged.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1, "fields": {"groupId": 125, "createdBy": 6}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/tasks.api.scrum.backlog.update
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1, "fields": {"groupId": 125, "createdBy": 6}, "auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/tasks.api.scrum.backlog.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type BacklogUpdateResult = {
      id: number
      groupId: number
      createdBy: number
      modifiedBy: number
    }

    try {
      const response = await $b24.actions.v2.call.make<BacklogUpdateResult>({
        method: 'tasks.api.scrum.backlog.update',
        params: {
          id: 1,
          fields: {
            groupId: 125,
            createdBy: 6,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.id, result.groupId, result.createdBy, result.modifiedBy)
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
      async function updateBacklog() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'tasks.api.scrum.backlog.update',
            params: {
              id: 1,
              fields: {
                groupId: 125,
                createdBy: 6,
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
          console.info(result.id, result.groupId, result.createdBy, result.modifiedBy)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateBacklog)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.tasks.api.scrum.backlog.update(
            bitrix_id=1,
            fields={
                "groupId": 125,
                "createdBy": 6,
            },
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
                'tasks.api.scrum.backlog.update',
                [
                    'id' => 1,
                    'fields' => [
                        'groupId'   => 125,
                        'createdBy' => 6,
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Backlog ID: ' . $result['id'];
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating backlog: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'tasks.api.scrum.backlog.update',
        {
            "id": 1,
            "fields": {
                "groupId": 125,
                "createdBy": 6,
            },
        },
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'tasks.api.scrum.backlog.update',
        [
            'id' => 1,
            'fields' => [
                'groupId' => 125,
                'createdBy' => 6,
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "tasks.api.scrum.backlog.update", b24.Params{
    	"id": 1,
    	"fields": b24.Params{
    		"groupId":   125,
    		"createdBy": 6,
    	},
    })
    if err != nil {
    	return fmt.Errorf("tasks.api.scrum.backlog.update: %w", err)
    }

    var item struct {
    	ID         b24.ID `json:"id"`
    	GroupID    b24.ID `json:"groupId"`
    	CreatedBy  int    `json:"createdBy"`
    	ModifiedBy int    `json:"modifiedBy"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.GroupID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 1, "fields": {"groupId": 125, "createdBy": 6}});
    let result: Value = client.call_json("tasks.api.scrum.backlog.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "id": 1,
        "groupId": 125,
        "createdBy": 6,
        "modifiedBy": 1
    },
    "time":{
        "start":1712137817.343984,
        "finish":1712137817.605804,
        "duration":0.26182007789611816,
        "processing":0.018325090408325195,
        "date_start":"2024-04-03T12:50:17+02:00",
        "date_finish":"2024-04-03T12:50:17+02:00"
    }
}
```

## Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Updated backlog [(detailed description)](#result) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

### Result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../../data-types.md) | Backlog identifier ||
|| **groupId**
[`integer`](../../../data-types.md) | Identifier of the group for which the backlog was created ||
|| **createdBy**
[`integer`](../../../data-types.md) | Identifier of the user who created the backlog ||
|| **modifiedBy**
[`integer`](../../../data-types.md) | Identifier of the user who modified the backlog ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error":0,
    "error_description":"Access denied"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Error Message** | **Description** ||
|| `100` | Could not find value for parameter {fields} | Required parameter `fields` not provided ||
|| `0` | Backlog id not found | The backlog identifier `id` was not provided ||
|| `0` | Backlog not found | Invalid backlog identifier provided ||
|| `0` | Access denied | The user does not have permission to edit tasks of the Scrum the backlog belongs to, or of the Scrum from `fields.groupId`. Permission to view tasks is not enough ||
|| `0` | It is forbidden move a backlog with items | The backlog cannot be moved to another group if it contains tasks ||
|| `0` | The target group already has a backlog | The target group already has a backlog ||
|| `0` | createdBy user not found | The provided user identifier is invalid. For example, a user with such an identifier does not exist ||
|| `0` | modifiedBy user not found | The provided user identifier is invalid. For example, a user with such an identifier does not exist ||
|| `0` | Unable to update backlog | Could not update the backlog ||
|| `0` | Unknown error | Other error ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./tasks-api-scrum-backlog-add.md)
- [{#T}](./tasks-api-scrum-backlog-get.md)
- [{#T}](./tasks-api-scrum-backlog-delete.md)
- [{#T}](./tasks-api-scrum-backlog-get-fields.md)
