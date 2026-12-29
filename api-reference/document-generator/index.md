# Document Generator: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

The Document Generator compiles ready-made documents based on `.docx` templates and application data. It assists in uploading templates, retrieving their field maps, creating documents from them, and managing generation settings.

> Quick Navigation: [All Methods](#all-methods)

## How to Choose a Scenario

In Bitrix24, there are two groups of methods for working with the Document Generator: `documentgenerator.*` and `crm.documentgenerator.*`.

Templates, documents, and input data created through `documentgenerator.*` do not provide access to CRM data. For CRM scenarios, use the section [Document Generator in CRM](../crm/document-generator/index.md).

#| 
||  | Methods `documentgenerator.*` | Methods `crm.documentgenerator.*` ||
|| Where to Use | In REST application scenarios, when templates and documents are within the `documentgenerator` scope | In CRM scenarios, when the document is linked to a CRM object ||
|| What to Pass During Generation |
- `value` — external ID of the object for which the document is created
- `providerClassName` — data provider class |
- `entityId` — CRM object identifier
- `entityTypeId` — CRM object type ||
|| Template Methods | [documentgenerator.template.*](./templates/index.md) | [crm.documentgenerator.template.*](../crm/document-generator/templates/index.md) ||
|| Where Results are Visible | At the REST level and in application logic | In scenarios and the CRM interface ||
|#

## How to Get Started

To work with documents in the Document Generator REST scenario:

1. Prepare a `.docx` template file with field placeholders.
2. Create or select a [numerator](./numerators/index.md) and [region](./region/index.md), if needed by the template.
3. Upload the template using the [documentgenerator.template.add](./templates/document-generator-template-add.md) or [documentgenerator.template.update](./templates/document-generator-template-update.md) methods.
4. Retrieve the template's field map using the [documentgenerator.template.getfields](./templates/document-generator-template-get-fields.md) method.
5. Create a document using the [documentgenerator.document.add](./document-generator-document-add.md) method.
6. Retrieve the document using the [documentgenerator.document.get](./document-generator-document-get.md) method if you need to check its status and obtain file links.
7. Use [documentgenerator.document.list](./document-generator-document-list.md) if you need to find documents by template, external identifier, or other fields.
8. Enable a public link using the [documentgenerator.document.enablepublicurl](./document-generator-document-enable-public-url.md) method if the document needs to be accessed outside your Bitrix24.
9. Update the document using the [documentgenerator.document.update](./document-generator-document-update.md) method or delete it using the [documentgenerator.document.delete](./document-generator-document-delete.md) method if required by the scenario.
10. Configure access permissions through the [Roles and Permissions](./role/index.md) section if the application needs to manage access to templates and documents.

{% note tip "Typical Use-Cases and Scenarios" %}

- [Typical Use-Cases and Scenarios for the Document Generator: Overview of Cases](./examples/index.md)

{% endnote %}

## Relationships with Other Objects

**Document Templates.** A template specifies the `.docx` file, region, numerator, and a set of settings that are then used when creating a document. To work with templates, use the group of methods [documentgenerator.template.*](./templates/index.md).

**Numerators.** A numerator defines the rule for generating the document number, which the template uses through the `numeratorId` field. You can work with numerators using the group of methods [documentgenerator.numerator.*](./numerators/index.md).

**Regions.** A region specifies the local settings for the template through the `region` field. Use `code` for a pre-installed region and `id` for a custom one. Management of regions is performed using the group of methods [documentgenerator.region.*](./region/index.md).

**Roles and Permissions.** Access permissions determine who can modify templates, documents, and settings of the Document Generator. To configure roles, use the group of methods [documentgenerator.role.*](./role/index.md).

## Access Permissions {#access}

Permissions for the Document Generator are configured using the [documentgenerator.role.*](./role/index.md) methods. Each method checks its own permission:

- document methods `documentgenerator.document.*` — the permission to view documents. In addition, [documentgenerator.document.add](./document-generator-document-add.md) checks the permission to create documents from the template, and `update`, `delete`, `getfields`, and `enablepublicurl` check the permission to modify the specific document
- template, numerator, and region methods — the permission to modify templates, including for the `get` and `list` methods
- role methods — the permission to modify the generator settings. In addition, access permission management must be available on the plan

## Result of Document Methods

The [documentgenerator.document.add](./document-generator-document-add.md), [documentgenerator.document.update](./document-generator-document-update.md), and [documentgenerator.document.get](./document-generator-document-get.md) methods return the `document` object in `result`. The object fields and the conditions under which they are returned are described on the [documentgenerator.document.get](./document-generator-document-get.md#document) page.

The conversion of a document to PDF is performed asynchronously. The `pdfUrl` field is returned in the response only after the PDF has been generated, so it is usually absent immediately after the document is created. To check the conversion result again, call the [documentgenerator.document.get](./document-generator-document-get.md) method.

## Common Errors

An error is returned in the `error` and `error_description` fields. Most errors in this section have no code: the `error` field contains `0`, and `error_description` describes the reason. Common reasons:

- a permission is missing — for example, `You do not have permissions to view documents` or `You do not have permissions to modify templates`
- the object is not found — for example, `Document was not found` or `Template was not found`
- no access to a specific document — an error with the `DOCGEN_ACCESS_ERROR` code and the `Access denied` text

The full list of a method's errors is in the "Error Handling" section on its page.

## Overview of Methods {#all-methods}

> Scope: [`documentgenerator`](../scopes/permissions.md)
>
> Who can execute methods: depends on the method group, see the [Access Permissions](#access) section for details

### Documents {#documents}

#| 
|| **Method** | **Description** ||
|| [documentgenerator.document.add](./document-generator-document-add.md) | Creates a new document based on a template ||
|| [documentgenerator.document.update](./document-generator-document-update.md) | Modifies an existing document ||
|| [documentgenerator.document.get](./document-generator-document-get.md) | Retrieves a document by identifier ||
|| [documentgenerator.document.list](./document-generator-document-list.md) | Retrieves a list of documents ||
|| [documentgenerator.document.delete](./document-generator-document-delete.md) | Deletes a document ||
|| [documentgenerator.document.enablepublicurl](./document-generator-document-enable-public-url.md) | Enables or disables a public link to the document ||
|| [documentgenerator.document.getfields](./document-generator-document-get-fields.md) | Retrieves a list of document fields ||
|#

### Templates

#| 
|| **Method** | **Description** ||
|| [documentgenerator.template.add](./templates/document-generator-template-add.md) | Uploads a new document template ||
|| [documentgenerator.template.update](./templates/document-generator-template-update.md) | Updates an existing document template ||
|| [documentgenerator.template.get](./templates/document-generator-template-get.md) | Returns a document template by identifier ||
|| [documentgenerator.template.list](./templates/document-generator-template-list.md) | Returns a list of document templates by filter ||
|| [documentgenerator.template.delete](./templates/document-generator-template-delete.md) | Deletes a document template ||
|| [documentgenerator.template.getfields](./templates/document-generator-template-get-fields.md) | Returns the field map of the template ||
|#

### Numerators

#| 
|| **Method** | **Description** ||
|| [documentgenerator.numerator.add](./numerators/document-generator-numerator-add.md) | Adds a numerator ||
|| [documentgenerator.numerator.update](./numerators/document-generator-numerator-update.md) | Modifies a numerator ||
|| [documentgenerator.numerator.get](./numerators/document-generator-numerator-get.md) | Retrieves a numerator by identifier ||
|| [documentgenerator.numerator.list](./numerators/document-generator-numerator-list.md) | Retrieves a list of numerators ||
|| [documentgenerator.numerator.delete](./numerators/document-generator-numerator-delete.md) | Deletes a numerator ||
|#

### Regions

#| 
|| **Method** | **Description** ||
|| [documentgenerator.region.add](./region/document-generator-region-add.md) | Adds a custom region ||
|| [documentgenerator.region.update](./region/document-generator-region-update.md) | Updates a custom region ||
|| [documentgenerator.region.get](./region/document-generator-region-get.md) | Returns region data by identifier or code ||
|| [documentgenerator.region.list](./region/document-generator-region-list.md) | Returns a list of pre-installed and custom regions ||
|| [documentgenerator.region.delete](./region/document-generator-region-delete.md) | Deletes a custom region ||
|#

### Roles and Permissions

#| 
|| **Method** | **Description** ||
|| [documentgenerator.role.add](./role/document-generator-role-add.md) | Adds a role and returns its data with permissions ||
|| [documentgenerator.role.update](./role/document-generator-role-update.md) | Updates a role and returns the current role data ||
|| [documentgenerator.role.get](./role/document-generator-role-get.md) | Returns a role by identifier along with permissions ||
|| [documentgenerator.role.list](./role/document-generator-role-list.md) | Returns a list of roles without detailed permission composition ||
|| [documentgenerator.role.delete](./role/document-generator-role-delete.md) | Deletes a role by identifier ||
|| [documentgenerator.role.fillaccesses](./role/document-generator-role-fill-accesses.md) | Completely overwrites role bindings to access codes ||
|#