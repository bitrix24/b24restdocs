# Create a calendar event from an e-mail mail.message.createcalendarevent

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`mail`](../../scopes/permissions.md)
>
> Who can execute the method: a user with access to the e-mail

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The `mail.message.createcalendarevent` method creates an event in the user's personal calendar based on an e-mail.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **messageId***
[`integer`](../../data-types.md) | E-mail identifier.

The identifier can be obtained using the [mail.message.list](./mail-message-list.md) method ||
|| **dateFrom***
[`string`](../../data-types.md) | Event start date and time in `Y-m-d H:i:s` format, for example `2026-04-15 10:00:00`.

The method rejects a value in any other format, for example `15.04.2026 10:00` ||
|| **dateTo***
[`string`](../../data-types.md) | Event end date and time in `Y-m-d H:i:s` format, for example `2026-04-15 11:00:00`.

The method rejects a value in any other format, for example `15.04.2026 10:00` ||
|| **name**
[`string`](../../data-types.md) | Event name.

If not provided, the e-mail subject is used. If the e-mail has no subject, `Event from email #<e-mail ID>` is used ||
|| **description**
[`string`](../../data-types.md) | Event description ||
|#

The method appends a link to the e-mail to the end of the description as `Email: <link>`.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/mail.message.createcalendarevent`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"messageId":15,"dateFrom":"2026-04-15 10:00:00","dateTo":"2026-04-15 11:00:00","name":"Meeting regarding the contract"}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/mail.message.createcalendarevent
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"messageId":15,"dateFrom":"2026-04-15 10:00:00","dateTo":"2026-04-15 11:00:00","name":"Meeting regarding the contract","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/mail.message.createcalendarevent
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CreateCalendarEventResult = {
      success: boolean
      eventId: number
      messageId: number
    }

    try {
      const response = await $b24.actions.v3.call.make<CreateCalendarEventResult>({
        method: 'mail.message.createcalendarevent',
        params: {
          messageId: 15,
          dateFrom: '2026-04-15 10:00:00',
          dateTo: '2026-04-15 11:00:00',
          name: 'Contract meeting',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created calendar event ID:', result.eventId, 'for message ID:', result.messageId)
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
      async function createCalendarEvent() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'mail.message.createcalendarevent',
            params: {
              messageId: 15,
              dateFrom: '2026-04-15 10:00:00',
              dateTo: '2026-04-15 11:00:00',
              name: 'Contract meeting',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Created calendar event ID:', result.eventId, 'for message ID:', result.messageId)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', createCalendarEvent)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.mail.message.createcalendarevent(
            message_id=15,
            date_from='2026-04-15 10:00:00',
            date_to='2026-04-15 11:00:00',
            name='Contract meeting',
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
                'mail.message.createcalendarevent',
                [
                    'messageId' => 15,
                    'dateFrom' => '2026-04-15 10:00:00',
                    'dateTo' => '2026-04-15 11:00:00',
                    'name' => 'Meeting regarding the contract'
                ],
                ApiVersion::v3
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

    The SDK does not yet support calls to the `/rest/api/` address. Use a direct HTTP request, for example, via cURL or fetch.

    ```js
    BX24.callMethod(
        'mail.message.createcalendarevent',
        {
            messageId: 15,
            dateFrom: '2026-04-15 10:00:00',
            dateTo: '2026-04-15 11:00:00',
            name: 'Meeting regarding the contract'
        },
        function(result){
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    The SDK does not yet support calls to the `/rest/api/` address. Use a direct HTTP request, for example, via cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'mail.message.createcalendarevent',
        [
            'messageId' => 15,
            'dateFrom' => '2026-04-15 10:00:00',
            'dateTo' => '2026-04-15 11:00:00',
            'name' => 'Meeting regarding the contract'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "mail.message.createcalendarevent", b24.Params{
    	"messageId": 15,
    	"dateFrom":  "2026-04-15 10:00:00",
    	"dateTo":    "2026-04-15 11:00:00",
    	"name":      "Meeting regarding the contract",
    })
    if err != nil {
    	return fmt.Errorf("mail.message.createcalendarevent: %w", err)
    }

    var item struct {
    	Success   bool   `json:"success"`
    	EventID   b24.ID `json:"eventId"`
    	MessageID b24.ID `json:"messageId"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Success, item.EventID)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "messageId": 15,
        "dateFrom": "2026-04-15 10:00:00",
        "dateTo": "2026-04-15 11:00:00",
        "name": "Meeting regarding the contract"
    });
    let result: Value = client.call_json("mail.message.createcalendarevent", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "success": true,
        "eventId": 31,
        "messageId": 15
    },
    "time": {
        "start": 1779819678,
        "finish": 1779819678.84803,
        "duration": 0.8480300903320312,
        "processing": 0,
        "date_start": "2026-05-26T21:21:18+01:00",
        "date_finish": "2026-05-26T21:21:18+01:00",
        "operating_reset_at": 1779820278,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object with the operation execution result ||
|| **success**
[`boolean`](../../data-types.md) | Success flag. Always `true` in a successful response ||
|| **eventId**
[`integer`](../../data-types.md) | Created event identifier ||
|| **messageId**
[`integer`](../../data-types.md) | Original e-mail identifier ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error during request object validation",
        "validation": [
            {
                "message": "Parameter \"messageId\" is required.",
                "field": "MISSING_MESSAGE_ID"
            }
        ]
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors
Error code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

The "Field" column shows the `field` value from the `validation` element. The method passes a reason code in it, not a parameter name. Errors without a code have no `field` in the response.

#|
|| **Field** | **Error description** | **How to fix** ||
|| `MISSING_MESSAGE_ID` | Parameter "messageId" is required. | `messageId` is not provided, is not a number, or is less than `1`. Pass the e-mail ID as a positive integer ||
|| `MISSING_DATEFROM` | Parameter "dateFrom" is required. | Pass `dateFrom` in `Y-m-d H:i:s` format ||
|| `MISSING_DATETO` | Parameter "dateTo" is required. | Pass `dateTo` in `Y-m-d H:i:s` format ||
|| `-` | Invalid date format for value '15.04.2026 10:00'. Expected 'Y-m-d H:i:s'. | `dateFrom` or `dateTo` is passed in another format. Pass the date in `Y-m-d H:i:s` format, for example `2026-04-15 10:00:00` ||
|| `-` | Message was deleted or moved to another folder. | There is no e-mail with this `messageId`, or the user has no access to it. Check the ID using [mail.message.list](./mail-message-list.md) ||
|| `-` | Module calendar is not installed. | The calendar module is not installed in Bitrix24 ||
|| `-` | Failed to create calendar event. | The calendar did not save the event. Check the dates and the user's calendar permissions ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./mail-message-get.md)
- [{#T}](./index.md)
