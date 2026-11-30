# e-Signature: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Bitrix24 e-Signature allows you to sign HR documents with employees using a digital signature. This signature is equivalent to a handwritten one and complies with legal requirements.

> Quick navigation: [all methods and events](#all-methods)
>
> User documentation:
> - [Bitrix24 e-Signature for HR: service for signing HR documents](https://helpdesk.bitrix24.com/open/20687576/)
> - [Configure access permissions to e-Signature for HR](https://helpdesk.bitrix24.com/open/21579950/)

The `sign.b2e.*` methods work with documents in e-Signature. Use them to send a document for signing, retrieve document data, retrieve a list of the company's signing providers, and retrieve lists of signed documents.

The `sign.b2e.template.*` and `sign.b2e.legal.*` methods belong to [REST 3.0](../rest-v3.md). They send documents to employees using ready-made company templates and store personal details in the employee profile.

The `sign.b2e.provider.*` methods connect your own signing providers to Bitrix24. They are called by an administrator. The methods work only if e-Signature for HR is available on Bitrix24.

The `humanresources.hcmlink.*` methods manage e-Signature integration data with HR systems through HCM Link: companies, employees, mappings, and field values.

The [sign.b2e.document.send](./sign-b2e-document-send.md), [sign.b2e.document.get](./sign-b2e-document-get.md), and [sign.b2e.company.provider.list](./sign-b2e-company-provider-list.md) methods, as well as the REST 3.0 `sign.b2e.template.*` and `sign.b2e.legal.*` methods, work both in an [application](../../settings/app-installation/index.md) and via an [inbound webhook](../../local-integrations/local-webhooks.md). The other methods in this section, including `humanresources.hcmlink.*`, are available only to applications: they reject calls made through a webhook with the `WRONG_AUTH_TYPE` error.

## How to Select a Method Group

#|
|| **If You Need To** | **Use** ||
|| Send documents for signing and retrieve signing information | `sign.b2e.*` methods ||
|| Send an employee a document using a ready-made company template or template bundle | [sign.b2e.template.*](#templates) methods ||
|| Fill in personal details in the employee profile: position, Social Security number, Taxpayer ID | [sign.b2e.legal.*](#legal) methods ||
|| Connect your own signing provider to Bitrix24 | [sign.b2e.provider.*](#providers) methods ||
|| Track changes in document and signing participant statuses | `OnSignB2e*` events ||
|| Transfer data from an HR system to fill e-Signature documents | [humanresources.hcmlink.*](./hcm-link/index.md) methods ||
|#

## Link to Other Objects

**CRM company.** The e-Signature document is sent on behalf of a company. In the `sign.b2e.document.send` and `sign.b2e.company.provider.list` methods, you can specify the company using `company.crmId` or `companyCrmId`. This is the identifier of the CRM company connected as "my company". You can retrieve it using the [crm.item.list](../crm/universal/crm-item-list.md) method with the `entityTypeId = 4` parameter and the `isMyCompany = Y` filter.

**Signing provider.** The methods work with providers at two levels. The [sign.b2e.company.provider.list](./sign-b2e-company-provider-list.md) method shows the providers connected to a specific company. Take `uid` from its response to pass the provider in the `companyProviderUid` parameter of the [sign.b2e.document.send](./sign-b2e-document-send.md) method. The [sign.b2e.provider.*](#providers) methods manage the list of external Bitrix24 providers: they register the provider service, its pages, and its public key. An external provider has a numeric `id`. It cannot be used to send a document: `companyProviderUid` takes `uid` from the `sign.b2e.company.provider.list` response.

**Employee and user.** Signing participants and the responsible person are linked to Bitrix24 users through `userId`. If the company is connected to HCM Link, you can pass the employee's `employeeId` or `employeeCode` from the HR system instead of `userId`.

**HCM Link.** The integration with HR systems transfers companies, employees, and field values for e-Signature documents. If a document is sent using HCM Link data, the `sign.b2e.*` methods are linked to the [humanresources.hcmlink.*](./hcm-link/index.md) methods.

**Document file.** The [sign.b2e.document.send](./sign-b2e-document-send.md) method accepts a Base64-encoded file in the `files[].fileContent` parameter. Supported formats are PDF, DOCX, DOC, RTF, ODT, JPG, and PNG. After signing, the file can be retrieved from the user's signed document lists or from the company safe. If the document is linked to HCM Link, signed file data can be retrieved using the [sign.b2e.hcmlink.document.get](./sign-b2e-hcmlink-document-get.md) method by the signing participant identifier.

**Signing statuses.** The `OnSignB2eDocumentStatusChanged` and `OnSignB2eMemberStatusChanged` events report changes in document and participant statuses. The `OnSignHcmLinkB2eDocumentSigned` event reports that a document linked to HCM Link has been signed. Document details can be retrieved using the [sign.b2e.document.get](./sign-b2e-document-get.md) method by `uid`.

## How to Get Started

1. Retrieve the company's signing providers using the [sign.b2e.company.provider.list](./sign-b2e-company-provider-list.md) method and take the `uid` of the required provider
2. Send the document for signing using the [sign.b2e.document.send](./sign-b2e-document-send.md) method. Retain the document `uid` from the response
3. Subscribe to the [OnSignB2eDocumentStatusChanged](./events/on-sign-b2e-document-status-changed.md) event to find out when the document status changes
4. Retrieve the statuses of the document and its participants using the [sign.b2e.document.get](./sign-b2e-document-get.md) method by `uid`. Links to signed files are returned in the `file_url` field by the [sign.b2e.personal.tail](./sign-b2e-personal-tail.md) and [sign.b2e.mysafe.tail](./sign-b2e-mysafe-tail.md) methods

## Limitations

- The methods work only if e-Signature for HR is available on Bitrix24
- The `sign.b2e.document.send` method accepts a single PDF file encoded in Base64. You cannot send multiple files in one document
- Method permissions depend on the user's permissions in e-Signature for HR: documents can be sent by a user with permission to create documents in e-Signature for HR, and the company safe is available to a user with access to the "Company Safe" section

## Scope Features

**sign.b2e** — used in methods for working with e-Signature documents, external signing provider methods, and signing events.

**crm** — used in the methods:
- [sign.b2e.document.send](./sign-b2e-document-send.md)
- [sign.b2e.document.get](./sign-b2e-document-get.md)
- [sign.b2e.company.provider.list](./sign-b2e-company-provider-list.md)

**humanresources.hcmlink** — used:

- in [sign.b2e.document.send](./sign-b2e-document-send.md) and [sign.b2e.company.provider.list](./sign-b2e-company-provider-list.md) if the application passes HCM Link data: `company.uuid`, `members.employeeCode`, `members.employeeId`, `responsible.employeeCode`, `responsible.employeeId`, `companyUuid`
- in e-Signature integration methods with HR systems. The detailed scenario is described in [e-Signature Integration with HR Systems](./hcm-link/index.md)

## Overview of Methods and Events {#all-methods}

### e-Signature Documents

> Scope: [`sign.b2e`](../scopes/permissions.md)
>
> Who can execute the method: depends on the method

{% list tabs %}

- Methods

    #| 
    || **Method** | **Description** ||
    || [sign.b2e.document.send](./sign-b2e-document-send.md) | Sends a document for signing ||
    || [sign.b2e.document.get](./sign-b2e-document-get.md) | Retrieves information about the document and signing participants ||
    || [sign.b2e.hcmlink.document.get](./sign-b2e-hcmlink-document-get.md) | Retrieves data of a signed document linked to HCM Link ||
    || [sign.b2e.company.provider.list](./sign-b2e-company-provider-list.md) | Returns a list of the company's signing providers ||
    || [sign.b2e.personal.tail](./sign-b2e-personal-tail.md) | Returns a list of signed documents for the user ||
    || [sign.b2e.mysafe.tail](./sign-b2e-mysafe-tail.md) | Returns a list of signed documents in the company's safe ||
    |#

- Events

    #| 
    || **Event** | **Triggered** ||
    || [OnSignB2eDocumentStatusChanged](./events/on-sign-b2e-document-status-changed.md) | When the status of the document changes ||
    || [OnSignB2eMemberStatusChanged](./events/on-sign-b2e-member-status-changed.md) | When the status of a signing participant changes ||
    || [OnSignHcmLinkB2eDocumentSigned](./events/on-sign-hcm-link-b2e-document-signed.md) | When a document linked to HCM Link is signed ||
    |#

{% endlist %}

### Templates and Bundles {#templates}

> Scope: [`sign.b2e`, `crm`](../scopes/permissions.md)
>
> Who can execute the method: depends on the method

These methods belong to REST 3.0 and are called at the `/rest/api/` address.

#|
|| **Method** | **Description** ||
|| [sign.b2e.template.list](./sign-b2e-template-list.md) | Returns company templates you can send a document with ||
|| [sign.b2e.template.send](./sign-b2e-template-send.md) | Sends an employee a document using a template ||
|| [sign.b2e.template.folder.tail](./sign-b2e-template-folder-tail.md) | Returns a list of template bundles ||
|| [sign.b2e.template.folder.get](./sign-b2e-template-folder-get.md) | Returns the templates of a bundle ||
|#

### Personal Details {#legal}

> Scope: [`sign.b2e`, `user`](../scopes/permissions.md)
>
> Who can execute the method: depends on the method

These methods belong to REST 3.0 and are called at the `/rest/api/` address.

#|
|| **Method** | **Description** ||
|| [sign.b2e.legal.field.list](./sign-b2e-legal-field-list.md) | Returns a list of personal details fields ||
|| [sign.b2e.legal.profile.update](./sign-b2e-legal-profile-update.md) | Stores personal details in the employee profile ||
|#

### External Signing Providers {#providers}

> Scope: [`sign.b2e`](../scopes/permissions.md)
>
> Who can execute the method: administrator

#|
|| **Method** | **Description** ||
|| [sign.b2e.provider.add](./sign-b2e-provider-add.md) | Connects an external signing provider ||
|| [sign.b2e.provider.update](./sign-b2e-provider-update.md) | Updates the data of an external signing provider ||
|| [sign.b2e.provider.tail](./sign-b2e-provider-tail.md) | Returns a list of external signing providers ||
|| [sign.b2e.provider.delete](./sign-b2e-provider-delete.md) | Disconnects an external signing provider ||
|#

### Integration with HR Systems

> Scope: [`humanresources.hcmlink`](../scopes/permissions.md)
>
> Who can execute the method: depends on the method

#|
|| **Method** | **Description** ||
|| [humanresources.hcmlink.company.add](./hcm-link/humanresources-hcmlink-company-add.md) | Adds a company from an HR system ||
|| [humanresources.hcmlink.company.update](./hcm-link/humanresources-hcmlink-company-update.md) | Updates a company from an HR system and the list of its fields ||
|| [humanresources.hcmlink.company.list](./hcm-link/humanresources-hcmlink-company-list.md) | Retrieves a list of companies from an HR system ||
|| [humanresources.hcmlink.company.user.list](./hcm-link/humanresources-hcmlink-company-user-list.md) | Retrieves companies from an HR system linked to the current user ||
|| [humanresources.hcmlink.company.delete](./hcm-link/humanresources-hcmlink-company-delete.md) | Deletes a company from the HCM Link integration ||
|| [humanresources.hcmlink.employee.set](./hcm-link/humanresources-hcmlink-employee-set.md) | Transfers a list of employees from an HR system ||
|| [humanresources.hcmlink.employee.list](./hcm-link/humanresources-hcmlink-employee-list.md) | Retrieves a list of mapped employees from the HR system and Bitrix24 ||
|| [humanresources.hcmlink.field.value.set](./hcm-link/humanresources-hcmlink-field-value-set.md) | Transfers HR system field values for employees ||
|| [humanresources.hcmlink.job.update](./hcm-link/humanresources-hcmlink-job-update.md) | Updates a synchronization job ||
|| [humanresources.hcmlink.job.status.get](./hcm-link/humanresources-hcmlink-job-status-get.md) | Checks whether a synchronization job is active ||
|#
