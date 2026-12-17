# CRM Exceptions in REST 3.0: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note info "" %}

These methods belong to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The CRM exceptions list is a list of phone numbers and email addresses for which CRM does not create leads and deals from calls and emails. It usually includes vendors, partners, mailing lists, and clients who asked not to be contacted. In the interface, the exceptions list is located in CRM > More > Settings > CRM settings > Other > Exceptions. The methods in this group add a phone number or email address to the exceptions list, return and delete entries, and add the phone numbers and email addresses of a lead, deal, contact, company, or estimate to the exceptions list.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Exceptions in CRM](https://helpdesk.bitrix24.com/open/25722385/)

{% note warning "" %}

The [crm.blacklist.excludeEntity](./crm-blacklist-exclude-entity-rest-v3.md) method deletes a lead or deal from CRM after adding its phone numbers and email addresses to the exceptions list. Together with a deal, it can delete the deal's contact and company.

{% endnote %}

## How an Entry Is Structured

Each exceptions list entry stores a single value:

- `id` — the entry identifier
- `type` — the value type: `PHONE` or `EMAIL`
- `value` — a phone number or email address. CRM stores it in a normalized form: an email address in lowercase, a phone number in international format. For example, `+49 30 1234-5678` becomes `+493012345678`
- `comment` — a comment, for example, why the value was added to the exceptions list
- `createdTime` — the date and time the entry was added

A value is stored in the exceptions list only once. Adding it again returns the identifier of the existing entry.

## How to Get Started

1. Add a phone number or email address with the [crm.blacklist.add](./crm-blacklist-add-rest-v3.md) method. To add all of a client's phone numbers and email addresses from CRM at once, call [crm.blacklist.excludeEntity](./crm-blacklist-exclude-entity-rest-v3.md). The method then deletes a lead or deal
2. Check that the value is in the exceptions list with the [crm.blacklist.list](./crm-blacklist-list-rest-v3.md) method and the `["value", "like", "%493012345678%"]` filter. Search for the value in the normalized form in which CRM stores it
3. If the value no longer needs to be in the exceptions list, delete the entry with the [crm.blacklist.delete](./crm-blacklist-delete-rest-v3.md) method

## Permissions {#permissions}

Access to the exceptions list is configured in CRM access permissions: a user role has the "Exceptions" section.

- [crm.blacklist.list](./crm-blacklist-list-rest-v3.md) — the "Read" permission for exceptions
- [crm.blacklist.add](./crm-blacklist-add-rest-v3.md) and [crm.blacklist.delete](./crm-blacklist-delete-rest-v3.md) — the "Read" and "Edit" permissions for exceptions
- [crm.blacklist.excludeEntity](./crm-blacklist-exclude-entity-rest-v3.md) — the "Edit" permission for exceptions and permission to view the item. For a lead or deal, also permission to delete it
- [crm.blacklist.field.list](./crm-blacklist-field-list-rest-v3.md) and [crm.blacklist.field.get](./crm-blacklist-field-get-rest-v3.md) — any user

A Bitrix24 administrator can call all methods in this group.

## Relationship with Other Objects

**Duplicates.** If a client has several contacts or leads, first merge them with the [crm.&lt;type&gt;.duplicate.merge](../items/crm-entity-duplicate-merge-rest-v3.md) method. The phone numbers and email addresses of the duplicates move to the primary item, and the [crm.blacklist.excludeEntity](./crm-blacklist-exclude-entity-rest-v3.md) method adds them to the exceptions list in a single call.

**CRM Recycle Bin.** If the CRM Recycle Bin is enabled, the leads, deals, contacts, and companies deleted by the [crm.blacklist.excludeEntity](./crm-blacklist-exclude-entity-rest-v3.md) method can be found with the [crm.recyclebin.list](../recyclebin/crm-recyclebin-list-rest-v3.md) method and restored with the [crm.recyclebin.restore](../recyclebin/crm-recyclebin-restore-rest-v3.md) method.

## Limitations

- You cannot update an entry: to change the comment, delete the entry and add it again
- The [crm.blacklist.list](./crm-blacklist-list-rest-v3.md) method returns no more than 100 entries per call and filters only by type, by part of a phone number, email address, or comment, and by the date added
- The [crm.blacklist.excludeEntity](./crm-blacklist-exclude-entity-rest-v3.md) method works only with leads, deals, contacts, companies, and estimates

## Overview of Methods {#all-methods}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the methods: depends on the method, see [Permissions](#permissions) for details

#|
|| **Method** | **Description** ||
|| [crm.blacklist.add](./crm-blacklist-add-rest-v3.md) | Adds a phone number or email address to the exceptions list ||
|| [crm.blacklist.list](./crm-blacklist-list-rest-v3.md) | Returns exceptions list entries ||
|| [crm.blacklist.delete](./crm-blacklist-delete-rest-v3.md) | Deletes an entry from the exceptions list ||
|| [crm.blacklist.excludeEntity](./crm-blacklist-exclude-entity-rest-v3.md) | Adds the phone numbers and email addresses of a CRM item to the exceptions list. Deletes a lead or deal ||
|| [crm.blacklist.field.list](./crm-blacklist-field-list-rest-v3.md) | Returns the list of exceptions list entry fields ||
|| [crm.blacklist.field.get](./crm-blacklist-field-get-rest-v3.md) | Returns the description of an exceptions list entry field by name ||
|#
