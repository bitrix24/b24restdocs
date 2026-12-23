# Add a Resource v 3.0 booking.resource.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The `booking.resource.add` method creates an Online Booking resource — what clients are booked for: a specialist, a room, equipment. A new resource gets the company's work schedule. You can change the schedule with the [booking.resource.slots.set](./slots/booking-resource-slots-set-rest-v3.md) method.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Field values of the new resource. [Parameter description](#fields) ||
|| **select**
[`array`](../../data-types.md) | List of fields to return in the response, for example, `["id", "name"]`. [Resource fields](./booking-resource-get-rest-v3.md#item).

By default, the method returns all fields ||
|#

### The fields Parameter {#fields}

In the `*Delay` and `confirmationNotificationRepetitionsInterval` fields, the time is specified in seconds. Boolean fields accept only `true` and `false`. Fields that are not passed get their default values.

#|
|| **Name**
`type` | **Description** ||
|| **name***
[`string`](../../data-types.md) | Resource name ||
|| **typeId***
[`integer`](../../data-types.md) | Resource type identifier. You can retrieve type identifiers with the [booking.resourcetype.list](./resource-type/booking-resourcetype-list-rest-v3.md) method and create a type with the [booking.resourcetype.add](./resource-type/booking-resourcetype-add-rest-v3.md) method ||
|| **description**
[`string`](../../data-types.md) | Resource description. To clear the description, pass an empty string or `null` ||
|| **skuIds**
[`array`](../../data-types.md) | Identifiers of the catalog services the resource provides — up to 1000 positive numbers. You can retrieve the list of services with the [catalog.product.service.list](../../catalog/product/service/catalog-product-service-list.md) method. An empty array `[]` unlinks all services. To pass the field, you need permission to read the catalog ||
|| **isMain**
[`boolean`](../../data-types.md) | How the resource is displayed in the schedule.

Possible values:

- `true` — in the schedule columns
- `false` — only when resources overlap

Default: `true` ||
|| **isOverbookingAllowed**
[`boolean`](../../data-types.md) | Whether a client can be booked for a time when the resource is already booked. Works if booking overlaps are available on the plan.

Possible values:

- `true` — allowed
- `false` — not allowed: the method does not create a booking that overlaps another one

Default: `true` ||
|| **isDealCreationEnabled**
[`boolean`](../../data-types.md) | Whether to create a CRM deal for new bookings of the resource.

Possible values:

- `true` — create
- `false` — do not create

Default: `true` ||
|| **dealCategoryId**
[`integer`](../../data-types.md) | Identifier of the deal pipeline for the resource's bookings. `0` is the default pipeline. `null` clears the pipeline selection. You can retrieve the list of pipelines with the [crm.category.list](../../crm/universal/category/crm-category-list.md) method with `entityTypeId = 2` ||
|| **slotSize**
[`integer`](../../data-types.md) | Booking duration in minutes — the step at which Bitrix24 offers booking times. An integer of `1` or greater ||
|| **isInfoNotificationOn**
[`boolean`](../../data-types.md) | Whether to send the client a booking message.

Possible values:

- `true` — send
- `false` — do not send

Default: `true` ||
|| **templateTypeInfo**
[`string`](../../data-types.md) | Booking message template.

Possible values:

- `inanimate` — equipment and property booking template
- `animate` — appointment template
- `inanimate_long` — multi-day booking template

Default: `inanimate` ||
|| **infoNotificationDelay**
[`integer`](../../data-types.md) | How many seconds after the booking the client receives the booking message.

Default: `0` ||
|| **isCancellationNotificationOn**
[`boolean`](../../data-types.md) | Whether to send the client a message about the booking cancellation.

Possible values:

- `true` — send
- `false` — do not send

Default: `true` ||
|| **cancellationNotificationDelay**
[`integer`](../../data-types.md) | How many seconds after the cancellation the client receives the cancellation message.

Default: `600` ||
|| **isConfirmationNotificationOn**
[`boolean`](../../data-types.md) | Whether to send the client a request to confirm the booking.

Possible values:

- `true` — send
- `false` — do not send

Default: `true` ||
|| **templateTypeConfirmation**
[`string`](../../data-types.md) | Template of the booking confirmation request message.

Possible values:

- `inanimate` — equipment and property booking template
- `animate` — appointment template
- `inanimate_long` — multi-day booking template

Default: `inanimate` ||
|| **confirmationNotificationDelay**
[`integer`](../../data-types.md) | How many seconds before the booking the first confirmation request message arrives.

Default: `86400` ||
|| **confirmationNotificationRepetitions**
[`integer`](../../data-types.md) | How many times to repeat the confirmation request, not counting the first message.

Default: `0` ||
|| **confirmationNotificationRepetitionsInterval**
[`integer`](../../data-types.md) | Interval between repeated confirmation requests, in seconds.

Default: `10800` ||
|| **confirmationCounterDelay**
[`integer`](../../data-types.md) | How many seconds before the booking the unconfirmed booking counter is activated.

Default: `10800` ||
|| **isReminderNotificationOn**
[`boolean`](../../data-types.md) | Whether to send the client a booking reminder.

Possible values:

- `true` — send
- `false` — do not send

Default: `true` ||
|| **templateTypeReminder**
[`string`](../../data-types.md) | Reminder template. The only value is `base`.

Default: `base` ||
|| **reminderNotificationDelay**
[`integer`](../../data-types.md) | How many seconds before the booking the reminder arrives. The value `-1` means the reminder arrives on the morning of the booking day.

Default: `-1` ||
|| **isFeedbackNotificationOn**
[`boolean`](../../data-types.md) | Whether to send the client a feedback request after the visit.

Possible values:

- `true` — send
- `false` — do not send

Default: `true` ||
|| **templateTypeFeedback**
[`string`](../../data-types.md) | Feedback request template.

Possible values:

- `inanimate` — equipment and property booking template
- `animate` — appointment template

Default: `inanimate` ||
|| **isDelayedNotificationOn**
[`boolean`](../../data-types.md) | Whether to send the client a message if they are running late.

Possible values:

- `true` — send
- `false` — do not send

Default: `true` ||
|| **templateTypeDelayed**
[`string`](../../data-types.md) | Late arrival message template.

Possible values:

- `inanimate` — equipment and property booking template
- `animate` — appointment template

Default: `inanimate` ||
|| **delayedNotificationDelay**
[`integer`](../../data-types.md) | How many seconds after the booking starts the client receives the late arrival message.

Default: `300` ||
|| **delayedCounterDelay**
[`integer`](../../data-types.md) | How many seconds after the booking starts the late arrival counter is activated.

Default: `300` ||
|| **senderCode**
[`string`](../../data-types.md) | Code of the service that sends messages to the client, for example, `bitrix24` — Bitrix24 notifications. The code must belong to a sending service available in Bitrix24 ||
|#

You cannot set the `id`, `ownChannel`, `unavailableFrom`, and `unavailableUntil` fields.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/booking.resource.add`

{% endnote %}

The examples create the "W-test v3 Room 1" resource of type `59` with a booking duration of 30 minutes.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"W-test v3 Room 1","typeId":59,"description":"First floor","slotSize":30}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.resource.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"W-test v3 Room 1","typeId":59,"description":"First floor","slotSize":30},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.resource.add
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
        typeId: number
        isMain: boolean
        slotSize: number
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.resource.add',
        params: {
          fields: {
            name: 'W-test v3 Room 1',
            typeId: 59,
            description: 'First floor',
            slotSize: 30,
          },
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
      async function callResourceAdd() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.resource.add',
            params: {
              fields: {
                name: 'W-test v3 Room 1',
                typeId: 59,
                description: 'First floor',
                slotSize: 30,
              },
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

      document.addEventListener('DOMContentLoaded', callResourceAdd)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.resource.add"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "fields": {
                    "name": "W-test v3 Room 1",
                    "typeId": 59,
                    "description": "First floor",
                    "slotSize": 30,
                },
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
                'booking.resource.add',
                [
                    'fields' => [
                        'name' => 'W-test v3 Room 1',
                        'typeId' => 59,
                        'description' => 'First floor',
                        'slotSize' => 30,
                    ],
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
        'booking.resource.add',
        {
            fields: {
                name: 'W-test v3 Room 1',
                typeId: 59,
                description: 'First floor',
                slotSize: 30,
            },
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
        'booking.resource.add',
        [
            'fields' => [
                'name' => 'W-test v3 Room 1',
                'typeId' => 59,
                'description' => 'First floor',
                'slotSize' => 30,
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "booking.resource.add", b24.Params{
    	"fields": b24.Params{
    		"name":        "W-test v3 Room 1",
    		"typeId":      59,
    		"description": "First floor",
    		"slotSize":    30,
    	},
    })
    if err != nil {
    	return fmt.Errorf("booking.resource.add: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("the response has no item key")
    }

    var item struct {
    	ID       int    `json:"id"`
    	Name     string `json:"name"`
    	TypeID   int    `json:"typeId"`
    	IsMain   bool   `json:"isMain"`
    	SlotSize int    `json:"slotSize"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Printf("%+v\n", item)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "fields": {
            "name": "W-test v3 Room 1",
            "typeId": 59,
            "description": "First floor",
            "slotSize": 30
        }
    });
    let result: Value = client.call_json("booking.resource.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "id": 99,
            "name": "W-test v3 Room 1",
            "description": "First floor",
            "typeId": 59,
            "skuIds": [],
            "isInfoNotificationOn": true,
            "templateTypeInfo": "inanimate",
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
            "senderCode": "bitrix24",
            "ownChannel": null,
            "isMain": true,
            "unavailableFrom": null,
            "unavailableUntil": null,
            "isOverbookingAllowed": true,
            "isDealCreationEnabled": true,
            "dealCategoryId": null,
            "slotSize": 30
        }
    },
    "time": {
        "start": 1797328434.59457,
        "finish": 1797328434.642973,
        "duration": 0.048403024673461914,
        "processing": 0.03492093086242676,
        "date_start": "2026-12-15T12:53:54+01:00",
        "date_finish": "2026-12-15T12:53:54+01:00",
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
[`object`](../../data-types.md) | Object with response data ||
|| **result.item**
[`object`](../../data-types.md) | The created resource with the fields from `select`. [Resource fields](./booking-resource-get-rest-v3.md#item) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating request object.",
        "validation": [
            {
                "message": "Slot size must be between 1 and 2147483647 minutes.",
                "field": "slotSize"
            }
        ]
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `fields` | Required field `fields` is missing | Pass the `fields` object ||
|| `slotSize` | Slot size must be between 1 and 2147483647 minutes. | Pass `slotSize` as an integer of `1` or greater ||
|| `skuIds` | Service does not exist. | Check the service identifiers with the [catalog.product.service.list](../../catalog/product/service/catalog-product-service-list.md) method ||
|| `name` | Invalid JSON field type. | Pass a value of the type specified in the fields table. Only `description` and `dealCategoryId` accept `null` ||
|| `templateTypeReminder` | Unknown notification template. | Pass a template from the list of possible values of the field ||
|| `senderCode` | Unknown notification sender. | Pass the code of a sending service available in Bitrix24 ||
|| `1013` | Error validating request object | There is no resource type with this `typeId`. Check the identifier with the [booking.resourcetype.list](./resource-type/booking-resourcetype-list-rest-v3.md) method ||
|#

#### Object Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `typeId` | Required field "typeId" is empty | Pass `name` and `typeId` ||
|#

#### Unknown Field Error {#unknown-field}

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown field `foo` found in entity `ResourceDto` | Remove from `fields` the field that is not in the [parameter description](#fields) ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `booking.resource.Add` was not found | Write the method name in lowercase: `booking.resource.add` ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./booking-resource-get-rest-v3.md)
- [{#T}](./booking-resource-update-rest-v3.md)
- [{#T}](./slots/booking-resource-slots-set-rest-v3.md)
- [{#T}](./index.md)
