# Reference Guides in CRM: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

In the detail forms of CRM entities, there are two types of list fields:

* Custom fields — these can be created, modified, and deleted using the methods crm.xx.userfield.*. For example, to create a custom list field in deals, use [crm.deal.userfield.add](../deals/user-defined-fields/crm-deal-userfield-add.md).

* System fields — these are pre-installed and cannot be created or deleted. In system list fields, only the values of the list can be modified. The list of values for system list fields is referred to as a reference guide in CRM.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Statuses and dropdowns in CRM](https://helpdesk.bitrix24.com/open/21656894/)

## Getting Started

1. Retrieve the list of reference guide types using the [crm.status.entity.types](./crm-status-entity-types.md) method — it returns `ENTITY_ID` codes, for example `DEAL_STAGE` or `SOURCE`
2. Review the current values of a reference guide using the [crm.status.entity.items](./crm-status-entity-items.md) method or the [crm.status.list](./crm-status-list.md) method with a filter by `ENTITY_ID`
3. Add a new value using the [crm.status.add](./crm-status-add.md) method: pass `ENTITY_ID`, a unique `STATUS_ID` code, and a `NAME` to it. The method returns the numeric `ID` of the new value
4. Change the name, color, sorting, or description of a value using the [crm.status.update](./crm-status-update.md) method, and delete an unnecessary one using the [crm.status.delete](./crm-status-delete.md) method
5. Use `STATUS_ID` in the methods of CRM objects, for example in [crm.deal.update](../deals/crm-deal-update.md)

## List of Reference Guides

A reference guide is identified by its `ENTITY_ID` code: pass it in the `ENTITY_ID` field of the [crm.status.add](./crm-status-add.md) method, in the filter of the [crm.status.list](./crm-status-list.md) method, and in the `entityId` parameter of the [crm.status.entity.items](./crm-status-entity-items.md) method. If you specify the code of another existing reference guide, the value is added to that reference guide. If no such reference guide exists, the [crm.status.add](./crm-status-add.md) method returns the error `Specified entity type is not supported.`

**Stages.** A reference guide with stages of working with clients, which are displayed in the CRM kanban. Each CRM object has its own code for the stages reference guide:
* [Deals](../deals/index.md) — `DEAL_STAGE` for the main deal pipeline and `DEAL_STAGE_xx` for an additional one, where xx is the ID of the pipeline.
* [Leads](../leads/index.md) — `STATUS`
* [Invoices](../universal/invoice.md) — `SMART_INVOICE_STAGE_xx`, where xx is the ID value of the invoice pipeline.
* [Quotes](../quote/index.md) — `QUOTE_STATUS`
* [Documents](https://helpdesk.bitrix24.com/open/19441484/) — `SMART_DOCUMENT_STAGE_xx`, where xx is the ID value of the document pipeline.
* [Smart Processes](../universal/index.md) — `DYNAMIC_xx_STAGE_xx`, where the first xx is the `entityTypeId` of the smart process, and the second xx is the ID of the pipeline.

To obtain the ID of a specific pipeline in Bitrix24, use the method [crm.status.entity.types](./crm-status-entity-types.md).

**Sources.** A reference guide with values for the system field Source — `SOURCE`.

**Contact and Company Types.** Reference guides with values for the system fields Contact Type — `CONTACT_TYPE` and Company Type — `COMPANY_TYPE`.

**Number of Employees.** A reference guide with values for the system field Number of Employees in the company detail form — `EMPLOYEES`.

**Client Industry.** A reference guide with values for the system field Industry in the company detail form — `INDUSTRY`.

**Deal Type.** A reference guide with values for the system field Deal Type in the deal detail form — `DEAL_TYPE`.

**Salutations.** A reference guide with values for the system field Salutation in the lead and contact detail forms — `HONORIFIC`.

**Call Statuses.** A reference guide with values for the Call Status in the call list detail form — `CALL_LIST`.

## How to Use Reference Guide Values

Each list value in the reference guides has:

* name `NAME` — displayed in the CRM object detail form
* status `STATUS_ID` — used in methods for creating and modifying entities
* identifier `ID` — used in the [crm.status.get](./crm-status-get.md), [crm.status.update](./crm-status-update.md), and [crm.status.delete](./crm-status-delete.md) methods instead of the `STATUS_ID` code

In responses of the [crm.status.get](./crm-status-get.md) and [crm.status.list](./crm-status-list.md) methods, numbers are returned as strings. `SEMANTICS` defines the stage group: `S` — success, `F` — failure, `null` — in progress. The `EXTRA` object is present only for lead, deal, and estimate stages. The [crm.status.fields](./crm-status-fields.md) method returns the description of all fields, and their values are explained on the [crm.status.list](./crm-status-list.md#result) page.

Using the method [crm.deal.update](../deals/crm-deal-update.md), you can change the values of the fields `Deal Stage` — `STAGE_ID` and `Source` — `SOURCE_ID`. Both fields are system list fields.

To display the name of the stage or source in the CRM detail form, it is important to pass the `STATUS_ID` of the value, not the `NAME`. For the stage "New Request," this might be `C1:NEW`, and for the source "call," it would be `CALL`.

Some reference guide values are system ones — their `SYSTEM` field contains `Y`. A system value cannot be created via REST: the [crm.status.add](./crm-status-add.md) method always saves a new element with `SYSTEM` = `N`. A system value can only be deleted with the `FORCED` flag in the [crm.status.delete](./crm-status-delete.md) method.

## Method Specifics

* The [crm.status.list](./crm-status-list.md) method returns all matching values in a single response and has no pagination. To retrieve a single reference guide, pass a filter by `ENTITY_ID`. Write filter keys in uppercase: the method skips a key in any other case and returns the values of all reference guides
* The `STATUS_ID` code, the `ENTITY_ID` reference guide, and the `SEMANTICS` stage group cannot be changed after a value is created
* In a stage reference guide, the `SORT` field defines the order of groups: in-progress stages first, then the successful stage, then the failed stages. The [crm.status.add](./crm-status-add.md) method does not create a stage that breaks this order
* A stage that contains CRM items cannot be deleted. Move the items to another stage first

## REST 3.0 Methods {#rest-v3}

The crm.status.* methods for working with reference guide values are no longer being developed. For new integrations, use the REST 3.0 methods:

* sources, types, salutations, and other reference guide values — [crm.dictionary.*](../rest-v3/dictionaries/index.md)
* deal and SPA stages — [crm.&lt;type&gt;.category.stage.*](../rest-v3/categories/index.md)
* estimate stages — [crm.quote.stage.*](../rest-v3/categories/index.md#quote-stages-methods)

REST 3.0 has no lead and invoice stages and no call list status reference guide, so use the crm.status.* methods for them. The [crm.status.entity.types](./crm-status-entity-types.md) method has no REST 3.0 equivalent.

## Overview of Methods {#all-methods}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute the methods: depending on the method

Any user can retrieve reference guide types and field descriptions using the [crm.status.entity.types](./crm-status-entity-types.md) and [crm.status.fields](./crm-status-fields.md) methods. A user with permission to read at least one CRM object can read reference guide values. A CRM administrator can add, update, and delete values.

#| 
|| **Method** | **Description** ||
|| [crm.status.add](./crm-status-add.md) | Creates a new element in the specified reference guide ||
|| [crm.status.update](./crm-status-update.md) | Updates an existing element of the reference guide ||
|| [crm.status.get](./crm-status-get.md) | Returns an element of the reference guide by its identifier ||
|| [crm.status.list](./crm-status-list.md) | Returns a list of elements from the reference guide based on a filter ||
|| [crm.status.delete](./crm-status-delete.md) | Deletes an element from the reference guide ||
|| [crm.status.entity.items](./crm-status-entity-items.md) | Returns elements of the reference guide by its symbolic identifier ||
|| [crm.status.entity.types](./crm-status-entity-types.md) | Returns descriptions of reference guide types ||
|| [crm.status.fields](./crm-status-fields.md) | Returns descriptions of reference guide fields ||
|#
