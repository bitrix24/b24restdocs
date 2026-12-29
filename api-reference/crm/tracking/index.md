# Sales Intelligence in CRM: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Sales Intelligence in CRM allows you to link leads, deals, contacts, companies, and estimates with their sources and acquisition paths.

The methods in this section create and delete Sales Intelligence traces and link them to CRM objects.

> Quick navigation: [All Methods](#all-methods)
>
> User documentation: [What Is Sales Intelligence](https://helpdesk.bitrix24.com/open/8807085/)

## Getting Started

1. Collect source data in the `TRACE` JSON string. On a website with the Sales Intelligence code installed, the JavaScript function `b24Tracker.guest.getTrace()` returns this string. Without the code on the website, build the string from UTM parameters in the `tags.list` object, for example `{"tags":{"list":{"utm_source":"google-maps"}}}`
2. Create a new CRM object using the [crm.item.add](../universal/crm-item-add.md) method or retrieve the identifier of an existing object using the [crm.item.list](../universal/crm-item-list.md) method
3. Create a trace using the [crm.tracking.trace.add](./crm-tracking-trace-add.md) method and pass the link to the CRM object in the `ENTITIES` parameter
4. If the trace is no longer used, delete it using the [crm.tracking.trace.delete](./crm-tracking-trace-delete.md) method

{% note tip "Common Cases and Scenarios" %}

- [How to Pass Sales Intelligence Data to CRM](../../../tutorials/crm/how-to-use-analitycs/info-to-analitics.md)

{% endnote %}

## Connection with CRM Objects

**Trace.** A trace stores the visitor's path to the inquiry. The string returned by `b24Tracker.guest.getTrace()` contains the current page address `url`, the referral source `ref`, UTM parameters in `tags`, viewed pages in `pages.list`, the visitor identifier `gid`, and previous visits in `previous`. After the call, the function deletes the previous visits stored in the browser, so a repeated call returns a trace without them. The Sales Intelligence code is added to a website in the Sales Intelligence section. For details, see the "Connect your website to Sales Intelligence" section of the article [Swap email addresses or phone numbers on your website](https://helpdesk.bitrix24.com/open/21689808/).

**Leads, deals, contacts, companies, and estimates.** A trace links a CRM object to the source of the inquiry. In the `ENTITIES` parameter of the [crm.tracking.trace.add](./crm-tracking-trace-add.md) method, pass the object type in `TYPE` and the identifier in `ID`. For a lead, use `TYPE = LEAD`; for a deal, `DEAL`; for a contact, `CONTACT`; for a company, `COMPANY`; for an estimate, `QUOTE`. If you retrieve the identifier using [crm.item.list](../universal/crm-item-list.md), pass the `entityTypeId` of the required type: `1` for a lead, `2` for a deal, `3` for a contact, `4` for a company, `7` for an estimate.

## Overview of Methods {#all-methods}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute the methods: any user. Linking a trace to a CRM object and deleting that link require permission to modify the object

#|
|| **Method** | **Description** ||
|| [crm.tracking.trace.add](./crm-tracking-trace-add.md) | Creates a Sales Intelligence trace, can link it to CRM objects, and returns the trace identifier ||
|| [crm.tracking.trace.delete](./crm-tracking-trace-delete.md) | Deletes a Sales Intelligence trace by the identifier from the add method response ||
|#

## Continue Learning

- [{#T}](../universal/crm-item-add.md)
- [{#T}](../universal/crm-item-list.md)
