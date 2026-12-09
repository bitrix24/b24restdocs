# Mailboxes: Methods Overview

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

A mailbox in Bitrix24 is a user's external email account connected via IMAP. In Bitrix24, users see their own mailboxes and the mailboxes that colleagues have shared with them.

The methods in this section only read data. They return the user's mailboxes and the addresses the user can send emails from. You cannot connect, configure, or disconnect mailboxes via REST.

> Quick links: [all methods](#all-methods)
>
> User documentation: [Connect mailboxes to Bitrix24](https://helpdesk.bitrix24.com/open/19264454/)

{% note info "" %}

The methods in this section belong to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

## Workflow for Working with Mailboxes

1. Retrieve the user's mailboxes with [mail.mailbox.list](./mail-mailbox-list.md) and select the `id` of the required mailbox
2. Find the emails of this mailbox with [mail.message.list](../message/mail-message-list.md) using the `mailboxId` parameter
3. Before sending an email, retrieve the available addresses with [mail.mailbox.senders](./mail-mailbox-senders.md) and pass `email` to the `from` parameter of [mail.message.send](../message/mail-message-send.md). If the required address is returned in several records, also pass `mailboxId` or `senderId` from the selected record, otherwise the method uses the first matching one


## Method Specifics

- Method names are passed in lowercase: `mail.mailbox.field.list`, not `mail.mailbox.fieldList`. Bitrix24 does not find a method name in any other case
- The methods work only with active mailboxes. A disabled mailbox is not returned in the list and is not found by `id`
- The methods do not support the standard REST 3.0 parameters `filter` and `order`. Mailboxes are filtered by the `name` and `email` parameters of `mail.mailbox.list`
- `mail.mailbox.list` and `mail.mailbox.senders` return up to 100 records per page. The total number of records is not returned, so request the next page as long as the method returns as many records as specified in `limit`, but no more than 100

{% note tip "User documentation" %}

- [Connect Gmail mailbox to Bitrix24](https://helpdesk.bitrix24.com/open/25811739/)
- [Connect several email accounts in Bitrix24](https://helpdesk.bitrix24.com/open/25842131/)
- [Disable a mailbox](https://helpdesk.bitrix24.com/open/21970368/)

{% endnote %}


## Connection with Other Objects

**Emails.** An email belongs to a mailbox. The mailbox identifier is returned in the `mailboxId` field of the [mail.message.list](../message/mail-message-list.md) and [mail.message.get](../message/mail-message-get.md) responses.

**Senders.** The [mail.mailbox.senders](./mail-mailbox-senders.md) list consists of the addresses of the user's mailboxes, the senders the user added without connecting a mailbox, and shared addresses available to all employees.

**Recipients.** Email recipient addresses are selected with the methods of the [Recipients](../recipient/index.md) section.


## Overview of Methods {#all-methods}

> Scope: [`mail`](../../scopes/permissions.md)
>
> Who can execute the methods: any user. The methods return only the mailboxes and addresses available to the current user

#|
|| **Method** | **Description** ||
|| [mail.mailbox.get](./mail-mailbox-get.md) | Returns the name, address, and sender name of a mailbox by `id` ||
|| [mail.mailbox.list](./mail-mailbox-list.md) | Returns the user's mailboxes, filtered by a fragment of the name or address. This is where you get the mailbox `id` for other methods ||
|| [mail.mailbox.senders](./mail-mailbox-senders.md) | Returns the addresses the user can send an email from, with `senderId` and `mailboxId` for [mail.message.send](../message/mail-message-send.md) ||
|| [mail.mailbox.field.list](./mail-mailbox-field-list.md) | Returns the types and attributes of all mailbox fields ||
|| [mail.mailbox.field.get](./mail-mailbox-field-get.md) | Returns the type and attributes of a single mailbox field by name ||
|#


## Continue Learning

- [{#T}](../message/index.md)
- [{#T}](../recipient/index.md)
- [{#T}](../../../tutorials/mail/how-to-send-email-from-mailbox.md)
- [{#T}](../index.md)
