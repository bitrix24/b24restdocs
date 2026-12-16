# Event onCrmInvoiceSetStatus for Invoice Status Change

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note warning "DEPRECATED" %}

The development of this event has been halted. Use [onCrmDynamicItemUpdate](../../../universal/events/on-crm-dynamic-item-update.md): it also fires when the stage of [new invoices](../../../universal/invoice.md) changes.

{% endnote %}

This event is triggered when the status of an invoice is changed.

## Parameters

{% include [Note on required parameters](../../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **FIELDS** 
[`array`](../../../../data-types.md)| The array contains the field ID with the value of the invoice identifier whose status has been changed ||
|#