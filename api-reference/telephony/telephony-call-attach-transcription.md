# Add Transcription to Call with telephony.call.attachTranscription

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`telephony`](../scopes/permissions.md)
>
> Who can execute the method: any user

The method `telephony.call.attachTranscription` adds a transcription of the conversation to a completed call.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **CALL_ID***
[`string`](../data-types.md) | Identifier of the call from the method [telephony.externalCall.register](./telephony-external-call-register.md) ||
|| **MESSAGES***
[`array`](../data-types.md) | Array of [transcription utterances](#messages). Each array element is an object with the utterance fields ||
|| **COST**
[`double`](../data-types.md) | Cost of the transcription.

By default — not set ||
|| **COST_CURRENCY**
[`string`](../data-types.md) | Currency of the transcription cost. Used only with `COST`.

By default — not set ||
|#

### MESSAGES Parameter {#messages}

#|
|| **Name**
`type` | **Description** ||
|| **SIDE***
[`string`](../data-types.md) | Participant of the conversation.

Possible values:
- `User` — portal user
- `Client` — client ||
|| **START_TIME***
[`integer`](../data-types.md) | Start time of the utterance in seconds from the beginning of the call.

Minimum value — `0` ||
|| **STOP_TIME***
[`integer`](../data-types.md) | End time of the utterance in seconds from the beginning of the call.

Minimum value — `1` ||
|| **MESSAGE***
[`string`](../data-types.md) | Text of the utterance ||
|#

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"CALL_ID":"externalCall.716f1cb73def9700a23842adf9c4c568.1773130779","MESSAGES":[{"SIDE":"User","START_TIME":1,"STOP_TIME":3,"MESSAGE":"Good afternoon"},{"SIDE":"Client","START_TIME":4,"STOP_TIME":7,"MESSAGE":"Hello"}]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/telephony.call.attachTranscription
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"CALL_ID":"externalCall.716f1cb73def9700a23842adf9c4c568.1773130779","MESSAGES":[{"SIDE":"User","START_TIME":1,"STOP_TIME":3,"MESSAGE":"Good afternoon"},{"SIDE":"Client","START_TIME":4,"STOP_TIME":7,"MESSAGE":"Hello"}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/telephony.call.attachTranscription
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type AttachTranscriptionResult = {
      TRANSCRIPT_ID: number
    }

    try {
      const response = await $b24.actions.v2.call.make<AttachTranscriptionResult>({
        method: 'telephony.call.attachTranscription',
        params: {
          CALL_ID: 'externalCall.716f1cb73def9700a23842adf9c4c568.1773130779',
          MESSAGES: [
            { SIDE: 'User', START_TIME: 1, STOP_TIME: 3, MESSAGE: 'Hello' },
            { SIDE: 'Client', START_TIME: 4, STOP_TIME: 7, MESSAGE: 'Hi there' },
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Transcript ID:', result.TRANSCRIPT_ID)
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
      async function attachTranscription() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'telephony.call.attachTranscription',
            params: {
              CALL_ID: 'externalCall.716f1cb73def9700a23842adf9c4c568.1773130779',
              MESSAGES: [
                { SIDE: 'User', START_TIME: 1, STOP_TIME: 3, MESSAGE: 'Hello' },
                { SIDE: 'Client', START_TIME: 4, STOP_TIME: 7, MESSAGE: 'Hi there' },
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Transcript ID:', result.TRANSCRIPT_ID)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', attachTranscription)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    messages = [
        {
            "SIDE": "User",
            "START_TIME": 1,
            "STOP_TIME": 3,
            "MESSAGE": "Hello",
        },
        {
            "SIDE": "Client",
            "START_TIME": 4,
            "STOP_TIME": 7,
            "MESSAGE": "Hi there",
        },
    ]

    try:
        bitrix_response = client.telephony.call.attach_transcription(
            call_id="externalCall.716f1cb73def9700a23842adf9c4c568.1773130779",
            messages=messages,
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
                'telephony.call.attachTranscription',
                [
                    'CALL_ID' => 'externalCall.716f1cb73def9700a23842adf9c4c568.1773130779',
                    'MESSAGES' => [
                        ['SIDE' => 'User', 'START_TIME' => 1, 'STOP_TIME' => 3, 'MESSAGE' => 'Good afternoon'],
                        ['SIDE' => 'Client', 'START_TIME' => 4, 'STOP_TIME' => 7, 'MESSAGE' => 'Hello']
                    ]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error attaching transcription: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "telephony.call.attachTranscription",
        {
            CALL_ID: 'externalCall.716f1cb73def9700a23842adf9c4c568.1773130779',
            MESSAGES: [
                { SIDE: 'User', START_TIME: 1, STOP_TIME: 3, MESSAGE: 'Good afternoon' },
                { SIDE: 'Client', START_TIME: 4, STOP_TIME: 7, MESSAGE: 'Hello' }
            ]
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
        'telephony.call.attachTranscription',
        [
            'CALL_ID' => 'externalCall.716f1cb73def9700a23842adf9c4c568.1773130779',
            'MESSAGES' => [
                ['SIDE' => 'User', 'START_TIME' => 1, 'STOP_TIME' => 3, 'MESSAGE' => 'Good afternoon'],
                ['SIDE' => 'Client', 'START_TIME' => 4, 'STOP_TIME' => 7, 'MESSAGE' => 'Hello']
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "telephony.call.attachTranscription", b24.Params{
    	"CALL_ID": "externalCall.716f1cb73def9700a23842adf9c4c568.1773130779",
    	"MESSAGES": []b24.Params{
    		{
    			"SIDE":       "User",
    			"START_TIME": 1,
    			"STOP_TIME":  3,
    			"MESSAGE":    "Good afternoon",
    		},
    		{
    			"SIDE":       "Client",
    			"START_TIME": 4,
    			"STOP_TIME":  7,
    			"MESSAGE":    "Hello",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("telephony.call.attachTranscription: %w", err)
    }

    var item struct {
    	TranscriptID b24.ID `json:"TRANSCRIPT_ID"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.TranscriptID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "CALL_ID": "externalCall.716f1cb73def9700a23842adf9c4c568.1773130779",
        "MESSAGES": [
            {
                "SIDE": "User",
                "START_TIME": 1,
                "STOP_TIME": 3,
                "MESSAGE": "Good afternoon"
            },
            {
                "SIDE": "Client",
                "START_TIME": 4,
                "STOP_TIME": 7,
                "MESSAGE": "Hello"
            }
        ]
    });
    let result: Value = client.call_json("telephony.call.attachTranscription", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "TRANSCRIPT_ID": 1
    },
    "time": {
        "start": 1773136191,
        "finish": 1773136191.49517,
        "duration": 0.49517011642456055,
        "processing": 0,
        "date_start": "2026-03-10T12:49:51+01:00",
        "date_finish": "2026-03-10T12:49:51+01:00",
        "operating_reset_at": 1773136791,
        "operating": 0.1380019187927246
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../data-types.md) | Root element of the response ||
|| **TRANSCRIPT_ID**
[`integer`](../data-types.md) | Identifier of the transcription ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "",
    "error_description": "MESSAGES[0] should be an array"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | CALL_ID should be set | `CALL_ID` not provided ||
|| `400` | Empty value | MESSAGES should be an array | Parameter `MESSAGES` not passed as an array ||
|| `400` | Empty value | MESSAGES[{N}] should be an array | The utterance with index `N` in `MESSAGES` is not passed as an object ||
|| `400` | Empty value | MESSAGES[{N}][SIDE] should be either Client or User | Invalid value for `SIDE` ||
|| `400` | Empty value | MESSAGES[{N}][START_TIME] should be set | `START_TIME` is not passed in the message with index `N` ||
|| `400` | Empty value | MESSAGES[{N}][START_TIME] should be greater or equal to zero | Invalid `START_TIME` ||
|| `400` | Empty value | MESSAGES[{N}][STOP_TIME] should be greater than zero | Invalid `STOP_TIME` ||
|| `400` | Empty value | MESSAGES[{N}][MESSAGE] is empty | Empty text for the utterance ||
|| `400` | Empty value | Call {CALL_ID} is not found. Is it finished? | Call not found in the statistics. Ensure the call is completed ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./telephony-external-call-register.md)
- [{#T}](./telephony-external-call-finish.md)
- [{#T}](./telephony-external-call-attach-record.md)
- [{#T}](./voximplant/voximplant-statistic-get.md)