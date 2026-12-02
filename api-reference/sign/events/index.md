# Overview of Events in e-Signature for HR

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Events allow applications to receive notifications about changes in the statuses of documents and signing participants.

The e-Signature for HR integration with HR systems through HCM Link sends five more events to the application with the [`humanresources.hcmlink`](../../scopes/permissions.md) scope: `OnHumanResourcesHcmLinkEmployeeListRequested`, `OnHumanResourcesHcmLinkEmployeeListMapped`, `OnHumanResourcesHcmLinkFieldValueRequested`, `OnHumanResourcesHcmLinkPinRequested`, and `OnHumanResourcesHcmLinkSalaryVacationRequested`. When each of them arrives and which methods to respond with is described in [e-Signature Integration with HR Systems](../hcm-link/index.md).

A detailed explanation of working with events is provided in the article [Concept and Benefits of Event Processing](../../events/index.md).

> Quick navigation: [all events](#all-events)
>
> User documentation: [Bitrix24 e-Signature for HR: service for signing HR documents](https://helpdesk.bitrix24.com/open/20687576/)

## How to Receive Events

You can subscribe to events in the section through the [application](../../../settings/app-installation/index.md) and the method [event.bind](../../events/event-bind.md).

An example of a handler code for the event is described in the article [How to Test Your Handler for Processing Events in Bitrix24](../../events/test-handler.md).

## Availability of Servers for Sending and Receiving Events

{% include notitle [Availability of Servers for Sending and Receiving Events](../../../_includes/events-index.md) %}

## Overview of Events {#all-events}

> Scope: [`sign.b2e`](../../scopes/permissions.md)
>
> Who can subscribe: a user with access to e-Signature for HR

#| 
|| **Event** | **Triggered** ||
|| [OnSignB2eDocumentStatusChanged](./on-sign-b2e-document-status-changed.md) | When the status of a document changes ||
|| [OnSignB2eMemberStatusChanged](./on-sign-b2e-member-status-changed.md) | When the status of a signing participant changes ||
|| [OnSignHcmLinkB2eDocumentSigned](./on-sign-hcm-link-b2e-document-signed.md) | When a document linked to HCM Link is signed ||
|#
