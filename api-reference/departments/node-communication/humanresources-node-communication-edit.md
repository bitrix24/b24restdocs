# Edit Communications of the humanresources.node.communication.edit

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the permission to manage communications of the relevant type: "Manage department chats", "Manage department channels", "Manage department collabs", or the same permission for a team

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The method `humanresources.node.communication.edit` binds, unbinds, or creates a chat, channel, or collab for a department or team.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **nodeId***
[`integer`](../../data-types.md) | Identifier of the department or team.

The identifier can be obtained using the [humanresources.node.list](../node/humanresources-node-list.md) method. ||
|| **communicationType***
[`string`](../../data-types.md) | Type of communication.

Possible values:

- `CHAT` — chat
- `CHANNEL` — channel
- `COLLAB` — collab

The value is case-insensitive, for example `chat` ||
|| **createDefault**
[`boolean`](../../data-types.md) | Creates a default communication for the department or team. The heads of the department or team become its members. If there is no head, the communication is not created

Possible values:

- `true` — create default communication
- `false` — do not create default communication

Default is `false` ||
|| **ids**
[`array`](../../data-types.md) | An array of numeric identifiers of communications to bind, for example `[22]`. Default is `[]`.

Identifiers of chats and channels can be obtained using the [im.recent.list](../../chats/im-recent-list.md) method, and identifiers of collabs can be obtained using the [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md) method. ||
|| **removeIds**
[`array`](../../data-types.md) | An array of numeric identifiers of communications to unbind, for example `[18]`. Default is `[]`.

Identifiers of related communications can be obtained using the [humanresources.node.communication.list](./humanresources-node-communication-list.md) method. ||
|| **withChildren**
[`boolean`](../../data-types.md) | Applies the change to child departments and teams.

Possible values:

- `true` — apply the change to child departments and teams
- `false` — apply the change only to the department or team specified in the `nodeId` parameter

Default is `false` ||
|#

{% note warning "" %}

The method does not verify that the communications from `ids` were bound. Nonexistent identifiers, communications the current user has no access to, and communications of a different type, for example a chat with `communicationType` = `CHANNEL`, are skipped without an error, and the method returns `success: true`. Check the result using the [humanresources.node.communication.list](./humanresources-node-communication-list.md) method.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

```plaintext
https://{installation_address}/rest/api/{user_id}/{webhook_token}/humanresources.node.communication.edit
```

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"nodeId":15,"communicationType":"CHAT","ids":[22],"removeIds":[18],"createDefault":false,"withChildren":false}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.node.communication.edit
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"nodeId":15,"communicationType":"CHAT","ids":[22],"removeIds":[18],"createDefault":false,"withChildren":false,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.node.communication.edit
    ```


- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NodeCommunicationEditResult = {
      success: boolean
    }

    try {
      const response = await $b24.actions.v3.call.make<NodeCommunicationEditResult>({
        method: 'humanresources.node.communication.edit',
        params: {
          nodeId: 15,
          communicationType: 'CHAT',
          ids: [22],
          removeIds: [18],
          createDefault: false,
          withChildren: false,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Communication edited successfully:', result.success)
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
      async function editNodeCommunication() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.node.communication.edit',
            params: {
              nodeId: 15,
              communicationType: 'CHAT',
              ids: [22],
              removeIds: [18],
              createDefault: false,
              withChildren: false,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Communication edited successfully:', result.success)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', editNodeCommunication)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "humanresources.node.communication.edit"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "nodeId": 15,
                "communicationType": "CHAT",
                "ids": [22],
                "removeIds": [18],
                "createDefault": False,
                "withChildren": False,
            },
            prefer_version=3,
        )
        result = response["result"]
        print(result)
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
                'humanresources.node.communication.edit',
                [
                    'nodeId' => 15,
                    'communicationType' => 'CHAT',
                    'ids' => [22],
                    'removeIds' => [18],
                    'createDefault' => false,
                    'withChildren' => false,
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
        'humanresources.node.communication.edit',
        {
            nodeId: 15,
            communicationType: 'CHAT',
            ids: [22],
            removeIds: [18],
            createDefault: false,
            withChildren: false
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
        'humanresources.node.communication.edit',
        [
            'nodeId' => 15,
            'communicationType' => 'CHAT',
            'ids' => [22],
            'removeIds' => [18],
            'createDefault' => false,
            'withChildren' => false,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "humanresources.node.communication.edit", b24.Params{
    	"nodeId":            15,
    	"communicationType": "CHAT",
    	"ids":               []int{22},
    	"removeIds":         []int{18},
    	"createDefault":     false,
    	"withChildren":      false,
    })
    if err != nil {
    	return fmt.Errorf("humanresources.node.communication.edit: %w", err)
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
        "communicationType": "CHAT",
        "ids": [22],
        "removeIds": [18],
        "createDefault": false,
        "withChildren": false
    });
    let result: Value = client.call_json("humanresources.node.communication.edit", &params).await?;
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
        "start": 1780407100,
        "finish": 1780407100.186404,
        "duration": 0.18640398979187012,
        "processing": 0.1328411102294922,
        "date_start": "2026-06-02T16:31:40+02:00",
        "date_finish": "2026-06-02T16:31:40+02:00",
        "operating_reset_at": 1780407700,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response [(detailed description)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

#### Result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **success**
[`boolean`](../../data-types.md) | Value `true` if the request was processed. It does not confirm that all communications from `ids` were bound ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error during request object validation",
        "validation": [
            {
                "message": "Parameter \"communicationType\" is required.",
                "field": "MISSING_COMMUNICATIONTYPE"
            }
        ]
    }
}
```

{% include notitle [error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

Errors are checked in the following order: required parameters, existence of the department or team, user permissions.

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

The `field` key of the `validation` object contains a reason code, not a parameter name.

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `MISSING_NODEID` | Parameter "nodeId" is required. | Pass the identifier of the department or team in `nodeId` ||
|| `MISSING_COMMUNICATIONTYPE` | Parameter "communicationType" is required. | Pass the communication type in `communicationType` ||
|| `INVALID_COMMUNICATIONTYPE` | Invalid "communicationType" value. Allowed: CHAT, CHANNEL, COLLAB. | Pass one of the values `CHAT`, `CHANNEL`, `COLLAB` in `communicationType` ||
|#

#### Data Not Found Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Entity with ID `999` was not found | There is no department or team with the identifier from `nodeId`. Specify an existing identifier ||
|#

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Access denied | Check the permission to manage communications of the relevant type, for example "Manage department chats" or "Manage team collabs" ||
|#

#### Internal Error for an Invalid ids Format

If you pass a string instead of an array or non-numeric values, for example `["abc"]`, in `ids` or `removeIds`, the method returns HTTP status **500** and the `INTERNAL_SERVER_ERROR` error with the text `Internal server error`. Pass an array of numbers.

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./humanresources-node-communication-list.md)
- [{#T}](./index.md)
