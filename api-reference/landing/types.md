# Working with Site Types and Scopes

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

The type of site determines its purpose and how it interacts with Bitrix24. This affects how the site is created, which pages, blocks, and settings are available, and which `landing` methods can be used. For instance, different capabilities are available for a knowledge base and an online store.

{% note info "" %}

The `scope` parameter in landing methods is not related to the REST scope `landing` that you provide to the application or webhook.

{% endnote %}

## Site Types

#| 
|| **Type** | **What It Is** | **`scope` Value in the Request** | **Public Path** ||
|| `PAGE` | Site or landing page | Do not pass | Depends on the domain and site settings ||
|| `STORE` | Online store | Do not pass | Depends on the domain and site settings ||
|| `SMN` | Site of the Sites24 section in 1C-Bitrix: Site Management | Do not pass | Depends on the domain and site settings ||
|| `VIBE` | Bitrix24 main page, the vibe. The former value is `MAINPAGE` | Do not pass, or pass `VIBE` or `MAINPAGE`. With `VIBE` or `MAINPAGE`, methods work only with this type | `/vibe/` ||
|| `KNOWLEDGE` | Knowledge base | `KNOWLEDGE` | `/knowledge/` ||
|| `GROUP` | Group knowledge base. This type is available only on accounts that support group knowledge bases | `GROUP` | `/knowledge/group/` ||
|#

## How Scope Works

Without the `scope` parameter, methods operate in standard mode with the `PAGE`, `STORE`, `SMN`, and `VIBE` types. If you provide `scope`, the methods switch to the corresponding site type. For example, with `scope = "KNOWLEDGE"`, the lists of sites, pages, permissions, and available blocks work only for knowledge bases.

Pass the `scope` parameter at the top level of the request. In the [landing.site.fullExport](./site/landing-site-full-export.md) method, you can also pass it inside `params` as `params.scope`.

For an existing site, `scope` must match its current type. If the site does not belong to the passed `scope`, modification methods return the `ACCESS_DENIED` error, and data retrieval methods do not find the site.

## Which Methods Accept Scope

All `landing.*` methods accept the top-level `scope` parameter: before calling the method, Bitrix24 switches the internal scope based on this parameter. Without `scope`, the method works in standard mode, even if a previous command in a [batch](../../settings/how-to-call-rest-api/batch.md) passed `scope`.

The result depends on `scope` in the method groups that work with sites, pages, blocks, and permissions:

#| 
|| **Method Group** | **What Scope Limits** ||
|| [landing.site.*](./site/index.md) | Sites, folders, publication, permissions, and export of sites of the selected type ||
|| [landing.landing.*](./page/methods/index.md) | Pages of sites of the selected type and the blocks on them ||
|| [landing.block.*](./block/methods/index.md) | Page blocks and the set of blocks in the repository ||
|| [landing.syspage.*](./page/special-pages/index.md) | Special pages of sites of the selected type ||
|| [landing.repo.*](./user-blocks/index.md) | Custom blocks available in the selected site type ||
|| [landing.role.*](./rights/role-model/index.md) | Roles and permissions of the section of the selected type ||
|#

## What Changes in Special Scopes

Special scopes change not only the selection of sites and pages but also the set of available blocks and site settings.

#| 
|| **Scope** | **What Changes for the User** ||
|| `KNOWLEDGE` | Methods only work with knowledge bases. Some site settings are unavailable, such as SEO fields, analytics, pixels, custom code, favicon, cookies banner, Bitrix24 widget, catalog settings, and optimization. ||
|| `GROUP` | Methods only work with group knowledge bases. The restrictions on settings are the same as for `KNOWLEDGE`. ||
|| `VIBE` | Methods only work with the main page and vibe. In addition to general restrictions, some design settings are unavailable, such as font themes, page appearance animation, and the back-to-top button. ||
|#

## What You Need to Know

- When creating a site, `fields.TYPE` must be available in the current `scope`, otherwise the [landing.site.add](./site/landing-site-add.md) method returns the `ACCESS_DENIED` error. For knowledge bases, the `scope` value must match `fields.TYPE`
- The [landing.site.update](./site/landing-site-update.md) method does not check the new `fields.TYPE` against `scope`: you can change the type, for example, from `PAGE` to `KNOWLEDGE`, and after that the site is available only with `scope` set to `KNOWLEDGE`
- The `MAINPAGE` value is accepted only by the `scope` parameter. It does not work in `fields.TYPE`: [landing.site.add](./site/landing-site-add.md) returns the `ACCESS_DENIED` error, and [landing.site.update](./site/landing-site-update.md) returns the `BX_INVALID_VALUE` error. For the main page, pass `VIBE` in `fields.TYPE`
- An exact value in the type filter works only if it is a single value available in the current `scope`. If an array or a type outside the current `scope` is passed, the type filter is not applied and the method returns all types of this `scope`. For knowledge bases, pass `scope` with the same value as in the type filter
- The [landing.site.getList](./site/landing-site-get-list.md) method replaces the `STORE` value in the filter with the `["STORE", "SMN"]` array, so the `"TYPE": "STORE"` filter returns all sites of the `PAGE`, `STORE`, `SMN`, and `VIBE` types. To retrieve only stores, use `{"@TYPE": ["STORE", "SMN"]}`

## How to Pass Scope in REST

For regular sites, the `scope` parameter is not needed. Example of a request to the [landing.site.getList](./site/landing-site-get-list.md) method:

```json
{
    "params": {
        "filter": {
            "TYPE": "PAGE"
        }
    }
}
```

For a knowledge base, pass the top-level `scope`. Example of a request to the [landing.site.getList](./site/landing-site-get-list.md) method:

```json
{
    "scope": "KNOWLEDGE",
    "params": {
        "filter": {
            "TYPE": "KNOWLEDGE"
        }
    }
}
```

When creating a knowledge base, `scope` and `fields.TYPE` must match. Example of a request to the [landing.site.add](./site/landing-site-add.md) method:

```json
{
    "scope": "KNOWLEDGE",
    "fields": {
        "TITLE": "Company Knowledge Base",
        "CODE": "company-knowledge",
        "TYPE": "KNOWLEDGE"
    }
}
```

## Continue Your Learning

- [{#T}](./site/landing-site-add.md)
- [{#T}](./site/landing-site-get-list.md)
- [{#T}](./page/methods/landing-landing-get-list.md)
- [{#T}](./block/methods/landing-block-get-repository.md)
- [{#T}](./page/block-methods/landing-landing-add-block.md)