# Get Resource Bookings by Filter calendar.resource.booking.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`calendar`](../../scopes/permissions.md)
>
> Who can execute the method: any user except extranet users

The `calendar.resource.booking.list` method retrieves resource bookings. How resource booking works is described in the [methods overview](./index.md).

Bookings can be selected in two ways:

- by resources for a period — the `filter.resourceTypeIdList` parameter with resource IDs, plus the optional `filter.from` and `filter.to` parameters
- by booking IDs from the CRM custom field of type `resourcebooking` — the `filter.resourceIdList` parameter

The method has no pagination: it returns all found bookings in a single response.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **filter***
[`object`](../../data-types.md) | Booking selection conditions [(detailed description)](#filter) ||
|#

### Filter Parameter {#filter}

Pass either `resourceTypeIdList` or `resourceIdList` in `filter`. If a non-empty `resourceIdList` is passed, the method uses only it and ignores `resourceTypeIdList`, `from`, and `to`.

If neither `from` nor `to` is passed, the method uses the period from 30 days before the current date to 90 days after it. If the `from` or `to` value cannot be recognized as a date, the method treats the parameter as missing and returns no error.

#|
|| **Name**
`type` | **Description** ||
|| **resourceTypeIdList**
[`integer[]`](../../data-types.md) | List of resource identifiers. Despite the name, these are the IDs of the resources themselves, not of their types. The value must be an array.

Identifiers can be obtained using the method [calendar.resource.list](./calendar-resource-list.md) ||
|| **from**
[`date`](../../data-types.md) | Start date of the period, for example `2024-06-20`. If only `to` is passed, there is no lower bound ||
|| **to**
[`date`](../../data-types.md) | End date of the period, for example `2024-08-20`. If only `from` is passed, there is no upper bound ||
|| **resourceIdList**
[`integer[]`](../../data-types.md) | List of booking identifiers from the custom field of type `resourcebooking` in leads or deals in CRM. A single number can be passed instead of an array.

Identifiers can be obtained via:
- universal methods — [crm.item.get](../../crm/universal/crm-item-get.md), [crm.item.list](../../crm/universal/crm-item-list.md)
- methods for leads — [crm.lead.get](../../crm/leads/crm-lead-get.md), [crm.lead.list](../../crm/leads/crm-lead-list.md)
- methods for deals — [crm.deal.get](../../crm/deals/crm-deal-get.md), [crm.deal.list](../../crm/deals/crm-deal-list.md)

To find out which custom fields have the type `resourcebooking`, use the method [crm.lead.userfield.list](../../crm/leads/userfield/crm-lead-userfield-list.md) for leads and the method [crm.deal.userfield.list](../../crm/deals/user-defined-fields/crm-deal-userfield-list.md) for deals ||
|#

## Code Examples

**Example 1**. Retrieve resource bookings for a period, for example to show availability in your application.

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":{"resourceTypeIdList":[10852,10888,10873,10871,10853],"from":"2024-06-20","to":"2024-08-20"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/calendar.resource.booking.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":{"resourceTypeIdList":[10852,10888,10873,10871,10853],"from":"2024-06-20","to":"2024-08-20"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/calendar.resource.booking.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each booking returned in result[]
    type ResourceBooking = {
      ID: string
      PARENT_ID: string
      DELETED: string
      CAL_TYPE: string
      OWNER_ID: string
      NAME: string
      DATE_FROM: string
      DATE_TO: string
      TZ_FROM: string
      TZ_TO: string
      TZ_OFFSET_FROM: string
      TZ_OFFSET_TO: string
      DATE_FROM_TS_UTC: string
      DATE_TO_TS_UTC: string
      DT_SKIP_TIME: string
      DT_LENGTH: number
      EVENT_TYPE: string
      CREATED_BY: string
      DATE_CREATE: string
      TIMESTAMP_X: string
      DESCRIPTION: string
      IS_MEETING: boolean
      MEETING_STATUS: string
      MEETING_HOST: string
      VERSION: string
      SECTION_ID: string
      DATE_FROM_FORMATTED: string
      DATE_TO_FORMATTED: string
      SECT_ID: string
      RESOURCE_BOOKING_ID: string | null
    }

    try {
      // calendar.resource.booking.list has no pagination: it returns all matching records in one response
      const response = await $b24.actions.v2.call.make<ResourceBooking[]>({
        method: 'calendar.resource.booking.list',
        params: {
          filter: {
            resourceTypeIdList: [10852, 10888, 10873, 10871, 10853],
            from: '2024-06-20',
            to: '2024-08-20',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Bookings:', result.length, result)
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
      async function fetchResourceBookings() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // calendar.resource.booking.list has no pagination: it returns all matching records in one response
          const response = await $b24.actions.v2.call.make({
            method: 'calendar.resource.booking.list',
            params: {
              filter: {
                resourceTypeIdList: [10852, 10888, 10873, 10871, 10853],
                from: '2024-06-20',
                to: '2024-08-20',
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
          console.info('Bookings:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchResourceBookings)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.calendar.resource.booking.list(
            filter={
                "resourceTypeIdList": [
                    10852,
                    10888,
                    10873,
                    10871,
                    10853,
                ],
                "from": "2024-06-20",
                "to": "2024-08-20",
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
                'calendar.resource.booking.list',
                [
                    'filter' => [
                        'resourceTypeIdList' => [10852, 10888, 10873, 10871, 10853],
                        'from'              => '2024-06-20',
                        'to'                => '2024-08-20',
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        // Your logic for processing data
        processData($result);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching resource booking list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'calendar.resource.booking.list',
        {
            filter: {
                resourceTypeIdList: [10852, 10888, 10873, 10871, 10853],
                from: '2024-06-20',
                to: '2024-08-20',
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'calendar.resource.booking.list',
        [
            'filter' => [
                'resourceTypeIdList' => [10852, 10888, 10873, 10871, 10853],
                'from' => '2024-06-20',
                'to' => '2024-08-20'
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
    res, err := client.Core().Call(ctx, "calendar.resource.booking.list", b24.Params{
    	"filter": b24.Params{
    		"resourceTypeIdList": []int{10852, 10888, 10873, 10871, 10853},
    		"from":               "2024-06-20",
    		"to":                 "2024-08-20",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("calendar.resource.booking.list: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "filter": {
            "resourceTypeIdList": [10852, 10888, 10873, 10871, 10853],
            "from": "2024-06-20",
            "to": "2024-08-20"
        }
    });
    let page = client.call("calendar.resource.booking.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

**Example 2**. Retrieve bookings by IDs from CRM custom fields.

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":{"resourceIdList":[10,18,17]}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/calendar.resource.booking.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":{"resourceIdList":[10,18,17]},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/calendar.resource.booking.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each booking returned in result[]
    type ResourceBooking = {
      ID: string
      PARENT_ID: string
      DELETED: string
      CAL_TYPE: string
      OWNER_ID: string
      NAME: string
      DATE_FROM: string
      DATE_TO: string
      TZ_FROM: string
      TZ_TO: string
      TZ_OFFSET_FROM: string
      TZ_OFFSET_TO: string
      DATE_FROM_TS_UTC: string
      DATE_TO_TS_UTC: string
      DT_SKIP_TIME: string
      DT_LENGTH: number
      EVENT_TYPE: string
      CREATED_BY: string
      DATE_CREATE: string
      TIMESTAMP_X: string
      DESCRIPTION: string
      IS_MEETING: boolean
      MEETING_STATUS: string
      MEETING_HOST: string
      VERSION: string
      SECTION_ID: string
      DATE_FROM_FORMATTED: string
      DATE_TO_FORMATTED: string
      SECT_ID: string
      RESOURCE_BOOKING_ID: number
    }

    try {
      // calendar.resource.booking.list has no pagination: it returns all matching records in one response
      const response = await $b24.actions.v2.call.make<ResourceBooking[]>({
        method: 'calendar.resource.booking.list',
        params: {
          filter: {
            resourceIdList: [10, 18, 17],
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Bookings:', result.length, result)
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
      async function fetchResourceBookings() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // calendar.resource.booking.list has no pagination: it returns all matching records in one response
          const response = await $b24.actions.v2.call.make({
            method: 'calendar.resource.booking.list',
            params: {
              filter: {
                resourceIdList: [10, 18, 17],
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
          console.info('Bookings:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchResourceBookings)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.calendar.resource.booking.list(
            filter={
                "resourceIdList": [
                    10,
                    18,
                    17,
                ],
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
                'calendar.resource.booking.list',
                [
                    'filter' => [
                        'resourceIdList' => [10, 18, 17]
                    ]
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        // Your logic for processing data
        processData($result);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching resource booking list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'calendar.resource.booking.list',
        {
            filter: {
                resourceIdList: [10, 18, 17]
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'calendar.resource.booking.list',
        [
            'filter' => [
                'resourceIdList' => [10, 18, 17]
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
    res, err := client.Core().Call(ctx, "calendar.resource.booking.list", b24.Params{
    	"filter": b24.Params{
    		"resourceIdList": []int{10, 18, 17},
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("calendar.resource.booking.list: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"filter": {"resourceIdList": [10, 18, 17]}});
    let page = client.call("calendar.resource.booking.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

Response to the request from example 1. The example keeps only the fields that every booking has, the other event fields are omitted.

```json
{
    "result": [
        {
            "ID": "1408",
            "PARENT_ID": "1408",
            "DELETED": "N",
            "CAL_TYPE": "resource",
            "OWNER_ID": "0",
            "NAME": "Booking",
            "DATE_FROM": "15.07.2024 00:00:00",
            "DATE_TO": "16.07.2024 00:00:00",
            "TZ_FROM": "Europe/Riga",
            "TZ_TO": "Europe/Riga",
            "TZ_OFFSET_FROM": "10800",
            "TZ_OFFSET_TO": "10800",
            "DATE_FROM_TS_UTC": "1721001600",
            "DATE_TO_TS_UTC": "1721088000",
            "DT_SKIP_TIME": "Y",
            "DT_LENGTH": 172800,
            "EVENT_TYPE": "#resourcebooking#",
            "CREATED_BY": "1",
            "DATE_CREATE": "10.07.2024 13:55:35",
            "TIMESTAMP_X": "10.07.2024 13:55:35",
            "DESCRIPTION": "Service: some",
            "IS_MEETING": false,
            "MEETING_STATUS": "Y",
            "MEETING_HOST": "0",
            "VERSION": "1",
            "SECTION_ID": "10852",
            "DATE_FROM_FORMATTED": "Mon Jul 15 2024",
            "DATE_TO_FORMATTED": "Tue Jul 16 2024",
            "SECT_ID": "10852",
            "RESOURCE_BOOKING_ID": "10"
        },
        {
            "ID": "1409",
            "PARENT_ID": "1409",
            "DELETED": "N",
            "CAL_TYPE": "resource",
            "OWNER_ID": "0",
            "NAME": "Booking",
            "DATE_FROM": "18.07.2024 10:00:00",
            "DATE_TO": "18.07.2024 11:00:00",
            "TZ_FROM": "Europe/Riga",
            "TZ_TO": "Europe/Riga",
            "TZ_OFFSET_FROM": "10800",
            "TZ_OFFSET_TO": "10800",
            "DATE_FROM_TS_UTC": "1721286000",
            "DATE_TO_TS_UTC": "1721289600",
            "DT_SKIP_TIME": "N",
            "DT_LENGTH": 3600,
            "EVENT_TYPE": "#resourcebooking#",
            "CREATED_BY": "1",
            "DATE_CREATE": "10.07.2024 14:10:02",
            "TIMESTAMP_X": "10.07.2024 14:10:02",
            "DESCRIPTION": "Service: some",
            "IS_MEETING": false,
            "MEETING_STATUS": "",
            "MEETING_HOST": "0",
            "VERSION": "1",
            "SECTION_ID": "10852",
            "DATE_FROM_FORMATTED": "Thu Jul 18 2024 10:00:00",
            "DATE_TO_FORMATTED": "Thu Jul 18 2024 11:00:00",
            "SECT_ID": "10852",
            "RESOURCE_BOOKING_ID": "11"
        }
    ],
    "time": {
        "start": 1733318565.183275,
        "finish": 1733318565.695058,
        "duration": 0.5117831230163574,
        "processing": 0.29406094551086426,
        "date_start": "2024-12-04T13:22:45+00:00",
        "date_finish": "2024-12-04T13:22:45+00:00"
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`array`](../../data-types.md) | Array of objects. Each object describes a [booking](#booking). If there are no bookings, an empty array is returned ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Booking Object {#booking}

{% note info "" %}

The response contains all calendar event fields, for example `ACCESSIBILITY`, `REMIND`, `ATTENDEE_LIST`. The fields that every booking has are listed below. The other fields are described in the [event object](../calendar-event/calendar-event-get-by-id.md#event) of the `calendar.event.getbyid` method.

{% endnote %}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`string`](../../data-types.md) | ID of the calendar event that stores the booking. Do not confuse it with `RESOURCE_BOOKING_ID`, the booking ID from the CRM field ||
|| **PARENT_ID**
[`string`](../../data-types.md) | ID of the parent event. For a booking, always equal to `ID` ||
|| **DELETED**
[`string`](../../data-types.md) | Deletion flag. The method does not return deleted bookings, so the value is always `N` ||
|| **CAL_TYPE**
[`string`](../../data-types.md) | Calendar type. For a booking, always `resource` ||
|| **OWNER_ID**
[`string`](../../data-types.md) | ID of the calendar owner. For a booking, always `"0"` ||
|| **NAME**
[`string`](../../data-types.md) | Name of the booking ||
|| **DATE_FROM**
[`datetime`](../../data-types.md) | Start date and time of the booking in the `TZ_FROM` time zone. The format depends on the Bitrix24 settings, for example `20.12.2024 00:00:00` or `12/20/2024 12:00:00 am` ||
|| **DATE_TO**
[`datetime`](../../data-types.md) | End date and time of the booking in the `TZ_TO` time zone. The format depends on the Bitrix24 settings ||
|| **TZ_FROM**
[`string`](../../data-types.md) | Time zone of the booking start date ||
|| **TZ_TO**
[`string`](../../data-types.md) | Time zone of the booking end date ||
|| **TZ_OFFSET_FROM**
[`string`](../../data-types.md) | Time offset of the start of the booking relative to UTC in seconds ||
|| **TZ_OFFSET_TO**
[`string`](../../data-types.md) | Time offset of the end of the booking relative to UTC in seconds ||
|| **DATE_FROM_TS_UTC**
[`string`](../../data-types.md) | Booking start time as a timestamp. The value is shifted by the server time zone offset. The exact time is set by the `DATE_FROM` and `TZ_FROM` fields ||
|| **DATE_TO_TS_UTC**
[`string`](../../data-types.md) | Booking end time as a timestamp. The value is shifted by the server time zone offset. The exact time is set by the `DATE_TO` and `TZ_TO` fields ||
|| **DT_SKIP_TIME**
[`string`](../../data-types.md) | Flag indicating whether the booking lasts all day. Possible values:
- `Y` — all day
- `N` — not all day ||
|| **DT_LENGTH**
[`integer`](../../data-types.md) | Duration of the booking in seconds ||
|| **EVENT_TYPE**
[`string`](../../data-types.md) | Event type. For a booking, always `#resourcebooking#` ||
|| **CREATED_BY**
[`string`](../../data-types.md) | Identifier of the user who created the booking ||
|| **DATE_CREATE**
[`datetime`](../../data-types.md) | Creation date of the booking ||
|| **TIMESTAMP_X**
[`datetime`](../../data-types.md) | Date of modification of the booking ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Description of the booking ||
|| **IS_MEETING**
[`boolean`](../../data-types.md) | Indicates a meeting with attendees. For a booking, always `false` ||
|| **MEETING_STATUS**
[`string`](../../data-types.md) | Service field of the calendar event. Not used for bookings, can be an empty string, `Y`, or `H` ||
|| **MEETING_HOST**
[`string`](../../data-types.md) | ID of the meeting organizer. For a booking, always `"0"` ||
|| **VERSION**
[`string`](../../data-types.md) | Version of booking changes ||
|| **SECTION_ID**
[`string`](../../data-types.md) | Identifier of the resource in which the booking is located ||
|| **DATE_FROM_FORMATTED**
[`string`](../../data-types.md) | Formatted start date of the booking ||
|| **DATE_TO_FORMATTED**
[`string`](../../data-types.md) | Formatted end date of the booking ||
|| **SECT_ID**
[`string`](../../data-types.md) | Duplicates `SECTION_ID` ||
|| **RESOURCE_BOOKING_ID**
[```string|integer|null```](../../data-types.md) | Booking ID from the CRM custom field of type `resourcebooking`. It can be used to find the booking in a lead or deal.

The value type depends on the filter: when selecting by `resourceTypeIdList`, it is a string, for example `"10"`; when selecting by `resourceIdList`, it is a number, for example `10`. If the event has no booking record, the field is `null` when selecting by `resourceTypeIdList` ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "",
    "error_description": "The mandatory parameter \"filter['resourceTypeIdList']\" is not specified for the method \"calendar.resource.booking.list\""
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | Access denied | The method is called by an extranet user ||
|| `400` | Empty value | The mandatory parameter "filter['resourceTypeIdList']" is not specified for the method "calendar.resource.booking.list" | Neither `resourceIdList` nor `resourceTypeIdList` was provided, or `resourceTypeIdList` is not an array ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./calendar-resource-add.md)
- [{#T}](./calendar-resource-update.md)
- [{#T}](./calendar-resource-list.md)
- [{#T}](./calendar-resource-delete.md)

