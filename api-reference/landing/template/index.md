# Object View Template: Overview of Methods

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

A view template is a structure that Bitrix24 uses to assemble a website page. It defines where the main content will be located and which additional design elements are included. The template does not store content; it only specifies the layout of the page sections.

This helps avoid recreating the design for each page. Common elements are placed in separate areas and reused. For example, you can create a page with a header and connect it to all pages of the site. If the header changes, the updates will apply across all pages.

> Quick Navigation: [all methods](#all-methods)

## How the Template Works at the Site and Page Level

The template can be set at either the site or page level.

**Site.** The site template defines the overall appearance of all pages. For instance, if a template with a header and footer is selected at the site level, this structure will be used by default on all pages. The site template identifier is passed in the [`TPL_ID`](../site/base-fields.md) field. The included areas at the site level are managed and modified using the [landing.template.getSiteRef](./landing-template-get-site-ref.md) and [landing.template.setSiteRef](./landing-template-set-site-ref.md) methods.

**Page.** A specific page can have its own template. This is necessary if the page needs to differ from the overall site structure. For example, the site may have a template with a sidebar, while a promotional landing page may not have a sidebar. The page template identifier is passed in the `TPL_ID` field of the [landing.landing.add](../page/methods/landing-landing-add.md) and [landing.landing.update](../page/methods/landing-landing-update.md) methods. The bindings for included areas for the page are managed by the [landing.template.getLandingRef](./landing-template-get-landing-ref.md) and [landing.template.setLandingRef](./landing-template-set-landing-ref.md) methods.

**Priority of Settings.** If the settings for the site and page differ, Bitrix24 applies the page settings.

## System Templates

Bitrix24 includes ready-made view templates. These define the structure of the page: for example, whether it will have a header, footer, or sidebar. These templates are already configured in Bitrix24. It is not possible to create a new system template or modify an existing one.

Each template has two identifiers:

- `XML_ID` — the external code of the template. For example, `sidebar_right` is a template with a right sidebar, while `header_footer` is a template with a header and footer

- `ID` — the internal identifier of the template

The table below lists the external codes `XML_ID` of the system templates. To obtain the internal `ID` of a template by its `XML_ID`, use [landing.template.getlist](./landing-template-get-list.md).

#|
|| **XML_ID** | **Name** ||
|| `empty` | Empty ||
|| `sidebar_left` | With left sidebar ||
|| `sidebar_right` | With right sidebar ||
|| `header_footer` | With header and footer ||
|| `without_left` | Without left sidebar ||
|| `without_right` | Without right sidebar ||
|| `header_only` | With header only ||
|#

## How Included Areas Work

Included areas are separate pages that are inserted into the template and used as recurring design elements: header, footer, or sidebar.

For example, you can create a separate page with a menu and a banner in the header, bind it to the area `#AREA_1#`, and then this block will automatically appear on all pages of the site that use such a template.

In the template, each area is designated as `#AREA_N#`, where `N` is the area number. For example:

- `#AREA_1#` — the first additional area

- `#AREA_2#` — the second additional area

If you delete a page assigned to an area, its binding is deleted along with it.

## Procedure

1. Retrieve the templates using the [landing.template.getlist](./landing-template-get-list.md) method with `select` set to `["ID", "XML_ID", "AREA_COUNT", "CONTENT"]`. In `CONTENT`, find the `#AREA_N#` macros: the number `N` is the area number that is passed as a key in `data`. The structure of the field is described in the article [Template Fields](./fields.md)

2. Retrieve the site identifier using the [landing.site.getList](../site/landing-site-get-list.md) method or the page identifier using the [landing.landing.getList](../page/methods/landing-landing-get-list.md) method. Use the same method to find the page to insert into the area. If a template has not been selected yet, pass its `ID` in the `TPL_ID` field of the site or page

3. Save the bindings using the [landing.template.setSiteRef](./landing-template-set-site-ref.md) method for a site or [landing.template.setLandingRef](./landing-template-set-landing-ref.md) for a page. In `data`, pass the complete set of bindings as an object, for example `{"1": 614, "2": 615}`: areas missing from `data` are unbound

4. Check the result using the [landing.template.getSiteRef](./landing-template-get-site-ref.md) or [landing.template.getLandingRef](./landing-template-get-landing-ref.md) method. The method returns an object like `{"1": "614", "2": "615"}`, or `true` if there are no bindings. If the set does not match the one you passed, check the area numbers, the page identifiers, and the "Edit settings" permission: if any of them is wrong, the setter method still returns `true`

## Overview of Methods {#all-methods}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Who can execute the method: `landing.template.getlist` — a user with access to the "Sites and Stores" section, `getSiteRef` and `getLandingRef` — a user with the "View" permission for the site, `setSiteRef` and `setLandingRef` — a user with the "Edit settings" permission for the site or page

### View Templates

#|
|| **Method** | **Description** ||
|| [landing.template.getlist](./landing-template-get-list.md) | Retrieves a list of view templates with [template fields](./fields.md) ||
|#

### Included Areas of the Site

#|
|| **Method** | **Description** ||
|| [landing.template.getSiteRef](./landing-template-get-site-ref.md) | Retrieves a list of included areas for the site ||
|| [landing.template.setSiteRef](./landing-template-set-site-ref.md) | Sets included areas for the site ||
|#

### Included Areas of the Page

#|
|| **Method** | **Description** ||
|| [landing.template.getLandingRef](./landing-template-get-landing-ref.md) | Retrieves a list of included areas for the page ||
|| [landing.template.setLandingRef](./landing-template-set-landing-ref.md) | Sets included areas for the page ||
|#
