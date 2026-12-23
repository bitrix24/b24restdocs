# Finish Call and Log It in Telephony Statistics telephony.externalCall.finish

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`telephony`](../scopes/permissions.md)
>
> Who can execute the method: any user

The method `telephony.externalCall.finish` ends an external call, saves it in the statistics, and logs it in the CRM activity.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **CALL_ID***
[`string`](../data-types.md) | The identifier of the call from the method [telephony.externalCall.register](./telephony-external-call-register.md).

After a successful call, the call is no longer active. A repeated call with the same `CALL_ID` returns the `Call is not found` error, and the [telephony.externalCall.show](./telephony-external-call-show.md) and [telephony.externalCall.hide](./telephony-external-call-hide.md) methods return `false` ||
|| **USER_ID***
[`integer`](../data-types.md) | The identifier of the user who ends the call.

The user is also assigned as responsible for the CRM entities that were automatically created during the call. For previously existing CRM entities, the responsible person remains unchanged.

The identifier can be obtained using the [user.get](../user/user-get.md) method. ||
|| **USER_PHONE_INNER***
[`string`](../data-types.md) or [`string[]`](../data-types.md) | The internal number of the user or an array of internal numbers. If an array is passed, the user is searched by any of the numbers.

The internal number can be obtained using the [user.get](../user/user-get.md) method.

{% note info "" %}

At least one of the parameters must be specified: `USER_ID` or `USER_PHONE_INNER`

{% endnote %} ||
|| **DURATION**
[`integer`](../data-types.md) | The duration of the call in seconds.

Minimum value — `0`.

Default is `0` ||
|| **COST**
[`double`](../data-types.md) | The cost of the call.

Default is `0` ||
|| **COST_CURRENCY**
[`string`](../data-types.md) | The currency of the call cost.

A list of currencies can be obtained using the [crm.currency.list](../crm/currency/crm-currency-list.md) method.

Default is an empty string ||
|| **STATUS_CODE**
[`string`](../data-types.md) | The result code of the call.

Possible values:
- `200` — successful call
- `304` — missed call
- `603` — declined
- `603-S` — call canceled
- `403` — forbidden
- `404` — invalid number
- `486` — busy
- `484` — direction unavailable
- `503` — direction unavailable
- `480` — temporarily unavailable
- `402` — insufficient funds
- `423` — blocked
- `OTHER` — undefined

Default:
- `200` if `DURATION > 0`
- `304` if `DURATION = 0` ||
|| **FAILED_REASON**
[`string`](../data-types.md) | Text reason for the failed call.

Default is an empty string ||
|| **RECORD_URL**
[`string`](../data-types.md) | URL of the call recording.

This parameter is deprecated and retained for backward compatibility. It is recommended to use [telephony.externalCall.attachRecord](./telephony-external-call-attach-record.md).

If this parameter is provided, Bitrix24 downloads and attaches the recording within the same request, so the method returns a response only after the file is downloaded. If the file cannot be downloaded, the method still completes the call and does not return an error.

If the URL contains characters not encoded in UTF-8, the method completes the call but returns an error ||
|| **VOTE**
[`integer`](../data-types.md) | Rating of the call.

Possible values:
- `1`, `2`, `3`, `4`, `5`

If the rating is absent — `0` or `null` ||
|| **ADD_TO_CHAT**
[`integer`](../data-types.md) | Add a message about the call to the employee's chat.

Possible values:
- `0` — do not add
- `1` — add

Default is `0` ||
|#

## Code Examples

{% include [Note on Examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"CALL_ID":"externalCall.716f1cb73def9700a23842adf9c4c568.1773130779","USER_ID":1269,"DURATION":95,"STATUS_CODE":"200","VOTE":5,"ADD_TO_CHAT":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/telephony.externalCall.finish
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"CALL_ID":"externalCall.716f1cb73def9700a23842adf9c4c568.1773130779","USER_ID":1269,"DURATION":95,"STATUS_CODE":"200","VOTE":5,"ADD_TO_CHAT":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/telephony.externalCall.finish
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ExternalCallFinishResult = {
      ID: number
      CALL_ID: string
      EXTERNAL_CALL_ID: string | null
      PORTAL_USER_ID: number
      PHONE_NUMBER: string
      PORTAL_NUMBER: string
      INCOMING: string
      CALL_DURATION: number
      CALL_START_DATE: Record<string, never>
      CALL_STATUS: number
      CALL_VOTE: number
      COST: number
      COST_CURRENCY: string
      CALL_FAILED_CODE: string
      CALL_FAILED_REASON: string
      REST_APP_ID: string | null
      REST_APP_NAME: string
      CRM_ACTIVITY_ID: number | null
      COMMENT: string | null
      CRM_ENTITY_TYPE?: string
      CRM_ENTITY_ID?: number
      CALL_RECORD_URL?: string
      ERRORS?: { ACTIVITY_CREATION?: string }
    }

    try {
      const response = await $b24.actions.v2.call.make<ExternalCallFinishResult>({
        method: 'telephony.externalCall.finish',
        params: {
          CALL_ID: 'externalCall.716f1cb73def9700a23842adf9c4c568.1773130779',
          USER_ID: 1269,
          DURATION: 95,
          STATUS_CODE: '200',
          VOTE: 5,
          ADD_TO_CHAT: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Call finished, ID:', result.ID, 'status:', result.CALL_STATUS, 'duration:', result.CALL_DURATION)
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
      async function finishExternalCall() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'telephony.externalCall.finish',
            params: {
              CALL_ID: 'externalCall.716f1cb73def9700a23842adf9c4c568.1773130779',
              USER_ID: 1269,
              DURATION: 95,
              STATUS_CODE: '200',
              VOTE: 5,
              ADD_TO_CHAT: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Call finished, ID:', result.ID, 'status:', result.CALL_STATUS, 'duration:', result.CALL_DURATION)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', finishExternalCall)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.telephony.external_call.finish(
            call_id="externalCall.716f1cb73def9700a23842adf9c4c568.1773130779",
            user_id=1269,
            duration=95,
            status_code="200",
            vote=5,
            add_to_chat=0,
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
                'telephony.externalCall.finish',
                [
                    'CALL_ID' => 'externalCall.716f1cb73def9700a23842adf9c4c568.1773130779',
                    'USER_ID' => 1269,
                    'DURATION' => 95,
                    'STATUS_CODE' => '200',
                    'VOTE' => 5,
                    'ADD_TO_CHAT' => 0
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error finishing call: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "telephony.externalCall.finish",
        {
            CALL_ID: 'externalCall.716f1cb73def9700a23842adf9c4c568.1773130779',
            USER_ID: 1269,
            DURATION: 95,
            STATUS_CODE: '200',
            VOTE: 5,
            ADD_TO_CHAT: 0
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
        'telephony.externalCall.finish',
        [
            'CALL_ID' => 'externalCall.716f1cb73def9700a23842adf9c4c568.1773130779',
            'USER_ID' => 1269,
            'DURATION' => 95,
            'STATUS_CODE' => '200',
            'VOTE' => 5,
            'ADD_TO_CHAT' => 0
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "telephony.externalCall.finish", b24.Params{
    	"CALL_ID":     "externalCall.716f1cb73def9700a23842adf9c4c568.1773130779",
    	"USER_ID":     1269,
    	"DURATION":    95,
    	"STATUS_CODE": "200",
    	"VOTE":        5,
    	"ADD_TO_CHAT": 0,
    })
    if err != nil {
    	return fmt.Errorf("telephony.externalCall.finish: %w", err)
    }

    var item struct {
    	CallID       string `json:"CALL_ID"`
    	PortalUserID b24.ID `json:"PORTAL_USER_ID"`
    	PhoneNumber  string `json:"PHONE_NUMBER"`
    	PortalNumber string `json:"PORTAL_NUMBER"`
    	Incoming     string `json:"INCOMING"`
    	CallDuration int    `json:"CALL_DURATION"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.CallID, item.PortalUserID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "CALL_ID": "externalCall.716f1cb73def9700a23842adf9c4c568.1773130779",
        "USER_ID": 1269,
        "DURATION": 95,
        "STATUS_CODE": "200",
        "VOTE": 5,
        "ADD_TO_CHAT": 0
    });
    let result: Value = client.call_json("telephony.externalCall.finish", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "CALL_ID": "externalCall.716f1cb73def9700a23842adf9c4c568.1773130779",
        "EXTERNAL_CALL_ID": null,
        "PORTAL_USER_ID": 1269,
        "PHONE_NUMBER": "19062195047",
        "PORTAL_NUMBER": "3",
        "INCOMING": "2",
        "CALL_DURATION": 95,
        "CALL_START_DATE": {},
        "CALL_STATUS": 1,
        "CALL_VOTE": 5,
        "COST": 0,
        "COST_CURRENCY": "",
        "CALL_FAILED_CODE": "200",
        "CALL_FAILED_REASON": "",
        "REST_APP_ID": "3",
        "REST_APP_NAME": "REST API Documentation",
        "CRM_ACTIVITY_ID": 7943,
        "COMMENT": null,
        "CRM_ENTITY_TYPE": "CONTACT",
        "CRM_ENTITY_ID": 797,
        "ID": 7
    },
    "time": {
        "start": 1773132478,
        "finish": 1773132480.301376,
        "duration": 2.3013761043548584,
        "processing": 2,
        "date_start": "2026-03-10T11:47:58+01:00",
        "date_finish": "2026-03-10T11:48:00+01:00",
        "operating_reset_at": 1773133078,
        "operating": 1.4118058681488037
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../data-types.md) | Data of the saved call record [(detailed description)](#result) ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

#### Object result {#result}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../data-types.md) | Identifier of the record in the statistics ||
|| **CALL_ID**
[`string`](../data-types.md) | Identifier of the call ||
|| **EXTERNAL_CALL_ID**
[`string`](../data-types.md) | External identifier of the call on the integration side. `null` if it was not provided during registration ||
|| **PORTAL_USER_ID**
[`integer`](../data-types.md) | Identifier of the Bitrix24 user on behalf of whom the call was finished ||
|| **PHONE_NUMBER**
[`string`](../data-types.md) | Subscriber's number ||
|| **PORTAL_NUMBER**
[`string`](../data-types.md) | Line number through which the call was made ||
|| **INCOMING**
[`string`](../data-types.md) | Type of the call.

Possible values:
- `1` — outgoing
- `2` — incoming
- `3` — incoming with redirection
- `4` — callback
- `5` — informational call ||
|| **CALL_DURATION**
[`integer`](../data-types.md) | Duration of the call in seconds ||
|| **CALL_START_DATE**
[`object`](../data-types.md) | Date and time when the call started. Currently returned as an empty object `{}`. You can retrieve the call start date using the [voximplant.statistic.get](./voximplant/voximplant-statistic-get.md) method ||
|| **CALL_STATUS**
[`integer`](../data-types.md) | Completion status.

Possible values:
- `1` — `DURATION` is greater than `0`
- `0` — `DURATION` equals `0` ||
|| **CALL_VOTE**
[`integer`](../data-types.md) | Rating of the call ||
|| **COST**
[`double`](../data-types.md) | Cost of the call ||
|| **COST_CURRENCY**
[`string`](../data-types.md) | Currency of the cost ||
|| **CALL_FAILED_CODE**
[`string`](../data-types.md) | Call completion code.

Possible values:
- `200` — successful call
- `304` — missed call
- `603` — declined
- `603-S` — call canceled
- `403` — forbidden
- `404` — invalid number
- `486` — busy
- `484` — direction unavailable
- `503` — direction unavailable
- `480` — temporarily unavailable
- `402` — insufficient funds
- `423` — blocked
- `OTHER` — undefined ||
|| **CALL_FAILED_REASON**
[`string`](../data-types.md) | Text reason for the call completion ||
|| **REST_APP_ID**
[`string`](../data-types.md) | Identifier of the application. For a call registered via a webhook — `null` ||
|| **REST_APP_NAME**
[`string`](../data-types.md) | Name of the application ||
|| **CRM_ACTIVITY_ID**
[`integer`](../data-types.md) | Identifier of the CRM activity for the call. If the activity was not created, the error text is returned in `ERRORS` ||
|| **COMMENT**
[`string`](../data-types.md) | Comment on the call ||
|| **CRM_ENTITY_TYPE**
[`string`](../data-types.md) | Type of the CRM object associated with the call. Returned if the call is linked to a CRM object ||
|| **CRM_ENTITY_ID**
[`integer`](../data-types.md) | Identifier of the CRM object associated with the call. Returned if the call is linked to a CRM object ||
|| **CALL_RECORD_URL**
[`string`](../data-types.md) | The recording URL from the `RECORD_URL` parameter. Returned if the parameter is provided ||
|| **ERRORS**
[`object`](../data-types.md) | Additional processing errors. Returned if errors occurred [(detailed description)](#result-errors) ||
|#

#### ERRORS Object {#result-errors}

#|
|| **Name**
`type` | **Description** ||
|| **ACTIVITY_CREATION**
[`string`](../data-types.md) | The error text if the CRM activity for the call was not created ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error": "INVALID_ARGUMENT",
    "error_description": "CALL_ID must be a string"
}
```

{% include notitle [Error Handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `403` | `WRONG_AUTH_TYPE` | Current authorization type is denied for this method | The method was called neither with an application OAuth token nor via an inbound webhook, for example, from a browser session ||
|| `400` | `INVALID_ARGUMENT` | CALL_ID must be a string | Parameter `CALL_ID` is not provided or is not a string ||
|| `400` | `INVALID_ARGUMENT` | DURATION must be non-negative | Parameter `DURATION` is less than zero ||
|| `400` | Empty value | USER_ID or USER_PHONE_INNER should be set | `USER_ID` and `USER_PHONE_INNER` not provided ||
|| `400` | Empty value | Call is not found (call should be registered prior to finishing | Call not found, it must be registered using the method `telephony.externalCall.register` before finishing ||
|| `400` | Empty value | User is not found or is not active | User not found or inactive ||
|| `400` | Empty value | Unexpected database error | Error saving statistics ||
|| `400` | Empty value | RECORD_URL contains invalid symbols for UTF-8 encoding | `RECORD_URL` contains characters not encoded in UTF-8. The call has already been completed and saved in the statistics ||
|#

{% include [System Errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./telephony-external-call-register.md)
- [{#T}](./telephony-external-call-attach-record.md)
- [{#T}](./telephony-external-call-show.md)
- [{#T}](./telephony-external-call-hide.md)