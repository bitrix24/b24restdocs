# Get Chat ID im.chat.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`im`](../scopes/permissions.md)
>
> Who can execute the method: any user

The method `im.chat.get` retrieves the chat ID.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ENTITY_TYPE***
[`string`](../data-types.md) | The type of object for linking the chat to an external context. Passed as a string. Required if `DIALOG_ID` is not provided.

Main values:
- `VIDEOCONF` — video conference chat
- `AI_ASSISTANT_PRIVATE` — private chat with an AI assistant
- `LINES` — open line chat from the operator's side
- `LIVECHAT` — open line chat from the client's side
- `ANNOUNCEMENT` — announcement chat
- `CALENDAR` — chat related to a calendar event
- `MAIL` — chat related to email correspondence
- `CRM` — system chat "for discussion" of a CRM object. The method will not return IDs of other chats related to the CRM object
- `SONET_GROUP` — system group or project chat
- `TASKS_TASK` — task chat in the [new task card](../tasks/tasks-new.md)
- `TASKS` — system task chat in the old task card
- `CALL` — chat related to a call
||
|| **ENTITY_ID***
[`string`](../data-types.md) | Identifier of the object within `ENTITY_TYPE`. Required if `DIALOG_ID` is not provided.

Passed as a string. The format depends on the selected `ENTITY_TYPE`.

Supported formats for common types. The parts of the value are separated by a vertical bar:
- `CRM` — the CRM item type, for example `DEAL`, and its identifier. For SPAs, the type is `DYNAMIC_<entityTypeId>`
- `LINES` — connector code, open line identifier, and the chat and user identifiers in the external messenger
- `LIVECHAT` — open line identifier and visitor identifier
- `TASKS`, `TASKS_TASK` — task identifier, for example `8293`
- `CALENDAR` — calendar event identifier
- `SONET_GROUP` — group identifier
- `MAIL` — identifier of the email in the Mail module. Bitrix24 creates one chat per email
- `CALL` — the phone number from the call, or `UNIFY_CALL_CHAT` if telephony is configured to group calls into a single chat. Each employee has their own chat with this number. The method returns the first one found
- `VIDEOCONF`, `AI_ASSISTANT_PRIVATE`, `ANNOUNCEMENT` — the method does not find such chats: Bitrix24 creates them without `ENTITY_ID`. It finds only a chat that was given an `ENTITY_ID` when created with [im.chat.add](./im-chat-add.md)

Example values for `CRM`, `LINES`, and `LIVECHAT`:

```text
LEAD|13
DEAL|1663
CONTACT|25
COMPANY|7
DYNAMIC_<entityTypeId>|<itemId>
telegrambot|2|209607941|744
<lineId>|<userId>
```

For other `ENTITY_TYPE`, the format is defined by the module or integration.
||
|| **DIALOG_ID**
[`string`](../data-types.md) | Dialog identifier: `chatXXX` for a chat, `sgXXX` for a group or project chat, or a user identifier for a private dialog. If the parameter is provided, the method ignores `ENTITY_TYPE` and `ENTITY_ID` and returns the chat data the same way as the [im.dialog.get](./im-dialog-get.md) method ||
|#

## Specifics of Searching Group and Project Chats

The method is designed to search by a unique pair of `ENTITY_TYPE` and `ENTITY_ID`. If Bitrix24 has multiple chats with the same pair of values, the method returns one of the found chats.

To retrieve the ID of the standard group or project chat, pass `ENTITY_TYPE` with the `SONET_GROUP` value and `ENTITY_ID` with the group identifier value.

If a duplicate system chat was created for the group using [im.chat.add](./im-chat-add.md), this method can return the standard chat, while [im.dialog.get](./im-dialog-get.md) with `DIALOG_ID=sg<group identifier>` can return another chat.

## Code Examples

{% include [Footnote on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"ENTITY_TYPE":"CRM","ENTITY_ID":"DEAL|1663"}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.chat.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"ENTITY_TYPE":"CRM","ENTITY_ID":"DEAL|1663","auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.chat.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ImChatGetResult = {
      ID: number
    } | null

    try {
      const response = await $b24.actions.v2.call.make<ImChatGetResult>({
        method: 'im.chat.get',
        params: {
          ENTITY_TYPE: 'CRM',
          ENTITY_ID: 'DEAL|1663',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        // result is null when the chat is not found
        console.info('Chat ID:', result ? result.ID : 'not found')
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
      async function getChatId() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.chat.get',
            params: {
              ENTITY_TYPE: 'CRM',
              ENTITY_ID: 'DEAL|1663',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          // result is null when the chat is not found
          console.info('Chat ID:', result ? result.ID : 'not found')
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getChatId)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.im.chat.get(
            entity_type="CRM",
            entity_id="DEAL|1663",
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
                'im.chat.get',
                [
                    'ENTITY_TYPE' => 'CRM',
                    'ENTITY_ID' => 'DEAL|1663',
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'CHAT_ID: ' . var_export($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'im.chat.get',
        {
            ENTITY_TYPE: 'CRM',
            ENTITY_ID: 'DEAL|1663',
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
        'im.chat.get',
        [
            'ENTITY_TYPE' => 'CRM',
            'ENTITY_ID' => 'DEAL|1663',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "im.chat.get", b24.Params{
    	"ENTITY_TYPE": "CRM",
    	"ENTITY_ID":   "DEAL|1663",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("im.chat.get: %w", err)
    }

    // result is null when the chat is not found
    if string(res.Result) == "null" {
    	fmt.Println("chat not found")
    	return nil
    }

    var item struct {
    	ID b24.ID `json:"ID"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"ENTITY_TYPE": "CRM", "ENTITY_ID": "DEAL|1663"});
    let result: Value = client.call_json("im.chat.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "ID": 1437
    },
    "time": {
        "start": 1772028217,
        "finish": 1772028217.949613,
        "duration": 0.949613094329834,
        "processing": 0,
        "date_start": "2026-02-25T17:03:37+01:00",
        "date_finish": "2026-02-25T17:03:37+01:00",
        "operating_reset_at": 1772028817,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../data-types.md) \| `null` | When searching by `ENTITY_TYPE` and `ENTITY_ID`, an object with a single field, `ID` [`integer`](../data-types.md), that contains the chat identifier. If `DIALOG_ID` is provided, an object with the chat data, as returned by the [im.dialog.get](./im-dialog-get.md) method. In this object, the chat identifier is in the `id` field.

When searching by `ENTITY_TYPE` and `ENTITY_ID`, the method returns `null`:
- if the chat is not found
- if required parameters are not specified
- if parameters are filled incorrectly
||
|| **time**
[`time`](../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP Status: **400**, **403**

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
|| `400` | `DIALOG_ID_EMPTY` | Dialog ID can't be empty | `DIALOG_ID` contains a value in an invalid format. Only when searching by `DIALOG_ID` ||
|| `403` | `ACCESS_ERROR` | You do not have access to the specified dialog | No access to the `DIALOG_ID` dialog, or the dialog does not exist. Only when searching by `DIALOG_ID` ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./im-chat-add.md)
- [{#T}](./im-dialog-get.md)
- [{#T}](./chat-update/index.md)
- [{#T}](./im-recent-get.md)
- [{#T}](./im-recent-list.md)
