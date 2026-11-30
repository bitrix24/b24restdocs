# Calendar Events: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Calendar events are scheduled activities or meetings. They contain information about the date, time, location, and participants of the event. Events help users manage their schedules and remind them of upcoming activities and meetings.

> Quick navigation: [all methods and events](#all-methods)
>
> User documentation: [How to Create an Event in the Calendar](https://helpdesk.bitrix24.com/open/21307284/)

## Linking Calendar Events with Other Objects

**User.** An event is linked to a user by the calendar owner's ID `ownerId` for the `user` calendar type. If the event is a meeting with participants `is_meeting = 'Y'`, it is additionally linked to the event organizer `host` and the participants `attendees`. You can obtain the user ID using the [user.get](../../user/user-get.md) method.

**Group.** An event is linked to a group by the calendar owner's ID `ownerId` for the `group` calendar type. The ID can be obtained using the [create new group](../../sonet-group/sonet-group-create.md) method or the [get list of groups](../../sonet-group/socialnetwork-api-workgroup-list.md) method.

**CRM Objects.** You can link CRM objects to an event: companies, contacts, leads, and deals. To link objects, list their IDs with [prefixes](../../crm/data-types.md#object_type) in the `crm_fields` parameter. For example, `C_3` for a contact with `id = 3`. You can obtain the ID using the [create new CRM item](../../crm/universal/crm-item-add.md) method or the [get list of items](../../crm/universal/crm-item-list.md) method.

## List of Events

You can obtain a list of calendar events using two methods:

- [calendar.event.get](./calendar-event-get.md) — returns a list of any events, past and future, for the specified period
- [calendar.event.get.nearest](./calendar-event-get-nearest.md) — returns a list of only future events for the specified number of days

## User Participation in an Event

The user decides whether to participate in the event or not. The decision is recorded in the participation status and can have the following values:

- `Y` — accepted
- `N` — declined
- `Q` — invited but not yet responded

You can find out the current user's participation status in the event using the [calendar.meeting.status.get](./calendar-meeting-status-get.md) method. To set the status, use the [calendar.meeting.status.set](./calendar-meeting-status-set.md) method.

The [calendar.accessibility.get](./calendar-accessibility-get.md) method retrieves the availability of users from the list.

## Limitations and Specifics

- for the company calendar, pass `type` = `company_calendar` and `ownerId` = `0`
- to synchronize a calendar with an external system, pass the `modified_since` parameter to [calendar.event.get](./calendar-event-get.md#modified-since). The method returns only modified events, including deleted ones
- dates in the `DATE_FROM`, `DATE_TO`, `DATE_CREATE`, and `TIMESTAMP_X` fields are returned in the format from the account settings, for example `11/20/2026 10:00:00 am`. For machine processing, use the `DATE_CREATE_ISO` and `TIMESTAMP_X_ISO` fields in ISO 8601 format
- to book a meeting room, pass the string `calendar_<meeting room ID>` in `location` of the [calendar.event.add](./calendar-event-add.md) and [calendar.event.update](./calendar-event-update.md) methods. If the meeting room is occupied, the method returns the `CALENDAR_LOCATION_OCCUPANCY_CONFLICT` error with HTTP status 200
- the `DATE_FROM_TS_UTC` and `DATE_TO_TS_UTC` fields are shifted by the server time zone offset. The exact event time is defined by the `DATE_FROM` and `TZ_FROM`, `DATE_TO` and `TZ_TO` fields
- the [calendar.meeting.status.set](./calendar-meeting-status-set.md) method returns `true` even if the status has not changed. Check the result with the [calendar.meeting.status.get](./calendar-meeting-status-get.md) method

## Overview of Methods and Events {#all-methods}

> Scope: [`calendar`](../../scopes/permissions.md)
>
> Who can execute the method: any user

{% list tabs %}

- Methods

    #|
    || **Method** | **Description** ||
    || [calendar.event.add](./calendar-event-add.md) | Adds an event ||
    || [calendar.event.update](./calendar-event-update.md) | Updates an event ||
    || [calendar.event.getbyid](./calendar-event-get-by-id.md) | Retrieves an event by `id` ||
    || [calendar.event.get](./calendar-event-get.md) | Retrieves a list of calendar events ||
    || [calendar.event.get.nearest](./calendar-event-get-nearest.md) | Retrieves a list of future events ||
    || [calendar.event.delete](./calendar-event-delete.md) | Deletes an event ||
    || [calendar.meeting.status.get](./calendar-meeting-status-get.md) | Retrieves the current user's participation status in the event ||
    || [calendar.meeting.status.set](./calendar-meeting-status-set.md) | Sets the participation status in the event for the current user ||
    || [calendar.accessibility.get](./calendar-accessibility-get.md) | Retrieves the availability of users from the list ||
    |#

- Events

    #|
    || **Event** | **Triggered** ||
    || [OnCalendarEntryAdd](./events/on-calendar-entry-add.md) | When an event is added ||
    || [OnCalendarEntryUpdate](./events/on-calendar-entry-update.md) | When an event is updated ||
    || [OnCalendarEntryDelete](./events/on-calendar-entry-delete.md) | When an event is deleted ||
    |#

{% endlist %}
