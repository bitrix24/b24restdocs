# Slots: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Slots are time intervals during which a resource can be reserved.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Add a resource to Booking section](https://helpdesk.bitrix24.com/open/23848816/)

## How to Start

1. Retrieve the resource `id` using [booking.v1.resource.list](../booking-v1-resource-list.md)
2. Set the resource slots using [booking.v1.resource.slots.set](./booking-v1-resource-slots-set.md)
3. Check the slot settings using [booking.v1.resource.slots.list](./booking-v1-resource-slots-list.md)
4. Set a schedule for specific dates using [booking.v1.resource.dateslots.set](./booking-v1-resource-dateslots-set.md) if the resource works different hours or is closed on certain days

## Relationship with Other Objects

**Resource.** To specify time intervals for booking, provide the `id` of the resource in the `resourceId` parameter of the [booking.v1.resource.slots.set](./booking-v1-resource-slots-set.md) method. Slots are retained within the resource itself, so changing them triggers the [onBookingResourceUpdate](../events/on-booking-resource-update.md) event.

**Booking.** Slots define the available time in the Bitrix24 interface and in the CRM booking form. The [booking.v1.booking.add](../../booking/booking-v1-booking-add.md) method does not validate the time against slots — a booking can be created outside a slot.

## Features of Slots

A slot has four mandatory settings: the availability period `from` and `to`, the time zone `timezone`, and the days of the week `weekDays`. The `from` and `to` fields accept and return values in minutes, counted in the specified time zone. The booking duration is set by the `slotSize` resource field, which is changed by the [booking.v1.resource.update](../booking-v1-resource-update.md) method.

Count the time from the start of the day, 0:00. To convert hours to minutes, use the formula `hours × 60 = minutes`. For example, 14:00 = 14 × 60 = 840 minutes.

- `from: 540` — time available for booking from 9:00

- `to: 1080` — time available for booking until 18:00

Slots repeat weekly on the days of the week listed in the `weekDays` field — this is the weekly template of the resource. A new resource gets a template based on the company schedule.

The [booking.v1.resource.slots.set](./booking-v1-resource-slots-set.md) method replaces the entire template rather than adding a new slot to the existing ones. A resource cannot be left without a template: an empty `slots` array and the [booking.v1.resource.slots.unset](./booking-v1-resource-slots-unset.md) method return error `1060`.

A resource can have one or several intervals per day: morning and evening, for example. Configure each interval separately so that the client can choose only an available time slot.

## Schedule for Specific Dates

If a resource works differently on a particular day — a shortened day, a day off, a holiday — set a schedule for that date using the [booking.v1.resource.dateslots.set](./booking-v1-resource-dateslots-set.md) method. The schedule for a date replaces the weekly template. An empty slots array closes the day. You can retrieve such dates using the [booking.v1.resource.dateslots.list](./booking-v1-resource-dateslots-list.md) method and return a date to the weekly template using the [booking.v1.resource.dateslots.unset](./booking-v1-resource-dateslots-unset.md) method.

Available time that takes into account the template, the date-specific schedule, and bookings is returned by the [booking.v1.availability.slots](../../booking-v1-availability-slots.md) method.

## Overview of Methods {#all-methods}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

#|
|| **Method** | **Description** ||
|| [booking.v1.resource.slots.set](./booking-v1-resource-slots-set.md) | Sets slots for the resource ||
|| [booking.v1.resource.slots.list](./booking-v1-resource-slots-list.md) | Retrieves slot settings for the resource ||
|| [booking.v1.resource.slots.unset](./booking-v1-resource-slots-unset.md) | Does not remove slots: returns error `1060` for an existing resource ||
|| [booking.v1.resource.dateslots.set](./booking-v1-resource-dateslots-set.md) | Sets the date-specific schedule of the resource ||
|| [booking.v1.resource.dateslots.list](./booking-v1-resource-dateslots-list.md) | Retrieves the date-specific schedule of the resource ||
|| [booking.v1.resource.dateslots.unset](./booking-v1-resource-dateslots-unset.md) | Removes the date-specific schedule of the resource ||
|#
