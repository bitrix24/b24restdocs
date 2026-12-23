# Add backlog in Scrum tasks.api.scrum.backlog.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`task`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to view and edit project tasks

The method `tasks.api.scrum.backlog.add` adds a backlog in Scrum.

It may be necessary to create a backlog during import after creating the Scrum.

A group can have only one backlog. If one already exists, the method returns `Backlog already added`.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../../data-types.md) | An object containing records about the group and user (detailed description provided below) in the following structure:

```js
"fields": {
    "groupId": value,
    "createdBy": value,
    "modifiedBy": value,
}    
```
||
|#

### Parameter fields

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **groupId***
[`integer`](../../../data-types.md) | The identifier of the group for which the backlog is created.

The group identifier can be obtained when creating a new group [sonet_group.create](../../sonet-group-create.md) or when retrieving a list of existing groups [socialnetwork.api.workgroup.list](../../socialnetwork-api-workgroup-list.md) ||
|| **createdBy***
[`integer`](../../../data-types.md) | The ID of the user on whose behalf the backlog is created. If omitted, the backlog cannot be created ||
|| **modifiedBy**
[`integer`](../../../data-types.md) | The ID of the user who modified the backlog. If omitted, the method returns `0` ||
|#

When creating a backlog, the stored `modifiedBy` field is set to `createdBy`, even if a different `modifiedBy` value is passed. The `add` response returns the passed `modifiedBy` value, or `0` if the field was omitted.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields": {"groupId": 1, "createdBy": 1}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/tasks.api.scrum.backlog.add
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields": {"groupId": 1, "createdBy": 1}, "auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/tasks.api.scrum.backlog.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type BacklogAddResult = {
      id: number
      groupId: number
      createdBy: number
      modifiedBy: number
    }

    try {
      const response = await $b24.actions.v2.call.make<BacklogAddResult>({
        method: 'tasks.api.scrum.backlog.add',
        params: {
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
        console.info('Backlog created:', result.id, 'for group:', result.groupId)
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
      async function addBacklog() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'tasks.api.scrum.backlog.add',
            params: {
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
          console.info('Backlog created:', result.id, 'for group:', result.groupId)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addBacklog)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.tasks.api.scrum.backlog.add(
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
                'tasks.api.scrum.backlog.add',
                [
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
        echo 'Error adding backlog: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'tasks.api.scrum.backlog.add',{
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
    'tasks.api.scrum.backlog.add',
        [
            'fields' => [
                'groupId' => 1,
                'createdBy' => 1,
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
    res, err := client.Core().Call(ctx, "tasks.api.scrum.backlog.add", b24.Params{
    	"fields": b24.Params{
    		"groupId":   1,
    		"createdBy": 1,
    	},
    })
    if err != nil {
    	return fmt.Errorf("tasks.api.scrum.backlog.add: %w", err)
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
    let params = json!({"fields": {"groupId": 1, "createdBy": 1}});
    let result: Value = client.call_json("tasks.api.scrum.backlog.add", &params).await?;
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
        "modifiedBy": 0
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
[`object`](../../../data-types.md) | Created backlog [(detailed description)](#result) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

### Result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../../data-types.md) | The identifier of the backlog ||
|| **groupId**
[`integer`](../../../data-types.md) | The identifier of the group for which the backlog was created ||
|| **createdBy**
[`integer`](../../../data-types.md) | The identifier of the user who created the backlog ||
|| **modifiedBy**
[`integer`](../../../data-types.md) | The identifier of the user who modified the backlog ||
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
|| `0` | Group id not found | The group identifier `groupId` was not provided ||
|| `0` | Backlog already added | The group already has a backlog ||
|| `0` | Access denied | Missing appropriate access permissions ||
|| `0` | createdBy user not found | The provided user identifier is invalid. For example, a user with such an identifier does not exist ||
|| `0` | modifiedBy user not found | The provided user identifier is invalid. For example, a user with such an identifier does not exist ||
|| `0` | Unable to add backlog | Could not create the backlog, including when `createdBy` was omitted ||
|| `0` | Unknown error | Another error ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./tasks-api-scrum-backlog-update.md)
- [{#T}](./tasks-api-scrum-backlog-get.md)
- [{#T}](./tasks-api-scrum-backlog-delete.md)
- [{#T}](./tasks-api-scrum-backlog-get-fields.md)
