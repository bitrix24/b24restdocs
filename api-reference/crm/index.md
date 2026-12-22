# CRM: Overview of Sections and Methods

CRM methods manage the Bitrix24 customer base: leads, deals, contacts, companies, estimates, invoices, and SPAs. They create and update items, move them through pipelines and stages, record the history of work in the timeline, generate documents, and launch automation.

CRM methods in REST 3.0 are intended for new development, and they are called at the `/rest/api/` address. The methods of the [previous API version](./previous-api.md) are called at the `/rest/` address and are kept to support existing integrations.

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Quick navigation: [all sections and methods](#all-methods)
>
> User documentation: [CRM implementation steps](https://helpdesk.bitrix24.com/open/23477678/)

## Which API Version to Choose {#choose}

#|
|| **If you need to** | **Open the section** ||
|| Start a new integration: work with CRM and SPA items, SPA types, their fields, pipelines and stages, products, requisites, addresses, activities, change history, the recycle bin, card views, and CRM settings | [REST 3.0 Methods](#method-groups) ||
|| Collect requests from a website and create CRM objects from them | [CRM Forms](./form/index.md) ||
|| Work with the timeline, documents, automation, and other sections that are not available in REST 3.0 | [Sections Available Only in the Previous Version](#no-rest-v3) ||
|| Support an existing integration built on methods at the `/rest/` address | [Previous API Version](./previous-api.md) ||
|| Migrate an integration from the methods of the previous version to REST 3.0 | [Migrating to the New CRM Methods](./migration.md) ||
|#

## Object Type in the Method Name {#method-name}

In REST 3.0, the object type is part of the method name: `crm.<type>.<action>`. For example, `crm.deal.add` creates a deal, and `crm.smartprocess1038.add` creates an SPA item with the type ID `1038`. That is why the documentation has one page per action for all types, and each page starts with a table that lists the full method name for every type.

#|
|| **Object type** | **Segment in the method name** | **Example** ||
|| Deal | `deal` | `crm.deal.list` ||
|| Lead | `lead` | `crm.lead.list` ||
|| Contact | `contact` | `crm.contact.list` ||
|| Company | `company` | `crm.company.list` ||
|| Estimate | `quote` | `crm.quote.list` ||
|| Invoice | `smartinvoice` | `crm.smartinvoice.list` ||
|| My company | `mycompany` | `crm.mycompany.list` ||
|| CRM document | `smartdocument` | `crm.smartdocument.productrow.list` ||
|| B2E document | `smartb2edocument` | `crm.smartb2edocument.detailpagelayout.list` ||
|| SPA | `smartprocess<entityTypeId>` | `crm.smartprocess1038.list` ||
|#

The SPA type ID `entityTypeId` is returned by the [crm.smartprocess.list](./rest-v3/smart-process-types/crm-smart-process-list-rest-v3.md) method.

The method name is written in lowercase: `crm.smartinvoice.add` and `crm.deal.productrow.list`, not `crm.smartInvoice.add` and `crm.deal.productRow.list`. A method with different casing or with a type that does not exist, for example `crm.smartprocess99999.add`, returns the `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION` error with status 404.

## System Field Visibility {#system-field-visibility}

The "Field visibility" setting lets an administrator restrict which users can see a configurable CRM system field. For deals and SPAs, the restriction can be set in a specific pipeline or at the "All pipelines" level. Leads and estimates have no pipelines, so the common level applies. Contacts and companies have no "All pipelines" level: the setting applies only in the selected category, including the category of regular contacts or companies.

Restrictions apply only if an administrator has configured field visibility. They do not apply to Bitrix24 administrators and CRM administrators, and the permission to configure visibility does not exempt a user from them. Not every system field can be hidden: for example, a deal can hide `TYPE_ID`, `SOURCE_ID`, `COMMENTS`, and UTM tags, but not `ID`, `TITLE`, `STAGE_ID`, `OPPORTUNITY`, or `ASSIGNED_BY_ID`.

How a hidden field affects requests:

- **Methods of the previous version**, such as `crm.deal.*`, `crm.lead.*`, and `crm.item.*`, treat a hidden field as unknown. `*.fields` does not return its description, and `*.get` and `*.list` do not return its value, even if the field is specified in `select`. `filter` conditions and `order` keys on it are silently discarded. Writing a hidden field with the add and update methods is not blocked
- **REST 3.0** returns the `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION` error with HTTP status 400 for a filter or `select` on a hidden field

Specifics of individual methods, such as `crm.activity.update` and `crm.duplicate.findbycomm`, are described on their pages.

## Methods Available for Each Object Type {#method-groups}

Not every group of REST 3.0 methods is available for every type. For example, only deals, estimates, and SPAs have stages, and only contacts and companies have requisites.

#|
|| **Method group** | **deal** | **lead** | **contact** | **company** | **quote** | **smartinvoice** | **mycompany** | **smartdocument** | **smartb2edocument** | **smartprocess** ||
|| [Items](./rest-v3/items/index.md) | + | + | + | + | + | + | + | — | — | + ||
|| [Primary contact](./rest-v3/items/crm-entity-set-primary-contact-rest-v3.md) `setprimarycontact` | + | + | — | — | + | + | — | + | + | + ||
|| [Primary company of a contact](./rest-v3/items/crm-contact-set-primary-company-rest-v3.md) `setprimarycompany` | — | — | + | — | — | — | — | — | — | — ||
|| [Item permissions](./rest-v3/items/crm-entity-permissions-get-rest-v3.md) `permissions.get` | + | + | + | + | + | + | — | — | — | + ||
|| [Deal creation from an estimate](./rest-v3/items/crm-quote-convert-rest-v3.md) `convert` | — | — | — | — | + | — | — | — | — | — ||
|| [Invoice or estimate creation from a deal](./rest-v3/items/crm-deal-convert-rest-v3.md) `convert` | + | — | — | — | — | — | — | — | — | — ||
|| [Lead conversion](./rest-v3/items/crm-lead-convert-rest-v3.md) `convert` | — | + | — | — | — | — | — | — | — | — ||
|| Default my company [getdefault](./rest-v3/items/crm-my-company-get-default-rest-v3.md), [setdefault](./rest-v3/items/crm-my-company-set-default-rest-v3.md) | — | — | — | — | — | — | + | — | — | — ||
|| [Field descriptions](./rest-v3/fields/index.md) `field.get`, `field.list` | + | + | + | + | + | + | + | — | — | + ||
|| [Custom fields and required fields](./rest-v3/fields/index.md) | + | + | + | + | + | + | — | — | — | + ||
|| [Pipelines](./rest-v3/categories/index.md) | + | — | + | + | — | — | — | — | — | + ||
|| [Stages](./rest-v3/categories/index.md) | + | — | — | — | + | — | — | — | — | + ||
|| [Product items](./rest-v3/product-rows/index.md) | + | + | — | — | + | + | — | + | — | + ||
|| [Requisites and bank details](./rest-v3/requisites/index.md) | — | — | + | + | — | — | — | — | — | — ||
|| [Client requisites](./rest-v3/requisites/index.md) | + | — | — | — | + | + | — | + | — | + ||
|| [My company requisites](./rest-v3/requisites/index.md) | + | — | — | — | — | + | — | — | — | — ||
|| [Addresses](./rest-v3/addresses/index.md) | — | + | + | + | — | — | — | — | — | — ||
|| [Card views](./rest-v3/detail-page-layout/index.md) | + | + | + | + | + | + | — | + | + | + ||
|| [Activities](./rest-v3/activities/index.md) | + | + | + | + | + | + | — | + | — | + ||
|| [To-do activities](./rest-v3/activities/index.md) | + | + | + | + | — | + | — | — | — | + ||
|| [Activity counters](./rest-v3/activities/crm-entity-activity-counter-list-rest-v3.md) | + | + | + | + | + | + | — | — | — | + ||
|| [Calls and Open Channel chats](./rest-v3/activities/index.md) | + | + | + | + | + | + | — | + | — | + ||
|| [SMS](./rest-v3/activities/index.md) | + | + | + | + | + | + | — | + | — | + ||
|| [Timeline Comments](./rest-v3/timeline-comments/index.md) | + | + | + | + | + | + | + | + | + | + ||
|| [Item copy](./rest-v3/items/crm-entity-copy-rest-v3.md) `copy` | + | + | + | + | + | + | + | — | — | + ||
|| [Duplicate merge](./rest-v3/items/crm-entity-duplicate-merge-rest-v3.md) `duplicate.merge` | + | + | + | + | + | + | — | — | — | + ||
|| [Change history](./rest-v3/history/index.md) | + | + | + | + | — | + | — | — | — | + ||
|| [Stage history](./rest-v3/history/index.md) | + | + | — | — | — | + | — | — | — | + ||
|| [Recurring items](./rest-v3/recurring/index.md) | + | — | — | — | — | + | — | — | — | + ||
|#

[SPA types](./rest-v3/smart-process-types/index.md), [directories](./rest-v3/dictionaries/index.md), the [CRM recycle bin](./rest-v3/recyclebin/index.md), [lead mode](./rest-v3/lead-mode/index.md), [digital workplaces](./automated-solution/index.md), [email templates](./rest-v3/email-templates/index.md), [repeat sales segments](./rest-v3/repeat-sale-segments/index.md), [CRM settings](./rest-v3/settings/index.md), [document template numerators](./rest-v3/document-template-numerators/index.md), and the [CRM exceptions list](./rest-v3/blacklist/index.md) are not tied to an object type: `crm.smartprocess.*`, `crm.dictionary.<directory>.*`, `crm.recyclebin.*`, `crm.lead.isenabled`, `crm.lead.enable`, `crm.lead.disable`, `crm.automatedsolution.*`, `crm.emailtemplate.*`, `crm.repeatsale.segment.*`, `crm.settings.*`, `crm.document.template.numerator.*`, `crm.blacklist.*`.

The exact list of methods available in your Bitrix24 is returned by the [OpenAPI documentation](../rest-v3.md#openapi).

### SPA Methods Depend on the Type Settings

For an SPA, a "+" in the table means that the group is available when the corresponding type setting is enabled:

- without pipelines `isCategoriesEnabled`, there are no pipeline or stage methods
- without stages `isStagesEnabled`, there are no stage methods
- without products `isLinkWithProductsEnabled`, there are no product item methods
- without client linking `isClientEnabled`, there is no `setprimarycontact` method

The set of fields also depends on the settings. The fields that disappear without each setting are described on the [SPA fields](./rest-v3/items/fields-smart-process.md) page.

## How to Get Started

1. Determine the object type and the method name from the [Object Type in the Method Name](#method-name) table. For an SPA, retrieve `entityTypeId` with the [crm.smartprocess.list](./rest-v3/smart-process-types/crm-smart-process-list-rest-v3.md) method
2. Look up the fields of the type on its fields page, for example [Deal fields](./rest-v3/items/fields-deal.md), or with the [crm.&lt;type&gt;.field.list](./rest-v3/fields/crm-entity-field-list-rest-v3.md) method
3. Create an item with the [crm.&lt;type&gt;.add](./rest-v3/items/crm-entity-add-rest-v3.md) method
4. Retrieve items with the [crm.&lt;type&gt;.list](./rest-v3/items/crm-entity-list-rest-v3.md) method. Without the `select` parameter, the `get` and `list` methods return only `id`, so list the fields you need in `select`
5. Add products, requisites, or addresses to the item with the methods of the corresponding group from the [overview of methods](#rest-v3)

How to authorize a request with a webhook or an application token, what `result.item` and `result.items` look like, how to page through lists with the `pagination` parameter, how to call methods in a batch, and how to repeat a request without creating duplicates is described in the REST 3.0 overview: see [How to Call the New Version](../rest-v3.md#call), [Unified Response Format](../rest-v3.md#response), [List Parameters](../rest-v3.md#list-params), [Batch Call](../rest-v3.md#batch), and [Repeated Calls Without Duplicates](../rest-v3.md#idempotency).

REST 3.0 returns an error in the `error` object with the `code` and `message` fields. Validation errors also include the `validation` array, which specifies which field failed validation and why. Methods of the previous version return an error in the `error` and `error_description` fields.

In REST 3.0, a lack of permissions does not always arrive as a separate error. If the user does not have permission to read an item, the method returns `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, just as for a nonexistent `id`. A denial of the update permission, such as `CRM_ITEM_UPDATE_ACCESS_DENIED` in [crm.&lt;type&gt;.update](./rest-v3/items/crm-entity-update-rest-v3.md), arrives in the `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION` validation error with status 400. Errors of a specific method are listed on its page, and the common REST API codes and how to handle them are described in the [Error Codes](../../error-codes.md) article.

How REST 3.0 differs from the previous version and how to migrate an existing integration to it is described on the [Migrating to the New CRM Methods](./migration.md) page.

{% note tip "Typical use-cases and scenarios" %}

- [How to add a custom field to a Smart Process](../../tutorials/field-types/how-to-add-user-field-to-spa.md)
- [How to create a new funnel with stages in a Smart Process](../../tutorials/crm/how-to-add-crm-objects/how-to-add-category-to-spa.md)
- [How to add an activity to a contact card](../../tutorials/crm/how-to-add-crm-objects/how-to-add-activity-to-contact.md)
- [How to add a template and create a document based on it](../../tutorials/crm/how-to-add-crm-objects/how-to-generate-documents.md)
- [All CRM tutorials](../../tutorials/crm/index.md)

{% endnote %}

## Widgets

An application can be embedded into a CRM entity card or list — as its own tab, as a menu item of a card, a list, or analytics, as a button above the timeline, or in sales funnels. All the placements and the parameters passed to the handler are collected in the section [Widgets in CRM: Overview of Placements](../widgets/crm/index.md).

## Relationships with Other Entities

CRM entities are linked to Bitrix24 users, tasks, the product catalog, telephony, and CRM forms.

**Users.** The person responsible for the CRM object is stored in the `assignedById` field in REST 3.0 and universal methods and in the `ASSIGNED_BY_ID` field in entity methods. User data can be retrieved using the [user.get](../user/user-get.md) or [user.search](../user/user-search.md) methods.

**Tasks.** Tasks are linked to CRM entities through the multiple field `UF_CRM_TASK`. It takes an array of identifiers prefixed with the entity type, for example `["D_10", "C_7"]`. The prefixes are listed in the article [Data Types and Structure of Objects](./data-types.md#object_type). The relationship is recorded when creating a task using the [tasks.task.add](../tasks/tasks-task-add.md) method, and it can be read using the [tasks.task.get](../tasks/tasks-task-get.md) method. For the field to accept Smart Process items, enable task linking for the entity type with the `linkedUserFields` parameter in the REST 3.0 method [crm.smartprocess.update](./rest-v3/smart-process-types/crm-smart-process-update-rest-v3.md) or in the previous-version method [crm.type.update](./universal/user-defined-object-types/crm-type-update.md).

**Catalog.** Product items in deals and estimates are sourced from the product catalog. Products can be managed using the [catalog.product.*](../catalog/product/index.md) methods.

**Telephony.** Calls create activities in the CRM timeline. The [telephony.externalcall.finish](../telephony/telephony-external-call-finish.md) method ends the call and returns the identifier of the created activity in the `CRM_ACTIVITY_ID` parameter.

**CRM forms.** Submitting a CRM form creates a lead, a deal, an estimate, or an SPA item. Forms are created and configured with the REST 3.0 methods [crm.form.*](./form/index.md).

## Overview of Sections and Methods {#all-methods}

> Scope: [`crm`](../scopes/permissions.md)
>
> Who can execute the method: depending on the method

### REST 3.0 Methods {#rest-v3}

#|
|| **Section** | **What the methods do** ||
|| [SPA Types](./rest-v3/smart-process-types/index.md) | Create, update, and retrieve SPA types and the description of their fields. The type ID `entityTypeId` is required for the method name, for example `crm.smartprocess1038.add` ||
|| [Items](./rest-v3/items/index.md) | Create, copy, update, retrieve, count, merge, and delete CRM items, work with multiple fields, the primary contact, and the primary company of a contact, return user permissions for an item, create a deal from an estimate, create an invoice or an estimate from a deal, convert a lead, and return and set the default my company. This section also has the methods for vendor companies and contacts and for signing contacts, and the fields page for each object type ||
|| [Field Management](./rest-v3/fields/index.md) | Return field descriptions, create custom fields and list values, and set required fields ||
|| [Pipelines and Stages](./rest-v3/categories/index.md) | Create and configure pipelines and stages of deals and SPAs, pipelines of contacts and companies, and stages of estimates ||
|| [Product Items](./rest-v3/product-rows/index.md) | Add, update, and replace products in deals, leads, estimates, invoices, documents, and SPAs ||
|| [Recurring Items](./rest-v3/recurring/index.md) | Create and configure templates from which Bitrix24 creates deals, invoices, and SPA items on a schedule, and create an item from a template right away ||
|| [Requisites](./rest-v3/requisites/index.md) | Work with requisites, bank details, and requisite addresses of contacts and companies, and link client and my company requisites to items ||
|| [Addresses](./rest-v3/addresses/index.md) | Work with addresses of contacts, companies, and leads ||
|| [Card Views](./rest-v3/detail-page-layout/index.md) | Configure the sections and fields of the item card, select the view for a user, and set the common view ||
|| [Activities](./rest-v3/activities/index.md) | Retrieve, complete, and delete activities, manage activity links to items, create and update To-do activities, return activity counters, send and read emails and SMS, and read item calls and Open Channel chats. Activities of other types are created by the [timeline](./timeline/index.md) methods of the previous version ||
|| [Timeline Comments](./rest-v3/timeline-comments/index.md) | Add and retrieve comments in the item timeline. Comments are updated and deleted by the [crm.timeline.comment.*](./timeline/comments/index.md) methods of the previous version ||
|| [Change History](./rest-v3/history/index.md) | Retrieve the history of item field and stage changes ||
|| [CRM Recycle Bin](./rest-v3/recyclebin/index.md) | Retrieve deleted CRM items and restore them ||
|| [Directories](./rest-v3/dictionaries/index.md) | Return and modify CRM directories: deal and contact types, sources, salutations, industries, and others ||
|| [Lead Mode](./rest-v3/lead-mode/index.md) | Check, enable, and disable leads in CRM ||
|| [Email Templates](./rest-v3/email-templates/index.md) | Retrieve the CRM email templates available to the user for an object type ||
|| [Repeat Sales Segments](./rest-v3/repeat-sale-segments/index.md) | Retrieve the AI-assisted repeat sales segments used to create deals ||
|| [CRM Settings](./rest-v3/settings/index.md) | Retrieve and update general CRM settings: the default section view, access to new items, the recycle bin, duplicate control, CoPilot features, and more ||
|| [Document Template Numerators](./rest-v3/document-template-numerators/index.md) | Create, update, retrieve, count, and delete the numerators that set CRM document numbers ||
|| [CRM Exceptions](./rest-v3/blacklist/index.md) | Add, retrieve, and delete phone numbers and email addresses for which CRM does not create leads and deals. A separate method adds the phone numbers and email addresses of a CRM item to the exceptions list ||
|| [Digital Workplaces](./automated-solution/index.md) | Create, update, delete, and retrieve digital workplaces and their SPAs. The section also contains the previous-version `crm.automatedsolution.*` methods at the `/rest/` address ||
|| [CRM Forms](./form/index.md) | Create, configure, enable, and delete CRM forms, and retrieve the code for embedding a form on a website ||
|#

### Sections Not Available in REST 3.0 {#no-rest-v3}

These methods are called at the previous version address `/rest/`.

#|
|| **Section** | **What the methods do** ||
|| [SPA Types](./universal/user-defined-object-types/index.md) | Delete SPA types and return the internal type `id`. SPA types can be created, updated, and retrieved with the [REST 3.0 methods](./rest-v3/smart-process-types/index.md) ||
|| [Timeline and Activities](./timeline/index.md) | Create activities, comments, log entries, and other timeline items ||
|| [Document Generator](./document-generator/index.md) | Generate documents from templates and manage templates and numerators. Numerators can also be managed with [REST 3.0 methods](./rest-v3/document-template-numerators/index.md) ||
|| [CRM Automation](./automation/index.md) | Run webhook triggers and register application triggers ||
|| [Currencies](./currency/index.md) | Manage CRM currencies, the base currency, and localization ||
|| [Call Lists](./call-list/index.md) | Create call lists and manage their statuses ||
|| [Finding and Merging Duplicates](./duplicates/index.md) | Find and merge duplicate CRM records. In a new integration, you can merge duplicates with the REST 3.0 method [crm.&lt;type&gt;.duplicate.merge](./rest-v3/items/crm-entity-duplicate-merge-rest-v3.md); duplicate search by phone and email is available only here ||
|| [Sales Intelligence](./tracking/index.md) | Create traces and link CRM objects to lead sources ||
|| [Stage Movement History](./crm-stage-history-list.md) | Returns the history of item movement through stages. For deals, leads, invoices, and SPAs, the stage history is returned by the REST 3.0 method [crm.&lt;type&gt;.stagehistory.list](./rest-v3/history/crm-entity-stage-history-list-rest-v3.md) ||
|#

### Previous API Version

The universal methods `crm.item.*`, the methods of deals, leads, contacts, companies, and estimates, requisites, the `crm.status.*` directories, and auxiliary objects are kept to support existing integrations. They are collected in the [Previous API Version](./previous-api.md) section. The CRM mode, classic or simple, is returned by the [crm.settings.mode.get](./crm-settings-mode-get.md) method.
