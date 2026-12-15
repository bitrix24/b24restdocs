# Installing Website Templates

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

A website template is a configuration solution: a single-page or multi-page website packed into one archive. The solution works without the REST API — Bitrix24 itself creates the website pages from the archive.

The developer builds the website on their own Bitrix24, exports it to an archive, uploads the archive to the application card, and publishes the solution in the Bitrix24 Marketplace. The platform then installs the solution on the customer's Bitrix24.

Building the website itself — pages, blocks, and content — is described in the user documentation [Create and configure your Bitrix24 site](https://helpdesk.bitrix24.com/open/25743741/).

## When a Website Template Is the Right Choice

A website template is the right choice when the solution consists of ready-made pages and does not require its own code: for example, a landing page for an auto repair shop or a multi-page website for a clinic.

If the solution needs its own code and REST API calls, choose a mass-market application. If the solution is a set of CRM settings with pipelines, stages, and fields, choose an industry-specific CRM. If the automation is assembled from ready-made automation rules, choose smart scripts. All the options and their installation procedures are collected in the [{#T}](./index.md) article.

## Before You Start

- **Permissions.** To export a website, you need permission to view it. If the administrator has disabled website export, the export button is unavailable. By default, only an administrator can install solutions from the Bitrix24 Marketplace. If the *All employees can install apps from Market* option is enabled in the Bitrix24 settings, any employee can install the solution, unless the developer has prohibited it.
- **Developer's Area.** For free publication, accepting the partner catalog offer is sufficient. The terms are described in the [{#T}](../../market/preparing-to-publish/how-to-add-app.md) article.
- **Template requirements.** Recommendations on the website structure and design, as well as the requirements for the archive size, image size, and file name, are collected in the [{#T}](../../market/preparing-to-publish/requirements-sites.md) article.

## How to Prepare a Website Template

1. Build the website on your own Bitrix24 and fill it with demo content. Pages are assembled from layout blocks — ready-made sections with text, images, and forms.

2. Export the website to a zip archive. Open *Sites and stores > Sites*, click *...* on the website card, select *Export*, then click *Export*. Website export is available only on commercial Bitrix24 plans. [Industry-specific CRMs](./vertical-crm-installation.md) and [smart scripts](./smart-scripts-installation.md) have their own export procedure. The archive contains the website pages and the layout blocks they are built from.

3. Upload the archive to the application version card in the Developer's Area. The procedure is described in the [{#T}](../../market/preparing-to-publish/how-to-add-app.md) article.

4. Publish the solution in the [Bitrix24 Marketplace](../../market/index.md). The publication requirements are collected in the [{#T}](../../market/preparing-to-publish/publication-requirements.md) article.

{% note warning "" %}

A website created in Bitrix24 with CoPilot cannot be exported to an archive. The restriction depends on how the website was created: if you built it yourself and CoPilot later refined the texts, images, or individual blocks, the export works.

{% endnote %}

## How the Installation Works

The customer starts the installation from the solution card in the Bitrix24 Marketplace with the *Install* button. Before publication, the developer tests the installation the same way: the *Test* button in the solution card in the Developer's Area opens the specified Bitrix24 with the solution card in the Marketplace.

The target Bitrix24 then performs the installation; nothing is required from the developer. Bitrix24:

1. downloads the archive from the Developer's Area
2. unpacks the archive
3. installs the applications from the retained list and adds their layout blocks to the repository of this Bitrix24
4. creates the website pages from the archive

To check the result, install the solution on a test Bitrix24 with the *Test* button. Make sure that the website with all pages from the archive has appeared and that the blocks of the applications from the retained list are displayed. If the texts contain emojis, check that they were imported without distortion.

## Marketplace Applications in a Website Template

While building the website before the export, the developer can install and use applications from the Bitrix24 Marketplace that add non-standard layout blocks. This way the template developer works on the structure and content of the website and uses ready-made design blocks provided by applications.

The list of the applications used is retained in the archive during the export. It includes the applications whose blocks are placed on the website pages and the applications that created the pages themselves.

## Continue Your Exploration

- [{#T}](./index.md)
- [{#T}](./vertical-crm-installation.md)
- [{#T}](./smart-scripts-installation.md)
- [{#T}](../../market/preparing-to-publish/requirements-sites.md)