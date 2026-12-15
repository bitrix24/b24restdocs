# Installation of Industry-Specific CRMs

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

An industry-specific CRM is a configuration solution: a set of CRM settings saved into a single zip archive. The archive holds deal pipelines, lead stages, custom fields of CRM objects, and the settings of Automation rules and workflows. The solution works without the REST API — Bitrix24 applies the settings from the archive on its own.

The developer configures the CRM on their own Bitrix24, exports the settings to a zip archive, uploads it to the application card, and publishes the solution in the Bitrix24 Marketplace. From there, the platform installs the solution on the customer’s Bitrix24 itself.

This page covers preparing and publishing the solution. Configuring the CRM itself — creating pipelines, fields, and Automation rules — is described in the user documentation [CRM Implementation Steps](https://helpdesk.bitrix24.com/open/23477678/).

## When an Industry-Specific CRM Fits

An industry-specific CRM fits when the solution consists of settings alone and requires no code of its own: for example, a ready-made workflow for a car service, a clinic, or a real estate agency.

If the solution needs its own code and REST API calls, choose a mass-market application. If it needs Automation rules outside the pipelines, choose smart scripts; if it is a ready-made website, choose site templates. All the options and their installation order are collected in the [{#T}](./index.md) article.

## What You Need Before You Start

- **Permissions.** Only a Bitrix24 administrator can export and upload CRM settings.
- **Solution requirements.** Which CRM settings can be included in an industry-specific CRM and what the moderator checks is described in the [{#T}](../../market/preparing-to-publish/requirements-vertical-crm.md) article.
- **Developer’s area.** The application card is created in the Developer’s area — the procedure is described in the [{#T}](../../market/preparing-to-publish/how-to-add-app.md) article.

## How to Prepare an Industry-Specific CRM

1. Configure the CRM on your own Bitrix24: pipelines and stages, custom fields of objects, Automation rules, and workflows.

2. Export the settings into a zip archive. Open *CRM > Deals*, click the gear icon, and select *Solution presets*. In the *CRM solution presets* window, in the *Share your preset* block, click *Export*.

3. Upload the zip archive to the application card in the Developer’s area — the procedure is described in the [{#T}](../../market/preparing-to-publish/how-to-add-app.md) article.

4. Publish the solution in the [Bitrix24 Marketplace](../../market/index.md). The publication requirements are collected in the [{#T}](../../market/preparing-to-publish/publication-requirements.md) article.

## How the Installation Runs

The customer starts the installation from the solution card in the Bitrix24 Marketplace with the *Install* button. Before publication, the developer tests the installation the same way: the *Test* button in the solution card in the Developer’s area opens the specified Bitrix24 with the solution card in the Marketplace.

The target Bitrix24 then installs the solution automatically, and nothing is required from the developer. It:

1. downloads the archive from the Developer’s area
2. unpacks the archive
3. applies the settings from the archive files

{% note warning "" %}

An industry-specific CRM replaces the customer’s CRM settings: pipelines and stages, custom fields, Automation rules, triggers, and workflows. Existing leads and deals are deleted during installation, so Bitrix24 asks to confirm the data deletion. State in the solution description that the customer needs to export deals and leads before installation and import them back afterwards.

{% endnote %}

To check the result, install the solution on a test Bitrix24 with the *Test* button. Make sure that the settings from the archive have appeared in the CRM: deal pipelines, lead stages, custom fields, Automation rules, and workflows, and that the applications from the retained list are installed.

## Marketplace Applications in an Industry-Specific CRM

While configuring the CRM before the export, the developer can install and use applications from the Bitrix24 Marketplace. For example, they can reuse non-standard Automation rules from a ready-made solution, or connect an application that formats customer phone numbers. This way the developer of an industry-specific CRM focuses on the business logic and reuses existing Automation rules and integrations.

The list of the applications used is retained in the zip archive during the export. On import, the applications from this list are installed automatically on the target Bitrix24.

## Continue Your Exploration

- [{#T}](./smart-scripts-installation.md)
- [{#T}](./site-templates-installation.md)
- [{#T}](./index.md)
- [{#T}](../../market/preparing-to-publish/requirements-vertical-crm.md)