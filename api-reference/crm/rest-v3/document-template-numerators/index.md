# Document Template Numerators in REST 3.0: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note info "" %}

These methods belong to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

A numerator defines a number template and counter settings for CRM documents, such as invoices, acts, and contracts. A numerator with the `C-{NUMBER}` template assigns documents numbers like `C-1`, `C-2`. The methods in this group create, update, return, count, and delete document template numerators.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Create and Configure Auto Numbering Template in CRM](https://helpdesk.bitrix24.com/open/25809783/)

## How a Numerator Is Structured

- **Number template** `template` — a string with placeholders, for example, `{PREFIX}-{NUMBER}/{YEAR}`. The placeholders are replaced with values when a document is created
- **Settings** `settings` — parameters of the `{NUMBER}`, `{PREFIX}`, and `{RANDOM}` placeholders: the counter start and step, the number length, the reset period, the prefix, and the length of the random part

#|
|| **Placeholder** | **Replaced With** | **Settings Section** ||
|| `{NUMBER}` | Sequence number | `sequence` ||
|| `{PREFIX}` | Prefix | `prefix` ||
|| `{RANDOM}` | Random sequence of characters | `random` ||
|| `{DAY}`, `{MONTH}`, `{YEAR}` | Day, month, and year the document is created | None ||
|#

A settings section applies only if its placeholder is in the template. For example, the `prefix` section can be passed only to a numerator whose template contains `{PREFIX}`. The section fields are described on the [crm.document.template.numerator.get](./crm-document-template-numerator-get-rest-v3.md#settings) method page.

## How to Get Started

1. Create a numerator with the [crm.document.template.numerator.add](./crm-document-template-numerator-add-rest-v3.md) method: pass the `name` and the `template` number template. If the numerator already exists, find its `id` with the [crm.document.template.numerator.list](./crm-document-template-numerator-list-rest-v3.md) method
2. Link the numerator to a document template: pass its `id` as `numeratorId` to the [crm.documentgenerator.template.add](../../document-generator/templates/crm-document-generator-template-add.md) or [crm.documentgenerator.template.update](../../document-generator/templates/crm-document-generator-template-update.md) method
3. Create a document from the template with the [crm.documentgenerator.document.add](../../document-generator/documents/crm-document-generator-document-add.md) method — the number is filled in automatically

## Relationship with Other Objects

**Templates and documents.** A document template uses a numerator through the `numeratorId` parameter. Several templates can use one numerator — then they share a counter. Templates and documents are created by the methods of the previous-version [CRM document generator](../../document-generator/index.md).

## Methods of the Previous Version

The [crm.documentgenerator.numerator.*](../../document-generator/numerator/index.md) methods at `/rest/` work with the same numerators. In REST 3.0, fields are written in camelCase, and counter settings are grouped in the `settings` object by template placeholder.

## Overview of Methods {#all-methods}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to modify document generator templates. Only a CRM administrator can update and delete a numerator

#|
|| **Method** | **Description** ||
|| [crm.document.template.numerator.add](./crm-document-template-numerator-add-rest-v3.md) | Creates a numerator ||
|| [crm.document.template.numerator.update](./crm-document-template-numerator-update-rest-v3.md) | Updates the name, number template, and settings of a numerator ||
|| [crm.document.template.numerator.get](./crm-document-template-numerator-get-rest-v3.md) | Returns a numerator by ID ||
|| [crm.document.template.numerator.list](./crm-document-template-numerator-list-rest-v3.md) | Returns a list of numerators with filtering, sorting, and pagination ||
|| [crm.document.template.numerator.aggregate](./crm-document-template-numerator-aggregate-rest-v3.md) | Counts numerators by filter ||
|| [crm.document.template.numerator.delete](./crm-document-template-numerator-delete-rest-v3.md) | Deletes a numerator ||
|| `crm.document.template.numerator.field.list` | Returns descriptions of numerator fields ||
|| `crm.document.template.numerator.field.get` | Returns the description of a numerator field by name ||
|#

The `field.list` and `field.get` methods work like other REST 3.0 field methods: each field description contains the `filterable`, `sortable`, and `editable` flags. The `field.get` method accepts the field name in the `name` parameter, for example, `{"name":"template"}`.
