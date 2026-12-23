# Start a Callback with voximplant.callback.start

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`call`](../../scopes/permissions.md)
>
> Who can execute the method: user with Outgoing Call — Execute permission

The method `voximplant.callback.start` initiates a callback between an employee and a client.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **FROM_LINE***
[`string`](../../data-types.md) | Identifier of the outgoing line from which the callback is initiated.

A list of available lines can be obtained using the [voximplant.line.get](./lines/voximplant-line-get.md) method.

You can also pass an application line of the form `REST_APP:<APP_ID>` or the number of an application's external line. In this case, the call is not started in Bitrix24: the [OnExternalCallBackStart](../events/on-external-call-back-start.md) event is sent to the application ||
|| **TO_NUMBER***
[`string`](../../data-types.md) | The client's number to call.

All characters except digits and `+`, `#`, `*`, `,`, `;` are removed from the number. If the resulting number is empty, the method returns the `Phone number is not correct` error ||
|| **TEXT_TO_PRONOUNCE***
[`string`](../../data-types.md) | The text that the system will pronounce to the employee before connecting with the client. ||
|| **VOICE**
[`string`](../../data-types.md) | Identifier of the voice for speech synthesis.

If not provided, the default voice for the request language is used: `ruinternalfemale` for `ru`, `usenglishmale` for `en`, `eurgermanfemale` for `de`. For languages without a voice of their own, `usenglishmale` is used.

A list of available voices can be obtained using the [voximplant.tts.voices.get](./voximplant-tts-voices-get.md) method. ||
|#

## Code Examples

{% include [Note on Examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"FROM_LINE":"reg151083","TO_NUMBER":"+19991234567","TEXT_TO_PRONOUNCE":"You have received a callback request","VOICE":"internalfemale"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/voximplant.callback.start
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"FROM_LINE":"reg151083","TO_NUMBER":"+19991234567","TEXT_TO_PRONOUNCE":"You have received a callback request","VOICE":"internalfemale","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/voximplant.callback.start
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CallbackStartResult = {
      RESULT: boolean
      CALL_ID: string | null
    }

    try {
      const response = await $b24.actions.v2.call.make<CallbackStartResult>({
        method: 'voximplant.callback.start',
        params: {
          FROM_LINE: 'reg151083',
          TO_NUMBER: '79991234567',
          TEXT_TO_PRONOUNCE: 'You have received a callback request',
          VOICE: 'ruinternalfemale',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.CALL_ID, result.RESULT)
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
      async function startCallback() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'voximplant.callback.start',
            params: {
              FROM_LINE: 'reg151083',
              TO_NUMBER: '79991234567',
              TEXT_TO_PRONOUNCE: 'You have received a callback request',
              VOICE: 'ruinternalfemale',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.CALL_ID, result.RESULT)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', startCallback)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.voximplant.callback.start(
            from_line='reg151083',
            to_number='79991234567',
            text_to_pronounce='You have received a callback request',
            voice='ruinternalfemale',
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
                'voximplant.callback.start',
                [
                    'FROM_LINE' => 'reg151083',
                    'TO_NUMBER' => '+19991234567',
                    'TEXT_TO_PRONOUNCE' => 'You have received a callback request',
                    'VOICE' => 'internalfemale',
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
        'voximplant.callback.start',
        {
            FROM_LINE: 'reg151083',
            TO_NUMBER: '+19991234567',
            TEXT_TO_PRONOUNCE: 'You have received a callback request',
            VOICE: 'internalfemale'
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error(), result.error_description());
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
        'voximplant.callback.start',
        [
            'FROM_LINE' => 'reg151083',
            'TO_NUMBER' => '+19991234567',
            'TEXT_TO_PRONOUNCE' => 'You have received a callback request',
            'VOICE' => 'internalfemale',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "voximplant.callback.start", b24.Params{
    	"FROM_LINE":         "reg151083",
    	"TO_NUMBER":         "79991234567",
    	"TEXT_TO_PRONOUNCE": "You have received a callback request",
    	"VOICE":             "ruinternalfemale",
    })
    if err != nil {
    	return fmt.Errorf("voximplant.callback.start: %w", err)
    }

    var item struct {
    	Result bool    `json:"RESULT"`
    	CallID *string `json:"CALL_ID"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    if item.CallID != nil {
    	fmt.Println(item.Result, *item.CallID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "FROM_LINE": "reg151083",
        "TO_NUMBER": "+19991234567",
        "TEXT_TO_PRONOUNCE": "You have received a callback request",
        "VOICE": "internalfemale"
    });
    let result: Value = client.call_json("voximplant.callback.start", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "RESULT": true,
        "CALL_ID": "callback.72f42b118e019a4cc47629ff60525f43.1773736077"
    },
    "time": {
        "start": 1773736066,
        "finish": 1773736067.708955,
        "duration": 1.7089550495147705,
        "processing": 1,
        "date_start": "2026-03-17T11:27:46+02:00",
        "date_finish": "2026-03-17T11:27:47+02:00",
        "operating_reset_at": 1773736666,
        "operating": 0.9574570655822754
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object containing the result of the callback initiation [(detailed description)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Object result {#result}

#|
|| **Name**
`type` | **Description** ||
|| **RESULT**
[`boolean`](../../data-types.md) | Indicator of successful initiation.

`true` — callback successfully initiated. ||
|| **CALL_ID**
[`string`](../../data-types.md) | Identifier of the call.

For an application line, `null` is returned: the call is handled by the application ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "",
    "error_description": "Could not find line reg000000"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `Could not find line <LINE_ID>` | The line with the specified identifier was not found ||
|| `400` | Empty value | `Could not find config for number <LINE_ID>` | Configuration for the specified line was not found ||
|| `400` | Empty value | `Phone number is not correct` | Incorrect number in `TO_NUMBER` ||
|| `400` | Empty value | Telephony server error text | The telephony server failed to start the callback ||
|| `403` | `ACCESS_DENIED` | `Access denied!` | Insufficient permissions to make outgoing calls ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./lines/voximplant-line-get.md)
- [{#T}](./voximplant-infocall-start-with-sound.md)
- [{#T}](./voximplant-infocall-start-with-text.md)
- [{#T}](./voximplant-tts-voices-get.md)
- [{#T}](../events/on-external-call-back-start.md)