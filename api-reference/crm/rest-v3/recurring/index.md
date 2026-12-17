# Recurring Items in REST 3.0: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note info "" %}

These methods belong to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

Recurring items are deals, invoices, and SPA items that Bitrix24 creates automatically on a schedule from a template. For example, a monthly service template creates a new deal on the first day of every month. The methods in this group create, update, return, and delete recurring item templates, and also create an item from a template immediately.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Recurring Deals](https://helpdesk.bitrix24.com/open/17240254/)

## Object Types and Method Names

The object type is part of the method name: `crm.deal.recurring.add` creates a deal template, and `crm.smartinvoice.recurring.add` creates an invoice template.

#|
|| **Object Type** | **Method Name Segment** ||
|| Deal | `deal` ||
|| Invoice | `smartinvoice` ||
|| SPA | `smartprocess<entityTypeId>`, for example `smartprocess185` ||
|#

The methods exist only for SPAs with recurring items enabled, that is, with the `isRecurringEnabled: true` setting in the [crm.smartprocess.get](../smart-process-types/crm-smart-process-get-rest-v3.md) method. Leads, contacts, companies, and estimates have no such methods. The method name is written in lowercase: `crm.smartinvoice.recurring.add`, rather than `crm.smartInvoice.recurring.add`.

## How a Template Is Structured

A template is a CRM item with its own fields, for example, a title, an amount, and a client, and three settings:

- `schedule` — the schedule: repeat at an interval or create an item once by a date
- `onCreate` — what to set for a new item: the pipeline, the start date and the close date, and for an invoice, sending an email to the client
- `isActive` — whether the schedule is active. A template is created active; you can pause it with the [crm.&lt;type&gt;.recurring.update](./crm-entity-recurring-update-rest-v3.md) method

Bitrix24 automatically creates items on the schedule of an active template. The `nextExecutionDate` field shows the next creation date, and the `createdCount` field shows the number of created items. Template fields and settings are described on the [crm.&lt;type&gt;.recurring.get](./crm-entity-recurring-get-rest-v3.md#template-fields) method page.

## How to Get Started

1. Create a template with the [crm.&lt;type&gt;.recurring.add](./crm-entity-recurring-add-rest-v3.md) method: pass the item fields and the `schedule`
2. Check the next creation date `nextExecutionDate` with the [crm.&lt;type&gt;.recurring.get](./crm-entity-recurring-get-rest-v3.md) method
3. To create an item from the template immediately, without waiting for the schedule, call the [crm.&lt;type&gt;.recurring.expose](./crm-entity-recurring-expose-rest-v3.md) method
4. To pause the template, pass `isActive: false` to the [crm.&lt;type&gt;.recurring.update](./crm-entity-recurring-update-rest-v3.md) method

## Relationship with Other Objects

**CRM items.** An item created from a template is a regular deal, invoice, or SPA item. It is returned by the [crm.&lt;type&gt;.get](../items/crm-entity-get-rest-v3.md) and [crm.&lt;type&gt;.list](../items/crm-entity-list-rest-v3.md) methods. Created items remain after the template is deleted.

**Pipelines.** The pipeline of new items is set by `onCreate.categoryId`. Pipeline IDs are returned by the [crm.&lt;type&gt;.category.list](../categories/crm-entity-category-list-rest-v3.md) method.

**Invoice emails.** An invoice template can send the client an email with each new invoice: the `onCreate.email` setting is described on the [crm.&lt;type&gt;.recurring.get](./crm-entity-recurring-get-rest-v3.md#email) method page.

## Methods of the Previous Version

At the `/rest/` address, recurring deals are handled by the [crm.deal.recurring.*](../../deals/recurring-deals/index.md) methods. The method names are the same; only the call address differs: `/rest/` for the previous version and `/rest/api/` for REST 3.0. In the previous version, fields are written in uppercase, for example, `NEXT_EXECUTION` and `COUNTER_REPEAT`, and the methods work only with deals. In REST 3.0, the object type is part of the method name, fields are written in camelCase, for example, `nextExecutionDate` and `createdCount`, and the schedule is set by the `schedule` object.

## Overview of Methods {#all-methods}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permissions for items of this CRM object type

#|
|| **Method** | **Description** ||
|| [crm.&lt;type&gt;.recurring.add](./crm-entity-recurring-add-rest-v3.md) | Creates a recurring item template ||
|| [crm.&lt;type&gt;.recurring.update](./crm-entity-recurring-update-rest-v3.md) | Updates a template, pauses and resumes the schedule ||
|| [crm.&lt;type&gt;.recurring.get](./crm-entity-recurring-get-rest-v3.md) | Returns a template by ID ||
|| [crm.&lt;type&gt;.recurring.list](./crm-entity-recurring-list-rest-v3.md) | Returns a list of templates with filtering, sorting, and pagination ||
|| [crm.&lt;type&gt;.recurring.expose](./crm-entity-recurring-expose-rest-v3.md) | Immediately creates an item from a template ||
|| [crm.&lt;type&gt;.recurring.delete](./crm-entity-recurring-delete-rest-v3.md) | Deletes a template ||
|| `crm.<type>.recurring.field.list` | Returns the description of template fields ||
|| `crm.<type>.recurring.field.get` | Returns the description of a template field by name ||
|#

The `field.list` and `field.get` methods work like other REST 3.0 field methods: the description of each field contains the `filterable`, `sortable`, and `editable` flags. The `field.get` method accepts the field name in the `name` parameter, for example, `{"name":"schedule"}`.
