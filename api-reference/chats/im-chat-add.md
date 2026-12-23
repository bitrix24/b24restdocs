# Create Chat im.chat.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`im`](../scopes/permissions.md)
>
> Who can execute the method: any user

The method `im.chat.add` creates a new chat.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

The method has no required parameters: without any parameters it creates a closed chat with an automatically generated title, where the current user is the only participant and the owner.

#|
|| **Name**
`type` | **Description** ||
|| **USERS**
[`array`](../data-types.md) | An array of user IDs to be added to the chat.

The chat creator is automatically added to the chat as the owner ||
|| **TYPE**
[`string`](../data-types.md) | Type of chat: 
- `OPEN` — open chat
- `CHAT` — closed chat

By default, a closed chat `CHAT` is created ||
|| **TITLE**
[`string`](../data-types.md) | Title of the chat. 

If the parameter is not provided, the title will be automatically generated using the template `#COLOR# chat №#NUMBER#` or `Chat with #USERS_NAMES#` ||
|| **DESCRIPTION**
[`string`](../data-types.md) | Description of the chat ||
|| **COLOR**
[`string`](../data-types.md) | Color of the chat. Possible values:
- `RED` — red
- `GREEN` — green
- `MINT` — mint
- `LIGHT_BLUE` — light blue
- `DARK_BLUE` — dark blue
- `PURPLE` — purple
- `AQUA` — aqua
- `PINK` — pink
- `LIME` — lime
- `BROWN` — brown
- `AZURE` — azure
- `KHAKI` — khaki
- `SAND` — sand
- `MARENGO` — marengo
- `GRAY` — gray
- `GRAPHITE` — graphite

If the parameter is not provided or the value is not in the list, Bitrix24 selects the color itself ||
|| **MESSAGE**
[`string`](../data-types.md) | The first message in the chat ||
|| **AVATAR**
[`string`](../data-types.md) | Avatar of the chat in base64 string format.

Maximum image size is 5000x5000.

{% note tip "Typical use-cases and scenarios" %}

- [How to upload files](../files/how-to-upload-files.md)

{% endnote %}

||
|| **ENTITY_TYPE**
[`string`](../data-types.md) | Type of object to link the chat with external context.

Possible values:
- `VIDEOCONF` — video conference chat
- `AI_ASSISTANT_PRIVATE` — private chat with AI assistant. If you pass this value, the method creates a group chat, not a private one
- `LINES` — open line chat from the operator's side
- `LIVECHAT` — open line chat from the client's side
- `ANNOUNCEMENT` — announcement chat
- `CALENDAR` — chat related to a calendar event
- `MAIL` — chat related to email correspondence
- `CRM` — chat related to a CRM object
- `SONET_GROUP` — system group or project chat. Do not use this value to create an additional chat within an existing group
- `TASKS` — chat related to a task
- `CALL` — chat related to a call

||
|| **ENTITY_ID**
[`string`](../data-types.md) | Identifier of the object within `ENTITY_TYPE`.

Passed as a string. The format depends on the selected `ENTITY_TYPE`.

Supported formats for common types. The parts of the value are separated by a vertical bar:
- `CRM` — the CRM item type, for example `DEAL`, and its identifier. For SPAs, the type is `DYNAMIC_<entityTypeId>`
- `LINES` — connector code, open line identifier, and the chat and user identifiers in the external messenger
- `LIVECHAT` — open line identifier and visitor identifier
- `TASKS` — task identifier, for example `8293`
- `CALENDAR` — calendar event identifier
- `SONET_GROUP` — group identifier. The pair of `ENTITY_TYPE` with the `SONET_GROUP` value and `ENTITY_ID` with the group identifier value must refer only to the standard chat of this group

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
|| **COPILOT_MAIN_ROLE**
[`string`](../data-types.md) | Code of the main role for BitrixGPT.

Possible values:
- `copilot_assistant` — universal default role
- any code of an available BitrixGPT role from the AI library ||
|#

## Specifics of Group and Project Chats

The system chat of a group or project uses this pair of parameters:

```json
{
    "ENTITY_TYPE": "SONET_GROUP",
    "ENTITY_ID": "133"
}
```

The `ENTITY_TYPE` parameter receives the `SONET_GROUP` string value. The `ENTITY_ID` parameter receives the group or project identifier.

If you need an additional chat within an existing group or project, do not pass this pair. A call with it can create a second system chat with the same binding.

A duplicate system chat can disrupt task chats in this group:

- [tasks.task.add](../tasks/tasks-task-add.md) creates a task without `chatId` and can return the `ERROR_UNKNOWN_ADD_TASK_ERROR: There was an error while saving task chat` error
- [tasks.task.update](../tasks/tasks-task-update.md) and [tasks.task.delete](../tasks/tasks-task-delete.md) for this task can return the `0: There was an error while creating new task chat` error

Chats with the `SONET_GROUP` binding are used as standard group and project chats. They cannot be renamed, deleted, left, or rebound using standard chat management methods.

## Code Examples

{% include [Example Note](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"USERS":[103, 547],"TYPE":"CHAT","TITLE":"Deal Chat","DESCRIPTION":"Discussing the deal here","COLOR":"PINK","MESSAGE":"Welcome to the deal chat","ENTITY_TYPE":"CRM","ENTITY_ID":"DEAL|1663"}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/im.chat.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"USERS":[103, 547],"TYPE":"CHAT","TITLE":"Deal Chat","DESCRIPTION":"Discussing the deal here","COLOR":"PINK","MESSAGE":"Welcome to the deal chat","ENTITY_TYPE":"CRM","ENTITY_ID":"DEAL|1663","auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/im.chat.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<number>({
        method: 'im.chat.add',
        params: {
          USERS: [103, 547],
          TYPE: 'CHAT',
          TITLE: 'Chat about deal',
          DESCRIPTION: 'Discuss the deal here',
          COLOR: 'PINK',
          MESSAGE: 'Welcome to the deal chat',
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
        console.info('Created chat ID:', result)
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
      async function createChat() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'im.chat.add',
            params: {
              USERS: [103, 547],
              TYPE: 'CHAT',
              TITLE: 'Chat about deal',
              DESCRIPTION: 'Discuss the deal here',
              COLOR: 'PINK',
              MESSAGE: 'Welcome to the deal chat',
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
          console.info('Created chat ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', createChat)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.im.chat.add(
            users=[
                103,
                547,
            ],
            type="CHAT",
            title="Deal chat",
            description="Here we discuss the deal",
            color="PINK",
            message="Welcome to the deal chat",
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
                'im.chat.add',
                [
                    'USERS' => [103, 547],
                    'TYPE' => 'CHAT',
                    'TITLE' => 'Deal Chat',
                    'DESCRIPTION' => 'Discussing the deal here',
                    'COLOR' => 'PINK',
                    'MESSAGE' => 'Welcome to the deal chat',
                    'ENTITY_TYPE' => 'CRM',
                    'ENTITY_ID' => 'DEAL|1663',
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'CHAT_ID: ' . $result;
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'im.chat.add',
        {
            USERS: [103, 547],
            TYPE: 'CHAT',
            TITLE: 'Deal Chat',
            DESCRIPTION: 'Discussing the deal here',
            COLOR: 'PINK',
            MESSAGE: 'Welcome to the deal chat',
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
        'im.chat.add',
        [
            'USERS' => [103, 547],
            'TYPE' => 'CHAT',
            'TITLE' => 'Deal Chat',
            'DESCRIPTION' => 'Discussing the deal here',
            'COLOR' => 'PINK',
            'MESSAGE' => 'Welcome to the deal chat',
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
    res, err := client.Core().Call(ctx, "im.chat.add", b24.Params{
    	"USERS":       []int{103, 547},
    	"TYPE":        "CHAT",
    	"TITLE":       "Deal Chat",
    	"DESCRIPTION": "Discussing the deal here",
    	"COLOR":       "PINK",
    	"MESSAGE":     "Welcome to the deal chat",
    	"ENTITY_TYPE": "CRM",
    	"ENTITY_ID":   "DEAL|1663",
    })
    if err != nil {
    	return fmt.Errorf("im.chat.add: %w", err)
    }

    var newID b24.ID
    if err := json.Unmarshal(res.Result, &newID); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("id:", newID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "USERS": [103, 547],
        "TYPE": "CHAT",
        "TITLE": "Deal Chat",
        "DESCRIPTION": "Discussing the deal here",
        "COLOR": "PINK",
        "MESSAGE": "Welcome to the deal chat",
        "ENTITY_TYPE": "CRM",
        "ENTITY_ID": "DEAL|1663"
    });
    let result: Value = client.call_json("im.chat.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": 1417,
    "time": {
        "start": 1772009915,
        "finish": 1772009915.872788,
        "duration": 0.8727879524230957,
        "processing": 0,
        "date_start": "2026-02-25T11:58:35+01:00",
        "date_finish": "2026-02-25T11:58:35+01:00",
        "operating_reset_at": 1772010515,
        "operating": 0.20950984954833984
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../data-types.md) | Identifier of the created chat ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "INVALID_FORMAT",
    "error_description": "Parameter USERS has wrong type"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `INVALID_FORMAT` | Parameter USERS has wrong type | A `USERS` element is neither a number nor a string, for example an object ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./im-chat-get.md)
- [{#T}](./im-dialog-get.md)
- [{#T}](./im-recent-get.md)
- [{#T}](./im-recent-list.md)
