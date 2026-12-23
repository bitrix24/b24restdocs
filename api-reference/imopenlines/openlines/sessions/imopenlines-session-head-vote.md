# Rate Employee Performance in the imopenlines.session.head.vote Dialog

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`imopenlines`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with the "Conversation rating" permission for the open line of the dialog

The method `imopenlines.session.head.vote` saves the manager's rating and comment on the operator's work in a dialog.

{% note info "" %}

In cloud Bitrix24, the manager rating is not available on all plans. If the plan does not allow it, the method returns the `ACCESS_DENIED` error. In the on-premise version, the plan restriction does not apply.

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **SESSION_ID***
[`integer`](../../../data-types.md) | Identifier of the dialog session.

The identifier can be obtained using the [imopenlines.session.history.get](./imopenlines-session-history-get.md) method in the `sessionId` field or using the [imopenlines.dialog.get](./imopenlines-dialog-get.md) method from the sixth element of the `entity_data_1` string ||
|| **RATING**
[`integer`](../../../data-types.md) | Manager's rating from `1` to `5`.

The method saves a value greater than `5` as `0`, which resets the rating. The method treats the value `0` without `COMMENT` as empty and returns the `EMPTY_VOTE_PARAMS` error ||
|| **COMMENT**
[`string`](../../../data-types.md) | Manager's comment on the rating.

The maximum length is 10,000 characters. The method truncates longer text and appends `...` at the end ||
|#

Pass at least one of the `RATING` or `COMMENT` parameters:

- if only `RATING` is passed, the method saves the rating and clears the previously saved manager comment
- if only `COMMENT` is passed, the method saves the comment, and the rating does not change

After saving, the dialog operator receives a notification with the rating or comment.

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"SESSION_ID":1743,"RATING":5,"COMMENT":"Excellent handling"}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imopenlines.session.head.vote
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"SESSION_ID":1743,"RATING":5,"COMMENT":"Excellent handling","auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/imopenlines.session.head.vote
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
        method: 'imopenlines.session.head.vote',
        params: {
          SESSION_ID: 1743,
          RATING: 5,
          COMMENT: 'Excellent handling',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Vote saved:', result)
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
      async function submitHeadVote() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'imopenlines.session.head.vote',
            params: {
              SESSION_ID: 1743,
              RATING: 5,
              COMMENT: 'Excellent handling',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Vote saved:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', submitHeadVote)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.imopenlines.session.head.vote(
            session_id=1743,
            rating=5,
            comment="Excellent handling",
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
                'imopenlines.session.head.vote',
                [
                    'SESSION_ID' => 1743,
                    'RATING' => 5,
                    'COMMENT' => 'Excellent handling',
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
        'imopenlines.session.head.vote',
        {
            SESSION_ID: 1743,
            RATING: 5,
            COMMENT: 'Excellent handling',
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
        'imopenlines.session.head.vote',
        [
            'SESSION_ID' => 1743,
            'RATING' => 5,
            'COMMENT' => 'Excellent handling',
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
    res, err := client.Core().Call(ctx, "imopenlines.session.head.vote", b24.Params{
    	"SESSION_ID": 1743,
    	"RATING":     5,
    	"COMMENT":    "Excellent handling",
    })
    if err != nil {
    	return fmt.Errorf("imopenlines.session.head.vote: %w", err)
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
    let params = json!({
        "SESSION_ID": 1743,
        "RATING": 5,
        "COMMENT": "Excellent handling"
    });
    let result: Value = client.call_json("imopenlines.session.head.vote", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1773681878,
        "finish": 1773681878.850923,
        "duration": 0.8509230613708496,
        "processing": 0,
        "date_start": "2026-03-16T20:24:38+01:00",
        "date_finish": "2026-03-16T20:24:38+01:00",
        "operating_reset_at": 1773682478,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../../data-types.md) | Returns `true` if the rating or comment is saved ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "EMPTY_VOTE_PARAMS",
    "error_description": "At least one of the parameters RATING or COMMENT must be specified"
}
```

{% include notitle [Error Handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `EMPTY_SESSION_ID` | Session ID can't be empty | `SESSION_ID` is not passed, or `0` is passed ||
|| `400` | `EMPTY_VOTE_PARAMS` | At least one of the parameters RATING or COMMENT must be specified | Neither `RATING` nor `COMMENT` is passed, or both are empty ||
|| `400` | `ACCESS_DENIED` | You do not have permission to access this chat. | The session is not found, the user does not have permission to rate dialogs of this channel, or in cloud Bitrix24 the manager rating is not available on the plan ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./imopenlines-session-open.md)
- [{#T}](./imopenlines-session-start.md)
- [{#T}](./imopenlines-session-join.md)
- [{#T}](./imopenlines-session-history-get.md)
- [{#T}](./imopenlines-session-intercept.md)
- [{#T}](./imopenlines-session-mode-pin.md)
- [{#T}](./imopenlines-session-mode-pin-all.md)
- [{#T}](./imopenlines-session-mode-unpin-all.md)
- [{#T}](./imopenlines-session-mode-silent.md)
- [{#T}](./imopenlines-message-session-start.md)
- [{#T}](./imopenlines-crm-lead-create.md)
- [{#T}](./imopenlines-dialog-get.md)