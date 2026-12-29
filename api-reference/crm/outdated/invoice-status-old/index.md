# Invoice Statuses: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note warning "" %}

**DEPRECATED**

The development of methods crm.invoice.status.* has been halted.  
Please use the section [Universal Methods for Invoices](../../universal/invoice.md).

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note warning "" %}

If old invoices are enabled in Bitrix24, the `crm.invoice.status.*` methods will stop working when the invoices automatically switch to export-only mode. The mode takes effect on December 31, 2026. If version `26.2300.0` or later of the `crm` module is first installed after December 1, the mode takes effect 30 days after the installation.

In this mode, the methods return the `CRM_OLD_INVOICE_DISABLED` error with the text `Old invoices are no longer available.` and HTTP status **403**. For more information, see the [overview of old invoice methods](../invoice/index.md).

{% endnote %}

#|
|| **Method** | **Description** ||
|| [crm.invoice.status.add](./crm-invoice-status-add.md) | Creates a new invoice status ||
|| [crm.invoice.status.delete](./crm-invoice-status-delete.md) | Deletes an invoice status ||
|| [crm.invoice.status.get](./crm-invoice-status-get.md) | Retrieves an invoice status by its identifier ||
|| [crm.invoice.status.fields](./crm-invoice-status-fields.md) | Retrieves the fields of an invoice status ||
|| [crm.invoice.status.list](./crm-invoice-status-list.md) | Retrieves a list of invoice statuses ||
|| [crm.invoice.status.update](./crm-invoice-status-update.md) | Updates an invoice status ||
|#