# Update resource booking.v1.resource.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `booking.v1.resource.update` updates an existing resource.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Resource identifier. 
Can be obtained through the methods [booking.v1.resource.add](./booking-v1-resource-add.md) and [booking.v1.resource.list](./booking-v1-resource-list.md) ||
|| **fields***
[`object`](../../data-types.md) | An object containing field values to update the resource [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **name**
[`string`](../../data-types.md) | Resource name ||
|| **description**
[`string`](../../data-types.md) | Resource description ||
|| **typeId**
[`integer`](../../data-types.md) | Resource type identifier.

The list of available types can be retrieved using the [booking.v1.resourceType.list](./resource-type/booking-v1-resourcetype-list.md) method ||
|| **isMain**
[`string`](../../data-types.md) | How the resource is displayed. Possible values:
- `Y` — in the schedule columns
- `N` — when resources overlap ||
|| **isOverbookingAllowed**
[`string`](../../data-types.md) | Whether overbooking is allowed, that is, whether another client can be booked for a time slot the resource already has booked. Possible values:
- `Y` — allowed. The resource can have no more than two bookings at the same time. Works only if overbooking is available on the plan
- `N` — not allowed. A booking cannot be created or changed so that it overlaps another booking of the resource

If the field is not passed, the value does not change.

If you disable overbooking, bookings that already overlap remain as they are. Their time cannot be changed so that they still overlap ||
|| **isDealCreationEnabled**
[`string`](../../data-types.md) | Whether to create a deal automatically for the resource's bookings. Possible values:
- `Y` — create
- `N` — do not create

With `N`, the selected pipeline is kept in the resource and used again when deal creation is turned back on ||
|| **dealCategoryId**
[`integer`](../../data-types.md) | Identifier of the deal pipeline for the resource's bookings. `0` is the default pipeline.

If the field is not passed, the pipeline does not change.

You can get the list of pipelines using the [crm.category.list](../../crm/universal/category/crm-category-list.md) method with `entityTypeId = 2`.

If the value differs from the saved one, the method validates the pipeline: it must exist, and the user calling the method must have permission to add deals to it. If the value has not changed, no validation is performed ||
|| **slotSize**
[`integer`](../../data-types.md) | Booking duration in minutes — the step at which Bitrix24 offers booking times in the resource schedule. An integer greater than 0.

If the field is not passed, the duration does not change ||
|| **skuIds**
[`array`](../../data-types.md) | Array of identifiers of the catalog services the resource provides. No more than 1000 elements.

Service identifiers are returned by the [catalog.product.service.list](../../catalog/product/service/catalog-product-service-list.md) method.

An empty array `[]` unlinks all services from the resource. If the field is not passed, the services do not change.

To pass the field, you need permission to modify resources and permission to read the catalog ||
|| **isInfoNotificationOn**
[`string`](../../data-types.md) | Booking message to the client. Possible values:
- `Y` — enabled
- `N` — disabled ||
|| **templateTypeInfo**
[`string`](../../data-types.md) | Message template type for the booking message. Possible values:
- `inanimate` — template for booking equipment and rooms
- `animate` — template for booking with specialists
- `inanimate_long` — template for multi-day booking ||
|| **isConfirmationNotificationOn**
[`string`](../../data-types.md) | Message to the client requesting booking confirmation. Possible values:
- `Y` — enabled
- `N` — disabled ||
|| **templateTypeConfirmation**
[`string`](../../data-types.md) | Message template type for booking confirmation. Possible values:
- `inanimate` — template for booking equipment and rooms
- `animate` — template for booking with specialists
- `inanimate_long` — template for multi-day booking ||
|| **isReminderNotificationOn**
[`string`](../../data-types.md) | Booking reminder. Possible values:
- `Y` — enabled
- `N` — disabled ||
|| **templateTypeReminder**
[`string`](../../data-types.md) | Message template type for the reminder. The only value is `base` ||
|| **isFeedbackNotificationOn**
[`string`](../../data-types.md) | Feedback request. Possible values:
- `Y` — enabled
- `N` — disabled ||
|| **templateTypeFeedback**
[`string`](../../data-types.md) | Message template type for the feedback request. Possible values:
- `inanimate` — template for booking equipment and rooms
- `animate` — template for booking with specialists ||
|| **isDelayedNotificationOn**
[`string`](../../data-types.md) | Reminder when the client is running late. Possible values:
- `Y` — enabled
- `N` — disabled ||
|| **templateTypeDelayed**
[`string`](../../data-types.md) | Message template type for late arrival. Possible values:
- `inanimate` — template for booking equipment and rooms
- `animate` — template for booking with specialists ||
|| **isCancellationNotificationOn**
[`string`](../../data-types.md) | Message to the client after a booking is cancelled. Possible values:
- `Y` — enabled
- `N` — disabled ||
|| **cancellationNotificationDelay**
[`integer`](../../data-types.md) | Time after a booking is cancelled, after which the client receives the cancellation message. Specified in seconds ||
|| **infoNotificationDelay**
[`integer`](../../data-types.md) | Time after which the client receives the booking message. Specified in seconds ||
|| **reminderNotificationDelay**
[`integer`](../../data-types.md) | Time before the booking, at which the client receives the reminder. Specified in seconds.

The value `-1` means the reminder arrives on the morning of the booking day ||
|| **delayedNotificationDelay**
[`integer`](../../data-types.md) | Time after which the late arrival message is sent to the client. Specified in seconds ||
|| **delayedCounterDelay**
[`integer`](../../data-types.md) | Time after which the counter is activated in the calendar. Specified in seconds ||
|| **confirmationNotificationDelay**
[`integer`](../../data-types.md) | Time before the booking, when the client receives the first confirmation message. Specified in seconds ||
|| **confirmationNotificationRepetitions**
[`integer`](../../data-types.md) | Number of confirmation messages sent to the client, excluding the first one ||
|| **confirmationNotificationRepetitionsInterval**
[`integer`](../../data-types.md) | Interval between booking confirmation messages. Specified in seconds ||
|| **confirmationCounterDelay**
[`integer`](../../data-types.md) | Time before the booking, after which the unconfirmed booking counter is activated. Specified in seconds ||
|| **senderCode**
[`string`](../../data-types.md) | Code of the service that sends messages to the client. Possible values:
- `bitrix24` — Bitrix24 notifications
- `ai_call` — AI agent call

The method validates the code: it must belong to a sending service available in Bitrix24. The method does not save an unknown code and returns error `422` ||
|#

Fields with the `Y` and `N` flags accept strings only. The method silently ignores values of other types, such as `true`, and fields absent from the table.

The method updates only the fields you pass; the rest retain their previous values.

## Code Examples

{% include [Footnote about examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":10,"fields":{"name":"New Name","description":"New Description","typeId":1,"isMain":"N","isOverbookingAllowed":"Y","isDealCreationEnabled":"Y","dealCategoryId":0,"isInfoNotificationOn":"Y","templateTypeInfo":"inanimate","isConfirmationNotificationOn":"Y","templateTypeConfirmation":"animate","isReminderNotificationOn":"Y","templateTypeReminder":"base","isFeedbackNotificationOn":"N","templateTypeFeedback":"animate","isDelayedNotificationOn":"N","templateTypeDelayed":"animate","infoNotificationDelay":300,"reminderNotificationDelay":-1,"delayedNotificationDelay":300,"delayedCounterDelay":7200,"confirmationNotificationDelay":86400,"confirmationNotificationRepetitions":0,"confirmationNotificationRepetitionsInterval":0,"confirmationCounterDelay":7200}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.resource.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":10,"fields":{"name":"New Name","description":"New Description","typeId":1,"isMain":"N","isOverbookingAllowed":"Y","isDealCreationEnabled":"Y","dealCategoryId":0,"isInfoNotificationOn":"Y","templateTypeInfo":"inanimate","isConfirmationNotificationOn":"Y","templateTypeConfirmation":"animate","isReminderNotificationOn":"Y","templateTypeReminder":"base","isFeedbackNotificationOn":"N","templateTypeFeedback":"animate","isDelayedNotificationOn":"N","templateTypeDelayed":"animate","infoNotificationDelay":300,"reminderNotificationDelay":-1,"delayedNotificationDelay":300,"delayedCounterDelay":7200,"confirmationNotificationDelay":86400,"confirmationNotificationRepetitions":0,"confirmationNotificationRepetitionsInterval":0,"confirmationCounterDelay":7200},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.resource.update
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
        method: 'booking.v1.resource.update',
        params: {
          id: 10,
          fields: {
            name: 'New name',
            description: 'New description',
            typeId: 1,
            isMain: 'N',
            isOverbookingAllowed: 'Y',
            isDealCreationEnabled: 'Y',
            dealCategoryId: 0,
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
        console.info('Resource updated:', result)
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
      async function updateResource() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.resource.update',
            params: {
              id: 10,
              fields: {
                name: 'New name',
                description: 'New description',
                typeId: 1,
                isMain: 'N',
                isOverbookingAllowed: 'Y',
                isDealCreationEnabled: 'Y',
                dealCategoryId: 0,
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
          console.info('Resource updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateResource)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException
    try:
        bitrix_response = client.booking.v1.resource.update(bitrix_id=123, fields={
            "name": "Updated name",
            "description": "Updated description",
            "typeId": 1,
            "isMain": "N",
            "isOverbookingAllowed": "Y",
            "isDealCreationEnabled": "Y",
            "dealCategoryId": 0,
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
        }).response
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
                'booking.v1.resource.update',
                [
                    'id' => 10,
                    'fields' => [
                        'name' => 'New Name',
                        'description' => 'New Description',
                        'typeId' => 1,
                        'isMain' => 'N',
                        'isOverbookingAllowed' => 'Y',
                        'isDealCreationEnabled' => 'Y',
                        'dealCategoryId' => 0,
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
        echo 'Error updating resource: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "booking.v1.resource.update",
        {
            id: 10,
            fields: {
                name: "New Name",
                description: "New Description",
                typeId: 1,
                isMain: "N",
                isOverbookingAllowed: "Y",
                isDealCreationEnabled: "Y",
                dealCategoryId: 0,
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
        'booking.v1.resource.update',
        [
            'id' => 10,
            'fields' => [
                'name' => 'New Name',
                'description' => 'New Description',
                'typeId' => 1,
                'isMain' => 'N',
                'isOverbookingAllowed' => 'Y',
                'isDealCreationEnabled' => 'Y',
                'dealCategoryId' => 0,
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
    res, err := client.Core().Call(ctx, "booking.v1.resource.update", b24.Params{
    	"id": 10,
    	"fields": b24.Params{
    		"name":                            "New Name",
    		"description":                     "New Description",
    		"typeId":                          1,
    		"isMain":                          "N",
    		"isOverbookingAllowed":            "Y",
    		"isDealCreationEnabled":           "Y",
    		"dealCategoryId":                  0,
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
    	return fmt.Errorf("booking.v1.resource.update: %w", err)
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
            "description": "New Description",
            "typeId": 1,
            "isMain": "N",
            "isOverbookingAllowed": "Y",
            "isDealCreationEnabled": "Y",
            "dealCategoryId": 0,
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
    let result: Value = client.call_json("booking.v1.resource.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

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
[`boolean`](../../data-types.md) | Root element of the response, contains `true` in case of success ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "1007",
    "error_description": "Resource not found"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `100` | `Could not find value for parameter` | Required parameter not provided ||
|| `1007` | `Resource not found` | Non-existent resource `id` specified ||
|| `1007` | `Failed updating resource` | The resource could not be saved ||
|| `1007` | `Deal category does not exist` | `dealCategoryId` contains the identifier of a pipeline that does not exist. Occurs only if the value differs from the saved one ||
|| `1007` | `Access denied to add deals in the chosen category` | The user does not have permission to add deals to the pipeline from `dealCategoryId`. Occurs only if the value differs from the saved one ||
|| `1007` | `Deal category cannot be chosen while the crm module is off` | `dealCategoryId` is passed, but the CRM module is not available. Occurs only if the value differs from the saved one ||
|| `1013` | `Resource type with id {id} does not exist` | Non-existent `typeId` specified ||
|| `422` | `Invalid value of the {field} field` | An invalid value of an enumerated field, for example `templateTypeInfo` ||
|| `422` | `Invalid value of the dealCategoryId field` | `dealCategoryId` is not an integer ||
|| `422` | `Invalid value of the slotSize field` | `slotSize` is not an integer or is less than 1 ||
|| `422` | `Invalid value of the skuIds field` | `skuIds` contains more than 1000 elements, a nonexistent identifier, or the identifier of a product rather than a service. The method does not change the resource services ||
|| `422` | `Invalid value of the senderCode field` | An unknown sending service code is passed in `senderCode`. The method does not save the changes ||
|| `403` | `Permission denied` | `skuIds` is passed, but the user does not have permission to modify resources or read the catalog ||
|| `1063` | `Failed locking resource schedule for writing` | Another request is changing the resource schedule at this moment. Retry the call later ||
|| `0` | `Feature is not available` | The Booking tool is not available on the current plan ||
|| `0` | `Booking tool is disabled. Please contact your administrator.` | The Booking tool is disabled in the Bitrix24 settings ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./booking-v1-resource-add.md)
- [{#T}](./booking-v1-resource-get.md)
- [{#T}](./booking-v1-resource-list.md)
- [{#T}](./booking-v1-resource-delete.md)
- [{#T}](./resource-type/index.md)
- [{#T}](./slots/index.md)
- [{#T}](./events/on-booking-resource-update.md)