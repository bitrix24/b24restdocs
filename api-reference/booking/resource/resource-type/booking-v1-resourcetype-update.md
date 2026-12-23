# Update Resource Type booking.v1.resourceType.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `booking.v1.resourceType.update` updates information about an existing resource type.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../data-types.md) | Identifier of the resource type.
Can be obtained from the methods [booking.v1.resourceType.add](./booking-v1-resourcetype-add.md) and [booking.v1.resourceType.list](./booking-v1-resourcetype-list.md) ||
|| **fields***
[`object`](../../../data-types.md) | An object containing field values to update the resource type [(detailed description)](#fields).

Pass at least one field. If `fields` is empty, the method returns the `422` error ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **name**
[`string`](../../../data-types.md) | Resource type name, up to 255 characters. Leading and trailing spaces are removed.

The name must not match the name of another resource type. Otherwise the method returns the `1053` error. Names are compared case-insensitively, ignoring leading and trailing spaces ||
|| **code**
[`string`](../../../data-types.md) | Symbolic code of the resource type.

The code must not match the code of another resource type. Otherwise the method returns the `1011` error. You can pass the current code of the type being updated again ||
|| **isInfoNotificationOn**
[`string`](../../../data-types.md) | Booking message to the client. Possible values:
- `Y` — enabled
- `N` — disabled ||
|| **isConfirmationNotificationOn**
[`string`](../../../data-types.md) | Message to the client requesting booking confirmation. Possible values:
- `Y` — enabled
- `N` — disabled ||
|| **templateTypeConfirmation**
[`string`](../../../data-types.md) | Message template type for booking confirmation. Possible values:
- `inanimate` — template for booking equipment and rooms
- `animate` — template for booking with specialists
- `inanimate_long` — template for multi-day booking ||
|| **isReminderNotificationOn**
[`string`](../../../data-types.md) | Booking reminder. Possible values:
- `Y` — enabled
- `N` — disabled ||
|| **templateTypeReminder**
[`string`](../../../data-types.md) | Message template type for the reminder. The only value is `base` ||
|| **isFeedbackNotificationOn**
[`string`](../../../data-types.md) | Feedback request. Possible values:
- `Y` — enabled
- `N` — disabled ||
|| **templateTypeFeedback**
[`string`](../../../data-types.md) | Message template type for the feedback request. Possible values:
- `inanimate` — template for booking equipment and rooms
- `animate` — template for booking with specialists ||
|| **isDelayedNotificationOn**
[`string`](../../../data-types.md) | Reminder when the client is running late. Possible values:
- `Y` — enabled
- `N` — disabled ||
|| **templateTypeDelayed**
[`string`](../../../data-types.md) | Message template type for late arrival. Possible values:
- `inanimate` — template for booking equipment and rooms
- `animate` — template for booking with specialists ||
|| **infoNotificationDelay**
[`integer`](../../../data-types.md) | Time after which the client receives the booking message. Specified in seconds ||
|| **reminderNotificationDelay**
[`integer`](../../../data-types.md) | Time before the booking, at which the client receives the reminder. Specified in seconds.

The value `-1` means the reminder arrives on the morning of the booking day ||
|| **delayedNotificationDelay**
[`integer`](../../../data-types.md) | Time after which the late arrival message is sent to the client. Specified in seconds ||
|| **delayedCounterDelay**
[`integer`](../../../data-types.md) | Time after which the counter is activated in the calendar. Specified in seconds ||
|| **confirmationNotificationDelay**
[`integer`](../../../data-types.md) | Time before the booking, when the client receives the first confirmation message. Specified in seconds ||
|| **confirmationNotificationRepetitions**
[`integer`](../../../data-types.md) | Number of confirmation messages sent to the client, excluding the first one ||
|| **confirmationNotificationRepetitionsInterval**
[`integer`](../../../data-types.md) | Interval between booking confirmation messages. Specified in seconds ||
|| **confirmationCounterDelay**
[`integer`](../../../data-types.md) | Time before the booking, after which the unconfirmed booking counter is activated. Specified in seconds ||
|| **isCancellationNotificationOn**
[`string`](../../../data-types.md) | Message to the client after a booking is cancelled. Possible values:
- `Y` — enabled
- `N` — disabled ||
|| **cancellationNotificationDelay**
[`integer`](../../../data-types.md) | Time after a booking is cancelled, after which the client receives the cancellation message. Specified in seconds ||
|| **senderCode**
[`string`](../../../data-types.md) | Code of the service that sends messages to the client. Possible values:
- `bitrix24` — Bitrix24 notifications
- `ai_call` — AI agent call

The method validates the code: it must belong to a sending service available in Bitrix24. The method does not save an unknown code and returns error `422`.

The field is retained on the type but has no effect on sending: Bitrix24 picks the sender by the `senderCode` field of the resource. Set it using the [booking.v1.resource.update](../booking-v1-resource-update.md) method ||
|#

Fields with the `Y` and `N` flags accept strings only. The method silently ignores values of other types, such as `true`, and fields absent from the table.

The method updates only the fields you pass; the rest retain their previous values.

The booking message template `templateTypeInfo` of a resource type is not available via REST — the method ignores this field.

## Code Examples

{% include [Footnote about examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":10,"fields":{"name":"New Name","code":"Updated Code","isInfoNotificationOn":"Y","templateTypeInfo":"inanimate","isConfirmationNotificationOn":"Y","templateTypeConfirmation":"animate","isReminderNotificationOn":"Y","templateTypeReminder":"base","isFeedbackNotificationOn":"N","templateTypeFeedback":"animate","isDelayedNotificationOn":"N","templateTypeDelayed":"animate","infoNotificationDelay":300,"reminderNotificationDelay":-1,"delayedNotificationDelay":300,"delayedCounterDelay":7200,"confirmationNotificationDelay":86400,"confirmationNotificationRepetitions":0,"confirmationNotificationRepetitionsInterval":0,"confirmationCounterDelay":7200}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.resourceType.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":10,"fields":{"name":"New Name","code":"Updated Code","isInfoNotificationOn":"Y","templateTypeInfo":"inanimate","isConfirmationNotificationOn":"Y","templateTypeConfirmation":"animate","isReminderNotificationOn":"Y","templateTypeReminder":"base","isFeedbackNotificationOn":"N","templateTypeFeedback":"animate","isDelayedNotificationOn":"N","templateTypeDelayed":"animate","infoNotificationDelay":300,"reminderNotificationDelay":-1,"delayedNotificationDelay":300,"delayedCounterDelay":7200,"confirmationNotificationDelay":86400,"confirmationNotificationRepetitions":0,"confirmationNotificationRepetitionsInterval":0,"confirmationCounterDelay":7200},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.resourceType.update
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
        method: 'booking.v1.resourceType.update',
        params: {
          id: 10,
          fields: {
            name: 'New name',
            code: 'updated-code',
            isInfoNotificationOn: 'Y',
            templateTypeInfo: 'inanimate',
            isConfirmationNotificationOn: 'Y',
            templateTypeConfirmation: 'animate',
            isReminderNotificationOn: 'Y',
            templateTypeReminder: 'base',
            isFeedbackNotificationOn: 'N',
            templateTypeFeedback: 'animate',
            isDelayedNotificationOn: 'N',
            templateTypeDelayed: 'animate',
            infoNotificationDelay: 300,
            reminderNotificationDelay: -1,
            delayedNotificationDelay: 300,
            delayedCounterDelay: 7200,
            confirmationNotificationDelay: 86400,
            confirmationNotificationRepetitions: 0,
            confirmationNotificationRepetitionsInterval: 0,
            confirmationCounterDelay: 7200,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Resource type updated:', result)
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
      async function updateResourceType() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.resourceType.update',
            params: {
              id: 10,
              fields: {
                name: 'New name',
                code: 'updated-code',
                isInfoNotificationOn: 'Y',
                templateTypeInfo: 'inanimate',
                isConfirmationNotificationOn: 'Y',
                templateTypeConfirmation: 'animate',
                isReminderNotificationOn: 'Y',
                templateTypeReminder: 'base',
                isFeedbackNotificationOn: 'N',
                templateTypeFeedback: 'animate',
                isDelayedNotificationOn: 'N',
                templateTypeDelayed: 'animate',
                infoNotificationDelay: 300,
                reminderNotificationDelay: -1,
                delayedNotificationDelay: 300,
                delayedCounterDelay: 7200,
                confirmationNotificationDelay: 86400,
                confirmationNotificationRepetitions: 0,
                confirmationNotificationRepetitionsInterval: 0,
                confirmationCounterDelay: 7200,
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
          console.info('Resource type updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateResourceType)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.booking.v1.resource_type.update(
            bitrix_id=10,
            fields={
                "name": "New title",
                "code": "Updated code",
                "isInfoNotificationOn": "Y",
                "templateTypeInfo": "inanimate",
                "isConfirmationNotificationOn": "Y",
                "templateTypeConfirmation": "animate",
                "isReminderNotificationOn": "Y",
                "templateTypeReminder": "base",
                "isFeedbackNotificationOn": "N",
                "templateTypeFeedback": "animate",
                "isDelayedNotificationOn": "N",
                "templateTypeDelayed": "animate",
                "infoNotificationDelay": 300,
                "reminderNotificationDelay": -1,
                "delayedNotificationDelay": 300,
                "delayedCounterDelay": 7200,
                "confirmationNotificationDelay": 86400,
                "confirmationNotificationRepetitions": 0,
                "confirmationNotificationRepetitionsInterval": 0,
                "confirmationCounterDelay": 7200,
            },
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
                'booking.v1.resourceType.update',
                [
                    'id' => 10,
                    'fields' => [
                        'name' => 'New Name',
                        'code' => 'Updated Code',
                        'isInfoNotificationOn' => 'Y',
                        'templateTypeInfo' => 'inanimate',
                        'isConfirmationNotificationOn' => 'Y',
                        'templateTypeConfirmation' => 'animate',
                        'isReminderNotificationOn' => 'Y',
                        'templateTypeReminder' => 'base',
                        'isFeedbackNotificationOn' => 'N',
                        'templateTypeFeedback' => 'animate',
                        'isDelayedNotificationOn' => 'N',
                        'templateTypeDelayed' => 'animate',
                        'infoNotificationDelay' => 300,
                        'reminderNotificationDelay' => -1,
                        'delayedNotificationDelay' => 300,
                        'delayedCounterDelay' => 7200,
                        'confirmationNotificationDelay' => 86400,
                        'confirmationNotificationRepetitions' => 0,
                        'confirmationNotificationRepetitionsInterval' => 0,
                        'confirmationCounterDelay' => 7200,
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        // Your data processing logic
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating resource type: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "booking.v1.resourceType.update",
        {
            id: 10,
            fields: {
                name: "New Name",
                code: "Updated Code",
                isInfoNotificationOn: "Y",
                templateTypeInfo: "inanimate",
                isConfirmationNotificationOn: "Y",
                templateTypeConfirmation: "animate",
                isReminderNotificationOn: "Y",
                templateTypeReminder: "base",
                isFeedbackNotificationOn: "N",
                templateTypeFeedback: "animate",
                isDelayedNotificationOn: "N",
                templateTypeDelayed: "animate",
                infoNotificationDelay: 300,
                reminderNotificationDelay: -1,
                delayedNotificationDelay: 300,
                delayedCounterDelay: 7200,
                confirmationNotificationDelay: 86400,
                confirmationNotificationRepetitions: 0,
                confirmationNotificationRepetitionsInterval: 0,
                confirmationCounterDelay: 7200
            }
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

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'booking.v1.resourceType.update',
        [
            'id' => 10,
            'fields' => [
                'name' => 'New Name',
                'code' => 'Updated Code',
                'isInfoNotificationOn' => 'Y',
                'templateTypeInfo' => 'inanimate',
                'isConfirmationNotificationOn' => 'Y',
                'templateTypeConfirmation' => 'animate',
                'isReminderNotificationOn' => 'Y',
                'templateTypeReminder' => 'base',
                'isFeedbackNotificationOn' => 'N',
                'templateTypeFeedback' => 'animate',
                'isDelayedNotificationOn' => 'N',
                'templateTypeDelayed' => 'animate',
                'infoNotificationDelay' => 300,
                'reminderNotificationDelay' => -1,
                'delayedNotificationDelay' => 300,
                'delayedCounterDelay' => 7200,
                'confirmationNotificationDelay' => 86400,
                'confirmationNotificationRepetitions' => 0,
                'confirmationNotificationRepetitionsInterval' => 0,
                'confirmationCounterDelay' => 7200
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
    res, err := client.Core().Call(ctx, "booking.v1.resourceType.update", b24.Params{
    	"id": 10,
    	"fields": b24.Params{
    		"name":                            "New Name",
    		"code":                            "Updated Code",
    		"isInfoNotificationOn":            "Y",
    		"templateTypeInfo":                "inanimate",
    		"isConfirmationNotificationOn":    "Y",
    		"templateTypeConfirmation":        "animate",
    		"isReminderNotificationOn":        "Y",
    		"templateTypeReminder":            "base",
    		"isFeedbackNotificationOn":        "N",
    		"templateTypeFeedback":            "animate",
    		"isDelayedNotificationOn":         "N",
    		"templateTypeDelayed":             "animate",
    		"infoNotificationDelay":                       300,
    		"reminderNotificationDelay":                   -1,
    		"delayedNotificationDelay":                    300,
    		"delayedCounterDelay":             7200,
    		"confirmationNotificationDelay":               86400,
    		"confirmationNotificationRepetitions":         0,
    		"confirmationNotificationRepetitionsInterval": 0,
    		"confirmationCounterDelay":        7200,
    	},
    })
    if err != nil {
    	return fmt.Errorf("booking.v1.resourceType.update: %w", err)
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
        "id": 10,
        "fields": {
            "name": "New Name",
            "code": "Updated Code",
            "isInfoNotificationOn": "Y",
            "templateTypeInfo": "inanimate",
            "isConfirmationNotificationOn": "Y",
            "templateTypeConfirmation": "animate",
            "isReminderNotificationOn": "Y",
            "templateTypeReminder": "base",
            "isFeedbackNotificationOn": "N",
            "templateTypeFeedback": "animate",
            "isDelayedNotificationOn": "N",
            "templateTypeDelayed": "animate",
            "infoNotificationDelay": 300,
            "reminderNotificationDelay": -1,
            "delayedNotificationDelay": 300,
            "delayedCounterDelay": 7200,
            "confirmationNotificationDelay": 86400,
            "confirmationNotificationRepetitions": 0,
            "confirmationNotificationRepetitionsInterval": 0,
            "confirmationCounterDelay": 7200
        }
    });
    let result: Value = client.call_json("booking.v1.resourceType.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
     "start": 1724068028.331234,
     "finish": 1724068028.726591,
     "duration": 0.3953571319580078,
     "processing": 0.13033390045166016,
     "date_start": "2025-01-21T13:47:08+02:00",
     "date_finish": "2025-01-21T13:47:08+02:00",
     "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../../data-types.md) | Root element of the response, contains `true` in case of success ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "1007",
    "error_description": "Resource type not found"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `1007` | Resource type not found | A non-existent `id` of the resource type was specified ||
|| `100` | Could not find value for parameter \{id\} | A required parameter was not provided ||
|| `422` | Invalid value of the {field} field | An invalid value of an enumerated field, for example `templateTypeConfirmation` ||
|| `422` | Invalid value of the senderCode field | An unknown sending service code is passed in `senderCode`. The method does not save the changes ||
|| `422` | Invalid value of the fields field | An empty `fields` object was passed ||
|| `1011` | Resource type with code "X" already exists | This `code` is already taken by another resource type ||
|| `1053` | Resource type name is already taken | This `name` is already taken by another resource type ||
|| `1054` | Resource type name is empty | An empty string or only spaces were passed in `name` ||
|| `1055` | Resource type name is too long | The `name` value is longer than 255 characters ||
|| `0` | Booking tool is disabled. Please contact your administrator. | The Booking tool is disabled in the Bitrix24 settings ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./booking-v1-resourcetype-add.md)
- [{#T}](./booking-v1-resourcetype-get.md)
- [{#T}](./booking-v1-resourcetype-list.md)
- [{#T}](./booking-v1-resourcetype-delete.md)
- [{#T}](../index.md)
- [{#T}](./events/on-booking-resource-type-update.md)
