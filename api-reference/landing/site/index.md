# Sites: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

A site in Bitrix24 is a container for pages. It stores the address and domain, the design theme, analytics counters, folders, and special pages. Use the `landing.site.*` methods when an integration needs to create a site or a store, find sites by filter, change their settings, publish them, move them to the trash, or export them. Site pages and access permissions are managed by methods from other sections, the links to them are below.

> Quick navigation: [all methods](#all-methods)
>
> User documentation: [Create and configure your Bitrix24 site](https://helpdesk.bitrix24.com/open/25743741/)

## Site Types

The site type is stored in the `TYPE` field: a site, an online store, the Bitrix24 main page, or a knowledge base. The type determines the internal `scope` parameter in the methods. Type values and the rules for passing `scope` are described in the article [Working with Site Types and Scopes](../types.md).

## Getting Started with a Site

1. Create a site using the [landing.site.add](./landing-site-add.md) method or get an existing site using [landing.site.getList](./landing-site-get-list.md)
2. Add pages using [landing.landing.*](../page/methods/index.md) methods
3. If needed, group pages into folders, see [Site Pages and Folders](#pages-folders) for details
4. Publish the site, see [Site Publication](#publication) for details. The [landing.site.getPublicUrl](./landing-site-get-public-url.md) method returns the public address of the site
5. Configure access rights using the methods in the [Access Rights in Websites and Stores](../rights/index.md) section

## Site Fields {#fields}

Site fields fall into two groups:

- base fields — the title, address, type, domain, publication status, trash flag, and special pages. Pass them in the `fields` parameter of the [landing.site.add](./landing-site-add.md) and [landing.site.update](./landing-site-update.md) methods and retrieve them with the [landing.site.getList](./landing-site-get-list.md) method. They are described in the article [Site Fields](./base-fields.md)
- additional fields — the theme, fonts, background, analytics counters, and custom code. Pass them in the `fields.ADDITIONAL_FIELDS` object of the same methods and retrieve them with the [landing.site.getadditionalfields](./landing-site-get-additional-fields.md) method. They are described in the article [Additional Website Fields](./additional-fields.md)

## Site Pages and Folders {#pages-folders}

**Pages.** They store the site's content and are linked to the site by the `SITE_ID` field. Managed by [landing.landing.*](../page/methods/index.md) methods.

**Folders.** Optional. They group site pages and form nested addresses:

- create a new folder — method [landing.site.addFolder](./landing-site-add-folder.md)
- change folder parameters — method [landing.site.updateFolder](./landing-site-update-folder.md)
- get a list of folders — method [landing.site.getFolders](./landing-site-get-folders.md)

{% note tip "User Documentation" %}

- [Create a multi-page website](https://helpdesk.bitrix24.com/open/25558484/)
- [Site and page settings](https://helpdesk.bitrix24.com/open/21883080/)

{% endnote %}

## Linking Sites to Other Objects

A site is linked to users, pages, view templates, and solution presets.

**User.** The author and the last editor of the site are stored in the `CREATED_BY_ID` and `MODIFIED_BY_ID` fields. Bitrix24 fills them in automatically, and the [user.get](../../user/user-get.md) method returns user data by ID.

**Pages.** The home page and the `404` and `503` error pages are set by the `LANDING_ID_INDEX`, `LANDING_ID_404`, and `LANDING_ID_503` fields in the [landing.site.update](./landing-site-update.md) method. The [landing.landing.getList](../page/methods/landing-landing-get-list.md) method returns page IDs.

**View template.** The `TPL_ID` field stores the site template ID. The [landing.template.getList](../template/landing-template-get-list.md) method returns the list of templates.

**Solution preset.** The [landing.site.fullExport](./landing-site-full-export.md) method exports a site with its pages into an array that you can register as a solution preset using the [landing.demos.register](../demos/landing-demos-register.md) method.

## How to Update a Site

All changes to site settings are made by the [landing.site.update](./landing-site-update.md) method: pass in `fields` only the fields you need to change. The available site fields are described in the [Site Fields](#fields) section.

#|
|| **Task** | **What to Pass to landing.site.update** ||
|| Rename the site or change its address | `TITLE`, `CODE`, `DOMAIN_ID` ||
|| Set the home page and error pages | `LANDING_ID_INDEX`, `LANDING_ID_404`, `LANDING_ID_503` ||
|| Change the theme, analytics counters, or custom code | Additional field codes in `ADDITIONAL_FIELDS` ||
|| Change the site type | `TYPE`. Restrictions on changing the type are described in the article [Working with Site Types and Scopes](../types.md) ||
|#

`landing.site.update` does not change the publication status, use the methods from the [Site Publication](#publication) section for that.

## Site Publication {#publication}

You can publish and unpublish the entire site, a single folder, or a page:

- a site — the [landing.site.publication](./landing-site-publication.md) and [landing.site.unpublic](./landing-site-unpublic.md) methods
- a folder together with its parent folders — the [landing.site.publicationFolder](./landing-site-publication-folder.md) and [landing.site.unPublicFolder](./landing-site-unpublic-folder.md) methods
- a page — the [landing.landing.publication](../page/methods/landing-landing-publication.md) and [landing.landing.unpublic](../page/methods/landing-landing-unpublic.md) methods

What exactly each method publishes is described on its page.

## Trash and Site Deletion

You can move a site or a single folder to the trash and restore it:

- a site — the [landing.site.markDelete](./landing-site-mark-delete.md) and [landing.site.markUnDelete](./landing-site-mark-undelete.md) methods
- a folder together with its pages — the [landing.site.markFolderDelete](./landing-site-mark-folder-delete.md) and [landing.site.markFolderUnDelete](./landing-site-mark-folder-undelete.md) methods

The retention period in the trash and the state of objects after restoration are described on the method pages.

To delete a site without the possibility of recovery, use the [landing.site.delete](./landing-site-delete.md) method. The deletion conditions are described on the method page.

{% note tip "User Documentation" %}

- [Disabling and deleting sites](https://helpdesk.bitrix24.com/open/8232703/)

{% endnote %}

## Site Permissions

Access permissions allow you to control who can view and modify the site's content. Permissions are granted only by the Bitrix24 administrator. Two permission models are supported:

- role-based — permissions are configured using the [landing.role.setRights](../rights/role-model/landing-role-set-rights.md) method
- extended — permissions are configured using the [landing.site.setRights](../rights/extended-model/landing-site-set-rights.md) method

You can determine the model using the method [landing.role.isEnabled](../rights/landing-role-is-enabled.md).

{% note tip "User Documentation" %}

- [Site access permissions](https://helpdesk.bitrix24.com/open/22057418/)

{% endnote %}

## Overview of Methods {#all-methods}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Who can execute the methods: depending on the method

### Sites

#|
|| **Method** | **Description** ||
|| [landing.site.add](./landing-site-add.md) | Adds a site ||
|| [landing.site.update](./landing-site-update.md) | Updates site parameters ||
|| [landing.site.getList](./landing-site-get-list.md) | Retrieves a list of sites ||
|| [landing.site.delete](./landing-site-delete.md) | Deletes a site without the possibility of recovery ||
|| [landing.site.markDelete](./landing-site-mark-delete.md) | Moves the site to the trash ||
|| [landing.site.markUnDelete](./landing-site-mark-undelete.md) | Restores the site from the trash ||
|| [landing.site.publication](./landing-site-publication.md) | Publishes the site, its pages, and folders, except for objects in the trash ||
|| [landing.site.unpublic](./landing-site-unpublic.md) | Unpublishes the site and all its pages ||
|| [landing.site.getPublicUrl](./landing-site-get-public-url.md) | Returns the public URL of the site ||
|| [landing.site.getPreview](./landing-site-get-preview.md) | Returns the preview image URL of the site ||
|| [landing.site.getadditionalfields](./landing-site-get-additional-fields.md) | Retrieves additional fields of the site ||
|| [landing.site.fullExport](./landing-site-full-export.md) | Exports the site and all its pages into an array ||
|#

### Folders

#|
|| **Method** | **Description** ||
|| [landing.site.addFolder](./landing-site-add-folder.md) | Adds a folder to the site ||
|| [landing.site.updateFolder](./landing-site-update-folder.md) | Updates folder parameters ||
|| [landing.site.getFolders](./landing-site-get-folders.md) | Retrieves the site's folders ||
|| [landing.site.markFolderDelete](./landing-site-mark-folder-delete.md) | Moves the folder and its pages to the trash ||
|| [landing.site.markFolderUnDelete](./landing-site-mark-folder-undelete.md) | Restores the folder from the trash ||
|| [landing.site.publicationFolder](./landing-site-publication-folder.md) | Publishes the folder and its parent folders ||
|| [landing.site.unPublicFolder](./landing-site-unpublic-folder.md) | Unpublishes the folder and its parent folders ||
|#
