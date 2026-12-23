# Remove a User from a CRM Object Chat imopenlines.crm.chat.user.delete

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`imopenlines`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with read permission for the CRM object

The method `imopenlines.crm.chat.user.delete` removes a user from the chat associated with the CRM object.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **CRM_ENTITY_TYPE***
[`string`](../../../data-types.md) | Type of the CRM object. Possible values:
- `lead` — lead
- `deal` — deal
- `company` — company
- `contact` — contact

The value is case-insensitive ||
|| **CRM_ENTITY***
[`integer`](../../../data-types.md) | Identifier of the CRM object.

You can obtain the identifier using the universal method [getting a list of CRM entities](../../../crm/universal/crm-item-list.md) ||
|| **USER_ID***
[`integer`](../../../data-types.md) | Identifier of the user or bot to be removed from the chat. The user must be active.

You can obtain the user identifier using the [user.get](../../../user/user-get.md) and [user.search](../../../user/user-search.md) methods ||
|| **CHAT_ID**
[`integer`](../../../data-types.md) | Identifier of the chat.

If the parameter is not provided, the method uses the last chat of the CRM object — the same one returned by [imopenlines.crm.chat.getLastId](./imopenlines-crm-chat-get-last-id.md).

You can obtain the identifiers of active chats of the CRM object using the [imopenlines.crm.chat.get](./imopenlines-crm-chat-get.md) method ||
|#

{% note warning "" %}

The method works only with an active chat — a chat whose dialog an operator has taken and which has not yet moved to the closing state. If the dialog in the chat is waiting in the queue or is closed, the method returns the `CHAT_NOT_IN_CRM` error. The [imopenlines.crm.chat.get](./imopenlines-crm-chat-get.md) method returns the list of active chats of the CRM object

{% endnote %}

{% note info "" %}

Pass parameter names in uppercase: `CRM_ENTITY_TYPE`, not `crm_entity_type`. The method does not recognize lowercase names and returns a missing parameter error

{% endnote %}

## Code Examples

{% include [Footnote on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"CRM_ENTITY_TYPE":"lead","CRM_ENTITY":1205,"USER_ID":503,"CHAT_ID":1763}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imopenlines.crm.chat.user.delete
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"CRM_ENTITY_TYPE":"lead","CRM_ENTITY":1205,"USER_ID":503,"CHAT_ID":1763,"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imopenlines.crm.chat.user.delete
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
        method: 'imopenlines.crm.chat.user.delete',
        params: {
          CRM_ENTITY_TYPE: 'lead',
          CRM_ENTITY: 1205,
          USER_ID: 503,
          CHAT_ID: 1763,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Chat ID from which the user was removed:', result)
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
      async function deleteUserFromChat() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imopenlines.crm.chat.user.delete',
            params: {
              CRM_ENTITY_TYPE: 'lead',
              CRM_ENTITY: 1205,
              USER_ID: 503,
              CHAT_ID: 1763,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Chat ID from which the user was removed:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', deleteUserFromChat)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imopenlines.crm.chat.user.delete(
            crm_entity_type="lead",
            crm_entity=1205,
            user_id=503,
            chat_id=1763,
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
                'imopenlines.crm.chat.user.delete',
                [
                    'CRM_ENTITY_TYPE' => 'lead',
                    'CRM_ENTITY' => 1205,
                    'USER_ID' => 503,
                    'CHAT_ID' => 1763,
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'imopenlines.crm.chat.user.delete',
        {
            CRM_ENTITY_TYPE: 'lead',
            CRM_ENTITY: 1205,
            USER_ID: 503,
            CHAT_ID: 1763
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
        'imopenlines.crm.chat.user.delete',
        [
            'CRM_ENTITY_TYPE' => 'lead',
            'CRM_ENTITY' => 1205,
            'USER_ID' => 503,
            'CHAT_ID' => 1763,
        ]
    );

    print_r($result);
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "imopenlines.crm.chat.user.delete", b24.Params{
    	"CRM_ENTITY_TYPE": "lead",
    	"CRM_ENTITY":      1205,
    	"USER_ID":         503,
    	"CHAT_ID":         1763,
    })
    if err != nil {
    	return fmt.Errorf("imopenlines.crm.chat.user.delete: %w", err)
    }

    var value b24.ID
    if err := json.Unmarshal(res.Result, &value); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("result:", value)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "CRM_ENTITY_TYPE": "lead",
        "CRM_ENTITY": 1205,
        "USER_ID": 503,
        "CHAT_ID": 1763
    });
    let result: Value = client.call_json("imopenlines.crm.chat.user.delete", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": 1763,
    "time": {
        "start": 1773814361,
        "finish": 1773814361.128245,
        "duration": 0.12824511528015137,
        "processing": 0,
        "date_start": "2026-03-18T09:12:41+01:00",
        "date_finish": "2026-03-18T09:12:41+01:00",
        "operating_reset_at": 1773814961,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../../../data-types.md) | Identifier of the chat from which the user was removed.

If `CHAT_ID` is not provided and the CRM object has no chats, the method returns `"result":0` and removes no one ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error": "ERROR_ARGUMENT",
    "error_description": "The value of an argument 'CRM_ENTITY' has an invalid type"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `403` | `ACCESS_DENIED` | Access denied! You don't have access to join user to chat | Possible reasons:
- the user executing the method does not have read permission for the CRM object
- an unknown object type is passed in `CRM_ENTITY_TYPE`, for example `abc`
||
|| `400` | `CRM_CHAT_EMPTY_USER` | Empty User ID | The required parameter `USER_ID` is not provided or the value is less than 1 ||
|| `400` | `CRM_CHAT_EMPTY_CRM_DATA` | Empty CRM data | The required parameter `CRM_ENTITY_TYPE` or `CRM_ENTITY` is not provided ||
|| `400` | `ERROR_ARGUMENT` | The value of an argument 'CRM_ENTITY' has an invalid type | The `CRM_ENTITY` parameter is not a number or is less than 1 ||
|| `400` | `IM_NOT_INSTALLED` | Messenger is not installed. | The `im` module is not installed ||
|| `400` | `CHAT_NOT_IN_CRM` | Chat does not belong to the CRM entity being checked | Possible reasons:
- the chat is not linked to the CRM object or does not exist
- the dialog in the chat is not active: it is waiting in the queue or is closed
||
|| `403` | `CHAT_DELETE_USER_PERMISSION_DENIED` | You don't have access to delete a user from this chat | The user does not have permission to remove a participant from the chat ||
|| `400` | `CRM_CHAT_USER_NOT_ACTIVE` | User not active | The user being removed with `USER_ID` is not active or does not exist ||
|| `400` | `WRONG_REQUEST` | You don't have access or user already not in chat | The user has already been removed from the chat or is unavailable for removal ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./imopenlines-crm-chat-get-last-id.md)
- [{#T}](./imopenlines-crm-chat-get.md)
- [{#T}](./imopenlines-crm-chat-user-add.md)
