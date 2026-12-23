# Get the List of Participants im.dialog.users.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`im`](../../scopes/permissions.md)
>
> Who can execute the method: a user with access to the chat

The method `im.dialog.users.list` returns detailed information about the participants in the dialog with pagination support.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **DIALOG_ID***
[`string`](../../data-types.md) | Identifier of the chat in the format:

- `chatXXX` — chat
- `sgXXX` — group or project chat
- `XXX` — identifier of the personal chat user

The chat identifier can be obtained using the [im.chat.get](../im-chat-get.md) method. The user identifier can be retrieved using the [user.get](../../user/user-get.md) and [user.search](../../user/user-search.md) methods ||
|| **SKIP_EXTERNAL**
[`string`](../../data-types.md) | Exclude system users:
- `Y` — exclude
- `N` — do not exclude

Default: `N` ||
|| **SKIP_EXTERNAL_EXCEPT_TYPES**
[`string`](../../data-types.md) | A list of types of system users to keep in the selection, separated by commas, for example `bot, email`. The method excludes all other system users, even if `SKIP_EXTERNAL` is not provided or equals `N`.

Possible values: `bot`, `email`, `__controller`, `replica`, `imconnector`, `sale`, `saleanonymous`, `shop`, `call`, `document_editor`, `calendar_sharing`, `im_guest`, `rest_system`. The user type is returned in the `external_auth_id` field ||
|| **LIMIT**
[`integer`](../../data-types.md) | Number of items per page. Default: `50`. Maximum value: `200`. The method replaces a value of `0` or less with `50` ||
|| **LAST_ID**
[`integer`](../../data-types.md) | Identifier of the last user from the selection `LIMIT`.

The method returns participants with an identifier greater than `LAST_ID`, in ascending order of identifier. For the first page, pass `0`. If `LAST_ID` is `0` or greater, the method ignores `OFFSET` and does not return `total` and `next`. The last page is the one that returned fewer than `LIMIT` participants ||
|| **OFFSET**
[`integer`](../../data-types.md) | Offset for pagination. Default: `0`.

Works only if `LAST_ID` is not provided ||
|#

## Code Examples

{% include [Note on Examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"DIALOG_ID":"chat2935","SKIP_EXTERNAL":"Y","LIMIT":20,"OFFSET":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.dialog.users.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"DIALOG_ID":"chat2935","SKIP_EXTERNAL":"Y","LIMIT":20,"OFFSET":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/im.dialog.users.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each DialogUser returned in result[]
    type DialogUser = {
      id: number
      active: boolean
      name: string
      first_name: string
      last_name: string
      work_position: string | null
      color: string
      avatar: string
      avatar_hr: string
      gender: string
      birthday: string
      extranet: boolean
      network: boolean
      bot: boolean
      connector: boolean
      external_auth_id: string
      internal_account: boolean
      intranet_user: boolean
      status: string
      idle: boolean
      last_activity_date: ISODate | false
      mobile_last_date: ISODate | false
      desktop_last_date: ISODate | false
      absent: ISODate | false
      departments: number[]
      phones: { work_phone?: string; personal_mobile?: string; personal_phone?: string; inner_phone?: string } | false
      bot_data: Record<string, unknown> | null
      type: string
      website: string
      email: string
    }

    try {
      const response = await $b24.actions.v2.call.make<DialogUser[]>({
        method: 'im.dialog.users.list',
        params: {
          DIALOG_ID: 'chat2935',
          SKIP_EXTERNAL: 'Y',
          LIMIT: 20,
          OFFSET: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(`Retrieved ${result.length} dialog users:`, result.map(u => u.name))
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
      async function fetchDialogUsers() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.dialog.users.list',
            params: {
              DIALOG_ID: 'chat2935',
              SKIP_EXTERNAL: 'Y',
              LIMIT: 20,
              OFFSET: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(`Retrieved ${result.length} dialog users:`, result.map(u => u.name))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchDialogUsers)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.im.dialog.users.list(
            dialog_id="chat2935",
            skip_external=True,
            limit=20,
            offset=0,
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
                'im.dialog.users.list',
                [
                    'DIALOG_ID' => 'chat2935',
                    'SKIP_EXTERNAL' => 'Y',
                    'LIMIT' => 20,
                    'OFFSET' => 0
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error retrieving dialog users list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'im.dialog.users.list',
        {
            DIALOG_ID: 'chat2935',
            SKIP_EXTERNAL: 'Y',
            LIMIT: 20,
            OFFSET: 0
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
        'im.dialog.users.list',
        [
            'DIALOG_ID' => 'chat2935',
            'SKIP_EXTERNAL' => 'Y',
            'LIMIT' => 20,
            'OFFSET' => 0
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "im.dialog.users.list", b24.Params{
    	"DIALOG_ID":     "chat2935",
    	"SKIP_EXTERNAL": "Y",
    	"LIMIT":         20,
    	"OFFSET":        0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("im.dialog.users.list: %w", err)
    }

    var items []struct {
    	ID           b24.ID `json:"id"`
    	Active       bool   `json:"active"`
    	Name         string `json:"name"`
    	FirstName    string `json:"first_name"`
    	LastName     string `json:"last_name"`
    	WorkPosition string `json:"work_position"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Active)
    }

    // Total and Next are filled in by list methods; for a full
    // list traversal, use client.Core().Pages and Scan.
    if res.Total != nil {
    	fmt.Println("total:", *res.Total)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "DIALOG_ID": "chat2935",
        "SKIP_EXTERNAL": "Y",
        "LIMIT": 20,
        "OFFSET": 0
    });
    let page = client.call("im.dialog.users.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": [
        {
        "id": 1269,
        "active": true,
        "name": "Alexander Smith",
        "first_name": "Alexander",
        "last_name": "Smith",
        "work_position": "Sales Department Head",
        "color": "#58cc47",
        "avatar": "https://cdn-com.bitrix24.com/avatars/alexander-smith.png",
        "avatar_hr": "https://cdn-com.bitrix24.com/avatars/alexander-smith@2x.png",
        "gender": "M",
        "birthday": "",
        "extranet": false,
        "network": false,
        "bot": false,
        "connector": false,
        "external_auth_id": "socservices",
        "internal_account": true,
        "intranet_user": true,
        "status": "online",
        "idle": false,
        "last_activity_date": "2026-03-02T17:45:59+02:00",
        "mobile_last_date": false,
        "desktop_last_date": false,
        "absent": false,
        "departments": [1],
        "phones": {
            "personal_mobile": "+19165554419"
        },
        "bot_data": null,
        "type": "user",
        "website": "",
        "email": "a.smith@example.com"
        },
        {
        "id": 99,
        "active": true,
        "name": "Catherine Peterson",
        "first_name": "Catherine",
        "last_name": "Peterson",
        "work_position": "Business Analyst",
        "color": "#58cc47",
        "avatar": "https://cdn-com.bitrix24.com/avatars/catherine-peterson.png",
        "avatar_hr": "https://cdn-com.bitrix24.com/avatars/catherine-peterson@2x.png",
        "gender": "F",
        "birthday": "",
        "extranet": false,
        "network": false,
        "bot": false,
        "connector": false,
        "external_auth_id": "socservices",
        "internal_account": true,
        "intranet_user": true,
        "status": "online",
        "idle": false,
        "last_activity_date": "2026-03-02T17:44:31+02:00",
        "mobile_last_date": false,
        "desktop_last_date": false,
        "absent": false,
        "departments": [121],
        "phones": false,
        "bot_data": null,
        "type": "user",
        "website": "",
        "email": "c.peterson@mail.com"
        },
        {
        "id": 1271,
        "active": true,
        "name": "Dmitry Harris",
        "first_name": "Dmitry",
        "last_name": "Harris",
        "work_position": "Senior Developer",
        "color": "#df532d",
        "avatar": "https://cdn-com.bitrix24.com/avatars/dmitry-harris.png",
        "avatar_hr": "https://cdn-com.bitrix24.com/avatars/dmitry-harris@2x.png",
        "gender": "M",
        "birthday": "",
        "extranet": false,
        "network": false,
        "bot": false,
        "connector": false,
        "external_auth_id": "socservices",
        "internal_account": true,
        "intranet_user": true,
        "status": "online",
        "idle": false,
        "last_activity_date": "2026-03-02T17:45:02+02:00",
        "mobile_last_date": false,
        "desktop_last_date": false,
        "absent": false,
        "departments": [1],
        "phones": false,
        "bot_data": null,
        "type": "user",
        "website": "",
        "email": "d.harris@mail.com"
        }
    ],
    "total": 3,
    "time": {
        "start": 1772477165,
        "finish": 1772477165.266759,
        "duration": 0.26675891876220703,
        "processing": 0,
        "date_start": "2026-03-02T20:46:05+02:00",
        "date_finish": "2026-03-02T20:46:05+02:00",
        "operating_reset_at": 1772477765,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`array`](../../data-types.md) | An array of objects with [dialog participant data](#user-object) ||
|| **total**
[`integer`](../../data-types.md) | Number of active chat participants, taking `SKIP_EXTERNAL` and `SKIP_EXTERNAL_EXCEPT_TYPES` into account ||
|| **next**
[`integer`](../../data-types.md) | Offset for the next page of results.

Returned if there is a next page ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### User Object {#user-object}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | User identifier ||
|| **active**
[`boolean`](../../data-types.md) | User activity status ||
|| **name**
[`string`](../../data-types.md) | User's full name ||
|| **first_name**
[`string`](../../data-types.md) | User's first name ||
|| **last_name**
[`string`](../../data-types.md) | User's last name ||
|| **work_position**
[`string`](../../data-types.md) | User's position, or `null` if the position is not specified ||
|| **color**
[`string`](../../data-types.md) | User's color in hex format ||
|| **avatar**
[`string`](../../data-types.md) | Link to the avatar ||
|| **avatar_hr**
[`string`](../../data-types.md) | Link to the high-resolution avatar ||
|| **gender**
[`string`](../../data-types.md) | User's gender. Possible values:
- `F` — female
- `M` — male or not specified ||
|| **birthday**
[`string`](../../data-types.md) | Birthday in `DD-MM` format or an empty string ||
|| **extranet**
[`boolean`](../../data-types.md) | Indicator of an external user ||
|| **network**
[`boolean`](../../data-types.md) | Indicator of a Bitrix24 Network user ||
|| **bot**
[`boolean`](../../data-types.md) | Indicator of a bot ||
|| **connector**
[`boolean`](../../data-types.md) | Indicator of an Open Channels user ||
|| **external_auth_id**
[`string`](../../data-types.md) | External authorization code ||
|| **internal_account**
[`boolean`](../../data-types.md) | Indicator of a regular Bitrix24 account. `false` for service users: chatbots, Open Channels users, and guests ||
|| **intranet_user**
[`boolean`](../../data-types.md) | Indicator of a user from the company structure. `true` if the user belongs to a department. A chatbot added to a department also gets `true` ||
|| **status**
[`string`](../../data-types.md) | Always `online`. The actual status of the current user is returned by the [im.user.status.get](../users/im-user-status-get.md) method ||
|| **idle**
[`boolean`](../../data-types.md) | Always `false` ||
|| **last_activity_date**
[`datetime`](../../data-types.md) | Date of the user's last activity, or `false` if the user has never logged in to Bitrix24. For chatbots, `false` ||
|| **mobile_last_date**
[`datetime`](../../data-types.md) | Date of the last activity in the mobile application, or `false` ||
|| **desktop_last_date**
[`datetime`](../../data-types.md) | Date of the last activity in the desktop application, or `false` ||
|| **absent**
[`datetime`](../../data-types.md) | End date of the user's absence, or `false` ||
|| **departments**
[`array`](../../data-types.md) | Array of department identifiers ||
|| **phones**
[`object`](../../data-types.md) | User's phones [(detailed description)](#phones). The object includes only the phone numbers that are specified. If none are specified, `false` ||
|| **bot_data**
[`object`](../../data-types.md) | Chatbot data: code, type, and settings. For a user who is not a chatbot, `null` ||
|| **type**
[`string`](../../data-types.md) | User type. Possible values:
- `user` — employee or Open Channels user
- `bot` — chatbot
- `extranet` — extranet user
- `collaber` — collab user
- `guest` — guest ||
|| **website**
[`string`](../../data-types.md) | User's website ||
|| **email**
[`string`](../../data-types.md) | User's email ||
|#

#### Phones Object {#phones}

#|
|| **Name**
`type` | **Description** ||
|| **work_phone**
[`string`](../../data-types.md) | Work phone ||
|| **personal_mobile**
[`string`](../../data-types.md) | Mobile phone ||
|| **personal_phone**
[`string`](../../data-types.md) | Personal phone ||
|| **inner_phone**
[`string`](../../data-types.md) | Internal phone ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error": "DIALOG_ID_EMPTY",
    "error_description": "Dialog ID can't be empty"
}
```

{% include notitle [Error Handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `DIALOG_ID_EMPTY` | Dialog ID can't be empty | The `DIALOG_ID` was not provided or is invalid ||
|| `403` | `ACCESS_ERROR` | You do not have access to the specified dialog | No access to the specified dialog, or there is no dialog with this `DIALOG_ID` ||
|| `400` | `ACCESS_ERROR` | You don't have access to this chat | No access to the specified chat ||
|#

{% include [System Errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](../im-chat-add.md)
- [{#T}](./im-chat-user-add.md)
- [{#T}](../chat-update/im-chat-update-title.md)
- [{#T}](../chat-update/im-chat-update-avatar.md)
- [{#T}](../chat-update/im-chat-update-color.md)
- [{#T}](../im-chat-get.md)
- [{#T}](../im-dialog-get.md)
- [{#T}](./im-chat-user-list.md)
- [{#T}](./im-chat-user-delete.md)
- [{#T}](./im-chat-leave.md)