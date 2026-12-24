# Mail recipients: method overview

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Mail recipients in Bitrix24 are contacts and employees that can be selected when addressing an e-mail.

The methods in this section allow you to:
- search for contacts in the address book by part of a name or address, or retrieve the latest contacts
- search for employees by first name, last name, or position
- retrieve a list of recipient fields and the description of a specific field

> Quick links: [all methods](#all-methods)
>
> User documentation: [Manage emails in Bitrix24](https://helpdesk.bitrix24.com/open/20134658/)

{% note info "" %}

The methods in this section belong to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

## When to use each method

Use [mail.recipient.listcontacts](./mail-recipient-listcontacts.md) when you need to select external recipients from the address book for an e-mail.

Use [mail.recipient.listemployees](./mail-recipient-listemployees.md) when you need to find a Bitrix24 employee by first name, last name, or position and retrieve their e-mail.

Use [mail.recipient.field.list](./mail-recipient-field-list.md) and [mail.recipient.field.get](./mail-recipient-field-get.md) when you need to:
- find available recipient fields
- retrieve the types and metadata of a specific field


## Workflow for working with recipients

1. Select the e-mail recipients: external recipients via [mail.recipient.listcontacts](./mail-recipient-listcontacts.md), employees via [mail.recipient.listemployees](./mail-recipient-listemployees.md)
2. If necessary, verify the recipient data structure: the list of fields via [mail.recipient.field.list](./mail-recipient-field-list.md) and the field description via [mail.recipient.field.get](./mail-recipient-field-get.md)
3. Pass the `email` field value of the recipient you found as an element of the `to`, `cc`, or `bcc` array to the [mail.message.send](../message/mail-message-send.md), [mail.message.reply](../message/mail-message-reply.md), or [mail.message.forward](../message/mail-message-forward.md) method. These methods also accept a recipient name, but an e-mail is more reliable: if several matches or none are found by name, the method returns the `RESOLVE_RECIPIENTS_ERROR` error


## Section limitations

- `mail.recipient.listcontacts` searches only in the current user's address book
- `mail.recipient.listemployees` does not search by e-mail and returns only active employees with a filled-in e-mail from departments of the company structure, without extranet users
- Search methods return up to 200 records per call, 50 by default
- Method names are written in lowercase: a call to `mail.recipient.listContacts` returns the "method not found" error
- The methods in this section select recipients and do not perform e-mail sending


## Connection with Other Objects

**E-mail.** The methods in this section help select recipients for sending and replying to e-mails in the [mail.message.*](../message/index.md) methods.


## Overview of Methods {#all-methods}

> Scope: [`mail`](../../scopes/permissions.md)
>
> Who can execute the methods: any user

#|
|| **Method** | **Description** ||
|| [mail.recipient.listcontacts](./mail-recipient-listcontacts.md) | Searches for contacts in the current user's address book ||
|| [mail.recipient.listemployees](./mail-recipient-listemployees.md) | Searches for employees by first name, last name, or position ||
|| [mail.recipient.field.list](./mail-recipient-field-list.md) | Returns a list of recipient fields ||
|| [mail.recipient.field.get](./mail-recipient-field-get.md) | Returns the description of a recipient field ||
|#


## Continue Learning

- [{#T}](../message/index.md)
- [{#T}](../mailbox/index.md)
- [{#T}](../index.md)