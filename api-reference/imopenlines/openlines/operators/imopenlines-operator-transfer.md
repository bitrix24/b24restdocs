# Transfer a dialog to another operator or to another line imopenlines.operator.transfer

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`imopenlines`](../../../scopes/permissions.md)
>
> Who can execute the method: a member of the open line chat or a user with the "Join conversation" permission for this line

The method `imopenlines.operator.transfer` transfers a dialog to another operator or to the queue of another open line.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **CHAT_ID***
[`integer`](../../../data-types.md) | Numeric identifier of the open line chat without the `chat` prefix.

The identifier can be obtained using the [imopenlines.session.open](../sessions/imopenlines-session-open.md) or [imopenlines.dialog.get](../sessions/imopenlines-dialog-get.md) methods. ||
|| **TRANSFER_ID**
[`string`](../../../data-types.md)\|[`integer`](../../../data-types.md) | Universal parameter for transferring the dialog.

Allowed formats: an employee identifier, for example `15`, or the string `queue<line ID>`, for example `queue3`.

The user identifier can be obtained using the [user.get](../../../user/user-get.md) and [user.search](../../../user/user-search.md) methods, and the line identifier can be obtained using the [imopenlines.config.list.get](../imopenlines-config-list-get.md) method. ||
|| **USER_ID**
[`integer`](../../../data-types.md) | Identifier of the operator to whom the dialog should be transferred.

The user identifier can be obtained using the [user.get](../../../user/user-get.md) and [user.search](../../../user/user-search.md) methods. ||
|| **QUEUE_ID**
[`integer`](../../../data-types.md) | Identifier of the line to which the dialog should be transferred.

`QUEUE_ID` can be obtained using the [imopenlines.config.list.get](../imopenlines-config-list-get.md) method from the `ID` field. ||
|#

Pass one of the parameters: `TRANSFER_ID`, `USER_ID`, or `QUEUE_ID`. If you pass several, the method does not select the recipient by their order in the request: for example, with both `USER_ID` and `QUEUE_ID`, the dialog goes to the employee.

The employee receiving the dialog must be active. You cannot transfer the dialog to yourself: to take the dialog, use the [imopenlines.operator.answer](./imopenlines-operator-answer.md) method. After the transfer, the user who called the method leaves the chat.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"CHAT_ID":2043,"USER_ID":15}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imopenlines.operator.transfer
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"CHAT_ID":2043,"USER_ID":15,"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imopenlines.operator.transfer
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'imopenlines.operator.transfer',
        params: {
          CHAT_ID: 2043,
          USER_ID: 15,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Transfer result:', result)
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
      async function transferOperatorDialog() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imopenlines.operator.transfer',
            params: {
              CHAT_ID: 2043,
              USER_ID: 15,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Transfer result:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', transferOperatorDialog)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imopenlines.operator.transfer(
            chat_id=2043,
            transfer_id=15,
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
                'imopenlines.operator.transfer',
                [
                    'CHAT_ID' => 2043,
                    'USER_ID' => 15,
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
        'imopenlines.operator.transfer',
        {
            CHAT_ID: 2043,
            USER_ID: 15,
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
        'imopenlines.operator.transfer',
        [
            'CHAT_ID' => 2043,
            'USER_ID' => 15,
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
    res, err := client.Core().Call(ctx, "imopenlines.operator.transfer", b24.Params{
    	"CHAT_ID": 2043,
    	"USER_ID": 15,
    })
    if err != nil {
    	return fmt.Errorf("imopenlines.operator.transfer: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("done:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"CHAT_ID": 2043, "USER_ID": 15});
    let result: Value = client.call_json("imopenlines.operator.transfer", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1773663032,
        "finish": 1773663032.493037,
        "duration": 0.49303698539733887,
        "processing": 0,
        "date_start": "2026-03-16T15:10:32+02:00",
        "date_finish": "2026-03-16T15:10:32+02:00",
        "operating_reset_at": 1773663632,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../../data-types.md) | Returns `true` if the dialog was successfully transferred. ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the execution time of the request. ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "TRANSFER_ID_EMPTY",
    "error_description": "Queue ID or User ID can't be empty"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `CHAT_ID_EMPTY` | Chat ID can't be empty | `CHAT_ID` is not provided or the value is less than `1` ||
|| `400` | `USER_ID_EMPTY` | User ID can't be empty | `USER_ID` or a numeric `TRANSFER_ID` is not a number or is less than `1` ||
|| `400` | `QUEUE_ID_EMPTY` | QUEUE ID can't be empty | `QUEUE_ID` or the line number in a `TRANSFER_ID` of the form `queue<line ID>` is not a number or is less than `1` ||
|| `400` | `TRANSFER_ID_EMPTY` | Queue ID or User ID can't be empty | `TRANSFER_ID`, `USER_ID`, and `QUEUE_ID` not provided ||
|| `400` | `OPERATOR_WRONG` | You can not redirect to this operator | The dialog cannot be transferred if:
- the chat is not found or is not an open line chat
- the user does not have access to the dialog
- the chat has no active dialog
- the recipient is not an active employee, for example, a bot or an extranet user
- the line is not found or is inactive

Returning a dialog to the queue of its current line is always possible ||
|| `400` | `SELF_TRANSFER_FAIL` | You can not redirect the dialog to yourself, use imopenlines.operator.answer to take it | `USER_ID` or `TRANSFER_ID` contains the identifier of the user calling the method ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./imopenlines-operator-answer.md)
- [{#T}](./imopenlines-operator-finish.md)
- [{#T}](./imopenlines-operator-another-finish.md)
- [{#T}](./imopenlines-operator-skip.md)
- [{#T}](./imopenlines-operator-spam.md)