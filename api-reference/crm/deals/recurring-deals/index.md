# Recurring Deals: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

A recurring deal is created automatically from a template with a defined period and number of repetitions. The template retains the field values of future deals, and the repetition settings define how often and until when new deals are created in the selected Sales Funnel.

You can also manage recurring deal templates with the REST 3.0 methods [crm.&lt;type&gt;.recurring.*](../../rest-v3/recurring/index.md). For deals, the method names are the same, for example `crm.deal.recurring.add`, but the call address differs: `/rest/` for the methods in this section and `/rest/api/` for REST 3.0. In REST 3.0, fields are written in camelCase, for example `nextExecutionDate` and `createdCount` instead of `NEXT_EXECUTION` and `COUNTER_REPEAT`, the schedule is set with the `schedule` object, and the same methods work with invoices and SPAs. For new CRM integrations, the documentation recommends [REST 3.0](../../../rest-v3.md).

{% note warning "" %}

Recurring deals are not available on every Bitrix24 plan. If the tool is unavailable, the methods [crm.deal.recurring.get](./crm-deal-recurring-get.md), [crm.deal.recurring.update](./crm-deal-recurring-update.md), [crm.deal.recurring.delete](./crm-deal-recurring-delete.md), and [crm.deal.recurring.expose](./crm-deal-recurring-expose.md) return the error `Recurring is not allowed`. The methods [crm.deal.recurring.add](./crm-deal-recurring-add.md), [crm.deal.recurring.list](./crm-deal-recurring-list.md), and [crm.deal.recurring.fields](./crm-deal-recurring-fields.md) do not check whether the tool is available and do not return this error.

{% endnote %}

> Quick navigation: [all methods and events](#all-methods)
>
> User documentation: [Recurring deals](https://helpdesk.bitrix24.com/open/17240254/)

## Identifiers of a Recurring Deal Template {#identifiers}

A template consists of two objects: the template deal, which retains the field values, and the record with the repetition settings. They have different identifiers and are not interchangeable in the methods.

#|
|| **Identifier** | **What It Denotes** | **Where It Is Used** ||
|| `ID` | Identifier of the repetition settings | The `id` parameter of the methods [crm.deal.recurring.get](./crm-deal-recurring-get.md), [crm.deal.recurring.update](./crm-deal-recurring-update.md), [crm.deal.recurring.delete](./crm-deal-recurring-delete.md), and [crm.deal.recurring.expose](./crm-deal-recurring-expose.md) ||
|| `DEAL_ID` | Identifier of the template deal from which the field values are copied | The `id` parameter of the deal methods — [crm.deal.get](../crm-deal-get.md), [crm.deal.update](../crm-deal-update.md) ||
|| `BASED_ID` | Identifier of the source deal the template was made from | The `id` parameter of the method [crm.deal.get](../crm-deal-get.md) ||
|#

An example of how the identifiers relate. An application takes deal 7571 "Subscription Service" and calls [crm.deal.recurring.add](./crm-deal-recurring-add.md) with `DEAL_ID = 7571`. Bitrix24 copies it into a new deal 7575 with the flag `IS_RECURRING = Y` and returns `15`, the identifier of the settings. The [crm.deal.recurring.get](./crm-deal-recurring-get.md) response with `id = 15` contains `ID = 15`, `DEAL_ID = 7575`, and `BASED_ID = 7571`. Then:

- to change the schedule, pass `15` in the `id` parameter of the method [crm.deal.recurring.update](./crm-deal-recurring-update.md)
- to change the amount, the responsible person, or the products of future deals, pass `7575` to the method [crm.deal.update](../crm-deal-update.md)
- deal 7571 remains a regular deal: its changes do not affect future deals
- every deal created from the template gets a new identifier, for example 7589, and is not linked to `DEAL_ID` or `BASED_ID`
- calling `crm.deal.recurring.add` again with the same deal 7571 creates another copy and another template

If you pass a deal that is already marked as a template, `IS_RECURRING = Y`, in `DEAL_ID`, no copy is created: the settings are linked to it directly, and `BASED_ID` is `null`. The specifics of such a call are described on the page of the method [crm.deal.recurring.add](./crm-deal-recurring-add.md#fields).

All three identifiers are returned by the method [crm.deal.recurring.list](./crm-deal-recurring-list.md): a response example with the fields `ID`, `DEAL_ID`, `BASED_ID`, and `PARAMS` is given on the method page.

## Getting Started

1. Create a deal using the method [crm.deal.add](../crm-deal-add.md) or take an existing one — its fields become the basis of the template
2. Find out the identifier of the funnel in which the deals are to be created using the method [crm.category.list](../../universal/category/crm-category-list.md) with the parameter `entityTypeId = 2`
3. Create the template using the method [crm.deal.recurring.add](./crm-deal-recurring-add.md): pass `DEAL_ID`, the funnel in `CATEGORY_ID`, the date from which the schedule is calculated in `START_DATE`, and the frequency in `PARAMS`
4. Limit the number of repetitions with the fields `IS_LIMIT`, `LIMIT_REPEAT`, and `LIMIT_DATE` if the deals are not meant to be created indefinitely
5. Check the result using the method [crm.deal.recurring.get](./crm-deal-recurring-get.md) — it returns the date of the next run `NEXT_EXECUTION` and the counter of created deals `COUNTER_REPEAT`
6. Create a deal from the template outside the schedule using the method [crm.deal.recurring.expose](./crm-deal-recurring-expose.md)
7. Subscribe to the [recurring deal events](./events/index.md) to receive notifications in your application
8. When the template is no longer needed, delete the template deal `DEAL_ID` using the method [crm.deal.delete](../crm-deal-delete.md): the repetition settings are deleted along with it. In the current implementation, the method [crm.deal.recurring.delete](./crm-deal-recurring-delete.md) always returns an error

The frequency in `PARAMS` is set in one of two modes: `MODE = multiple` creates deals regularly at an interval, and `MODE = single` creates one deal a set period before the `START_DATE` date. The `PARAMS` fields are described on the page of the method [crm.deal.recurring.add](./crm-deal-recurring-add.md#params-fields).

## Connection of Recurring Deals with Other CRM Objects

**Deals.** The field values of future deals are retained by the template deal `DEAL_ID`. How to work with it is shown in the section [on identifiers](#identifiers). Every deal created from a template is a regular deal, so it triggers the event [onCrmDealAdd](../events/on-crm-deal-add.md) along with the event [onCrmDealRecurringExpose](./events/on-crm-deal-recurring-expose.md).

**Funnels.** Sales funnels are managed by the group of methods [crm.category.*](../../universal/category/index.md) with `entityTypeId = 2`. To have deals created from the template in the required funnel, pass its identifier in the `CATEGORY_ID` field. You can retrieve the list of funnels using the method [crm.category.list](../../universal/category/crm-category-list.md).

**Products.** The product items of the template deal are copied into every new deal. You can change them with the group of methods [crm.item.productrow.*](../../universal/product-rows/index.md): pass `ownerType = D` and `DEAL_ID` in the `ownerId` parameter.

**Clients.** The company and contacts of the template deal are also carried over to new deals. The company is changed through the `COMPANY_ID` field of the template deal, and the contacts by the group of methods [crm.deal.contact.*](../contacts/index.md) with the `DEAL_ID` identifier.

## Overview of Methods and Events {#all-methods}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: depending on the method. `add` — a user with the "modify" permission for the source deal and the "add" permission for deals, `update` — a user with the "read" and "modify" permissions for the template deal, `get` — a user with the "read" permission for the template deal, `list` — a user with the "read" permission for deals, `delete` — a user with the "delete" permission for the template deal, `expose` — a user with the "read" permission for the template deal and the "add" permission for deals in the template's funnel, `fields` — any user with access to CRM

{% list tabs %}

- Methods

    #|
    || **Method** | **Description** ||
    || [crm.deal.recurring.add](./crm-deal-recurring-add.md) | Creates a recurring deal template ||
    || [crm.deal.recurring.update](./crm-deal-recurring-update.md) | Modifies the settings of the recurring deal template ||
    || [crm.deal.recurring.get](./crm-deal-recurring-get.md) | Returns the settings of the recurring deal template by its identifier ||
    || [crm.deal.recurring.list](./crm-deal-recurring-list.md) | Returns a list of recurring deal template settings ||
    || [crm.deal.recurring.delete](./crm-deal-recurring-delete.md) | Deletes the repetition settings; in the current implementation, always returns an error ||
    || [crm.deal.recurring.expose](./crm-deal-recurring-expose.md) | Creates a deal from the template outside the schedule ||
    || [crm.deal.recurring.fields](./crm-deal-recurring-fields.md) | Returns the description of the recurring deal template fields ||
    |#

- Events

    #|
    || **Event** | **Triggered** ||
    || [onCrmDealRecurringAdd](./events/on-crm-deal-recurring-add.md) | When a recurring deal template is created ||
    || [onCrmDealRecurringUpdate](./events/on-crm-deal-recurring-update.md) | When the repetition settings are modified, after a deal is created from the template, and when a scheduled deal could not be created ||
    || [onCrmDealRecurringDelete](./events/on-crm-deal-recurring-delete.md) | When the repetition settings are deleted along with the template deal ||
    || [onCrmDealRecurringExpose](./events/on-crm-deal-recurring-expose.md) | When a deal is created from the template ||
    |#

{% endlist %}
