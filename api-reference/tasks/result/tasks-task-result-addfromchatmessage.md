# Add Result from Task Chat Message tasks.task.result.addfromchatmessage

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`tasks`](../../scopes/permissions.md)
>
> Who can execute the method: any user with access to the task

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The method `tasks.task.result.addfromchatmessage` creates a result from a message in the task chat. If the result author is not a task participant, for example, an administrator, Bitrix24 adds them to the observers.

Calling the method again with the same `messageId` creates another result. To avoid duplicates, check the result list before the call using [tasks.task.result.list](./tasks-task-result-list-rest-v3.md) with a filter by `taskId` and `messageId`.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Object with [result fields](#fields) ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **messageId***
[`integer`](../../data-types.md) | Identifier of the task chat message.

How to retrieve it:
- the `result.messages[].id` field of the [im.dialog.messages.get](../../chats/messages/im-dialog-messages-get.md) response with `DIALOG_ID` in the format `chat{chatId}`. The `chatId` value is returned by [tasks.task.get](../tasks-task-get-rest-v3.md). The call requires the `im` scope
- the `data.FIELDS_AFTER.MESSAGE_ID` field of the [OnTaskCommentAdd](../comment-item/events-comment/on-task-comment-add.md) event, for a new message

The [tasks.task.chat.message.send](../tasks-task-chat-message-send.md) method does not return the message identifier ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

```text
https://{installation_address}/rest/api/{user_id}/{webhook_token}/tasks.task.result.addfromchatmessage
```

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"messageId":335}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.result.addfromchatmessage
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"messageId":335},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/tasks.task.result.addfromchatmessage
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type AddFromChatMessageResult = {
      item: {
        id: number
        taskId: number
        text: string
        authorId: number
        createdAt: ISODate
        updatedAt: ISODate | null
        status: string
        fileIds: number[] | null
        rights: {
          edit: boolean
          remove: boolean
        }
        messageId: number
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<AddFromChatMessageResult>({
        method: 'tasks.task.result.addfromchatmessage',
        params: {
          fields: {
            messageId: 335,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.item.id, result.item.taskId, result.item.text)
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
      async function addResultFromChatMessage() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'tasks.task.result.addfromchatmessage',
            params: {
              fields: {
                messageId: 335,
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
          console.info(result.item.id, result.item.taskId, result.item.text)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addResultFromChatMessage)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "messageId": 335,
    }

    try:
        bitrix_response = client.tasks.task.result.addfromchatmessage(
            fields=fields,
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
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'tasks.task.result.addfromchatmessage',
                [
                    'fields' => [
                        'messageId' => 335,
                    ],
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
    }
    ```

- BX24.js

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'tasks.task.result.addfromchatmessage',
        {
            fields: {
                messageId: 335
            }
        },
        function(result){
            console.info(result.data());
        }
    );
    ```

- PHP CRest

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'tasks.task.result.addfromchatmessage',
        [
            'fields' => [
                'messageId' => 335,
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "tasks.task.result.addfromchatmessage", b24.Params{
    	"fields": b24.Params{
    		"messageId": 335,
    	},
    })
    if err != nil {
    	return fmt.Errorf("tasks.task.result.addfromchatmessage: %w", err)
    }

    // The method wraps the response in an object with the "item" key.
    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("no item key in the response")
    }

    var item struct {
    	ID        b24.ID `json:"id"`
    	TaskID    b24.ID `json:"taskId"`
    	Text      string `json:"text"`
    	AuthorID  b24.ID `json:"authorId"`
    	CreatedAt string `json:"createdAt"`
    	Status    string `json:"status"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.TaskID)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"fields": {"messageId": 335}});
    let result: Value = client.call_json("tasks.task.result.addfromchatmessage", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "item": {
            "id": 18,
            "taskId": 51,
            "text": "Task work completed",
            "authorId": 1,
            "createdAt": "2026-04-30T10:25:00+02:00",
            "updatedAt": "2026-04-30T10:25:00+02:00",
            "status": "open",
            "fileIds": null,
            "rights": {
                "edit": true,
                "remove": true
            },
            "messageId": 335
        }
    },
    "time": {
        "start": 1777533900,
        "finish": 1777533900.123456,
        "duration": 0.123456,
        "processing": 0.1,
        "date_start": "2026-04-30T10:25:00+02:00",
        "date_finish": "2026-04-30T10:25:00+02:00",
        "operating_reset_at": 1777534500,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object with response data ||
|| **item**
[`object`](../../data-types.md) | Object of the task result [(detailed description)](#item) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Object item {#item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Result identifier ||
|| **taskId**
[`integer`](../../data-types.md) | Identifier of the task whose chat the message belongs to ||
|| **text**
[`string`](../../data-types.md) | Result text, which is the message text ||
|| **authorId**
[`integer`](../../data-types.md) | Identifier of the result author, the user who called the method ||
|| **createdAt**
[`datetime`](../../data-types.md) | Result creation date ||
|| **updatedAt**
[`datetime`](../../data-types.md) | Result update date. On creation, it matches `createdAt` ||
|| **status**
[`string`](../../data-types.md) | Result status. Possible values: `open`, `closed` ||
|| **fileIds**
[`array`](../../data-types.md) | Result file identifiers. If there are no files, the method returns `null` or an empty array, so check for both values ||
|| **rights**
[`object`](../../data-types.md) | Current user's rights on the result [(detailed description)](#rights) ||
|| **messageId**
[`integer`](../../data-types.md) | Identifier of the chat message the result was created from ||
|#

#### Object rights {#rights}

#|
|| **Name**
`type` | **Description** ||
|| **edit**
[`boolean`](../../data-types.md) | Returns `true` if the current user can edit the result ||
|| **remove**
[`boolean`](../../data-types.md) | Returns `true` if the current user can delete the result ||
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
                "field": "fields",
                "message": "Required field `fields` is missing"
            }
        ]
    }
}
```

{% include notitle [error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `messageId` | Required field "messageId" is empty | Provide the message identifier in `fields.messageId` ||
|| `fileIds` | Field "fileIds" is read-only | Do not pass `fileIds` in the `fields` parameter ||
|#

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `fields` | Required field `fields` is missing | Provide a `fields` object with the `messageId` field ||
|| `messageId` | Field `messageId` requires data type `int` for this request | Provide `messageId` as a number ||
|#

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `fields` | Unknown field "#FIELD#" found in entity "ResultDto" | Only pass the `messageId` field in `fields` ||
|#

#### Access Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

HTTP Status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `messageId` | Access denied | The message does not exist, is not from the task chat, or the user has no access to the task. Check the message identifier and the user's permissions on the task ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./tasks-task-result-add.md)
- [{#T}](./tasks-task-result-update.md)
- [{#T}](./tasks-task-result-list-rest-v3.md)
- [{#T}](./tasks-task-result-delete.md)
