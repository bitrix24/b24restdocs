# Universal CRM Methods: Overview of Methods and Events

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

The methods `crm.item.*` manage CRM objects: leads, deals, contacts, companies, invoices, estimates, and SPA elements.

A unified interface simplifies working with different objects. Instead of separate commands for each object, use universal methods with the type identifier `entityTypeId`.

> Quick navigation: [all methods and events](#all-methods)
>
> User documentation: [CRM implementation steps](https://helpdesk.bitrix24.com/open/23477678/)

## Getting Started

1. Determine the CRM object type `entityTypeId`. The complete table is available in the [CRM object types reference](../data-types.md#object_type), and the smart process identifier can be found using the [crm.type.list](./user-defined-object-types/crm-type-list.md) method. The main values for system types are:

   #|
   || **Object Type** | **`entityTypeId`** ||
   || Lead | 1 ||
   || Deal | 2 ||
   || Contact | 3 ||
   || Company | 4 ||
   || Estimate | 7 ||
   || Requisite | 8 ||
   || Order | 14 ||
   || Invoice (new) | 31 ||
   || Smart Process | from 128 ||
   |#

   The `crm.item.*` methods do not work with old-type invoices `entityTypeId = 5` and return the `ENTITY_TYPE_NOT_SUPPORTED` error for them. Use `entityTypeId = 31` for invoices.

2. Retrieve the list of available fields for this type using the [crm.item.fields](./crm-item-fields.md) method.
3. Create a new item using the [crm.item.add](./crm-item-add.md) method or get a list of existing items using the [crm.item.list](./crm-item-list.md) method.
4. Obtain data for a specific item using the [crm.item.get](./crm-item-get.md) method.
5. Modify an item using the [crm.item.update](./crm-item-update.md) method or delete it using the [crm.item.delete](./crm-item-delete.md) method.

## How to Choose a Method Group

For new development, use the universal `crm.item.*` methods and pass the object type in the `entityTypeId` parameter:

- `1` — lead
- `2` — deal
- `3` — contact
- `4` — company
- from `128` — smart process

Development of the basic [crm.lead.*](../leads/index.md), [crm.deal.*](../deals/index.md), [crm.contact.*](../contacts/index.md), and [crm.company.*](../companies/index.md) methods has stopped. They continue to work but are intended to support existing integrations.

## Response Format

The [crm.item.add](./crm-item-add.md), [crm.item.get](./crm-item-get.md), and [crm.item.update](./crm-item-update.md) methods return the CRM object in `result.item`. The [crm.item.delete](./crm-item-delete.md) method returns the identifier of the deleted item in `result.item.id`, while [crm.item.fields](./crm-item-fields.md) returns the description of available fields in `result.fields`.

The [crm.item.list](./crm-item-list.md) method returns an array of objects in `result.items` and the total number of items found in `total`. The object's field set depends on `entityTypeId`, the user's permissions, and the `select` parameter.

```json
{
  "result": {
    "items": [
      { "id": 1024, "title": "New deal" }
    ]
  },
  "total": 1
}
```

## Relationships of Universal Methods with Other Objects

**CRM Object Type.** The type is set by the `entityTypeId` parameter. It defines the structure of fields and the logic of the method.

**CRM Object.** A specific record is identified by the pair `entityTypeId` and `id`. This combination is used in the main methods `crm.item.*`.

**Requisites.** Link company and contact requisites using the [crm.requisite.link.*](../requisites/links/index.md) methods.

**Parent Relationships.** Items are linked to each other through the `parentId` and `parentEntityTypeId` fields:

- `fields` returns information about parent fields
- `get` provides values of parent fields
- `list` filters, sorts, and adds parent field values to the selection
- `add` and `update` support changing the values of these fields

## Field Naming Conventions

In the database, fields are stored in `UPPER_CASE` format, while in REST, names are used in `camelCase`.

Example: `ASSIGNED_BY_ID` becomes `assignedById`.

For custom fields, the conversion is more complex because the original names often contain numbers and underscores. CRM uses two conversion methods.

**Regular conversion.** Applied when only digits or only letters follow `UF_CRM_` and the object number. Underscores between numeric blocks are preserved, while others are removed.

Example: `UF_CRM_10_5186744711` becomes `ufCrm10_5186744711`, and `UF_CRM_10_DIGIT` becomes `ufCrm10Digit`.

**Simplified conversion.** Applied when letters and numbers are mixed in the name. For such a name, regular conversion is irreversible: from the result `ufCrm10Digit10`, it is impossible to determine whether the original field was `UF_CRM_10_DIGIT10` or `UF_CRM_10_DIGIT_10`.

To keep the conversion reversible, CRM replaces only the prefix: `UF_CRM_` becomes `ufCrm_`, and the rest of the name is preserved unchanged. For example, `UF_CRM_10_DIGIT10` becomes `ufCrm_10_DIGIT10`.

CRM also checks for matches separately. If the converted name is already taken by another field of the object, the field is returned in its original `UPPER_CASE` form.

#|
|| **UPPER_CASE** | **camelCase** | **Conversion Method** ||
|| `UF_CRM_3_DIGIT` | `ufCrm3Digit` | regular ||
|| `UF_CRM_3_1747309727` | `ufCrm3_1747309727` | regular ||
|| `UF_CRM_3_DIGIT10` | `ufCrm_3_DIGIT10` | simplified ||
|| `UF_CRM_3_DIGIT_10` | `ufCrm_3_DIGIT_10` | simplified ||
|| `UF_CRM_1747309879` | `ufCrm_1747309879` | simplified ||
|#

Starting from version **CRM 25.0.0**, the `crm.item.*` methods support the `useOriginalUfNames` parameter, which controls the format of custom field names in requests and responses:

- `Y` — original names of custom fields, e.g., `UF_CRM_2_1639669411830`
- `N` — names of custom fields in `camelCase`, e.g., `ufCrm2_1639669411830`

By default, `N` is used. If you do not want to deal with the conversion rules, pass `useOriginalUfNames = Y` and work with the original field names.

## Use Cases

- Configure object structure and fields: [CRM Object Fields](./object-fields.md), [Custom Fields](./user-defined-fields/index.md), [Custom Field Settings](./userfieldconfig/index.md)
- Work with smart processes and stages: [Smart Processes](./user-defined-object-types/index.md), [CRM Funnels](./category/index.md)
- Manage the composition of a deal or invoice: [Product Items](./product-rows/index.md), [Payments and Deliveries](./payment/index.md), [Deliveries](./delivery/index.md), [Invoices](./invoice.md)
- Configure the detail form and interface: [Managing Item Detail Forms](./item-details-configuration/index.md), [Widgets](./widgets.md)
- Bulk upload and link data: [Import](./import/index.md), [Linking CRM with Online Store Orders](./order-entity/index.md)
- Track changes in real time: [Smart Process Element Events](./events/index.md), [CRM Custom Type Events](./events/type/index.md)

## Overview of Methods and Events {#all-methods}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can perform methods: depending on the method

{% list tabs %}

- Methods

  #|
  || **Method** | **Description** ||
  || [crm.item.add](./crm-item-add.md) | Creates a CRM item ||
  || [crm.item.update](./crm-item-update.md) | Modifies fields of a CRM item ||
  || [crm.item.get](./crm-item-get.md) | Returns data of a CRM item by identifier ||
  || [crm.item.list](./crm-item-list.md) | Returns a list of CRM items ||
  || [crm.item.delete](./crm-item-delete.md) | Deletes a CRM item ||
  || [crm.item.fields](./crm-item-fields.md) | Returns the description of fields of a CRM item ||
  |#

- Events

  #|
  || **Event** | **Triggered** ||
  || [onCrmDynamicItemAdd](./events/on-crm-dynamic-item-add.md) | After adding a smart process item ||
  || [onCrmDynamicItemUpdate](./events/on-crm-dynamic-item-update.md) | After updating a smart process item ||
  || [onCrmDynamicItemDelete](./events/on-crm-dynamic-item-delete.md) | After deleting a smart process item ||
  |#

  These events are delivered for items of all smart processes. How to subscribe to the events of a single smart process is described in the [Smart Process Element Events](./events/index.md) section.

{% endlist %}

## Continue Learning

- [{#T}](./invoice.md)
- [{#T}](../../../tutorials/field-types/how-to-add-user-field-to-spa.md)
