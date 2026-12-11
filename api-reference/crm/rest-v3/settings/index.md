# CRM Settings in REST 3.0: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note info "" %}

These methods belong to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

CRM settings are the general parameters of how CRM works in Bitrix24: the default section view, access to new items, the Recycle Bin, duplicate control, CoPilot features, logging events to history, and more. In the interface, they are located in CRM > More > Settings > CRM settings. The methods in this group return settings with their current values and a description of allowed values, and update one setting per call.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Other CRM Settings](https://helpdesk.bitrix24.com/open/26096627/)

## How a Setting Is Structured

Each setting is an object with three fields:

- `id` — a string identifier, for example, `crm.deal.default_list_view`. It is passed to the `crm.settings.get` and `crm.settings.set` methods
- `value` — the current value. The value type depends on the setting: a boolean, a number, a string, an array, or an object
- `meta` — the `title`, the `description`, and the value `schema`. The schema describes the value that the `crm.settings.set` method accepts; its format is described on the [crm.settings.list](./crm-settings-list-rest-v3.md#schema) method page

## How to Get Started

1. Retrieve the settings available to the user with the [crm.settings.list](./crm-settings-list-rest-v3.md) method. Find the required setting by `id` or by the `meta.title` title
2. Read the current `value` and the value format in `meta.schema`. The [crm.settings.get](./crm-settings-get-rest-v3.md) method returns a single setting by `id`
3. Change the value with the [crm.settings.set](./crm-settings-set-rest-v3.md) method. Pass a value of the type defined in the schema: a number, a boolean, a string, an array, or an object. Pass the value of an object setting in full, with all its fields
4. Check the response: the `crm.settings.set` method returns the setting with the new value

## Setting Groups {#groups}

The set of settings depends on the Bitrix24 account and the enabled features, so do not store the list of identifiers in your app: retrieve it with the `crm.settings.list` method.

#|
|| **Group** | **Example identifiers** ||
|| Access for everyone to new leads, contacts, companies, deals, and estimates | `crm.lead.opened`, `crm.deal.opened`, `crm.quote.opened` ||
|| Default section view: list or kanban | `crm.lead.default_list_view`, `crm.deal.default_list_view`, `crm.invoice.default_list_view`, `crm.activity.default_list_view` ||
|| Recycle Bin: whether to move deleted items to the Recycle Bin | `crm.recycle_bin.lead.enabled`, `crm.recycle_bin.deal.enabled`, `crm.recycle_bin.company.enabled` ||
|| Duplicate control when creating leads, contacts, and companies | `crm.duplicate_control.lead.enabled`, `crm.duplicate_control.contact.enabled`, `crm.duplicate_control.company.enabled` ||
|| CoPilot: filling in fields, processing and assessing calls, repeat sales, help with texts | `crm.copilot.fill_fields.deal.enabled`, `crm.copilot.call_assessment.enabled`, `crm.copilot.repeat_sale.enabled` ||
|| History: logging export, views, and deletion of items | `crm.history.view_event.enabled`, `crm.history.view_event_grouping_interval`, `crm.history.deal_deletion_event.enabled` ||
|| Formats of the client name, address, dates, and phone links | `crm.format.person_name`, `crm.format.entity_address`, `crm.format.simple_time.enabled`, `crm.format.callto` ||
|| Activities and calendar, counters, emails | `crm.activity.call_creates_calendar_event.enabled`, `crm.counter.activity_responsible.used`, `crm.lead.conversion.completed_activity_provider_codes`, `crm.email.service_code_allocation` ||
|| Deadlines: closing date of a deal, an estimate, and an invoice | `crm.deal.days_before_close`, `crm.quote.days_before_close`, `crm.smart_invoice.days_before_close`, `crm.deal.close_date_sync.enabled` ||
|| REST: check of required custom fields | `crm.rest.required_user_field_check.enabled` ||
|| Other: sorting, products without a catalog, repeat leads, client notification channel, lead conversion | `crm.layout.user_name_sorting.enabled`, `crm.product.entity_commodity_item_creation.enabled`, `crm.lead.return_customer_auto_generation.enabled`, `crm.notifications.sender`, `crm.conversion.autocreation.enabled` ||
|#

## Permissions {#permissions}

- A CRM administrator can read and update settings: a Bitrix24 administrator or a user with permission to edit CRM settings
- The `crm.counter.activity_responsible.used` setting — the activity counter mode — can also be read by a user with permission to read CRM items or digital workplaces. Only a CRM administrator can update it
- Some settings require additional permissions. For example, CoPilot settings for calls, repeat sales, and texts can be read and updated only by an AI settings administrator, and `crm.copilot.call_processing.automatic.enabled` can be updated only by a Bitrix24 administrator

For a user without access to settings, the `crm.settings.list` method returns an empty list, `crm.settings.get` returns the "CRM setting not found" error, and `crm.settings.set` returns the "Access denied" error.

## Relationship with Other Objects

**CRM Recycle Bin.** The `crm.recycle_bin.<type>.enabled` settings determine whether deleted items go to the Recycle Bin. Deleted items are retrieved and restored by the [CRM Recycle Bin](../recyclebin/index.md) methods.

**Required custom fields.** The `crm.rest.required_user_field_check.enabled` setting enables the check of required custom fields when items are created via REST. Whether fields are required is set by the [field management](../fields/index.md) methods.

**Lead mode.** The classic or simple CRM mode is not part of the settings in this group. It is checked and switched by the [lead mode](../lead-mode/index.md) methods. The previous-version method [crm.settings.mode.get](../../crm-settings-mode-get.md) also returns the CRM mode and does not belong to the `crm.settings.*` group.

## Limitations

- The `crm.settings.set` method updates one setting per call. To update several settings, call the method for each one
- You cannot create a new setting or delete an existing one via REST

## Overview of Methods {#all-methods}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the methods: a CRM administrator. The `crm.settings.field.*` methods: any user

#|
|| **Method** | **Description** ||
|| [crm.settings.list](./crm-settings-list-rest-v3.md) | Returns the CRM settings available to the user, with their current values and value schema ||
|| [crm.settings.get](./crm-settings-get-rest-v3.md) | Returns a CRM setting by ID ||
|| [crm.settings.set](./crm-settings-set-rest-v3.md) | Updates the value of a CRM setting ||
|| [crm.settings.field.list](./crm-settings-field-list-rest-v3.md) | Returns the list of CRM setting fields ||
|| [crm.settings.field.get](./crm-settings-field-get-rest-v3.md) | Returns the description of a CRM setting field by name ||
|#
