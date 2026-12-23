# Get Chat Data im.dialog.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`im`](../scopes/permissions.md)
>
> Who can execute the method: a chat participant or a user with access to the chat, for example to the General chat

The method `im.dialog.get` retrieves information about a chat.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **DIALOG_ID***
[`string`](../data-types.md) | Chat identifier in the format:
- `chatXXX` — chat
- `sgXXX` — group or project chat
- `XXX` — personal chat user identifier

Examples: `chat1435`, `sg103` ||
|#

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"DIALOG_ID":"chat1435"}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.dialog.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"DIALOG_ID":"chat1435","auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.dialog.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ImDialogGetResult = {
      id: number
      parent_chat_id: number
      parent_message_id: number
      name: string
      description: string
      owner: number
      extranet: boolean
      avatar: string
      color: string
      type: string
      counter: number
      user_counter: number
      message_count: number
      unread_id: number
      restrictions: {
        avatar: boolean
        rename: boolean
        extend: boolean
        call: boolean
        mute: boolean
        leave: boolean
        leave_owner: boolean
        send: boolean
        user_list: boolean
        path?: string
        path_title?: string
      }
      last_message_id: number
      last_id: number
      marked_id: number
      disk_folder_id: number
      entity_type: string
      entity_id: string
      entity_data_1: string
      entity_data_2: string
      entity_data_3: string
      mute_list: number[]
      date_create: ISODate
      message_type: string
      public: string | { code: string; link: string }
      role: string
      entity_link: {
        type: string
        url: string
        id: string
      }
      text_field_enabled: boolean
      background_id: number | null
      permissions: {
        manage_users_add: string
        manage_users_delete: string
        manage_ui: string
        manage_settings: string
        manage_messages: string
        can_post: string
      }
      is_new: boolean
      readed_list: {
        user_id: number
        user_name: string
        message_id: number
        date: ISODate | null
      }[]
      manager_list: number[]
      last_message_views: {
        message_id: number
        first_viewers: {
          user_id: number
          user_name: string
          date: ISODate | null
        }[]
        count_of_viewers: number
      }
      dialog_id: string
    }

    try {
      const response = await $b24.actions.v2.call.make<ImDialogGetResult>({
        method: 'im.dialog.get',
        params: {
          DIALOG_ID: 'chat1435',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Dialog:', result.id, result.name, result.type, result.role)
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
      async function getDialog() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.dialog.get',
            params: {
              DIALOG_ID: 'chat1435',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Dialog:', result.id, result.name, result.type, result.role)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getDialog)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.im.dialog.get(
            dialog_id="chat1435",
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
                'im.dialog.get',
                [
                    'DIALOG_ID' => 'chat1435',
                ]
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

    ```js
    BX24.callMethod(
        'im.dialog.get',
        {
            DIALOG_ID: 'chat1435'
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error());
            }
            else
            {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'im.dialog.get',
        [
            'DIALOG_ID' => 'chat1435',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "im.dialog.get", b24.Params{
    	"DIALOG_ID": "chat1435",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("im.dialog.get: %w", err)
    }

    var item struct {
    	ID              b24.ID `json:"id"`
    	ParentChatID    int    `json:"parent_chat_id"`
    	ParentMessageID int    `json:"parent_message_id"`
    	Name            string `json:"name"`
    	Description     string `json:"description"`
    	Owner           int    `json:"owner"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.ParentChatID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"DIALOG_ID": "chat1435"});
    let result: Value = client.call_json("im.dialog.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "id": 1435,
        "parent_chat_id": 0,
        "parent_message_id": 0,
        "name": "Deal Chat",
        "description": "Discussion about the deal",
        "owner": 503,
        "extranet": false,
        "avatar": "",
        "color": "#f76187",
        "type": "crm",
        "counter": 0,
        "user_counter": 3,
        "message_count": 3,
        "unread_id": 0,
        "restrictions": {
            "avatar": false,
            "rename": false,
            "extend": true,
            "call": true,
            "mute": true,
            "leave": true,
            "leave_owner": false,
            "send": true,
            "user_list": true,
            "path": "",
            "path_title": ""
        },
        "last_message_id": 84477,
        "last_id": 84477,
        "marked_id": 0,
        "disk_folder_id": 0,
        "entity_type": "CRM",
        "entity_id": "DEAL|1663",
        "entity_data_1": "",
        "entity_data_2": "",
        "entity_data_3": "",
        "mute_list": [],
        "date_create": "2026-02-25T16:50:58+01:00",
        "message_type": "C",
        "public": "",
        "role": "owner",
        "entity_link": {
            "type": "DEAL",
            "url": "/crm/deal/details/1663/",
            "id": "DEAL|1663"
        },
        "text_field_enabled": true,
        "background_id": null,
        "permissions": {
            "manage_users_add": "member",
            "manage_users_delete": "manager",
            "manage_ui": "member",
            "manage_settings": "owner",
            "manage_messages": "member",
            "can_post": "member"
        },
        "is_new": false,
        "readed_list": [
            {
                "user_id": 103,
                "user_name": "John Smith",
                "message_id": 0,
                "date": null
            },
            {
                "user_id": 547,
                "user_name": "Peter Johnson",
                "message_id": 0,
                "date": null
            }
        ],
        "manager_list": [
            503
        ],
        "last_message_views": {
            "message_id": 84477,
            "first_viewers": [],
            "count_of_viewers": 0
        },
        "dialog_id": "chat1435"
    },
    "time": {
        "start": 1772030091,
        "finish": 1772030091.165223,
        "duration": 0.1652228832244873,
        "processing": 0,
        "date_start": "2026-02-25T17:34:51+01:00",
        "date_finish": "2026-02-25T17:34:51+01:00",
        "operating_reset_at": 1772030691,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../data-types.md) | Root object containing chat data [(detailed description)](#result-item) ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

#### Object result-item {#result-item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../data-types.md) | Chat identifier ||
|| **parent_chat_id**
[`integer`](../data-types.md) | Parent chat identifier ||
|| **parent_message_id**
[`integer`](../data-types.md) | Parent message identifier ||
|| **name**
[`string`](../data-types.md) | Chat name ||
|| **description**
[`string`](../data-types.md) | Chat description ||
|| **owner**
[`integer`](../data-types.md) | Chat owner identifier ||
|| **extranet**
[`boolean`](../data-types.md) | Indicator of external extranet user participation ||
|| **avatar**
[`string`](../data-types.md) | Link to the chat avatar ||
|| **color**
[`string`](../data-types.md) | Chat color in HEX format ||
|| **type**
[`string`](../data-types.md) | Chat type. Main values:
- `chat` — group chat
- `open` — open chat
- `private` — private chat
- `general` — the General chat
- `channel` — channel
- `openChannel` — open channel
- `generalChannel` — the Bitrix24 general channel
- `comment` — comments on a channel post
- `collab` — group, project, or collab chat
- `lines` — open line chat
- `copilot` — chat with BitrixGPT
- `tasksTask` — task chat in the [new task card](../tasks/tasks-new.md)
- `crm` — CRM item chat
- `tasks` — task chat in the old task card
- `calendar` — calendar event chat
- `mail` — email chat
- `call` — call chat
- `videoconf` — video conference chat
- `announcement` — announcement chat
- `sonetGroup` — group chat with the `SONET_GROUP` binding, for example one created with the [im.chat.add](./im-chat-add.md) method

If a group or open chat has a different `entity_type`, the field contains its value in camelCase, for example `thread` for `THREAD` ||
|| **counter**
[`integer`](../data-types.md) | Unread message counter ||
|| **user_counter**
[`integer`](../data-types.md) | Number of chat participants ||
|| **message_count**
[`integer`](../data-types.md) | Number of messages in the chat ||
|| **unread_id**
[`integer`](../data-types.md) | Identifier of the first unread message ||
|| **restrictions**
[`object`](../data-types.md) | Restrictions on actions in the chat [(detailed description)](#restrictions) ||
|| **last_message_id**
[`integer`](../data-types.md) | Identifier of the last message ||
|| **last_id**
[`integer`](../data-types.md) | Identifier of the last read message ||
|| **marked_id**
[`integer`](../data-types.md) | Identifier of the marked message ||
|| **disk_folder_id**
[`integer`](../data-types.md) | Identifier of the chat folder on Drive ||
|| **entity_type**
[`string`](../data-types.md) | External code of the chat: type ||
|| **entity_id**
[`string`](../data-types.md) | External code of the chat: identifier ||
|| **entity_data_1**
[`string`](../data-types.md) | External data 1 for the chat ||
|| **entity_data_2**
[`string`](../data-types.md) | External data 2 for the chat ||
|| **entity_data_3**
[`string`](../data-types.md) | External data 3 for the chat ||
|| **mute_list**
[`array`](../data-types.md) | List of users with notifications disabled ||
|| **date_create**
[`datetime`](../data-types.md) | Chat creation date in ATOM format ||
|| **message_type**
[`string`](../data-types.md) | Chat type code. Possible values:
- `P` — private chat
- `C` — group chat
- `O` — open chat
- `L` — open line chat
- `N` — channel
- `J` — open channel
- `T` — comments
- `A` — chat with BitrixGPT
- `B` — collab
- `E` — open collab
- `S` — system chat
- `X` — chat of an external module, for example a task chat in the new task card ||
|| **public**
[`string`](../data-types.md) \| [`object`](../data-types.md) | Public link to the chat. An empty string if there is no link. For a video conference — an object with the code `code` and the link `link` ||
|| **role**
[`string`](../data-types.md) | Current user's role in the chat:
- `owner` — owner
- `manager` — chat manager
- `member` — participant
- `guest` — can view the chat but is not a participant, for example in the General chat ||
|| **entity_link**
[`object`](../data-types.md) | Link to the related object [(detailed description)](#entity-link) ||
|| **text_field_enabled**
[`boolean`](../data-types.md) | Availability of the message input field ||
|| **background_id**
[`integer`](../data-types.md) | Identifier of the chat background. If not specified, the value is `null` ||
|| **permissions**
[`object`](../data-types.md) | Permissions for actions in the chat [(detailed description)](#permissions) ||
|| **is_new**
[`boolean`](../data-types.md) | Indicator of a new dialog ||
|| **readed_list**
[`array`](../data-types.md) | List of users and read statuses [(detailed description)](#readed-list-item) ||
|| **manager_list**
[`array`](../data-types.md) | List of chat manager identifiers ||
|| **last_message_views**
[`object`](../data-types.md) | Information about views of the last message [(detailed description)](#last-message-views) ||
|| **dialog_id**
[`string`](../data-types.md) | Identifier of the dialog passed in the `DIALOG_ID` parameter ||
|#

#### Object restrictions {#restrictions}

#|
|| **Name**
`type` | **Description** ||
|| **avatar**
[`boolean`](../data-types.md) | Availability of avatar change ||
|| **rename**
[`boolean`](../data-types.md) | Availability of name change ||
|| **extend**
[`boolean`](../data-types.md) | Availability of chat extension ||
|| **call**
[`boolean`](../data-types.md) | Availability of calls ||
|| **mute**
[`boolean`](../data-types.md) | Availability of notifications mute ||
|| **leave**
[`boolean`](../data-types.md) | Availability of leaving the chat ||
|| **leave_owner**
[`boolean`](../data-types.md) | Availability of owner leaving the chat ||
|| **send**
[`boolean`](../data-types.md) | Availability of message sending ||
|| **user_list**
[`boolean`](../data-types.md) | Availability of viewing the participant list ||
|| **path**
[`string`](../data-types.md) | Link to the chat. Not returned for every chat; a CRM chat, for example, has it ||
|| **path_title**
[`string`](../data-types.md) | Text of the link to the chat. Returned together with `path` ||
|#

#### Object entity_link {#entity-link}

#|
|| **Name**
`type` | **Description** ||
|| **type**
[`string`](../data-types.md) | Type of the related object ||
|| **url**
[`string`](../data-types.md) | Link to the related object ||
|| **id**
[`string`](../data-types.md) | Identifier of the related object ||
|#

#### Object permissions {#permissions}

Each field of the object shows which group of participants the action is available to:

- `member` — all chat participants
- `manager` — the chat owner and administrators
- `owner` — only the chat owner

#|
|| **Name**
`type` | **Description** ||
|| **manage_users_add**
[`string`](../data-types.md) | Permission to add participants ||
|| **manage_users_delete**
[`string`](../data-types.md) | Permission to remove participants ||
|| **manage_ui**
[`string`](../data-types.md) | Permission to change the chat appearance: title, color, and avatar ||
|| **manage_settings**
[`string`](../data-types.md) | Permission to manage chat settings ||
|| **manage_messages**
[`string`](../data-types.md) | Permission to manage messages ||
|| **can_post**
[`string`](../data-types.md) | Permission to send messages ||
|#

#### Object readed_list {#readed-list-item}

#|
|| **Name**
`type` | **Description** ||
|| **user_id**
[`integer`](../data-types.md) | User identifier ||
|| **user_name**
[`string`](../data-types.md) | User name ||
|| **message_id**
[`integer`](../data-types.md) | Identifier of the last read message ||
|| **date**
[`datetime`](../data-types.md) | Read date. If not specified, the value is `null` ||
|#

#### Object last_message_views {#last-message-views}

#|
|| **Name**
`type` | **Description** ||
|| **message_id**
[`integer`](../data-types.md) | Identifier of the message ||
|| **first_viewers**
[`array`](../data-types.md) | List of first viewers ||
|| **count_of_viewers**
[`integer`](../data-types.md) | Number of views ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "DIALOG_ID_EMPTY",
    "error_description": "Dialog ID can't be empty"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `DIALOG_ID_EMPTY` | Dialog ID can't be empty | `DIALOG_ID` not provided, or the value has an invalid format ||
|| `403` | `ACCESS_ERROR` | You do not have access to the specified dialog | Insufficient rights to view the dialog ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./im-chat-add.md)
- [{#T}](./im-chat-get.md)
- [{#T}](./im-recent-get.md)
- [{#T}](./im-recent-list.md)