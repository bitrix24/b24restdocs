# Document Generator: Overview of Methods and Events

The document generator in CRM supports deals, leads, contacts, companies, invoices, estimates, and SPA items.

A [Numbering Rule](./numerator/index.md) defines the number template and counter. A [Document Template](./templates/index.md) links a `.docx` file to a numbering rule, region, and CRM object types. A [Document](./documents/index.md) can be created from a template or uploaded as a ready-made file; you can retrieve links to it, enable a public link, modify it, or delete it.

For example, you can create a numerator for deals, link it to the deal template, and then create documents for specific deals.

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Quick navigation: [all methods and events](#all-methods)
>
> User documentation:
> - [Documents in CRM: Create and send to customers](https://helpdesk.bitrix24.com/open/19441484/)
> - [Document templates in CRM](https://helpdesk.bitrix24.com/open/25461591/)
> - [Create and configure auto numbering template in CRM](https://helpdesk.bitrix24.com/open/25809783/)

## Getting Started

If the file is already prepared, upload it using [crm.documentgenerator.document.upload](./documents/crm-document-generator-document-upload.md). To create a document from a template, follow these steps:

1. Create a numerator using the method [crm.documentgenerator.numerator.add](./numerator/crm-document-generator-numerator-add.md) — this sets the number template for documents.
2. Prepare a `.docx` template file in Base64 format — [How to upload files](../../files/how-to-upload-files.md).
3. Define the `entityTypeId` of the required CRM object — the values are provided in the table [CRM Object Types](../data-types.md#object_type).
4. Upload the template using the method [crm.documentgenerator.template.add](./templates/crm-document-generator-template-add.md): pass the name, file, `numeratorId`, `entityTypeId`, and `region`.
5. Obtain the `entityId` of the required CRM object using the method [crm.item.list](../universal/crm-item-list.md).
6. Create the document using [crm.documentgenerator.document.add](./documents/crm-document-generator-document-add.md).

{% note tip "Typical use-cases and scenarios" %}

- [How to add a template and create a document based on it](../../../tutorials/crm/how-to-add-crm-objects/how-to-generate-documents.md)

{% endnote %}

## Important Considerations

- When creating a document from a template, the link between the template and the Sales Funnel is not automatically checked — the document is created even if the template is configured for a different funnel.
- The `pdfUrl` and `imageUrl` links may be absent immediately after creating or updating the document, as conversion is performed asynchronously. If you need the links right away, repeat the request using the method [crm.documentgenerator.document.get](./documents/crm-document-generator-document-get.md) after 30-40 seconds.
- Only numerators created with the method [crm.documentgenerator.numerator.add](./numerator/crm-document-generator-numerator-add.md) can be modified or deleted via REST. Numerators created in the Bitrix24 interface are read-only.

## How to Choose a Section

Bitrix24 has two parallel groups of document generator methods:

- `crm.documentgenerator.*` — this section. The document is linked to a CRM object via `entityTypeId` and `entityId`, and the template is populated with data from a deal, lead, contact, company, invoice, estimate, or SPA element.
- `documentgenerator.*` — the [Document Generator](../../document-generator/index.md) section. The document is built from application data and an external identifier, `value`; REST calls use the application data provider, which has no access to CRM data.

## Relationships with Other Objects

**Numerators.** The numerator sets the number template and counter for documents. The document template uses it via the `numeratorId` parameter. If you are creating a new numerator, take the `id` from the response of [crm.documentgenerator.numerator.add](./numerator/crm-document-generator-numerator-add.md). If you are using an existing one, obtain the `id` using the method [crm.documentgenerator.numerator.list](./numerator/crm-document-generator-numerator-list.md).

**Document Templates.** The template stores the `.docx` file, region, linkage to types of CRM entities, and connection with the numerator. To create a document, you need the `templateId` — take the `id` from the response of [crm.documentgenerator.template.add](./templates/crm-document-generator-template-add.md) or the `id` of the required template from the response of [crm.documentgenerator.template.list](./templates/crm-document-generator-template-list.md).

**Documents.** A document is created from a template using the method [crm.documentgenerator.document.add](./documents/crm-document-generator-document-add.md) or a ready-made file is uploaded using the method [crm.documentgenerator.document.upload](./documents/crm-document-generator-document-upload.md) — in both cases, the document is attached to a CRM object.

**CRM Entities.** When configuring a template, specify CRM object types in `entityTypeId`. When creating a document, specify the object type in `entityTypeId` and the record identifier in `entityId`. The values of `entityTypeId` for standard objects are provided in the table [CRM Object Types](../data-types.md#object_type). For SPAs, `entityTypeId` can be retrieved using [crm.type.list](../universal/user-defined-object-types/crm-type-list.md). The identifier of the required object, `entityId`, is retrieved using [crm.item.list](../universal/crm-item-list.md).

**Regions.** The template is linked to the country via the `region` parameter. The `region` value is passed in the method [crm.documentgenerator.template.add](./templates/crm-document-generator-template-add.md), for example, `de`. A list of available regions can be obtained using the method [documentgenerator.region.list](../../document-generator/region/document-generator-region-list.md).

**Files.** Templates use a `.docx` file, and in the method [crm.documentgenerator.document.upload](./documents/crm-document-generator-document-upload.md), the content of the ready-made DOCX file is passed in Base64. The upload format is described in the article [How to upload files](../../files/how-to-upload-files.md).

## Overview of Methods and Events {#all-methods}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can perform the method: depends on the method

### Numerators

#| 
|| **Method** | **Description** ||
|| [crm.documentgenerator.numerator.add](./numerator/crm-document-generator-numerator-add.md) | Adds a new numerator ||
|| [crm.documentgenerator.numerator.update](./numerator/crm-document-generator-numerator-update.md) | Updates an existing numerator ||
|| [crm.documentgenerator.numerator.get](./numerator/crm-document-generator-numerator-get.md) | Returns information about the numerator by identifier ||
|| [crm.documentgenerator.numerator.list](./numerator/crm-document-generator-numerator-list.md) | Returns a list of numerators ||
|| [crm.documentgenerator.numerator.delete](./numerator/crm-document-generator-numerator-delete.md) | Deletes a numerator ||
|#

### Document Templates

#| 
|| **Method** | **Description** ||
|| [crm.documentgenerator.template.add](./templates/crm-document-generator-template-add.md) | Adds a new template ||
|| [crm.documentgenerator.template.update](./templates/crm-document-generator-template-update.md) | Updates an existing template ||
|| [crm.documentgenerator.template.get](./templates/crm-document-generator-template-get.md) | Returns information about the template by identifier ||
|| [crm.documentgenerator.template.list](./templates/crm-document-generator-template-list.md) | Returns a list of templates ||
|| [crm.documentgenerator.template.delete](./templates/crm-document-generator-template-delete.md) | Deletes a template ||
|| [crm.documentgenerator.template.getfields](./templates/crm-document-generator-template-get-fields.md) | Returns the fields of the template for the specified CRM object ||
|#

### Documents

{% list tabs %}

- Methods

    #| 
    || **Method** | **Description** ||
    || [crm.documentgenerator.document.add](./documents/crm-document-generator-document-add.md) | Creates a document from a template ||
    || [crm.documentgenerator.document.update](./documents/crm-document-generator-document-update.md) | Updates a document ||
    || [crm.documentgenerator.document.get](./documents/crm-document-generator-document-get.md) | Returns information about the document ||
    || [crm.documentgenerator.document.list](./documents/crm-document-generator-document-list.md) | Returns a list of documents ||
    || [crm.documentgenerator.document.delete](./documents/crm-document-generator-document-delete.md) | Deletes a document ||
    || [crm.documentgenerator.document.enablepublicurl](./documents/crm-document-generator-document-enable-public-url.md) | Enables or disables the public link ||
    || [crm.documentgenerator.document.upload](./documents/crm-document-generator-document-upload.md) | Uploads a ready document and attaches it to a CRM object ||
    || [crm.documentgenerator.document.getfields](./documents/crm-document-generator-document-get-fields.md) | Returns the fields of the created document ||
    |#

- Events

    #| 
    || **Event** | **Triggered** ||
    || [onCrmDocumentGeneratorDocumentAdd](./documents/events/on-crm-document-generator-document-add.md) | When a document is created manually or using [crm.documentgenerator.document.add](./documents/crm-document-generator-document-add.md), or a ready-made document is uploaded using [crm.documentgenerator.document.upload](./documents/crm-document-generator-document-upload.md) ||
    || [onCrmDocumentGeneratorDocumentUpdate](./documents/events/on-crm-document-generator-document-update.md) | When modifying a document manually or using the method [crm.documentgenerator.document.update](./documents/crm-document-generator-document-update.md) ||
    || [onCrmDocumentGeneratorDocumentDelete](./documents/events/on-crm-document-generator-document-delete.md) | When deletion of a document is attempted manually or using [crm.documentgenerator.document.delete](./documents/crm-document-generator-document-delete.md). The event is generated before deletion is complete ||
    |#

{% endlist %}

