# Get Communications of the humanresources.node.communication.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "View Departments" or "View Teams" access permission.

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The method `humanresources.node.communication.list` returns chats, channels, and collabs associated with a department or team.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Identifier of the department or team.

The identifier can be obtained using the [humanresources.node.list](../node/humanresources-node-list.md) method. ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

```plaintext
https://{installation_address}/rest/api/{user_id}/{webhook_token}/humanresources.node.communication.list
```

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.node.communication.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.node.communication.list
    ```


- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type CommunicationItem = {
      avatar: string | null
      color?: string
      dialogId: string
      hasAccess: boolean
      id: number
      isExtranet?: boolean
      originalNodeId: number | null
      subtitle: string
      title: string
      type: string
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NodeCommunicationListResult = {
      channels: CommunicationItem[]
      channelsNoAccess: number
      chats: CommunicationItem[]
      chatsNoAccess: number
      collabs: CommunicationItem[]
      collabsNoAccess: number
    }

    try {
      const response = await $b24.actions.v3.call.make<NodeCommunicationListResult>({
        method: 'humanresources.node.communication.list',
        params: {
          id: 15,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(
          'Channels:', result.channels,
          'Chats:', result.chats,
          'Collabs:', result.collabs
        )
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
      async function fetchNodeCommunications() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.node.communication.list',
            params: {
              id: 15,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(
            'Channels:', result.channels,
            'Chats:', result.chats,
            'Collabs:', result.collabs
          )
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchNodeCommunications)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "humanresources.node.communication.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 15,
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
                'humanresources.node.communication.list',
                [
                    'id' => 15,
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
        'humanresources.node.communication.list',
        {
            id: 15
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
        'humanresources.node.communication.list',
        [
            'id' => 15,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "humanresources.node.communication.list", b24.Params{
    	"id": 15,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("humanresources.node.communication.list: %w", err)
    }

    type communication struct {
    	ID             int    `json:"id"`
    	DialogID       string `json:"dialogId"`
    	Title          string `json:"title"`
    	Type           string `json:"type"`
    	OriginalNodeID *int   `json:"originalNodeId"`
    }

    var item struct {
    	Chats            []communication `json:"chats"`
    	Channels         []communication `json:"channels"`
    	Collabs          []communication `json:"collabs"`
    	ChatsNoAccess    int             `json:"chatsNoAccess"`
    	ChannelsNoAccess int             `json:"channelsNoAccess"`
    	CollabsNoAccess  int             `json:"collabsNoAccess"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, c := range append(append(item.Chats, item.Channels...), item.Collabs...) {
    	fmt.Println(c.Type, c.ID, c.DialogID, c.Title)
    }
    fmt.Println(item.ChatsNoAccess, item.ChannelsNoAccess, item.CollabsNoAccess)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"id": 15});
    let result: Value = client.call_json("humanresources.node.communication.list", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "channels": [
            {
                "avatar": "",
                "color": "#8474c8",
                "dialogId": "chat21",
                "hasAccess": true,
                "id": 21,
                "isExtranet": false,
                "originalNodeId": null,
                "subtitle": "Private channel",
                "title": "Department channel",
                "type": "CHANNEL"
            }
        ],
        "channelsNoAccess": 0,
        "chats": [
            {
                "avatar": "",
                "color": "#1eb4aa",
                "dialogId": "chat22",
                "hasAccess": true,
                "id": 22,
                "isExtranet": false,
                "originalNodeId": null,
                "subtitle": "Private chat",
                "title": "Department chat",
                "type": "CHAT"
            }
        ],
        "chatsNoAccess": 0,
        "collabs": [
            {
                "avatar": null,
                "dialogId": "chat23",
                "hasAccess": true,
                "id": 23,
                "originalNodeId": null,
                "subtitle": "Collab",
                "title": "Department collab",
                "type": "COLLAB"
            }
        ],
        "collabsNoAccess": 0
    },
    "time": {
        "start": 1780407000,
        "finish": 1780407000.104211,
        "duration": 0.10421109199523926,
        "processing": 0.08111310005187988,
        "date_start": "2026-06-02T16:30:00+02:00",
        "date_finish": "2026-06-02T16:30:00+02:00",
        "operating_reset_at": 1780407600,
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
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **chats[]**
[`array`](../../data-types.md) | Array of chats associated with the department or team [(detailed description)](#communication) ||
|| **chatsNoAccess**
[`integer`](../../data-types.md) | Number of associated chats not accessible to the current user ||
|| **channels[]**
[`array`](../../data-types.md) | Array of channels associated with the department or team [(detailed description)](#communication) ||
|| **channelsNoAccess**
[`integer`](../../data-types.md) | Number of associated channels not accessible to the current user ||
|| **collabs[]**
[`array`](../../data-types.md) | Array of collabs associated with the department or team [(detailed description)](#communication) ||
|| **collabsNoAccess**
[`integer`](../../data-types.md) | Number of associated collabs not accessible to the current user ||
|#

If the chat module is unavailable, the method returns only empty `chats`, `channels`, and `collabs` arrays, without the `chatsNoAccess`, `channelsNoAccess`, and `collabsNoAccess` fields.

#### Communication Object {#communication}

Elements of the `chats`, `channels`, and `collabs` arrays contain only communications available to the current user, so the `hasAccess` field in them is always `true`. The number of inaccessible communications is returned in the `chatsNoAccess`, `channelsNoAccess`, and `collabsNoAccess` fields.

#|
|| **Name**
`type` | **Description** ||
|| **avatar**
[`string`](../../data-types.md) | Link to the communication avatar. If there is no avatar, an empty string is returned for chats and channels, and `null` for collabs ||
|| **color**
[`string`](../../data-types.md) | Color of the communication. This field is returned for chats and channels ||
|| **dialogId**
[`string`](../../data-types.md) | Identifier of the dialog ||
|| **hasAccess**
[`boolean`](../../data-types.md) | Indicator of the current user's access to the communication. Always `true` in the method response, because inaccessible communications are not included in the arrays ||
|| **id**
[`integer`](../../data-types.md) | Identifier of the communication ||
|| **isExtranet**
[`boolean`](../../data-types.md) | Indicator of extranet communication. This field is returned for chats and channels ||
|| **originalNodeId**
[`integer`](../../data-types.md) | Identifier of the department or team to which the communication is bound directly, if it is inherited from another department or team. If the communication is bound directly to the requested department or team, `null` is returned ||
|| **subtitle**
[`string`](../../data-types.md) | Subtitle of the communication ||
|| **title**
[`string`](../../data-types.md) | Title of the communication ||
|| **type**
[`string`](../../data-types.md) | Type of communication.

Possible values:

- `CHAT` — chat
- `CHANNEL` — channel
- `COLLAB` — collab ||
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
                "message": "Parameter \"id\" is required.",
                "field": "MISSING_ID"
            }
        ]
    }
}
```

{% include notitle [error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

Errors are checked in the following order: required parameter, existence of the department or team, user permissions.

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

The `field` key of the `validation` object contains a reason code, not a parameter name.

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `MISSING_ID` | Parameter "id" is required. | Pass the identifier of the department or team in `id` ||
|#

#### Data Not Found Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Entity with ID `999` was not found | There is no department or team with the identifier from `id`. Specify an existing identifier ||
|#

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Access denied | Check the "View departments" or "View teams" permission ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./humanresources-node-communication-edit.md)
- [{#T}](./index.md)
