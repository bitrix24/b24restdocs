# Regions in the Document Generator: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Regions define local settings for document generator templates. They allow you to configure:

- the region's language
- date and datetime formats
- the full name template
- a set of localized phrases for the document

Regions are part of the [document generator](../index.md).

> Quick Navigation: [All Methods](#all-methods)
>
> User documentation: [What Are Modifiers in Document Templates](https://helpdesk.bitrix24.com/open/25799327/)

## Getting Started

1. Retrieve the list of regions using the [documentgenerator.region.list](./document-generator-region-list.md) method and choose a suitable one
2. If a predefined region suits your needs, go to step 4
3. If you need your own formats or phrases, create a custom region using the [documentgenerator.region.add](./document-generator-region-add.md) method. The method returns the `id` of the created region
4. Pass the `code` of a predefined region or the `id` of a custom region in the `region` field when creating a template using the [documentgenerator.template.add](../templates/document-generator-template-add.md) method or when updating a template using the [documentgenerator.template.update](../templates/document-generator-template-update.md) method

Additional actions:

- view the region settings and phrases — the [documentgenerator.region.get](./document-generator-region-get.md) method
- update a custom region — the [documentgenerator.region.update](./document-generator-region-update.md) method
- delete a custom region that is not specified in any template — the [documentgenerator.region.delete](./document-generator-region-delete.md) method

## Available Regions

The [documentgenerator.region.list](./document-generator-region-list.md) method returns two types of regions:

1. Predefined regions with a ready-made set of settings and a symbolic code in the `code` field, for example `de` or `fr`
2. Custom regions with their own settings and a numeric identifier in the `id` field, for example `1`. For a custom region, the `code` field equals `id`

The fields of each region type and a response example are provided on the [documentgenerator.region.list](./document-generator-region-list.md) method page.

## Relationship of Regions with Other Objects

**Document Templates.** The region is stored in the `region` field of the template and defines the local settings used when working with that template. The value to pass in this field is described in step 4 of the "Getting Started" section.

**Documents.** Date and name formats from the template's region are applied to values when a document is created. The result in a finished document is shown in the [Generate a Document with Date and Name Modifiers](../examples/document-date-name.md) use case.

## Limitations and Common Failures

- only a custom region can be updated or deleted: the [documentgenerator.region.update](./document-generator-region-update.md) and [documentgenerator.region.delete](./document-generator-region-delete.md) methods do not change predefined regions
- a region cannot be deleted while it is specified in at least one template. First reassign the templates to another region using the [documentgenerator.template.update](../templates/document-generator-template-update.md) method

## Overview of Methods {#all-methods}

> Scope: [`documentgenerator`](../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to modify document generator templates

#|
|| **Method** | **Description** ||
|| [documentgenerator.region.add](./document-generator-region-add.md) | Adds a custom region ||
|| [documentgenerator.region.update](./document-generator-region-update.md) | Updates a custom region ||
|| [documentgenerator.region.get](./document-generator-region-get.md) | Returns region data by identifier or code ||
|| [documentgenerator.region.list](./document-generator-region-list.md) | Returns a list of predefined and custom regions ||
|| [documentgenerator.region.delete](./document-generator-region-delete.md) | Deletes a custom region ||
|#