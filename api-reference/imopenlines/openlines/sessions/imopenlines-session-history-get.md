# Get Message History of the Dialogue imopenlines.session.history.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`imopenlines`](../../../scopes/permissions.md)
>
> Who can execute the method: the operator who handled the session, a user with the "Communication history" permission for this operator's sessions, or a user with access to the CRM object linked to the session

The method `imopenlines.session.history.get` returns the messages of a single open line dialog session page by page, from newest to oldest.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **SESSION_ID**
[`integer`](../../../data-types.md) | Identifier of the open line session.

The identifier can be obtained using the [imopenlines.dialog.get](./imopenlines-dialog-get.md) method from the `entity_data_1` field. The `SESSION_ID` identifier is located in the sixth element of the `entity_data_1` string. For example, for ```"entity_data_1":"Y|LEAD|1205|N|N|321|1773223732|0|0|0"```, the session identifier is `321` ||
|| **CHAT_ID**
[`integer`](../../../data-types.md) | Numeric identifier of the open line chat without the `chat` prefix. For example, `1763`, not `chat1763`.

The identifier can be obtained using the [imopenlines.dialog.get](./imopenlines-dialog-get.md) or [imopenlines.crm.chat.get](../chats/imopenlines-crm-chat-get.md) methods ||
|| **LIMIT**
[`integer`](../../../data-types.md) | Number of messages per page. Defaults to `50`, maximum `200`.

The method replaces a value greater than `200` with `200`, and a value of `0` or less with `50` ||
|| **LAST_ID**
[`integer`](../../../data-types.md) | Identifier of the message after which the next page starts. Pass the `nextId` value from the response to the previous request.

Omit the parameter to retrieve the first page with the newest messages ||
|| **LAST_DATE**
[`integer`](../../../data-types.md) | Date of the `LAST_ID` message as a Unix timestamp. Pass the `nextDate` value from the response to the previous request together with `LAST_ID`.

The parameter ensures that pages load correctly even if the `LAST_ID` message was deleted between requests ||
|#

Pass one of the `SESSION_ID` or `CHAT_ID` parameters:

- if `SESSION_ID` is passed, the method returns the messages of this session
- if only `CHAT_ID` is passed, the method returns the messages of the last session of the chat

To retrieve the messages of a specific session, pass `SESSION_ID`.

To retrieve the entire session history, repeat the request while `hasNextPage` in the response is `true`. In each subsequent request, pass `LAST_ID` and `LAST_DATE` from the `nextId` and `nextDate` fields of the previous response.

## Code Examples

{% include [Example Note](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"SESSION_ID":321,"LIMIT":50}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imopenlines.session.history.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"SESSION_ID":321,"LIMIT":50,"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imopenlines.session.history.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type SessionHistoryResult = {
      chatId: number
      canJoin: string
      canVoteHead: string
      sessionId: number
      sessionVoteHead: number
      sessionCommentHead: string | null
      userId: string
      message: Record<string, {
        id: string
        chatid: string
        senderid: string
        recipientid: string
        date: ISODate
        text: string
        textlegacy: string
        params: Record<string, unknown>
      }>
      usersMessage: Record<string, string[]>
      users: Record<string, {
        id: string
        name: string
        firstName: string
        lastName: string
        workPosition: string | null
        avatar: string
        avatarId: string | null
        gender: string
        extranet: boolean
        connector: boolean
        profile: string
        externalAuthId: string
        status: string | null
        lastActivityDate: ISODate
        departments: number[]
        type: string
      }>
      openlines: Record<string, Record<string, boolean>>
      userInGroup: Record<string, { id: number; users: string[] }>
      woUserInGroup: string[]
      chat: Record<string, {
        id: string
        name: string
        owner: string
        entityType: string
        entityId: string
        entityData1: string
        entityData2: string
        entityData3: string
        messageCount: number
        public: string
        muteList: Record<string, boolean>
        managerList: number[]
        dateCreate: ISODate
        type: string
        entityLink: Record<string, unknown>
        permissions: Record<string, string>
        textFieldEnabled: boolean
        backgroundId: number | null
        messageType: string
        isNew: boolean
      }>
      userBlockChat: Record<string, Record<string, boolean>>
      userInChat: Record<string, number[]>
      files: Record<string, {
        id: number
        chatid: number
        date: ISODate
        type: string
        name: string
        extension: string
        size: number
        status: string
        progress: number
        authorid: number
        authorname: string
        urlpreview: string
        urlshow: string
        urldownload: string
      }>
      nextId: number | null
      nextDate: number | null
      hasNextPage: boolean
    }

    try {
      const response = await $b24.actions.v2.call.make<SessionHistoryResult>({
        method: 'imopenlines.session.history.get',
        params: {
          SESSION_ID: 321,
          LIMIT: 50,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.sessionId, result.usersMessage[result.userId], result.hasNextPage)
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
      async function getSessionHistory() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imopenlines.session.history.get',
            params: {
              SESSION_ID: 321,
              LIMIT: 50,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.sessionId, result.usersMessage[result.userId], result.hasNextPage)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getSessionHistory)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imopenlines.session.history.get(
            session_id=321,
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
                'imopenlines.session.history.get',
                [
                    'SESSION_ID' => 321,
                    'LIMIT' => 50,
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);
    } catch (Throwable $exception) {
        echo $exception->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'imopenlines.session.history.get',
        {
            SESSION_ID: 321,
            LIMIT: 50,
        },
        function(result) {
            if (result.error()) {
                console.error(result.error().ex);
            } else {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'imopenlines.session.history.get',
        [
            'SESSION_ID' => 321,
            'LIMIT' => 50,
        ]
    );

    if (!empty($result['error'])) {
        echo 'Error: ' . $result['error_description'];
    } else {
        echo 'Success: ' . print_r($result['result'], true);
    }
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "imopenlines.session.history.get", b24.Params{
    	"SESSION_ID": 321,
    	"LIMIT":      50,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("imopenlines.session.history.get: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"SESSION_ID": 321, "LIMIT": 50});
    let result: Value = client.call_json("imopenlines.session.history.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "chatId": 1763,
        "canJoin": "Y",
        "canVoteHead": "Y",
        "sessionId": 321,
        "sessionVoteHead": 0,
        "sessionCommentHead": null,
        "userId": "chat1763",
        "message": {
            "85851": {
                "id": "85851",
                "chatid": "1763",
                "senderid": "103",
                "recipientid": "chat1763",
                "date": "2026-03-11T13:12:46+01:00",
                "text": "Open the task card and click Observers",
                "textlegacy": "Open the task card and click Observers",
                "params": {
                    "connectorMid": ["85853"],
                    "fileId": [5437]
                }
            },
            "85833": {
                "id": "85833",
                "chatid": "1763",
                "senderid": "0",
                "recipientid": "chat1763",
                "date": "2026-03-11T13:09:25+01:00",
                "text": "[b]A new lead has been created[/b]",
                "textlegacy": "<b>A new lead has been created</b>",
                "params": {
                    "attach": [
                        {
                            "id": 1773223765,
                            "blocks": [
                                {
                                    "link": [
                                        {
                                            "name": "Filling out the CRM form \"Contact Data Form for Open Lines\"",
                                            "link": "/crm/lead/details/1205/"
                                        }
                                    ]
                                },
                                {
                                    "grid": [
                                        {
                                            "display": "ROW",
                                            "name": "Name",
                                            "value": "John",
                                            "colorToken": "base"
                                        },
                                        {
                                            "display": "LINE",
                                            "name": "Phone",
                                            "value": "+11234567890",
                                            "height": 20,
                                            "colorToken": "base"
                                        }
                                    ]
                                }
                            ],
                            "description": "",
                            "color": "#df532d"
                        }
                    ]
                }
            },
            ... // description for each message
        },
        "usersMessage": {
            "chat1763": [
                "85851",
                "85833"
            ]
        },
        "users": {
            "103": {
                "id": "103",
                "name": "Samantha Johnson",
                "active": true,
                "firstName": "Samantha",
                "lastName": "Johnson",
                "workPosition": "IT Department Head",
                "color": "#4ba984",
                "avatar": "https://example.bitrix24.com/upload/main/avatar.png",
                "avatarId": "8644",
                "birthday": "08-03",
                "gender": "F",
                "phoneDevice": false,
                "phones": false,
                "extranet": false,
                "network": false,
                "bot": false,
                "connector": false,
                "profile": "/company/personal/user/103/",
                "externalAuthId": "socservices",
                "status": "online",
                "idle": false,
                "lastActivityDate": "2026-03-11T13:14:35+01:00",
                "mobileLastDate": false,
                "desktopLastDate": false,
                "departments": [1, 7],
                "absent": false,
                "type": "user",
                "eventLog": "N",
                "services": null,
                "botData": null
            },
            ... // description for each user
        },
        "openlines": {
            "canvoteashead": {
                "22": true
            }
        },
        "userInGroup": {
            "1": {
                "id": 1,
                "users": ["103"]
            },
            ... // description for each department
        },
        "woUserInGroup": [],
        "chat": {
            "1763": {
                "id": "1763",
                "parentChatId": 0,
                "parentMessageId": 0,
                "name": "John - Bitrix24 Documentation",
                "owner": "103",
                "color": "#ba9c7b",
                "extranet": false,
                "avatar": "/bitrix/js/im/images/blank.gif",
                "call": "0",
                "callNumber": "",
                "entityType": "LINES",
                "entityId": "livechat|22|1761|587",
                "entityData1": "Y|LEAD|1205|N|N|321|1773223732|0|0|0",
                "entityData2": "LEAD|1205|COMPANY|0|CONTACT|0|DEAL|0",
                "entityData3": "",
                "messageCount": 14,
                "public": "",
                "muteList": {
                    "103": false,
                    "587": false
                },
                "managerList": [103],
                "dateCreate": "2026-03-11T12:08:52+01:00",
                "type": "lines",
                "entityLink": {
                    "type": "LINES",
                    "url": "",
                    "id": "livechat|22|1761|587"
                },
                "permissions": {
                    "manageUsersAdd": "member",
                    "manageUsersDelete": "manager",
                    "manageUi": "member",
                    "manageSettings": "owner",
                    "manageMessages": "member",
                    "canPost": "member"
                },
                "textFieldEnabled": true,
                "backgroundId": null,
                "messageType": "L",
                "isNew": false
            }
        },
        "userBlockChat": {
            "1763": {
                "103": false,
                "587": false
            }
        },
        "userInChat": {
            "1763": [103, 587]
        },
        "files": {
            "5437": {
                "id": 5437,
                "chatid": 1763,
                "date": "2026-03-11T13:12:46+01:00",
                "type": "image",
                "name": "2311.png",
                "extension": "png",
                "size": 70855,
                "image": {
                    "height": 615,
                    "width": 646
                },
                "status": "done",
                "progress": 100,
                "authorid": 103,
                "authorname": "Samantha Johnson",
                "urlpreview": "https://some-domain.bitrix24.com/bitrix/services/main/ajax.php?action=disk.api.file.download&SITE_ID=s1&humanRE=1&fileId=5437&exact=N&_esd=oYQLNdHU%3D&fileName=2311.png",
                "urlshow": "https://some-domain.bitrix24.com/bitrix/services/main/ajax.php?action=disk.api.file.showImage&SITE_ID=s1&humanRE=1&fileId=5437&width=1280&height=1280&signature=d1007a9ed47599e2160b993ca&exact=N&_esd=oYQLNdHU%3D&fileName=2311.png",
                "urldownload": "https://some-domain.bitrix24.com/bitrix/services/main/ajax.php?action=disk.api.file.download&SITE_ID=s1&humanRE=1&fileId=5437&exact=N&_esd=oYQLNdHU%3D&fileName=2311.png",
                "viewerattrs": {
                    "viewer": "",
                    "viewertype": "image",
                    "src": "https://some-domain.bitrix24.com/bitrix/services/main/ajax.php?action=disk.api.file.download&SITE_ID=s1&humanRE=1&fileId=5437&exact=N&_esd=oYQLNdHU%3D&fileName=2311.png",
                    "viewerresized": "",
                    "objectid": "5437",
                    "viewergroupby": "1763",
                    "imchatid": 1763,
                    "title": "2311.png",
                    "actions": "[{\"type\":\"download\"},{\"type\":\"copyToMe\",\"text\":\"Save to Drive\",\"action\":\"BXIM.disk.saveToDiskAction\",\"params\":{\"fileId\":\"5437\"},\"extension\":\"disk.viewer.actions\",\"buttonIconClass\":\"ui-btn-icon-cloud\"}]"
                },
                "mediaurl": {
                    "preview": {
                        "250": "https://some-domain.bitrix24.com/bitrix/services/main/ajax.php?action=disk.api.file.showImage&SITE_ID=s1&humanRE=1&fileId=5437&width=250&height=250&signature=c28f11fbae0ee5a0c40970c4e8e554&exact=Y&_esd=oYQLNdHU%3D&fileName=2311.png"
                    }
                },
                "istranscribable": false,
                "isvideonote": false,
                "isvoicenote": false
            }
        },
        "nextId": null,
        "nextDate": null,
        "hasNextPage": false
    },
    "time": {
        "start": 1773224138,
        "finish": 1773224138.143344,
        "duration": 0.14334392547607422,
        "processing": 0,
        "date_start": "2026-03-11T13:15:38+01:00",
        "date_finish": "2026-03-11T13:15:38+01:00",
        "operating_reset_at": 1773224738,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Root object of the response.

The structure of the object is described in detail [below](#result) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the execution time of the request ||
|#

### Result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **chatId**
[`integer`](../../../data-types.md) | Identifier of the chat ||
|| **canJoin**
[`string`](../../../data-types.md) | Whether the user can join the dialogue: `Y` or `N` ||
|| **canVoteHead**
[`string`](../../../data-types.md) | Whether the user can rate the operator's work as a supervisor: `Y` or `N` ||
|| **sessionId**
[`integer`](../../../data-types.md) | Identifier of the session ||
|| **sessionVoteHead**
[`integer`](../../../data-types.md) | Supervisor rating from `1` to `5`, or `0` if there is no rating ||
|| **sessionCommentHead**
[`string`](../../../data-types.md) | Supervisor's comment on the rating or `null` ||
|| **userId**
[`string`](../../../data-types.md) | Identifier of the chat in the format `chat<ID>` ||
|| **message**
[`object`](../../../data-types.md) | Messages of the page, where the key is the message identifier.

The structure of the object is described in detail [below](#message) ||
|| **usersMessage**
[`object`](../../../data-types.md) | Message identifiers of the page in order, from newest to oldest. Use this list to display messages in the correct order: in JavaScript, the keys of the `message` object are iterated in ascending order.

The structure of the object is described in detail [below](#users-message) ||
|| **users**
[`object`](../../../data-types.md) | Object of the authors of messages on the current page, where the key is the user identifier. Session participants who have no messages on this page are not included in the object. If the page has no messages, an empty array `[]` is returned.

The structure of the object is described in detail [below](#users) ||
|| **openlines**
[`object`](../../../data-types.md) | Open line data.

The structure of the object is described in detail [below](#openlines) ||
|| **userInGroup**
[`object`](../../../data-types.md) | Users grouped by departments, or an empty array.

The structure of the object is described in detail [below](#user-in-group) ||
|| **woUserInGroup**
[`array`](../../../data-types.md) | Users not included in the departments from `userInGroup` ||
|| **chat**
[`object`](../../../data-types.md) | Chat data by its identifier.

The structure of the object is described in detail [below](#chat) ||
|| **userBlockChat**
[`object`](../../../data-types.md) | Flags for blocking the chat by users.

The structure of the object is described in detail [below](#user-block-chat) ||
|| **userInChat**
[`object`](../../../data-types.md) | Composition of chat participants or an empty array.

The structure of the chat participants is described in detail [below](#user-in-chat) ||
|| **files**
[`object`](../../../data-types.md) | Files associated with messages, or an empty array.

The structure of the files object is described in detail [below](#files) ||
|| **nextId**
[`integer`](../../../data-types.md) | Identifier of the oldest message on the page. Pass it in `LAST_ID` to retrieve the next page. The value is `null` if there are no more pages ||
|| **nextDate**
[`integer`](../../../data-types.md) | Date of the `nextId` message as a Unix timestamp. Pass it in `LAST_DATE`. The value is `null` if there are no more pages ||
|| **hasNextPage**
[`boolean`](../../../data-types.md) | `true` if there are older messages and the next page needs to be requested ||
|#

### Message Object {#message}

#|
|| **Name**
`type` | **Description** ||
|| **<messageId>**
[`object`](../../../data-types.md) | Message object.

The structure of the message object is described in detail [below](#message-item) ||
|#

### Message Item Object {#message-item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`string`](../../../data-types.md) | Identifier of the message ||
|| **chatid**
[`string`](../../../data-types.md) | Identifier of the chat ||
|| **senderid**
[`string`](../../../data-types.md) | Identifier of the sender ||
|| **recipientid**
[`string`](../../../data-types.md) | Recipient of the message in the format `chat<ID>` ||
|| **date**
[`datetime`](../../../data-types.md) | Date and time of the message in ISO 8601 format (RFC3339) ||
|| **text**
[`string`](../../../data-types.md) | Text of the message ||
|| **textlegacy**
[`string`](../../../data-types.md) | Text of the message in legacy format ||
|| **params**
[`object`](../../../data-types.md) | Service parameters of the message ||
|#

### Users Message Object {#users-message}

#|
|| **Name**
`type` | **Description** ||
|| **chat\<chatId\>**
[`array`](../../../data-types.md) | Array of message identifiers related to the chat ||
|#

### Users Object {#users}

#|
|| **Name**
`type` | **Description** ||
|| **\<userId\>**
[`object`](../../../data-types.md) | User data.

The structure of the user object is described in detail [below](#user-item) ||
|#

### User Item Object {#user-item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`string`](../../../data-types.md) | Identifier of the user ||
|| **name**
[`string`](../../../data-types.md) | User's full name ||
|| **active**
[`boolean`](../../../data-types.md) | Active user flag ||
|| **firstName**
[`string`](../../../data-types.md) | User's first name ||
|| **lastName**
[`string`](../../../data-types.md) | User's last name ||
|| **workPosition**
[`string`](../../../data-types.md) | Position or `null` ||
|| **color**
[`string`](../../../data-types.md) | User's color in the chat in HEX format, for example `#4ba984` ||
|| **avatar**
[`string`](../../../data-types.md) | Link to the user's avatar ||
|| **avatarId**
[`integer`](../../../data-types.md) | Identifier of the avatar file or `null` ||
|| **birthday**
[`string`](../../../data-types.md) | Birthday in the `dd-mm` format, for example `08-03`. If the date is not specified, `false` is returned ||
|| **gender**
[`string`](../../../data-types.md) | User's gender: `M` or `F` ||
|| **phoneDevice**
[`boolean`](../../../data-types.md) | User's SIP phone flag. The value is `true` if telephony is enabled in Bitrix24 and the user has a SIP phone ||
|| **phones**
[`boolean`](../../../data-types.md) | In this method, matches `phoneDevice`. The method does not return the user's phone numbers ||
|| **extranet**
[`boolean`](../../../data-types.md) | Extranet user flag ||
|| **network**
[`boolean`](../../../data-types.md) | Bitrix24.Network user flag ||
|| **bot**
[`boolean`](../../../data-types.md) | Chatbot flag ||
|| **connector**
[`boolean`](../../../data-types.md) | Connector user flag ||
|| **profile**
[`string`](../../../data-types.md) | Link to the profile ||
|| **externalAuthId**
[`string`](../../../data-types.md) | External authentication type ||
|| **status**
[`string`](../../../data-types.md) | In this method, always `online`; the actual online status is not returned ||
|| **idle**
[`boolean`](../../../data-types.md) | In this method, always `false` ||
|| **lastActivityDate**
[`datetime`](../../../data-types.md) | Date and time of the last activity in ISO 8601 format (RFC3339). If there is no data, `false` is returned ||
|| **mobileLastDate**
[`boolean`](../../../data-types.md) | In this method, always `false` ||
|| **desktopLastDate**
[`boolean`](../../../data-types.md) | In this method, always `false` ||
|| **departments**
[`array`](../../../data-types.md) | Identifiers of departments ||
|| **absent**
[`datetime`](../../../data-types.md) | Date and time when the user returns from vacation, in ISO 8601 format (RFC3339). If the user is not on vacation, `false` is returned ||
|| **type**
[`string`](../../../data-types.md) | Type of user: `user`, `extranet`, `bot`, `collaber`, or `guest` ||
|| **eventLog**
[`string`](../../../data-types.md) | Flag indicating whether the user is subscribed to the messenger event log: `Y` or `N` ||
|| **services**
[`object`](../../../data-types.md) | Links to the user's external services: the `zoom` and `skype` keys. If there are no links, `null` is returned ||
|| **botData**
[`object`](../../../data-types.md) | Chatbot data. For users who are not bots, `null` is returned ||
|#

### Open Lines Object {#openlines}

#|
|| **Name**
`type` | **Description** ||
|| **canvoteashead**
[`object`](../../../data-types.md) | Object of the form `{"<CONFIG_ID>": <boolean>}`, where the key is the identifier of the open line settings `CONFIG_ID`, and the value `true/false` indicates whether the supervisor can evaluate the operator's work in the session of this line ||
|#

### User In Group Object {#user-in-group}

#|
|| **Name**
`type` | **Description** ||
|| **\<departmentId\>**
[`object`](../../../data-types.md) | Department data.

The structure of the department object is described in detail [below](#group-item) ||
|#

### Group Item Object {#group-item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../../data-types.md) | Identifier of the department ||
|| **users**
[`array`](../../../data-types.md) | List of user identifiers that belong to the department ||
|#

### Chat Object {#chat}

#|
|| **Name**
`type` | **Description** ||
|| **\<chatId\>**
[`object`](../../../data-types.md) | Chat data.

The structure of the chat object is described in detail [below](#chat-item) ||
|#

### Chat Item Object {#chat-item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`string`](../../../data-types.md) | Identifier of the chat ||
|| **name**
[`string`](../../../data-types.md) | Name of the chat ||
|| **owner**
[`string`](../../../data-types.md) | Identifier of the chat owner ||
|| **entityType**
[`string`](../../../data-types.md) | Type of the chat object ||
|| **entityId**
[`string`](../../../data-types.md) | External identifier of the chat ||
|| **entityData1**
[`string`](../../../data-types.md) | String with chat metadata ||
|| **entityData2**
[`string`](../../../data-types.md) | Additional chat metadata ||
|| **entityData3**
[`string`](../../../data-types.md) | Additional chat metadata ||
|| **messageCount**
[`integer`](../../../data-types.md) | Number of messages in the chat ||
|| **public**
[`string`](../../../data-types.md) | Public flag of the chat ||
|| **muteList**
[`object`](../../../data-types.md) | Object where the key is the user identifier, and the value `true/false` indicates whether notifications are turned off for this user in the chat ||
|| **managerList**
[`array`](../../../data-types.md) | List of identifiers of operator-managers ||
|| **dateCreate**
[`datetime`](../../../data-types.md) | Date and time of chat creation in ISO 8601 format (RFC3339) ||
|| **type**
[`string`](../../../data-types.md) | Type of chat ||
|| **entityLink**
[`object`](../../../data-types.md) | Data linking the chat to the open line ||
|| **permissions**
[`object`](../../../data-types.md) | Access rights in the chat ||
|| **textFieldEnabled**
[`boolean`](../../../data-types.md) | Flag indicating the availability of the message input field ||
|| **backgroundId**
[`integer`](../../../data-types.md) | Identifier of the chat background or `null` ||
|| **messageType**
[`string`](../../../data-types.md) | Type of chat messages ||
|| **isNew**
[`boolean`](../../../data-types.md) | Flag indicating a new chat ||
|#

### User Block Chat Object {#user-block-chat}

#|
|| **Name**
`type` | **Description** ||
|| **\<chatId\>**
[`object`](../../../data-types.md) | Object with flags for blocking users in the chat: key — user identifier, value — `true` or `false` ||
|#

### User In Chat Object {#user-in-chat}

#|
|| **Name**
`type` | **Description** ||
|| **\<chatId\>**
[`array`](../../../data-types.md) | Array of user identifiers that are in the chat ||
|#

### Files Object {#files}

#|
|| **Name**
`type` | **Description** ||
|| **\<fileId\>**
[`object`](../../../data-types.md) | File data.

The structure of the object is described in detail [below](#file-item) ||
|#

### File Item Object {#file-item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../../data-types.md) | Identifier of the file ||
|| **chatid**
[`integer`](../../../data-types.md) | Identifier of the chat ||
|| **date**
[`datetime`](../../../data-types.md) | Date and time of upload in ISO 8601 format (RFC3339) ||
|| **type**
[`string`](../../../data-types.md) | Type of file ||
|| **name**
[`string`](../../../data-types.md) | Name of the file ||
|| **extension**
[`string`](../../../data-types.md) | File extension ||
|| **size**
[`integer`](../../../data-types.md) | Size of the file in bytes ||
|| **image**
[`object`](../../../data-types.md) | Image parameters (`width`, `height`) ||
|| **status**
[`string`](../../../data-types.md) | Status of file processing ||
|| **progress**
[`integer`](../../../data-types.md) | Processing progress in percentage ||
|| **authorid**
[`integer`](../../../data-types.md) | Identifier of the file author ||
|| **authorname**
[`string`](../../../data-types.md) | Name of the file author ||
|| **urlpreview**
[`string`](../../../data-types.md) | URL of the file preview ||
|| **urlshow**
[`string`](../../../data-types.md) | URL of the file view ||
|| **urldownload**
[`string`](../../../data-types.md) | URL of the file download ||
|| **viewerattrs**
[`object`](../../../data-types.md) | Viewing parameters of the file in the interface ||
|| **mediaurl**
[`object`](../../../data-types.md) | Links to image previews of different sizes ||
|| **istranscribable**
[`boolean`](../../../data-types.md) | Flag indicating the availability of file transcription ||
|| **isvideonote**
[`boolean`](../../../data-types.md) | Flag indicating a video message ||
|| **isvoicenote**
[`boolean`](../../../data-types.md) | Flag indicating a voice message ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "MISSING_REQUIRED_PARAM",
    "error_description": "Session ID or Chat ID must be provided"
}
```

{% include notitle [Error Handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `MISSING_REQUIRED_PARAM` | Session ID or Chat ID must be provided | `SESSION_ID` and `CHAT_ID` are not provided ||
|| `400` | `INVALID_SESSION_ID` | Unable to determine session ID from provided parameters | `SESSION_ID` is not a number, or the `CHAT_ID` chat has no sessions ||
|| `400` | `ACCESS_DENIED` | You do not have permission to access this chat. | The session is not found, or the user does not have permission to view its history ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./imopenlines-session-open.md)
- [{#T}](./imopenlines-session-start.md)
- [{#T}](./imopenlines-session-join.md)
- [{#T}](./imopenlines-session-intercept.md)
- [{#T}](./imopenlines-session-mode-pin.md)
- [{#T}](./imopenlines-session-mode-pin-all.md)
- [{#T}](./imopenlines-session-mode-unpin-all.md)
- [{#T}](./imopenlines-session-mode-silent.md)
- [{#T}](./imopenlines-session-head-vote.md)
- [{#T}](./imopenlines-message-session-start.md)
- [{#T}](./imopenlines-crm-lead-create.md)
- [{#T}](./imopenlines-dialog-get.md)