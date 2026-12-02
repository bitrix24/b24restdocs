# Check-in: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Check-in is a Bitrix24 tool in which an employee checks in from the mobile app: where they are and what they are doing. During the workday, the employee's phone records route points and stays. The supervisor sees the check-ins and routes of their team.

The `stafftrack.checkin.*` methods only read check-in data: employee markers for a period and the daily distance. You cannot create or change a marker through the API.

The methods belong to [REST 3.0](../rest-v3.md) and work in an [application](../../settings/app-installation/index.md) and through an [inbound webhook](../../local-integrations/local-webhooks.md).

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Use Check-in to Start Your Work Day](https://helpdesk.bitrix24.com/open/25970495/)

## What Data the Methods Return

**Markers.** The [stafftrack.checkin.list](./stafftrack-checkin-list.md) method returns an employee's markers for a period. The marker type is in the `kind` field:

- `manual` — manual check-in: the employee checked in themselves and may have left a comment
- `stay` — stay: the phone recorded that the employee remained in one place; a stay has a start, an end, and a duration
- `merged` — a manual check-in the employee made during a stay

A marker has a start time in UTC and in the employee's time zone, coordinates, and an address.

**Distance.** The [stafftrack.checkin.distance.get](./stafftrack-checkin-distance-get.md) and [stafftrack.checkin.distance.list](./stafftrack-checkin-distance-list.md) methods calculate the distance in a straight line between adjacent points recorded by the phone and return it by day in kilometers. The distance is useful, for example, for fuel accounting of field employees.

## Period and Time Zone

All methods accept the period in the `dateFrom` and `dateTo` parameters — days in the `YYYY-MM-DD` format, for example, `2026-11-01` and `2026-11-30`. Days are determined in the employee's time zone, and the period cannot exceed 31 days. For a report over a longer period, split it into several requests.

## Getting Started

1. Decide whose data you need: a single employee's or that of all employees whose check-ins the user can see. You can retrieve the employee ID for the `userId` parameter with the [user.get](../user/user-get.md) method
2. Retrieve markers with the [stafftrack.checkin.list](./stafftrack-checkin-list.md) method. Request the next page with the `pageToken` parameter — the `nextPageToken` value from the previous response. The list has ended when `nextPageToken` is `null`
3. Retrieve the distance of a single employee with the [stafftrack.checkin.distance.get](./stafftrack-checkin-distance-get.md) method or of all accessible employees with the [stafftrack.checkin.distance.list](./stafftrack-checkin-distance-list.md) method. In `stafftrack.checkin.distance.list`, a page contains up to 10 employees; request the next page with `pagination.offset`
4. Take the final distance for a day when the day's `isClosed` is `true`: the phone can send points with a delay

## Who Sees Check-ins {#access}

The methods are called by a company employee. An extranet user receives an access error.

- Every employee sees their own check-ins
- A department head sees the check-ins of employees in their department and its subdepartments
- A deputy department head sees the check-ins of the department's employees if deputy access to check-ins is enabled in Bitrix24

Bitrix24 administrator permissions do not grant access to other employees' check-ins. Methods without the `userId` parameter return the data of all employees whose check-ins the user can see, as well as the user's own.

## Method Availability

The methods work if Check-in is enabled in Bitrix24 and is available in the Bitrix24 region. Check-in is available:

- in cloud Bitrix24 — on the Professional and Enterprise plans and in demo mode
- in the on-premise version — in the subscription edition

Check-in is not available in cloud Bitrix24 accounts in European zones.

If Check-in is unavailable, the call returns the `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION` or `STAFFTRACK_CHECK_IN_UNAVAILABLE` error.

In some Bitrix24 regions, check-in location data is retained for three months. After that, the markers remain, but their coordinates are removed: the response indicates this with the `geoRemoved` field of a marker and the `hasRemovedGeo` field of a distance day.

## Relation to Other Objects

Check-in data is linked to the employee and to the company structure.

**User.** The employee is passed in the `userId` parameter, and in the response their identifier is returned in the `userId` field. You can retrieve the identifier with the [user.get](../user/user-get.md) method.

**Company Structure.** The structure determines whose check-ins the user sees: a head and a deputy see the employees of their departments. You can retrieve departments and their heads with the [company structure](../departments/index.md) methods.

{% note tip "" %}

How employees check in and how a supervisor sees the team's routes is described in the article [Multiple Check-in](https://helpdesk.bitrix24.com/open/25970223/).

{% endnote %}

## Overview of Methods {#all-methods}

> Scope: [`stafftrack`](../scopes/permissions.md)
>
> Who can execute the methods: a company employee

#|
|| **Method** | **Description** ||
|| [stafftrack.checkin.list](./stafftrack-checkin-list.md) | Returns employees' check-in markers for a period ||
|| [stafftrack.checkin.distance.get](./stafftrack-checkin-distance-get.md) | Returns an employee's distance for each day of the period ||
|| [stafftrack.checkin.distance.list](./stafftrack-checkin-distance-list.md) | Returns the daily distance for all accessible employees ||
|| [stafftrack.checkin.field.list](./stafftrack-checkin-field-list.md) | Returns a list of check-in marker fields ||
|| [stafftrack.checkin.field.get](./stafftrack-checkin-field-get.md) | Returns the description of a check-in marker field ||
|| [stafftrack.checkin.distance.field.list](./stafftrack-checkin-distance-field-list.md) | Returns a list of employee distance fields ||
|| [stafftrack.checkin.distance.field.get](./stafftrack-checkin-distance-field-get.md) | Returns the description of an employee distance field ||
|#
