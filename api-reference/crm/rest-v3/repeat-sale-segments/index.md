# Repeat Sales Segments in REST 3.0: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note info "" %}

These methods belong to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

AI-assisted repeat sales create deals with clients who are ready to buy again. A segment is a script by which such deals are created, for example, "Monthly customer" or "Holiday shopping". The methods in this group return the list of segments: ID and name.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [AI-Assisted Repeat Sales in CRM](https://helpdesk.bitrix24.com/open/25766347/)

## Getting Started

1. Retrieve segments with the [crm.repeatsale.segment.list](./crm-repeat-sale-segment-list-rest-v3.md) method
2. Find deals of the segment you need with the [crm.deal.list](../items/crm-entity-list-rest-v3.md) method using a filter by the `repeatSaleSegmentId` field, for example, `["repeatSaleSegmentId", "in", [5, 9]]`

## Relationship with Other Objects

**Deals.** The IDs of the segments that created a deal are stored in the deal field `repeatSaleSegmentId`. The field is read-only and available in the `crm.deal.list` method, and in `crm.deal.aggregate` only in the filter. For details, see the [deal fields](../items/fields-deal.md) page.

## Limitations

- If repeat sales are not available in Bitrix24 or the user has no permission to read scripts, the `crm.repeatsale.segment.list` method returns an empty list rather than an error
- Segments cannot be created, updated, or deleted through REST

## Overview of Methods {#all-methods}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the methods: any user. Segments are returned if repeat sales are available to the user and the user has permission to read scripts

#|
|| **Method** | **Description** ||
|| [crm.repeatsale.segment.list](./crm-repeat-sale-segment-list-rest-v3.md) | Returns the list of repeat sales segments ||
|| [crm.repeatsale.segment.field.list](./crm-repeat-sale-segment-field-list-rest-v3.md) | Returns the list of segment fields ||
|| [crm.repeatsale.segment.field.get](./crm-repeat-sale-segment-field-get-rest-v3.md) | Returns a segment field description by name ||
|#
