# CRM Email Templates in REST 3.0: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note info "" %}

These methods belong to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

CRM email templates are message drafts that a user selects when sending an email from a CRM item details page. The methods in this group return the templates available to the user so that an app can display a list of them or check whether a template is available.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Email Templates in CRM](https://helpdesk.bitrix24.com/open/19010828/)

## How to Get Started

1. Determine the type of the CRM object from whose details page the email is sent, for example, `2` for a deal. System type IDs are returned by the [entitytype](../dictionaries/crm-dictionary-list-rest-v3.md#entity-types) directory, and SPA type IDs by the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method
2. Retrieve the templates for this type with the [crm.emailtemplate.list](./crm-email-template-list-rest-v3.md) method. A filter by `entityTypeId` is required
3. Retrieve a template by ID with the [crm.emailtemplate.get](./crm-email-template-get-rest-v3.md) method, for example, to check that it is still available to the user

## Relationship with Other Objects

**CRM object types.** A template can be bound to an object type, for example, to deals, or be common to all types. The `crm.emailtemplate.list` method returns the templates of the selected type and the common templates.

**Users.** A user sees their own templates, common templates, and templates shared with them. The methods do not return another user's templates that the user has no access to.

**Emails.** Emails from an item details page are sent by the [crm.&lt;type&gt;.activity.email.send](../activities/crm-entity-activity-email-send-rest-v3.md) method. Pass the email text and subject in its parameters.

## Limitations

- The methods return only the template ID and title; you cannot retrieve the email subject and text
- You cannot create, update, or delete a template via REST: templates are configured in CRM
- The `crm.emailtemplate.list` method accepts a single `entityTypeId` condition with the `=` operator in the filter and does not accept the `order` parameter

## Overview of Methods {#all-methods}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the methods: a user with permission to read CRM items of the type the template belongs to

#|
|| **Method** | **Description** ||
|| [crm.emailtemplate.list](./crm-email-template-list-rest-v3.md) | Returns the email templates available to the user for a CRM object type ||
|| [crm.emailtemplate.get](./crm-email-template-get-rest-v3.md) | Returns an email template by ID ||
|| [crm.emailtemplate.field.list](./crm-email-template-field-list-rest-v3.md) | Returns the list of email template fields ||
|| [crm.emailtemplate.field.get](./crm-email-template-field-get-rest-v3.md) | Returns the description of an email template field by name ||
|#
