# Get a Resource Type by ID v 3.0 booking.resourcetype.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `booking.resourcetype.get` method returns an Online Booking resource type by its identifier: name, code, and client notification settings.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../data-types.md) | Resource type identifier.

You can retrieve type identifiers with the [booking.resourcetype.list](./booking-resourcetype-list-rest-v3.md) method ||
|| **select**
[`array`](../../../data-types.md) | List of fields to return, for example, `["id", "name", "code"]`. [Resource type fields](#item).

By default, the method returns all fields ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/booking.resourcetype.get`

{% endnote %}

The examples retrieve resource type `59`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":59}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.resourcetype.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":59,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.resourcetype.get
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      item: {
        id: number
        name: string
        code: string
        isReminderNotificationOn: boolean
        reminderNotificationDelay: number
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.resourcetype.get',
        params: {
          id: 59,
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const { item } = response.getData()!.result
        console.info(item)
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
      async function callResourcetypeGet() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.resourcetype.get',
            params: {
              id: 59,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const { item } = response.getData().result
          console.info(item)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', callResourcetypeGet)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.resourcetype.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 59,
            },
            prefer_version=3,
        )
        print(response["result"]["item"])
    except BitrixAPIError as error:
        print(
            "Bitrix API error",
            f"code: {error.code}",
            f"message: {error.error.message}",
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
                'booking.resourcetype.get',
                [
                    'id' => 59,
                ],
                ApiVersion::v3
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via cURL or fetch.

    ```js
    BX24.callMethod(
        'booking.resourcetype.get',
        {
            id: 59,
        },
        result => {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'booking.resourcetype.get',
        [
            'id' => 59,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "booking.resourcetype.get", b24.Params{
    	"id": 59,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.resourcetype.get: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("the response has no item key")
    }

    var item struct {
    	ID                        int    `json:"id"`
    	Name                      string `json:"name"`
    	Code                      string `json:"code"`
    	IsReminderNotificationOn  bool   `json:"isReminderNotificationOn"`
    	ReminderNotificationDelay int    `json:"reminderNotificationDelay"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Printf("%+v\n", item)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"id": 59});
    let result: Value = client.call_json("booking.resourcetype.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "id": 59,
            "name": "W-test v3 Room",
            "code": "w-test-v3-room",
            "isInfoNotificationOn": true,
            "infoNotificationDelay": 0,
            "isCancellationNotificationOn": true,
            "cancellationNotificationDelay": 600,
            "isConfirmationNotificationOn": true,
            "templateTypeConfirmation": "inanimate",
            "confirmationNotificationDelay": 86400,
            "confirmationNotificationRepetitions": 0,
            "confirmationNotificationRepetitionsInterval": 10800,
            "confirmationCounterDelay": 10800,
            "isReminderNotificationOn": true,
            "templateTypeReminder": "base",
            "reminderNotificationDelay": -1,
            "isFeedbackNotificationOn": true,
            "templateTypeFeedback": "inanimate",
            "isDelayedNotificationOn": true,
            "templateTypeDelayed": "inanimate",
            "delayedNotificationDelay": 300,
            "delayedCounterDelay": 300,
            "senderCode": ""
        }
    },
    "time": {
        "start": 1797328393.749823,
        "finish": 1797328393.772775,
        "duration": 0.022951841354370117,
        "processing": 0.004189014434814453,
        "date_start": "2026-12-15T12:53:13+01:00",
        "date_finish": "2026-12-15T12:53:13+01:00",
        "operating_reset_at": 1797328980,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Object with response data ||
|| **result.item**
[`object`](../../../data-types.md) | Resource type. [Resource type fields](#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### Resource Type Fields {#item}

In the `*Delay` and `confirmationNotificationRepetitionsInterval` fields, the time is specified in seconds.

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../../data-types.md) | Resource type identifier ||
|| **name**
[`string`](../../../data-types.md) | Type name ||
|| **code**
[`string`](../../../data-types.md) | Symbolic code of the type. Unique within Bitrix24 ||
|| **isInfoNotificationOn**
[`boolean`](../../../data-types.md) | Whether to send the client a booking message.

Possible values:

- `true` — send
- `false` — do not send ||
|| **infoNotificationDelay**
[`integer`](../../../data-types.md) | How many seconds after the booking the client receives the booking message ||
|| **isCancellationNotificationOn**
[`boolean`](../../../data-types.md) | Whether to send the client a message about the booking cancellation.

Possible values:

- `true` — send
- `false` — do not send ||
|| **cancellationNotificationDelay**
[`integer`](../../../data-types.md) | How many seconds after the cancellation the client receives the cancellation message ||
|| **isConfirmationNotificationOn**
[`boolean`](../../../data-types.md) | Whether to send the client a request to confirm the booking.

Possible values:

- `true` — send
- `false` — do not send ||
|| **templateTypeConfirmation**
[`string`](../../../data-types.md) | Template of the booking confirmation request message.

Possible values:

- `inanimate` — equipment and property booking template
- `animate` — appointment template
- `inanimate_long` — multi-day booking template ||
|| **confirmationNotificationDelay**
[`integer`](../../../data-types.md) | How many seconds before the booking the first confirmation request message arrives ||
|| **confirmationNotificationRepetitions**
[`integer`](../../../data-types.md) | How many times to repeat the confirmation request, not counting the first message ||
|| **confirmationNotificationRepetitionsInterval**
[`integer`](../../../data-types.md) | Interval between repeated confirmation requests, in seconds ||
|| **confirmationCounterDelay**
[`integer`](../../../data-types.md) | How many seconds before the booking the unconfirmed booking counter is activated ||
|| **isReminderNotificationOn**
[`boolean`](../../../data-types.md) | Whether to send the client a booking reminder.

Possible values:

- `true` — send
- `false` — do not send ||
|| **templateTypeReminder**
[`string`](../../../data-types.md) | Reminder template. The only value is `base` ||
|| **reminderNotificationDelay**
[`integer`](../../../data-types.md) | How many seconds before the booking the reminder arrives. The value `-1` means the reminder arrives on the morning of the booking day ||
|| **isFeedbackNotificationOn**
[`boolean`](../../../data-types.md) | Whether to send the client a feedback request after the visit.

Possible values:

- `true` — send
- `false` — do not send ||
|| **templateTypeFeedback**
[`string`](../../../data-types.md) | Feedback request template.

Possible values:

- `inanimate` — equipment and property booking template
- `animate` — appointment template ||
|| **isDelayedNotificationOn**
[`boolean`](../../../data-types.md) | Whether to send the client a message if they are running late.

Possible values:

- `true` — send
- `false` — do not send ||
|| **templateTypeDelayed**
[`string`](../../../data-types.md) | Late arrival message template.

Possible values:

- `inanimate` — equipment and property booking template
- `animate` — appointment template ||
|| **delayedNotificationDelay**
[`integer`](../../../data-types.md) | How many seconds after the booking starts the client receives the late arrival message ||
|| **delayedCounterDelay**
[`integer`](../../../data-types.md) | How many seconds after the booking starts the late arrival counter is activated ||
|| **senderCode**
[`string`](../../../data-types.md) | Code of the service that sends messages to the client, for example, `bitrix24` — Bitrix24 notifications. The code must belong to a sending service available in Bitrix24 ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Entity with ID 999999 was not found."
    }
}
```

{% include notitle [Error handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `id` | Required field `id` is missing | Pass `id` ||
|| `id` | A positive integer identifier is required. | Pass `id` as a positive integer ||
|#

#### Resource Type Not Found {#not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Entity with ID `999999` was not found | There is no type with this `id`. Check the identifier with the [booking.resourcetype.list](./booking-resourcetype-list-rest-v3.md) method ||
|#

#### Unknown Field Error {#unknown-field}

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown field `foo` found in entity `ResourceTypeDto` | Check the names in `select` against the [fields table](#item) ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `booking.resourcetype.Get` was not found | Write the method name in lowercase: `booking.resourcetype.get` ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./booking-resourcetype-list-rest-v3.md)
- [{#T}](./booking-resourcetype-add-rest-v3.md)
- [{#T}](./booking-resourcetype-update-rest-v3.md)
- [{#T}](./index.md)
