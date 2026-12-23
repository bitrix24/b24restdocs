# Add Event calendar.event.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`calendar`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The `calendar.event.add` method adds a new event to the calendar.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **type***
[`string`](../../data-types.md) | Calendar type: 
- `user` — user calendar
- `group` — group calendar
- `company_calendar` — company calendar 
 ||
|| **ownerId***
[`integer`](../../data-types.md) | Identifier of the calendar owner. 

For the company calendar, the `ownerId` parameter is set to `0` ||
|| **from***
[`datetime`\|`date`](../../data-types.md) | Start date and time of the event.

You can specify a date without time. To do this, pass the value `Y` in the `skip_time` parameter ||
|| **to***
[`datetime`\|`date`](../../data-types.md) | End date of the event.

You can specify a date without time. To do this, pass the value `Y` in the `skip_time` parameter ||
|| **from_ts**
[`integer`](../../data-types.md) | Date and time in timestamp format. Can be used instead of the `from` parameter ||
|| **to_ts**
[`integer`](../../data-types.md) | Date and time in timestamp format. Can be used instead of the `to` parameter ||
|| **section***
[`integer`](../../data-types.md) | Calendar identifier.

This parameter is required if `auto_detect_section` is passed and not equal to `Y` ||
|| **auto_detect_section**
[`string`](../../data-types.md) | Auto-detection mode for the section.

Possible values:

- `Y` — enable auto-detection of the section
- `N` — use the provided `section`

If the parameter is not passed, the method attempts to auto-detect the section
||
|| **name***
[`string`](../../data-types.md) | Event name ||
|| **skip_time**
[`string`](../../data-types.md) | Pass the date value without time in the `from` and `to` parameters. Possible values:
- `Y` — use only the date
- `N` — use date and time

Date format according to ISO-8601 ||
|| **timezone_from**
[`string`](../../data-types.md) | Timezone of the event start date and time. Default is the current user's timezone.

The value should be passed as a string, for example, `Europe/Riga`.

[Timezone handling features](#timezone-features) ||
|| **timezone_to**
[`string`](../../data-types.md) | Timezone of the event end date and time. Default value is the current user's timezone.

The value should be passed as a string, for example, `Europe/Riga`.

[Timezone handling features](#timezone-features) ||
|| **description**
[`text`](../../data-types.md) | Event description ||
|| **color**
[`string`](../../data-types.md) | Background color of the event.

HEX format, for example `#9cbe1c`. In a JSON request body, pass `#` as is. In a URL string, encode `#` as `%23`: `color=%239cbe1c` ||
|| **text_color**
[`string`](../../data-types.md) | Text color of the event.

HEX format, for example `#283033`. In a JSON request body, pass `#` as is. In a URL string, encode `#` as `%23`: `text_color=%23283033` ||
|| **accessibility**
[`string`](../../data-types.md) | Availability during the event time: 
- `busy` — busy 
- `absent` — absent 
- `quest` — tentative 
- `free` — free 
||
|| **importance**
[`string`](../../data-types.md) | Event importance: 
- `high` — high 
- `normal` — medium 
- `low` — low ||
|| **private_event**
[`string`](../../data-types.md) | Mark indicating that the event is private. Possible values:
- `Y` — private
- `N` — not private
||
|| **rrule**
[`object`](../../data-types.md) | Recurrence of the event in the form of an object according to the iCalendar standard [(detailed description)](#rrule)
||
|| **is_meeting**
[`string`](../../data-types.md) | Indicator of a meeting with event participants. Possible values:

- `Y` — meeting with participants
- `N` — meeting without participants

For a meeting with participants, pass the list of attendees in `attendees`
||
|| **location**
[`string`](../../data-types.md) | Venue. You can pass an arbitrary string, for example `Office, 3rd floor`.

To book a meeting room, pass a string in the form `calendar_<meeting room ID>`, for example `calendar_1`. The method checks whether the meeting room is free at the specified time ||
|| **doCheckOccupancy**
[`string`](../../data-types.md) | Whether to check the occupancy of the meeting room from `location`. Possible values:
- `Y` — check. If the meeting room is occupied, the method returns the `CALENDAR_LOCATION_OCCUPANCY_CONFLICT` error
- `N` — do not check

Default is `Y` ||
|| **remind**
[`array`](../../data-types.md) | Array of objects describing reminders for the event [(detailed description)](#remind) ||
|| **attendees**
[`array`](../../data-types.md) | List of identifiers of event participants.

If you do not pass this parameter for a meeting with participants, the attendee will be the user on whose behalf the method is executed.

If a collab guest calls the method, only collab members are added to the event. The method does not add other users from `attendees` and does not return an error ||
|| **host**
[`integer`](../../data-types.md) | Identifier of the user to assign as the meeting organizer. The parameter works only together with `is_meeting = Y`.

The event creator in the `CREATED_BY` field is always the user on whose behalf the method is executed. If you do not pass `host`, this user also becomes the organizer ||
|| **meeting**
[`object`](../../data-types.md) | Object with meeting parameters [(detailed description)](#meeting) ||
|| **crm_fields**
 [`array`](../../data-types.md) | Array of CRM object identifiers to link to the event. To link objects, list their identifiers with [prefixes](../../crm/data-types.md#object_type):
 - `CO_` — company
 - `C_` — contact 
 - `L_` — lead
 - `D_` — deal ||
|#

### Event Organizer

By default, the event organizer is the user on whose behalf the `calendar.event.add` method is executed. To assign another user as the meeting organizer, pass their identifier in the `host` parameter.

You can retrieve the current organizer identifier in the response of the [calendar.event.getbyid](./calendar-event-get-by-id.md) and [calendar.event.get](./calendar-event-get.md) methods in the `MEETING_HOST` field.

### Timezone Handling Features {#timezone-features}

When working with event dates and times, you can use two approaches:

1. Full date format with timezone.

    Use the ISO-8601 format with timezone specified in the `from` and `to` parameters:
    - `2025-03-20T15:00:00+02:00` — with offset
    - `2025-08-05T10:00:00+11:00` — with offset
    - `2025-08-04T23:00:00Z` — with UTC specified

    The `timezone_from` and `timezone_to` parameters are ignored, as the timezone is already specified in the date.

2. Simple date format with separate timezone parameters.

    Use the simple format in the `from` and `to` parameters:
    - `2025-03-20 15:00:00`
    - `2025-08-05 10:00:00`
    - `2025-08-05T10:00:00`

    Specify the timezone in the `timezone_from` and `timezone_to` parameters:
    - `Europe/Berlin`
    - `America/New_York`
    - `Asia/Tokyo`

    If only `timezone_from` is specified, its value will be used for `timezone_to` as well.

Priority of timezone parameter processing:

- **Highest priority.** If the `from` and `to` parameters specify the full format with timezone, the `timezone_from` and `timezone_to` parameters are ignored
- **Medium priority.** If a simple date format is used and the `timezone_from` and `timezone_to` parameters are specified, they are used
- **Lowest priority.** If the date format is simple and timezone parameters are not specified, the current user's timezone is used

### rrule Parameter {#rrule}

#|
|| **Name**
`type` | **Description** ||
|| **FREQ**
[`string`](../../data-types.md) | Recurrence frequency
- `DAILY` — daily
- `WEEKLY` — weekly
- `MONTHLY` — monthly
- `YEARLY` — yearly
||
|| **COUNT**
[`integer`](../../data-types.md) | Number of recurrences ||
|| **INTERVAL**
[`integer`](../../data-types.md) | Interval between recurrences ||
||**BYDAY**
[`array`](../../data-types.md) | Days of the week
- `SU` — Sunday
- `MO` — Monday
- `TU` — Tuesday
- `WE` — Wednesday
- `TH` — Thursday
- `FR` — Friday
- `SA` — Saturday ||
|| **UNTIL**
[`date`](../../data-types.md) | End date of recurrences ||
|#

### remind Parameter {#remind}

#|
|| **Name**
`type` | **Description** ||
|| **type**
[`string`](../../data-types.md) | Time type of reminder
- `min` — minutes
- `hour` – hours
- `day` — days ||
|| **count**
[`integer`](../../data-types.md) | Numerical value of the time interval ||
|#

### meeting Parameter {#meeting}

#|
|| **Name**
`type` | **Description** ||
|| **notify**
[`boolean`](../../data-types.md) | Flag for notification of confirmation or refusal by participants ||
|| **reinvite**
[`boolean`](../../data-types.md) | Flag for requesting re-confirmation of participation when editing the event ||
|| **allow_invite**
[`boolean`](../../data-types.md) | Flag for allowing participants to invite others to the event ||
|| **hide_guests**
[`boolean`](../../data-types.md) | Flag for hiding the list of participants ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"type":"user","ownerId":2,"name":"New Event Name","description":"Description for event","from":"2024-06-14","to":"2024-06-14","skip_time":"Y","section":5,"color":"#9cbe1c","text_color":"#283033","accessibility":"absent","importance":"normal","is_meeting":"Y","private_event":"N","remind":[{"type":"min","count":20}],"location":"New York","attendees":[1,2,3],"meeting":{"notify":true,"reinvite":false,"allow_invite":false,"hide_guests":false},"rrule":{"FREQ":"WEEKLY","BYDAY":["MO","WE"],"COUNT":10,"INTERVAL":1},"crm_fields":["C_5","L_11"]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/calendar.event.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"type":"user","ownerId":2,"name":"New Event Name","description":"Description for event","from":"2024-06-14","to":"2024-06-14","skip_time":"Y","section":5,"color":"#9cbe1c","text_color":"#283033","accessibility":"absent","importance":"normal","is_meeting":"Y","private_event":"N","remind":[{"type":"min","count":20}],"location":"New York","attendees":[1,2,3],"meeting":{"notify":true,"reinvite":false,"allow_invite":false,"hide_guests":false},"rrule":{"FREQ":"WEEKLY","BYDAY":["MO","WE"],"COUNT":10,"INTERVAL":1},"crm_fields":["C_5","L_11"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/calendar.event.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CalendarEventAddResult = number

    try {
      const response = await $b24.actions.v2.call.make<CalendarEventAddResult>({
        method: 'calendar.event.add',
        params: {
          type: 'user',
          ownerId: 2,
          name: 'New Event Name',
          description: 'Description for event',
          from: '2024-06-14',
          to: '2024-06-14',
          skip_time: 'Y',
          section: 5,
          color: '#9cbe1c',
          text_color: '#283033',
          accessibility: 'absent',
          importance: 'normal',
          is_meeting: 'Y',
          private_event: 'N',
          remind: [
            { type: 'min', count: 20 },
          ],
          location: 'London',
          attendees: [1, 2, 3],
          meeting: {
            notify: true,
            reinvite: false,
            allow_invite: false,
            hide_guests: false,
          },
          rrule: {
            FREQ: 'WEEKLY',
            BYDAY: ['MO', 'WE'],
            COUNT: 10,
            INTERVAL: 1,
          },
          crm_fields: ['C_5', 'L_11'],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created event ID:', result)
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
      async function addCalendarEvent() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'calendar.event.add',
            params: {
              type: 'user',
              ownerId: 2,
              name: 'New Event Name',
              description: 'Description for event',
              from: '2024-06-14',
              to: '2024-06-14',
              skip_time: 'Y',
              section: 5,
              color: '#9cbe1c',
              text_color: '#283033',
              accessibility: 'absent',
              importance: 'normal',
              is_meeting: 'Y',
              private_event: 'N',
              remind: [
                { type: 'min', count: 20 },
              ],
              location: 'London',
              attendees: [1, 2, 3],
              meeting: {
                notify: true,
                reinvite: false,
                allow_invite: false,
                hide_guests: false,
              },
              rrule: {
                FREQ: 'WEEKLY',
                BYDAY: ['MO', 'WE'],
                COUNT: 10,
                INTERVAL: 1,
              },
              crm_fields: ['C_5', 'L_11'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Created event ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addCalendarEvent)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.calendar.event.add(
            type="user",
            owner_id=2,
            name="New Event Name",
            description="Description for event",
            from_date="2024-06-14",
            to="2024-06-14",
            skip_time="Y",
            section=5,
            color="#9cbe1c",
            text_color="#283033",
            accessibility="absent",
            importance="normal",
            is_meeting="Y",
            private_event="N",
            remind=[
                {
                    "type": "min",
                    "count": 20,
                },
            ],
            location="London",
            attendees=[
                1,
                2,
                3,
            ],
            host=2,
            meeting={
                "notify": True,
                "reinvite": False,
                "allow_invite": False,
                "hide_guests": False,
            },
            rrule={
                "FREQ": "WEEKLY",
                "BYDAY": [
                    "MO",
                    "WE",
                ],
                "COUNT": 10,
                "INTERVAL": 1,
            },
            crm_fields=[
                "C_5",
                "L_11",
            ],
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
                'calendar.event.add',
                [
                    'type'          => 'user',
                    'ownerId'       => 2,
                    'name'          => 'New Event Name',
                    'description'   => 'Description for event',
                    'from'          => '2024-06-14',
                    'to'            => '2024-06-14',
                    'skip_time'     => 'Y',
                    'section'       => 5,
                    'color'         => '#9cbe1c',
                    'text_color'    => '#283033',
                    'accessibility' => 'absent',
                    'importance'    => 'normal',
                    'is_meeting'    => 'Y',
                    'private_event' => 'N',
                    'remind'        => [
                        [
                            'type'  => 'min',
                            'count' => 20
                        ]
                    ],
                    'location'      => 'New York',
                    'attendees'     => [1, 2, 3],
                    'meeting'       => [
                        'notify'      => true,
                        'reinvite'    => false,
                        'allow_invite' => false,
                        'hide_guests' => false,
                    ],
                    'rrule'         => [
                        'FREQ'     => 'WEEKLY',
                        'BYDAY'    => ['MO', 'WE'],
                        'COUNT'    => 10,
                        'INTERVAL' => 1,
                    ],
                    'crm_fields'    => ['C_5', 'L_11']
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        // Your data processing logic here
        processData($result);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding calendar event: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'calendar.event.add',
        {
            type: 'user',
            ownerId: 2,
            name: 'New Event Name',
            description: 'Description for event',
            from: '2024-06-14',
            to: '2024-06-14',
            skip_time: 'Y',
            section: 5,
            color: '#9cbe1c',
            text_color: '#283033',
            accessibility: 'absent',
            importance: 'normal',
            is_meeting: 'Y',
            private_event: 'N',
            remind: [
                {
                    type: 'min',
                    count: 20
                }
            ],
            location: 'New York',
            attendees: [1, 2, 3],
            meeting: {
                notify: true,
                reinvite: false,
                allow_invite: false,
                hide_guests: false,
            },
            rrule: {
                FREQ: 'WEEKLY',
                BYDAY: ['MO', 'WE'],
                COUNT: 10,
                INTERVAL: 1,
            },
            crm_fields: ['C_5', 'L_11']
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'calendar.event.add',
        [
            'type' => 'user',
            'ownerId' => 2,
            'name' => 'New Event Name',
            'description' => 'Description for event',
            'from' => '2024-06-14',
            'to' => '2024-06-14',
            'skip_time' => 'Y',
            'section' => 5,
            'color' => '#9cbe1c',
            'text_color' => '#283033',
            'accessibility' => 'absent',
            'importance' => 'normal',
            'is_meeting' => 'Y',
            'private_event' => 'N',
            'remind' => [
                [
                    'type' => 'min',
                    'count' => 20
                ]
            ],
            'location' => 'New York',
            'attendees' => [1, 2, 3],
            'meeting' => [
                'notify' => true,
                'reinvite' => false,
                'allow_invite' => false,
                'hide_guests' => false,
            ],
            'rrule' => [
                'FREQ' => 'WEEKLY',
                'BYDAY' => ['MO', 'WE'],
                'COUNT' => 10,
                'INTERVAL' => 1,
            ],
            'crm_fields' => ['C_5', 'L_11']
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "calendar.event.add", b24.Params{
    	"type":          "user",
    	"ownerId":       2,
    	"name":          "New Event Name",
    	"description":   "Description for event",
    	"from":          "2024-06-14",
    	"to":            "2024-06-14",
    	"skip_time":     "Y",
    	"section":       5,
    	"color":         "#9cbe1c",
    	"text_color":    "#283033",
    	"accessibility": "absent",
    	"importance":    "normal",
    	"is_meeting":    "Y",
    	"private_event": "N",
    	"remind": []b24.Params{
    		{
    			"type":  "min",
    			"count": 20,
    		},
    	},
    	"location":  "London",
    	"attendees": []int{1, 2, 3},
    	"meeting": b24.Params{
    		"notify":       true,
    		"reinvite":     false,
    		"allow_invite": false,
    		"hide_guests":  false,
    	},
    	"rrule": b24.Params{
    		"FREQ":     "WEEKLY",
    		"BYDAY":    []string{"MO", "WE"},
    		"COUNT":    10,
    		"INTERVAL": 1,
    	},
    	"crm_fields": []string{"C_5", "L_11"},
    })
    if err != nil {
    	return fmt.Errorf("calendar.event.add: %w", err)
    }

    var newID b24.ID
    if err := json.Unmarshal(res.Result, &newID); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("id:", newID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "type": "user",
        "ownerId": 2,
        "name": "New Event Name",
        "description": "Description for event",
        "from": "2024-06-14",
        "to": "2024-06-14",
        "skip_time": "Y",
        "section": 5,
        "color": "#9cbe1c",
        "text_color": "#283033",
        "accessibility": "absent",
        "importance": "normal",
        "is_meeting": "Y",
        "private_event": "N",
        "remind": [{"type": "min", "count": 20}],
        "location": "New York",
        "attendees": [1, 2, 3],
        "meeting": {
            "notify": true,
            "reinvite": false,
            "allow_invite": false,
            "hide_guests": false
        },
        "rrule": {
            "FREQ": "WEEKLY",
            "BYDAY": ["MO", "WE"],
            "COUNT": 10,
            "INTERVAL": 1
        },
        "crm_fields": ["C_5", "L_11"]
    });
    let result: Value = client.call_json("calendar.event.add", &params).await?;
    ```

{% endlist %}

### How to Add a Recurring Event to the Company Calendar

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"type":"company_calendar","ownerId":0,"from":"2025-01-31T18:00:00","to":"2025-01-31T20:00:00","section":1,"name":"Important Meeting","skip_time":"N","timezone_from":"Europe/Berlin","timezone_to":"Europe/Berlin","description":"Event description","color":"#FF0000","text_color":"#000000","accessibility":"busy","importance":"high","private_event":"N","rrule":{"FREQ":"WEEKLY","COUNT":10,"INTERVAL":1,"BYDAY":["MO","WE","FR"]},"is_meeting":"Y","location":"Conference Room","remind":[{"type":"min","count":30}],"attendees":[29,93],"meeting":{"notify":true,"reinvite":false,"allow_invite":true,"hide_guests":false}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/calendar.event.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"type":"company_calendar","ownerId":0,"from":"2025-01-31T18:00:00","to":"2025-01-31T20:00:00","section":1,"name":"Important Meeting","skip_time":"N","timezone_from":"Europe/Berlin","timezone_to":"Europe/Berlin","description":"Event description","color":"#FF0000","text_color":"#000000","accessibility":"busy","importance":"high","private_event":"N","rrule":{"FREQ":"WEEKLY","COUNT":10,"INTERVAL":1,"BYDAY":["MO","WE","FR"]},"is_meeting":"Y","location":"Conference Room","remind":[{"type":"min","count":30}],"attendees":[29,93],"meeting":{"notify":true,"reinvite":false,"allow_invite":true,"hide_guests":false},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/calendar.event.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type CalendarEventAddResult = number

    try {
      const response = await $b24.actions.v2.call.make<CalendarEventAddResult>({
        method: 'calendar.event.add',
        params: {
          type: 'company_calendar',
          ownerId: 0,
          from: '2025-01-31T18:00:00',
          to: '2025-01-31T20:00:00',
          section: 1,
          name: 'Important Meeting',
          skip_time: 'N',
          timezone_from: 'Europe/Berlin',
          timezone_to: 'Europe/Berlin',
          description: 'Event description',
          color: '#FF0000',
          text_color: '#000000',
          accessibility: 'busy',
          importance: 'high',
          private_event: 'N',
          rrule: {
            FREQ: 'WEEKLY',
            COUNT: 10,
            INTERVAL: 1,
            BYDAY: ['MO', 'WE', 'FR'],
          },
          is_meeting: 'Y',
          location: 'Conference room',
          remind: [
            { type: 'min', count: 30 },
          ],
          attendees: [29, 93],
          meeting: {
            notify: true,
            reinvite: false,
            allow_invite: true,
            hide_guests: false,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created event ID:', result)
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
      async function addCalendarEvent() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'calendar.event.add',
            params: {
              type: 'company_calendar',
              ownerId: 0,
              from: '2025-01-31T18:00:00',
              to: '2025-01-31T20:00:00',
              section: 1,
              name: 'Important Meeting',
              skip_time: 'N',
              timezone_from: 'Europe/Berlin',
              timezone_to: 'Europe/Berlin',
              description: 'Event description',
              color: '#FF0000',
              text_color: '#000000',
              accessibility: 'busy',
              importance: 'high',
              private_event: 'N',
              rrule: {
                FREQ: 'WEEKLY',
                COUNT: 10,
                INTERVAL: 1,
                BYDAY: ['MO', 'WE', 'FR'],
              },
              is_meeting: 'Y',
              location: 'Conference room',
              remind: [
                { type: 'min', count: 30 },
              ],
              attendees: [29, 93],
              meeting: {
                notify: true,
                reinvite: false,
                allow_invite: true,
                hide_guests: false,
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
          console.info('Created event ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addCalendarEvent)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.calendar.event.add(
            type="company_calendar",
            owner_id=0,
            from_date="2025-01-31T18:00:00",
            to="2025-01-31T20:00:00",
            section=1,
            name="Important meeting",
            attendees=[
                29,
                93,
            ],
            host=1,
            skip_time="N",
            timezone_from="Europe/Berlin",
            timezone_to="Europe/Berlin",
            description="Event description",
            color="#FF0000",
            text_color="#000000",
            accessibility="busy",
            importance="high",
            private_event="N",
            is_meeting="Y",
            location="Conference room",
            remind=[
                {
                    "type": "min",
                    "count": 30,
                },
            ],
            meeting={
                "notify": True,
                "reinvite": False,
                "allow_invite": True,
                "hide_guests": False,
            },
            rrule={
                "FREQ": "WEEKLY",
                "COUNT": 10,
                "INTERVAL": 1,
                "BYDAY": [
                    "MO",
                    "WE",
                    "FR",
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
                'calendar.event.add',
                [
                    'type'           => 'company_calendar',
                    'ownerId'        => 0,
                    'from'           => '2025-01-31T18:00:00',
                    'to'             => '2025-01-31T20:00:00',
                    'section'        => 1,
                    'name'           => 'Important Meeting',
                    'skip_time'      => 'N',
                    'timezone_from'  => 'Europe/Berlin',
                    'timezone_to'    => 'Europe/Berlin',
                    'description'    => 'Event description',
                    'color'          => '#FF0000',
                    'text_color'     => '#000000',
                    'accessibility'  => 'busy',
                    'importance'     => 'high',
                    'private_event'  => 'N',
                    'rrule'          => [
                        'FREQ'     => 'WEEKLY',
                        'COUNT'    => 10,
                        'INTERVAL' => 1,
                        'BYDAY'    => ['MO', 'WE', 'FR']
                    ],
                    'is_meeting'     => 'Y',
                    'location'       => 'Conference Room',
                    'remind'         => [
                        ['type' => 'min', 'count' => 30]
                    ],
                    'attendees'      => [29, 93],
                    'meeting'        => [
                        'notify'       => true,
                        'reinvite'     => false,
                        'allow_invite' => true,
                        'hide_guests'  => false
                    ]
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Event added successfully: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding event: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```javascript
    BX24.callMethod(
        'calendar.event.add',
        {
            type: 'company_calendar', // Calendar type: company calendar
            ownerId: 0,
            from: '2025-01-31T18:00:00', // Start date and time of the event
            to: '2025-01-31T20:00:00', // End date and time of the event
            section: 1, // Calendar identifier
            name: 'Important Meeting', // Event name
            skip_time: 'N', // Use date and time (N)
            timezone_from: 'Europe/Berlin', // Timezone of the event start
            timezone_to: 'Europe/Berlin', // Timezone of the event end
            description: 'Event description', // Event description
            color: '#FF0000', // Background color of the event (red)
            text_color: '#000000', // Text color of the event (black)
            accessibility: 'busy', // Availability during the event: busy
            importance: 'high', // Event importance: high
            private_event: 'N', // Event is not private
            rrule: { // Event recurrence parameters
                FREQ: 'WEEKLY', // Recurrence frequency: weekly
                COUNT: 10, // Number of recurrences
                INTERVAL: 1, // Interval between recurrences
                BYDAY: ['MO', 'WE', 'FR'] // Days of the week: Monday, Wednesday, Friday
            },
            is_meeting: 'Y', // Indicator of a meeting with participants
            location: 'Conference Room', // Venue
            remind: [ // Event reminders
                { type: 'min', count: 30 } // Reminder 30 minutes before the event
            ],
            attendees: [29, 93], // List of identifiers of event participants
            meeting: { // Meeting parameters
                notify: true, // Notification of confirmation or refusal by participants
                reinvite: false, // Do not request re-confirmation of participation
                allow_invite: true, // Allow participants to invite others
                hide_guests: false // Do not hide the list of participants
            }
        },
        function(result) {
            if(result.error()) {
                console.error(result.error()); // Error handling
            } else {
                console.log('Event added successfully', result.data()); // Successful event addition
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'calendar.event.add',
        [
            'type' => 'company_calendar', // Calendar type: company calendar
            'ownerId' => 0,
            'from' => '2025-01-31T18:00:00', // Start date and time of the event
            'to' => '2025-01-31T20:00:00', // End date and time of the event
            'section' => 1, // Calendar identifier (replace with actual)
            'name' => 'Important Meeting', // Event name
            'skip_time' => 'N', // Use date and time (N)
            'timezone_from' => 'Europe/Berlin', // Timezone of the event start
            'timezone_to' => 'Europe/Berlin', // Timezone of the event end
            'description' => 'Event description', // Event description
            'color' => '#FF0000', // Background color of the event (red)
            'text_color' => '#000000', // Text color of the event (black)
            'accessibility' => 'busy', // Availability during the event: busy
            'importance' => 'high', // Event importance: high
            'private_event' => 'N', // Event is not private
            'rrule' => [ // Event recurrence parameters
                'FREQ' => 'WEEKLY', // Recurrence frequency: weekly
                'COUNT' => 10, // Number of recurrences
                'INTERVAL' => 1, // Interval between recurrences
                'BYDAY' => ['MO', 'WE', 'FR'] // Days of the week: Monday, Wednesday, Friday
            ],
            'is_meeting' => 'Y', // Indicator of a meeting with participants
            'location' => 'Conference Room', // Venue
            'remind' => [ // Event reminders
                ['type' => 'min', 'count' => 30] // Reminder 30 minutes before the event
            ],
            'attendees' => [29, 93], // List of identifiers of event participants
            'meeting' => [ // Meeting parameters
                'notify' => true, // Notification of confirmation or refusal by participants
                'reinvite' => false, // Do not request re-confirmation of participation
                'allow_invite' => true, // Allow participants to invite others
                'hide_guests' => false // Do not hide the list of participants
            ]
        ]
    );

    if (isset($result['error'])) {
        echo 'Error: ' . $result['error_description']; // Error handling
    } else {
        echo 'Event added successfully: ';
        print_r($result['result']); // Successful event addition
    }
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "calendar.event.add", b24.Params{
    	"type":          "company_calendar",
    	"ownerId":       0,
    	"from":          "2025-01-31T18:00:00",
    	"to":            "2025-01-31T20:00:00",
    	"section":       1,
    	"name":          "Important Meeting",
    	"skip_time":     "N",
    	"timezone_from": "Europe/Berlin",
    	"timezone_to":   "Europe/Berlin",
    	"description":   "Event description",
    	"color":         "#FF0000",
    	"text_color":    "#000000",
    	"accessibility": "busy",
    	"importance":    "high",
    	"private_event": "N",
    	"rrule": b24.Params{
    		"FREQ":     "WEEKLY",
    		"COUNT":    10,
    		"INTERVAL": 1,
    		"BYDAY":    []string{"MO", "WE", "FR"},
    	},
    	"is_meeting": "Y",
    	"location":   "Conference Room",
    	"remind": []b24.Params{
    		{
    			"type":  "min",
    			"count": 30,
    		},
    	},
    	"attendees": []int{29, 93},
    	"meeting": b24.Params{
    		"notify":       true,
    		"reinvite":     false,
    		"allow_invite": true,
    		"hide_guests":  false,
    	},
    })
    if err != nil {
    	return fmt.Errorf("calendar.event.add: %w", err)
    }

    var newID b24.ID
    if err := json.Unmarshal(res.Result, &newID); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("id:", newID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "type": "company_calendar",
        "ownerId": 0,
        "from": "2025-01-31T18:00:00",
        "to": "2025-01-31T20:00:00",
        "section": 1,
        "name": "Important Meeting",
        "skip_time": "N",
        "timezone_from": "Europe/Berlin",
        "timezone_to": "Europe/Berlin",
        "description": "Event description",
        "color": "#FF0000",
        "text_color": "#000000",
        "accessibility": "busy",
        "importance": "high",
        "private_event": "N",
        "rrule": {
            "FREQ": "WEEKLY",
            "COUNT": 10,
            "INTERVAL": 1,
            "BYDAY": ["MO", "WE", "FR"]
        },
        "is_meeting": "Y",
        "location": "Conference Room",
        "remind": [{"type": "min", "count": 30}],
        "attendees": [29, 93],
        "meeting": {
            "notify": true,
            "reinvite": false,
            "allow_invite": true,
            "hide_guests": false
        }
    });
    let result: Value = client.call_json("calendar.event.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": 1246,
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
[`integer`](../../data-types.md) | Identifier of the created event ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "",
    "error_description": "The mandatory parameter \"name\" is not specified for the method \"calendar.event.add\""
}
```

Meeting room occupancy errors are returned with HTTP status **200**:

```json
{
    "error": "CALENDAR_LOCATION_OCCUPANCY_CONFLICT",
    "error_description": "The meeting room is occupied at the specified time",
    "additional": {
        "occupancy": {
            "dates": [],
            "truncated": false
        }
    }
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | The mandatory parameter "type" is not specified for the method "calendar.event.add" | The required parameter `type` is not passed ||
|| `400` | Empty value | The mandatory parameter "ownerId" is not specified for the method "calendar.event.add" | The required parameter `ownerId` is not passed ||
|| `400` | Empty value | The mandatory parameter "name" is not specified for the method "calendar.event.add" | The required parameter `name` is not passed ||
|| `400` | Empty value | The mandatory parameter "from" is not specified for the method "calendar.event.add" | The required parameter `from` or `from_ts` is not passed ||
|| `400` | Empty value | The mandatory parameter "to" is not specified for the method "calendar.event.add" | The required parameter `to` or `to_ts` is not passed ||
|| `400` | Empty value | Invalid parameter value for "name" | Incorrect data format in the `name` field ||
|| `400` | Empty value | Invalid parameter value for "description" | Incorrect data format in the `description` field ||
|| `400` | Empty value | Invalid parameter value for "host" | `host` is passed without `is_meeting = Y`, or it specifies a user who does not exist, is inactive, or is not an employee ||
|| `400` | Empty value | Access denied | Creation of events in the specified calendar is prohibited ||
|| `400` | Empty value | You have specified an invalid calendar section ID or the current user does not have access to it | An identifier of an inaccessible or non-existent calendar is passed ||
|| `400` | Empty value | Event to CRM association list must be an array | Incorrect data format in the `crm_fields` field ||
|| `400` | Empty value | Error while creating event | Another error ||
|| `400` | Empty value | Invalid parameter value for "doCheckOccupancy" | A value other than `Y` or `N` is passed in `doCheckOccupancy` ||
|| `200` | `CALENDAR_LOCATION_OCCUPANCY_CONFLICT` | The meeting room is occupied at the specified time | The meeting room from `location` is occupied at the specified time or does not exist. The response contains the `additional.occupancy` object with the fields `dates` — an array of occupancy dates in the `YYYY-MM-DDThh:mm:ssZ` format, and `truncated` — a flag indicating that the list of dates is incomplete. Dates are returned only if the user has access to view them; otherwise, the array is empty ||
|| `200` | `CALENDAR_LOCATION_OCCUPANCY_INVALID_INTERVAL` | ROOM OCCUPANCY INTERVAL IS INVALID | The availability of the meeting room from `location` cannot be checked against the event dates. The error occurs if an event with a meeting room starts on or before January 1, 1970. To save the event without the check, pass `doCheckOccupancy` with the value `N` ||
|| `200` | `CALENDAR_LOCATION_OCCUPANCY_LOCKED` | The meeting room is currently selected for another event. Try again later or select another one | Another event is booking the meeting room at this moment. Repeat the request later ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./calendar-event-update.md)
- [{#T}](./calendar-event-get-by-id.md)
- [{#T}](./calendar-event-get.md)
- [{#T}](./calendar-event-delete.md)
