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

#|
|| **Method** | **Description** ||
|| [crm.invoice.status.add](./crm-invoice-status-add.md) | Creates a new invoice status ||
|| [crm.invoice.status.delete](./crm-invoice-status-delete.md) | Deletes an invoice status ||
|| [crm.invoice.status.get](./crm-invoice-status-get.md) | Retrieves an invoice status by its identifier ||
|| [crm.invoice.status.fields](./crm-invoice-status-fields.md) | Retrieves the fields of an invoice status ||
|| [crm.invoice.status.list](./crm-invoice-status-list.md) | Retrieves a list of invoice statuses ||
|| [crm.invoice.status.update](./crm-invoice-status-update.md) | Updates an invoice status ||
|#