# Get a Shortened List of Recent Chats im.recent.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`im`](../scopes/permissions.md)
>
> Who can execute the method: any user

The method `im.recent.get` retrieves a list of the user's recent chats.

The method returns chats updated in the last 30 days as a single array, without pagination. To refresh a list you have already loaded, pass `LAST_SYNC_DATE`: the method returns only the changes since that date, but no older than 7 days. Chats from the Open Channels queue are included in the result regardless of their update date and `LAST_SYNC_DATE`. To retrieve the list page by page or with filters, for example only unread chats or only channels, use the [im.recent.list](./im-recent-list.md) method.

## Method Parameters

#|
|| **Name**
`type` | **Description** ||
|| **SKIP_OPENLINES**
[`string`](../data-types.md) | Skip chats from Open Channels.

Possible values:
- `Y` — yes
- `N` — no ||
|| **SKIP_CHAT**
[`string`](../data-types.md) | Skip group chats.

Possible values:
- `Y` — yes
- `N` — no

The parameter removes only regular group chats. Collab, task, and Open Channels chats remain in the list ||
|| **SKIP_DIALOG**
[`string`](../data-types.md) | Skip one-on-one dialogs.

Possible values:
- `Y` — yes
- `N` — no ||
|| **LAST_UPDATE**
[`datetime`](../data-types.md) | Deprecated synonym of `LAST_SYNC_DATE`. If both parameters are passed, the method uses `LAST_UPDATE` ||
|| **ONLY_OPENLINES**
[`string`](../data-types.md) | Select only chats from Open Channels.

Possible values:
- `Y` — yes
- `N` — no

If you pass `Y`, the method ignores `SKIP_OPENLINES`, `SKIP_CHAT`, `SKIP_DIALOG`, and `LAST_SYNC_DATE` and does not limit the list to 30 days ||
|| **LAST_SYNC_DATE**
[`datetime`](../data-types.md) | Date of the previous retrieval in [ATOM](https://www.php.net/manual/en/class.datetimeinterface.php#datetimeinterface.constants.atom) (ISO-8601) format to load changes that occurred in the list since the specified date.

The retrieval returns data no older than 7 days ||
|#

## Code Examples

{% include [Examples Note](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"SKIP_OPENLINES":"Y","LAST_UPDATE":"2026-02-25T18:30:00+01:00"}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.recent.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"SKIP_OPENLINES":"Y","LAST_UPDATE":"2026-02-25T18:30:00+01:00","auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.recent.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each item returned in result[]
    type ImRecentItem = {
      id: string | number
      chat_id: number
      type: string
      title: string
      counter: number
      last_id: number
      pinned: boolean
      unread: boolean
      has_reminder: boolean
      date_update: ISODate
      date_last_activity: ISODate
      avatar: {
        url: string
        color: string
      }
      message: {
        id: number
        text: string
        file: boolean | { id: number; type: string; name: string; is_voice_note: boolean; duration: number | null }
        author_id: number
        attach: boolean | string
        sticker: Record<string, unknown> | null
        date: ISODate
        status: string
        uuid?: string | null
        block: boolean
      }
      chat: Record<string, unknown>
      user: { id: number }
      options: unknown[]
    }

    try {
      const response = await $b24.actions.v2.call.make<ImRecentItem[]>({
        method: 'im.recent.get',
        params: {
          SKIP_OPENLINES: 'Y',
          LAST_UPDATE: '2026-02-25T18:30:00+01:00',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Recent chats count:', result.length, 'First chat title:', result[0]?.title)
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
      async function getRecentChats() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.recent.get',
            params: {
              SKIP_OPENLINES: 'Y',
              LAST_UPDATE: '2026-02-25T18:30:00+01:00',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Recent chats count:', result.length, 'First chat title:', result[0]?.title)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getRecentChats)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.im.recent.get(
            skip_openlines=True,
            last_update="2026-02-25T18:30:00+01:00",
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
                'im.recent.get',
                [
                    'SKIP_OPENLINES' => 'Y',
                    'LAST_UPDATE' => '2026-02-25T18:30:00+01:00',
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
        'im.recent.get',
        {
            SKIP_OPENLINES: 'Y',
            LAST_UPDATE: '2026-02-25T18:30:00+01:00'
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
        'im.recent.get',
        [
            'SKIP_OPENLINES' => 'Y',
            'LAST_UPDATE' => '2026-02-25T18:30:00+01:00',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "im.recent.get", b24.Params{
    	"SKIP_OPENLINES": "Y",
    	"LAST_UPDATE":    "2026-02-25T18:30:00+01:00",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("im.recent.get: %w", err)
    }

    var items []struct {
    	ID      any    `json:"id"`
    	ChatID  int    `json:"chat_id"`
    	Type    string `json:"type"`
    	Title   string `json:"title"`
    	Counter int    `json:"counter"`
    	LastID  int    `json:"last_id"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.ChatID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "SKIP_OPENLINES": "Y",
        "LAST_UPDATE": "2026-02-25T18:30:00+01:00"
    });
    let result: Value = client.call_json("im.recent.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": [
        {
            "id": "chat1451",
            "chat_id": 1451,
            "type": "chat",
            "avatar": {
                "url": "",
                "color": "#df532d"
            },
            "title": "Maximally Complete Task Template",
            "message": {
                "id": 84501,
                "text": "John Doe created a task [Attachment]",
                "file": false,
                "author_id": 0,
                "attach": true,
                "sticker": null,
                "date": "2026-02-26T00:01:26+03:00",
                "status": "received",
                "uuid": null,
                "block": false
            },
            "counter": 0,
            "last_id": 84501,
            "pinned": false,
            "unread": false,
            "has_reminder": false,
            "date_update": "2026-02-26T00:01:26+03:00",
            "date_last_activity": "2026-02-26T00:01:26+03:00",
            "chat": {
                "id": 1451,
                "parent_chat_id": 0,
                "parent_message_id": 0,
                "name": "Maximally Complete Task Template",
                "owner": 503,
                "extranet": false,
                "contains_collaber": false,
                "avatar": "",
                "color": "#df532d",
                "type": "tasksTask",
                "entity_type": "TASKS_TASK",
                "entity_id": "8293",
                "entity_data_1": "",
                "entity_data_2": "",
                "entity_data_3": "",
                "mute_list": [],
                "manager_list": [
                    503
                ],
                "date_create": "2026-02-26T00:01:26+03:00",
                "message_type": "X",
                "user_counter": 4,
                "restrictions": {
                    "avatar": true,
                    "rename": true,
                    "extend": true,
                    "call": true,
                    "mute": true,
                    "leave": true,
                    "leave_owner": true,
                    "send": true,
                    "user_list": true
                },
                "role": "OWNER",
                "text_field_enabled": true,
                "background_id": null,
                "entity_link": {
                    "type": "TASKS",
                    "url": "/company/personal/user/503/tasks/task/view/8293/?ta_sec=chat_tasks&ta_el=view_button",
                    "id": "8293"
                },
                "permissions": {
                    "manage_users_add": "member",
                    "manage_users_delete": "manager",
                    "manage_ui": "member",
                    "manage_settings": "owner",
                    "manage_messages": "member",
                    "can_post": "member"
                },
                "public": ""
            },
            "user": {
                "id": 0
            },
            "options": []
        },
        {
            "id": "chat1449",
            "chat_id": 1449,
            "type": "chat",
            "avatar": {
                "url": "",
                "color": "#ab7761"
            },
            "title": "Maximally Complete Task Template",
            "message": {
                "id": 84499,
                "text": "John Doe created a task [Attachment]",
                "file": false,
                "author_id": 0,
                "attach": true,
                "sticker": null,
                "date": "2026-02-26T00:01:25+03:00",
                "status": "received",
                "uuid": null,
                "block": false
            },
            "counter": 0,
            "last_id": 84499,
            "pinned": false,
            "unread": false,
            "has_reminder": false,
            "date_update": "2026-02-26T00:01:25+03:00",
            "date_last_activity": "2026-02-26T00:01:25+03:00",
            "chat": {
                "id": 1449,
                "parent_chat_id": 0,
                "parent_message_id": 0,
                "name": "Maximally Complete Task Template",
                "owner": 503,
                "extranet": false,
                "contains_collaber": false,
                "avatar": "",
                "color": "#ab7761",
                "type": "tasksTask",
                "entity_type": "TASKS_TASK",
                "entity_id": "8291",
                "entity_data_1": "",
                "entity_data_2": "",
                "entity_data_3": "",
                "mute_list": [],
                "manager_list": [
                    503
                ],
                "date_create": "2026-02-26T00:01:25+03:00",
                "message_type": "X",
                "user_counter": 4,
                "restrictions": {
                    "avatar": true,
                    "rename": true,
                    "extend": true,
                    "call": true,
                    "mute": true,
                    "leave": true,
                    "leave_owner": true,
                    "send": true,
                    "user_list": true
                },
                "role": "OWNER",
                "text_field_enabled": true,
                "background_id": null,
                "entity_link": {
                    "type": "TASKS",
                    "url": "/company/personal/user/503/tasks/task/view/8291/?ta_sec=chat_tasks&ta_el=view_button",
                    "id": "8291"
                },
                "permissions": {
                    "manage_users_add": "member",
                    "manage_users_delete": "manager",
                    "manage_ui": "member",
                    "manage_settings": "owner",
                    "manage_messages": "member",
                    "can_post": "member"
                },
                "public": ""
            },
            "user": {
                "id": 0
            },
            "options": []
        }
    ],
    "time": {
        "start": 1772086038,
        "finish": 1772086038.652287,
        "duration": 0.6522870063781738,
        "processing": 0,
        "date_start": "2026-02-26T09:07:18+03:00",
        "date_finish": "2026-02-26T09:07:18+03:00",
        "operating_reset_at": 1772086638,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`array`](../data-types.md) | List of recent dialogs [(detailed description)](#result-item) ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

#### Object result-item {#result-item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`string`\|`integer`](../data-types.md) | Identifier of the dialog. For a private dialog, it is a number — the ID of the other participant; for a chat, it is a `chatXXX` string ||
|| **type**
[`string`](../data-types.md) | Type of record: `user` for user, `chat` for chat ||
|| **avatar**
[`object`](../data-types.md) | Object describing the avatar of the record [(detailed description)](#avatar) ||
|| **title**
[`string`](../data-types.md) | Title of the record: first and last name for user, chat name for chat ||
|| **message**
[`object`](../data-types.md) | Object describing the last message [(detailed description)](#message) ||
|| **counter**
[`integer`](../data-types.md) | Unread message counter ||
|| **chat_id**
[`integer`](../data-types.md) | Chat identifier ||
|| **last_id**
[`integer`](../data-types.md) | Identifier of the last read message ||
|| **pinned**
[`boolean`](../data-types.md) | Indicator of a pinned dialog ||
|| **unread**
[`boolean`](../data-types.md) | Indicator of a manual "unread" mark ||
|| **has_reminder**
[`boolean`](../data-types.md) | Indicator of a set reminder ||
|| **date_update**
[`datetime`](../data-types.md) | Date of the record update in the recent list in ATOM format ||
|| **date_last_activity**
[`datetime`](../data-types.md) | Date of the last activity in the dialog in ATOM format ||
|| **user**
[`object`](../data-types.md) | Object describing the user [(detailed description)](#user). For a record of type `user`, it is the other participant; for a record of type `chat`, it is the author of the last message. If the last message is a system message or the chat is in the Open Channels queue, the object contains only `id` = `0` ||
|| **chat**
[`object`](../data-types.md) | Object describing the chat [(detailed description)](#chat). For a record of type `user`, the object contains only the `text_field_enabled`, `background_id`, and `mute_list` fields ||
|| **options**
[`array`](../data-types.md) | Additional parameters of the record ||
|#

#### Object avatar {#avatar}

#|
|| **Name**
`type` | **Description** ||
|| **url**
[`string`](../data-types.md) | Link to the avatar. If empty, the avatar is not set ||
|| **color**
[`string`](../data-types.md) | Color of the dialog in HEX format ||
|#

#### Object message {#message}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../data-types.md) | Identifier of the message ||
|| **text**
[`string`](../data-types.md) | Text of the message without BB codes and line breaks ||
|| **file**
[`boolean`\|`object`](../data-types.md) | Message file: an object with the `id`, `type`, `name`, `is_voice_note`, and `duration` fields. If there is no file, `false` ||
|| **attach**
[`boolean`\|`string`](../data-types.md) | Indicator of the presence of attachments. Sometimes a string describing the attachment is returned instead of `true` ||
|| **author_id**
[`integer`](../data-types.md) | Identifier of the message author ||
|| **date**
[`datetime`](../data-types.md) | Date of the message in ATOM format ||
|| **sticker**
[`object`](../data-types.md) | Sticker data. If there is no sticker, the value is `null` ||
|| **status**
[`string`](../data-types.md) | Delivery status of the message ||
|| **uuid**
[`string`](../data-types.md) | External identifier of the message. If not set, the value is `null`. For a record without a message, the field is absent from the response ||
|| **block**
[`boolean`](../data-types.md) | Internal messenger flag. For a regular message, `false` ||
|#

#### Object user {#user}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../data-types.md) | Identifier of the user ||
|| **name**
[`string`](../data-types.md) | User's full name ||
|| **first_name**
[`string`](../data-types.md) | User's first name ||
|| **last_name**
[`string`](../data-types.md) | User's last name ||
|| **work_position**
[`string`](../data-types.md) | User's job title ||
|| **color**
[`string`](../data-types.md) | User's color in HEX format ||
|| **avatar**
[`string`](../data-types.md) | Link to the avatar. If empty, the avatar is not set ||
|| **gender**
[`string`](../data-types.md) | User's gender ||
|| **birthday**
[`string`](../data-types.md) | Birthday in `DD-MM` format. If empty, not set ||
|| **extranet**
[`boolean`](../data-types.md) | Indicator of an external extranet user ||
|| **network**
[`boolean`](../data-types.md) | Indicator of a Bitrix24.Network user ||
|| **bot**
[`boolean`](../data-types.md) | Indicator of a bot ||
|| **connector**
[`boolean`](../data-types.md) | Indicator of a user from Open Channels ||
|| **external_auth_id**
[`string`](../data-types.md) | External authorization code ||
|| **internal_account**
[`boolean`](../data-types.md) | Indicator of a regular Bitrix24 account. `false` for special users: chatbots, Open Channels users, and guests ||
|| **intranet_user**
[`boolean`](../data-types.md) | Indicator of a user in the company structure. `true` if the user belongs to a department. A chatbot added to a department also gets `true` ||
|| **status**
[`string`](../data-types.md) | Selected status of the user ||
|| **idle**
[`boolean`](../data-types.md) | Always `false` in this method ||
|| **last_activity_date**
[`datetime`](../data-types.md) | Date of the user's last action in ATOM format. If the user has never signed in to Bitrix24, `false` ||
|| **mobile_last_date**
[`boolean`](../data-types.md) | Always `false` in this method ||
|| **absent**
[`datetime`](../data-types.md) | Date until which the user is on vacation, in ATOM format. If not set, `false` ||
|#

#### Object chat {#chat}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../data-types.md) | Identifier of the chat ||
|| **name**
[`string`](../data-types.md) | Name of the chat ||
|| **owner**
[`integer`](../data-types.md) | Identifier of the chat owner ||
|| **extranet**
[`boolean`](../data-types.md) | Indicator of the participation of an external extranet user in the chat ||
|| **parent_chat_id**
[`integer`](../data-types.md) | Identifier of the parent chat ||
|| **parent_message_id**
[`integer`](../data-types.md) | Identifier of the parent message ||
|| **contains_collaber**
[`boolean`](../data-types.md) | Indicator of the participation of collaborator users ||
|| **color**
[`string`](../data-types.md) | Color of the chat in HEX format ||
|| **avatar**
[`string`](../data-types.md) | Link to the avatar. If empty, the avatar is not set ||
|| **type**
[`string`](../data-types.md) | Type of chat: group, call, open line, etc. ||
|| **entity_type**
[`string`](../data-types.md) | External code for the chat: type ||
|| **entity_id**
[`string`](../data-types.md) | External code for the chat: identifier ||
|| **entity_data_1**
[`string`](../data-types.md) | External data for the chat ||
|| **entity_data_2**
[`string`](../data-types.md) | External data for the chat ||
|| **entity_data_3**
[`string`](../data-types.md) | External data for the chat ||
|| **date_create**
[`datetime`](../data-types.md) | Date of chat creation in ATOM format ||
|| **message_type**
[`string`](../data-types.md) | Type of chat messages ||
|| **mute_list**
[`object`\|`array`](../data-types.md) | Whether notifications are disabled for the current user: an object like `{"503": true}`, where the key is the user ID. If notifications are enabled, an empty array `[]` ||
|| **manager_list**
[`array`](../data-types.md) | The current user's ID in an array if the user is the chat owner or a chat manager. Otherwise, an empty array ||
|| **user_counter**
[`integer`](../data-types.md) | Number of chat participants ||
|| **restrictions**
[`object`](../data-types.md) | Restrictions on actions in the chat [(detailed description)](#chat-restrictions) ||
|| **role**
[`string`](../data-types.md) | Current user's role in the chat ||
|| **text_field_enabled**
[`boolean`](../data-types.md) | Availability of the message input field ||
|| **background_id**
[`string`](../data-types.md) | Identifier of the chat background. If not set, the value is `null` ||
|| **entity_link**
[`object`](../data-types.md) | Link to the related object [(detailed description)](#chat-entity-link) ||
|| **permissions**
[`object`](../data-types.md) | Permissions for actions in the chat [(detailed description)](#chat-permissions) ||
|| **public**
[`string`\|`object`](../data-types.md) | For a video conference, an object with the `code` and the public `link`. For other chats, an empty string ||
|#

#### Object restrictions {#chat-restrictions}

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
[`boolean`](../data-types.md) | Availability of notification disabling ||
|| **leave**
[`boolean`](../data-types.md) | Availability of leaving the chat ||
|| **leave_owner**
[`boolean`](../data-types.md) | Availability of the owner leaving the chat ||
|| **send**
[`boolean`](../data-types.md) | Availability of sending messages ||
|| **user_list**
[`boolean`](../data-types.md) | Availability of viewing the list of participants ||
|#

#### Object entity_link {#chat-entity-link}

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

#### Object permissions {#chat-permissions}

#|
|| **Name**
`type` | **Description** ||
|| **manage_users_add**
[`string`](../data-types.md) | Permission to add participants ||
|| **manage_users_delete**
[`string`](../data-types.md) | Permission to remove participants ||
|| **manage_ui**
[`string`](../data-types.md) | Permission to manage the chat interface ||
|| **manage_settings**
[`string`](../data-types.md) | Permission to manage chat settings ||
|| **manage_messages**
[`string`](../data-types.md) | Permission to manage messages ||
|| **can_post**
[`string`](../data-types.md) | Permission to send messages ||
|#

## Error Handling

HTTP Status: **401**

```json
{
    "error": "INVALID_CREDENTIALS",
    "error_description": "Invalid request credentials"
}
```

The method has no error codes of its own — only system REST API errors are possible.

{% include notitle [error handling](../../_includes/error-info.md) %}

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./im-recent-list.md)
- [{#T}](./im-dialog-get.md)
- [{#T}](./im-counters-get.md)