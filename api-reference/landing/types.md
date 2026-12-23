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

Special scopes change not only the selection of sites and pages but also the set of available blocks and [additional site fields](./site/additional-fields.md). Methods silently skip fields of unavailable groups on write and do not return them on read.

#| 
|| **Scope** | **What Changes** | **Unavailable `ADDITIONAL_FIELDS` Field Groups** ||
|| `KNOWLEDGE` | Methods only work with knowledge bases | `B24BUTTON_*` — Bitrix24 widget, `COOKIES_*` — cookies banner, `COPYRIGHT_*` — Bitrix24 signature, `CSSBLOCK_*` and `HEADBLOCK_*` — custom code, `FAVICON_*`, `GACOUNTER_*`, `GTM_*`, `YACOUNTER_*`, `PIXELFB_*`, `PIXELVK_*` — analytics and pixels, `METAMAIN_*`, `METAROBOTS_*`, `METAGOOGLEVERIFICATION_*`, `METAYANDEXVERIFICATION_*`, `ROBOTS_*` — SEO, `SETTINGS_*` — store settings, `SPEED_*` — optimization ||
|| `GROUP` | Methods only work with group knowledge bases | The same groups as for `KNOWLEDGE` ||
|| `VIBE` | Methods only work with the main page and vibe | All groups unavailable in `KNOWLEDGE`, as well as `THEMEFONTS_*` — fonts, `TRANSITION_*` — page transition animation, `UP_*` — back-to-top button ||
|#

## What You Need to Know

- When creating a site, `fields.TYPE` must be available in the current `scope`, otherwise the [landing.site.add](./site/landing-site-add.md) method returns the `ACCESS_DENIED` error. For knowledge bases, the `scope` value must match `fields.TYPE`. For example, a request with `"scope": "KNOWLEDGE"` and `"TYPE": "PAGE"` returns HTTP status 400 and the response:

  ```json
  {
      "error": "ACCESS_DENIED",
      "error_description": "Site create access was denied."
  }
  ```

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

### Full Example of a Request with Scope

The request retrieves the first two pages of the knowledge base with the identifier `45` using the [landing.landing.getList](./page/methods/landing-landing-get-list.md) method. The `scope` parameter is passed at the top level of the request body, next to `params`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "scope": "KNOWLEDGE",
        "params": {
          "select": ["ID", "TITLE", "SITE_ID"],
          "filter": {"SITE_ID": 45},
          "order": {"ID": "asc"},
          "limit": 2
        }
      }' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.landing.getList
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "scope": "KNOWLEDGE",
        "params": {
          "select": ["ID", "TITLE", "SITE_ID"],
          "filter": {"SITE_ID": 45},
          "order": {"ID": "asc"},
          "limit": 2
        },
        "auth": "**put_access_token_here**"
      }' \
      https://**put_your_bitrix24_address**/rest/landing.landing.getList
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type KnowledgePage = {
      ID: string
      TITLE: string
      SITE_ID: string
      DOMAIN_ID: string
    }

    try {
      const response = await $b24.actions.v2.call.make<KnowledgePage[]>({
        method: 'landing.landing.getList',
        params: {
          // scope is a top-level parameter, next to params
          scope: 'KNOWLEDGE',
          params: {
            select: ['ID', 'TITLE', 'SITE_ID'],
            filter: { SITE_ID: 45 },
            order: { ID: 'asc' },
            limit: 2,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        // An empty array usually means that scope is missing or does not match the site type
        console.info(response.getData()!.result)
      }
    } catch (error) {
      console.error(error)
    }
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'landing.landing.getList',
                [
                    // scope is passed at the top level, next to params
                    'scope' => 'KNOWLEDGE',
                    'params' => [
                        'select' => ['ID', 'TITLE', 'SITE_ID'],
                        'filter' => ['SITE_ID' => 45],
                        'order' => ['ID' => 'asc'],
                        'limit' => 2,
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting pages: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.landing.getList',
        {
            scope: 'KNOWLEDGE',
            params: {
                select: ['ID', 'TITLE', 'SITE_ID'],
                filter: { SITE_ID: 45 },
                order: { ID: 'asc' },
                limit: 2
            }
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error());
            }
            else
            {
                console.info(result.data());
            }
        }
    );
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "scope": "KNOWLEDGE",
        "params": {
            "select": ["ID", "TITLE", "SITE_ID"],
            "filter": {"SITE_ID": 45},
            "order": {"ID": "asc"},
            "limit": 2
        }
    });
    let result: Value = client.call_json("landing.landing.getList", &params).await?;
    ```

{% endlist %}

Response with knowledge base pages:

```json
{
    "result": [
        {
            "ID": "287",
            "TITLE": "Knowledge Base in Light Theme",
            "SITE_ID": "45",
            "DOMAIN_ID": "0"
        },
        {
            "ID": "289",
            "TITLE": "Search Results",
            "SITE_ID": "45",
            "DOMAIN_ID": "0"
        }
    ],
    "time": {
        "start": 1796928379,
        "finish": 1796928379.871743,
        "duration": 0.8717429637908936,
        "processing": 0,
        "date_start": "2026-12-10T19:46:19+01:00",
        "date_finish": "2026-12-10T19:46:19+01:00",
        "operating_reset_at": 1796928960,
        "operating": 0
    }
}
```

If you send the same request without `scope`, the method does not find the knowledge base pages and returns an empty array `"result": []`. No error is returned, so an empty result for a knowledge base usually means that `scope` is not passed or does not match the site type.

## Continue Your Learning

- [{#T}](./site/landing-site-add.md)
- [{#T}](./site/landing-site-get-list.md)
- [{#T}](./page/methods/landing-landing-get-list.md)
- [{#T}](./block/methods/landing-block-get-repository.md)
- [{#T}](./page/block-methods/landing-landing-add-block.md)