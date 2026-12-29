# Old Invoices: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note warning "" %}

**DEPRECATED**

The development of methods `crm.invoice.*` has been halted. 
Please use the section [Universal Methods for Invoices](../../universal/invoice.md).

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note warning "" %}

If old invoices are enabled in Bitrix24, they will automatically switch to export-only mode after the `crm` module is updated to version `26.2300.0` or later. You will no longer be able to create, open, or edit old invoices, only export them in the interface.

Export-only mode takes effect on December 31, 2026. If such a version is first installed after December 1, the mode takes effect 30 days after the installation. Subsequent updates do not postpone this date.

In export-only mode, any `crm.invoice.*` method, including `crm.invoice.recurring.*`, [crm.invoice.status.*](../invoice-status-old/index.md), and `crm.invoice.userfield.*`, returns the `CRM_OLD_INVOICE_DISABLED` error with the text `Old invoices are no longer available.` and HTTP status **403**.

Migrate your integration to the [universal methods for invoices](../../universal/invoice.md) in advance. They work only with new invoices and cannot retrieve old ones.

{% endnote %}

## Methods

#| 
|| **Method** | **Description** ||
|| [crm.invoice.add](./crm-invoice-add.md) | Creates a new invoice ||
|| [crm.invoice.delete](./crm-invoice-delete.md) | Deletes an invoice ||
|| [crm.invoice.fields](./crm-invoice-fields.md) | Returns the description of invoice fields and items included in it ||
|| [crm.invoice.get](./crm-invoice-get.md) | Returns an invoice by its ID ||
|| [crm.invoice.list](./crm-invoice-list.md) | Returns a list of invoices ||
|| [crm.invoice.recurring.add](./crm-invoice-recurring-add.md) | Adds a new setting for a recurring invoice ||
|| [crm.invoice.recurring.delete](./crm-invoice-recurring-delete.md) | Deletes an existing setting for a recurring invoice template ||
|| [crm.invoice.recurring.expose](./crm-invoice-recurring-expose.md) | Creates a new invoice from a template ||
|| [crm.invoice.recurring.fields](./crm-invoice-recurring-fields.md) | Returns a list of fields for the recurring invoice template setting with descriptions ||
|| [crm.invoice.recurring.get](./crm-invoice-recurring-get.md) | Returns the fields of the recurring invoice template setting by ID ||
|| [crm.invoice.recurring.list](./crm-invoice-recurring-list.md) | Returns a list of recurring invoice template settings based on a filter ||
|| [crm.invoice.recurring.update](./crm-invoice-recurring-update.md) | Updates an existing setting for a recurring invoice template ||
|| [crm.invoice.update](./crm-invoice-update.md) | Updates an existing invoice ||
|| [crm.invoice.userfield.add](./crm-invoice-user-field-add.md) | Creates a new custom field for invoices ||
|| [crm.invoice.userfield.delete](./crm-invoice-user-field-delete.md) | Deletes a custom field for invoices ||
|| [crm.invoice.userfield.get](./crm-invoice-user-field-get.md) | Returns a custom field for invoices by ID ||
|| [crm.invoice.userfield.list](./crm-invoice-user-field-list.md) | Returns a list of custom fields for invoices based on a filter ||
|| [crm.invoice.userfield.update](./crm-invoice-user-field-update.md) | Updates an existing custom field for invoices ||
|| [crm.paysystem.fields](./crm-pay-system-fields.md) | Returns the description of fields for payment methods ||
|| [crm.paysystem.list](./crm-pay-system-list.md) | Returns a list of payment methods ||
|| [crm.persontype.fields](./crm-person-type-fields.md) | Returns the description of fields for payer types ||
|| [crm.persontype.list](./crm-person-type-list.md) | Returns a list of payer types ||
|| [crm.invoice.getexternallink](./crm-invoice-get-external-link.md) | Returns a link to the invoice ||
|#

## Events

#| 
|| **Event** | **Triggered** ||
|| [onCrmInvoiceAdd](./events-invoice/on-crm-invoice-add.md) | When an invoice is created ||
|| [onCrmInvoiceDelete](./events-invoice/on-crm-invoice-delete.md) | When an invoice is deleted ||
|| [onCrmInvoiceSetStatus](./events-invoice/on-crm-invoice-set-status.md) | When the status of an invoice is changed ||
|| [onCrmInvoiceUpdate](./events-invoice/on-crm-invoice-update.md) | When an invoice is updated ||
|| [onCrmInvoiceUserFieldAdd](./events-invoice/on-crm-invoice-user-field-add.md) | When a custom field is added ||
|| [onCrmInvoiceUserFieldUpdate](./events-invoice/on-crm-invoice-user-field-update.md) | When a custom field is modified ||
|| [onCrmInvoiceUserFieldDelete](./events-invoice/on-crm-invoice-recurring-delete.md) | When a custom field is deleted ||
|| [onCrmInvoiceUserFieldSetEnumValues](./events-invoice/on-crm-invoice-user-field-set-enum-values.md) | When the set of values for a custom field of list type is changed ||
|| [onCrmInvoiceRecurringAdd](./events-invoice/on-crm-invoice-recurring-add.md) | When a new recurring invoice is created ||
|| [onCrmInvoiceRecurringUpdate](./events-invoice/on-crm-invoice-recurring-update.md) | When a recurring invoice is updated ||
|| [onCrmInvoiceRecurringDelete](./events-invoice/on-crm-invoice-recurring-delete.md) | When a recurring invoice is deleted ||
|| [onCrmInvoiceRecurringExpose](./events-invoice/on-crm-invoice-recurring-expose.md) | When a new invoice is issued from a recurring invoice ||
|#