# Typical use-cases and scenarios of the document generator: case overview

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

A template in the document generator is a `.docx` file with placeholders for fields that are replaced with data from the request when creating the document. Placeholders are formatted in curly braces, such as `{DocumentNumber}` or `{MyField}`. For more details, refer to the article [{#T}](../templates/index.md).

The cases help prepare data for document creation based on the template using the [documentgenerator.document.add](../document-generator-document-add.md) method. After creating the document, you can obtain links to the files and continue working with the results using methods from the [{#T}](../index.md) section.

> Quick navigation: [all cases](#all-methods)
>
> User documentation: [What are modifiers in document templates](https://helpdesk.bitrix24.com/open/25799327/)

## Getting Started

1. Prepare a `.docx` template with field placeholders and upload it using the [documentgenerator.template.add](../templates/document-generator-template-add.md) method. How a placeholder is inserted into the template depends on the data
   - text, date, and name — a placeholder in the document text, for example `{ClientName}`
   - image, seal, or signature — a placeholder image whose alt text contains the placeholder, for example `{Stamp}`. A signature requires a separate placeholder image with its own placeholder, for example `{Signature}`, with the `STAMP` field type, the same as the seal
   - table rows — placeholders in a single table row; the generator repeats this row for each list item
   - repeating block — paragraphs between the `{Events.BLOCK_START}` and `{Events.BLOCK_END}` markers, where `Events` is the list code
2. Retrieve the field map of the template using the [documentgenerator.template.getfields](../templates/document-generator-template-get-fields.md) method.
3. Determine which data needs to be passed in `values` and `fields` for the [documentgenerator.document.add](../document-generator-document-add.md) method.
   - `values` — what to insert into the document.
   - `fields` — how to interpret this data: field type, format, image, print, table, or repeating block.
4. Open the example that is closest to your scenario and adapt it to your template.

## What Is Returned in the Response

All cases end with a call to [documentgenerator.document.add](../document-generator-document-add.md): the method returns a `document` object with the identifier of the created document and links to the file. The response fields are described on the method page, and a response example and the errors typical of the scenario are given on the page of each case.

## Case Overview {#all-methods}

> Scope: [`documentgenerator`](../../scopes/permissions.md)
>
> Who can execute the methods: completing the whole scenario requires permissions to modify document generator templates, to view documents, and to create documents from the template
>
> - [documentgenerator.template.add](../templates/document-generator-template-add.md) and [documentgenerator.template.getfields](../templates/document-generator-template-get-fields.md) — a user with permission to modify document generator templates
> - [documentgenerator.document.add](../document-generator-document-add.md) — a user with permission to view documents and to create documents from the template

#|
|| **Case** | **Description** ||
|| [How to Generate a Document with Text](./document-text-data.md) | Inserts text values without additional field type settings ||
|| [How to Generate a Document with Date and Name Modifiers](./document-date-name.md) | Formats date and name through `DATE` and `NAME` field types ||
|| [How to Generate a Document with Tabular Data](./document-table-data.md) | Fills rows of a single table with a repeating structure ||
|| [How to Generate a Document with Complex Tables](./document-table-complex.md) | Repeats the `Events` block for each list item and builds a separate table from a nested list inside each block ||
|| [How to Generate a Document with Images and Seals](./document-images-seals.md) | Inserts images, a seal, and a signature via external links. The signature is passed as a separate field of the `STAMP` type ||
|#