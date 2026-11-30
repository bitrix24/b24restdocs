# Calendar: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

The calendar helps users plan meetings, tasks, and events. Calendars can be managed using a group of methods [calendar.section.*](#base).

Calendar events are scheduled activities or meetings. A group of methods [calendar.event.*](./calendar-event/index.md) is used to create, modify, retrieve, or delete events.

> Quick navigation: [all methods and events](#all-methods)
>
> User documentation: [Bitrix24 Calendar](https://helpdesk.bitrix24.com/section/47483/)

## Connection with Other Objects

**User.** The calendar is linked to a user by the calendar owner's ID `ownerId` for the calendar type `user`. The user ID can be obtained using the method [user.get](../user/user-get.md).

**Group.** The calendar is linked to a group by the calendar owner's ID `ownerId` for the calendar type `group`. The ID can be obtained by [creating a new group](../sonet-group/sonet-group-create.md) or by [getting the list of groups](../sonet-group/socialnetwork-api-workgroup-list.md).

**Comments.** Comments on calendar events are stored as forum messages. You can delete a comment using the [forum.message.delete](../forum/message/forum-message-delete.md) method of the [Forum](../forum/index.md) section. A comment can be deleted by its author or an administrator.

{% note tip "User documentation" %}

- [How to create a group or project](https://helpdesk.bitrix24.com/open/22796428/)

{% endnote %}

## Calendar Settings

In the main calendar settings, the company's working hours, weekends, and holidays are specified. The settings can be retrieved using the method [calendar.settings.get](./calendar-settings-get.md).

In user settings, an employee can specify personal preferences, such as a time zone or week number display. User settings can be retrieved using the method [calendar.user.settings.get](./calendar-user-settings-get.md) and set using the method [calendar.user.settings.set](./calendar-user-settings-set.md).

{% note tip "User documentation" %}

- [Calendar Settings](https://helpdesk.bitrix24.com/open/13981546/)

{% endnote %}

## Resource Booking

In Bitrix24, resources are booked through a custom CRM field of type `resourcebooking`. Such a field can be created in the [lead](../crm/leads/userfield/index.md) and [deal](../crm/deals/user-defined-fields/index.md) forms.

Resource availability can be tracked in the CRM Calendar. Technically, a resource is a section of the calendar, and booking is a calendar event.

Resources are managed by the [calendar.resource.*](./resource/index.md) method group.

{% note tip "User documentation" %}

- [How to Use Resource Booking](https://helpdesk.bitrix24.com/open/15375256/)

{% endnote %}

## Widgets

An application can be embedded into the calendar. In the list of calendar view types, there is an embedding point `CALENDAR_GRIDVIEW`, where you can add your own item. The parameters of the embedding point are described on the [Calendar View CALENDAR_GRIDVIEW](../widgets/calendar.md) page.

{% note tip "Typical use-cases and scenarios" %}

- [{#T}](../widgets/index.md)
- [{#T}](./calendar-grid-view.md)

{% endnote %}

## Overview of Methods and Events {#all-methods}

> Scope: [`calendar`](../scopes/permissions.md)
>
> Who can execute the method: depends on the method

### Main {#base}

{% list tabs %}

- Methods

    #|
    || **Method** | **Description** ||
    || [calendar.section.add](./calendar-section-add.md) | Adds a new calendar ||
    || [calendar.section.update](./calendar-section-update.md) | Updates a calendar ||
    || [calendar.section.get](./calendar-section-get.md) | Retrieves a list of calendars ||
    || [calendar.section.delete](./calendar-section-delete.md) | Deletes a calendar ||
    || [calendar.settings.get](./calendar-settings-get.md) | Retrieves basic calendar settings ||
    || [calendar.user.settings.get](./calendar-user-settings-get.md) | Retrieves user calendar settings ||
    || [calendar.user.settings.set](./calendar-user-settings-set.md) | Sets user calendar settings ||
    |#

- Events

    #|
    || **Event** | **Triggered** ||
    || [OnCalendarSectionAdd](./events/on-calendar-section-add.md) | When adding a calendar section or resource ||
    || [OnCalendarSectionUpdate](./events/on-calendar-section-update.md) | When changing a calendar section or resource ||
    || [OnCalendarSectionDelete](./events/on-calendar-section-delete.md) | When deleting a calendar section or resource ||
    |#

{% endlist %}

### Calendar Events

{% list tabs %}

- Methods

    #|
    || **Method** | **Description** ||
    || [calendar.event.add](./calendar-event/calendar-event-add.md) | Adds an event ||
    || [calendar.event.update](./calendar-event/calendar-event-update.md) | Updates an event ||
    || [calendar.event.getbyid](./calendar-event/calendar-event-get-by-id.md) | Retrieves an event by `id` ||
    || [calendar.event.get](./calendar-event/calendar-event-get.md) | Retrieves a list of calendar events ||
    || [calendar.event.get.nearest](./calendar-event/calendar-event-get-nearest.md) | Retrieves a list of future events ||
    || [calendar.event.delete](./calendar-event/calendar-event-delete.md) | Deletes an event ||
    || [calendar.meeting.status.get](./calendar-event/calendar-meeting-status-get.md) | Retrieves the current user's participation status in an event ||
    || [calendar.meeting.status.set](./calendar-event/calendar-meeting-status-set.md) | Sets event participation status for the current user ||
    || [calendar.accessibility.get](./calendar-event/calendar-accessibility-get.md) | Retrieves the availability of users from a list ||
    |#

- Events

    #|
    || **Event** | **Triggered** ||
    || [OnCalendarEntryAdd](./calendar-event/events/on-calendar-entry-add.md) | When adding an event ||
    || [OnCalendarEntryUpdate](./calendar-event/events/on-calendar-entry-update.md) | When changing an event ||
    || [OnCalendarEntryDelete](./calendar-event/events/on-calendar-entry-delete.md) | When deleting an event ||
    |#

{% endlist %}

### Methods for Working with Resources

#|
|| **Method** | **Description** ||
|| [calendar.resource.add](./resource/calendar-resource-add.md) | Adds a resource ||
|| [calendar.resource.update](./resource/calendar-resource-update.md) | Changes the resource name ||
|| [calendar.resource.list](./resource/calendar-resource-list.md) | Retrieves a list of resources ||
|| [calendar.resource.delete](./resource/calendar-resource-delete.md) | Deletes a resource together with its bookings ||
|| [calendar.resource.booking.list](./resource/calendar-resource-booking-list.md) | Retrieves resource bookings by filter ||
|#
