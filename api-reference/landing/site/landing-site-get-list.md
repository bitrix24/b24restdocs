# Get the List of Sites landing.site.getList

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Who can execute the method: user with "view" access permission for sites

The method `landing.site.getList` retrieves a list of sites based on the selection parameters.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **scope**
[`string`](../../data-types.md) | Internal scope of landings. It is not related to the REST scope `landing` in the method name.

Possible values: `KNOWLEDGE`, `GROUP`, `VIBE`, or the legacy `MAINPAGE`. Without the parameter, the method returns sites of the `PAGE`, `STORE`, `SMN`, and `VIBE` types. With `scope`, the method returns sites of this type only: to get knowledge bases, pass `KNOWLEDGE` or `GROUP` [(detailed description)](#type-scope) ||
|| **params**
[`object`](../../data-types.md) | Parameters for selecting sites [(detailed description)](#params) ||
|#

All parameters are optional. Without parameters, the method returns all sites of the `PAGE`, `STORE`, `SMN`, and `VIBE` types that are not in the trash and are available to the user.

{% note warning %}

By default, only sites with `DELETED = "N"` are included in the selection. To retrieve deleted sites, pass `DELETED` or `=DELETED` in the filter.

{% endnote %}

### Parameter params {#params}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`string[]`](../../data-types.md) | List of fields to select from the article [Site Fields](./base-fields.md), for example `["ID", "TITLE", "PUBLIC_URL"]`. If the parameter is not passed or is not an array, `["*"]` is used — all main and service fields. The method always adds `ID` and `TYPE` to the selection.

The calculated fields `DOMAIN_NAME`, `PUBLIC_URL`, `PREVIEW_PICTURE`, and `PHONE` are returned only if you specify them in `select`.

The `DATE_CREATE_ISO` and `DATE_MODIFY_ISO` fields cannot be passed in `select`: the method returns the `SYSTEM_ERROR` error. To retrieve them, request `DATE_CREATE` and `DATE_MODIFY`. ||
|| **filter**
[`object`](../../data-types.md) | Filter by fields from the article [Site Fields](./base-fields.md), for example `{"=XML_ID": "my-site-1"}`. You can specify an operator before the field code: `=` — equal, `!` or `!=` — not equal, `>`, `>=`, `<`, `<=` — greater or less than, `%` — contains a substring, `@` — one of the array values, `!@` — none of the array values. An array without an operator also selects several values: `{"ID": [3, 7]}`. If the parameter is not passed or is not an object, for example a string, an empty filter `{}` is used.

Filtering by type via `TYPE` or `=TYPE` does not work for all values, see [Filter by Site Type](#type-scope) for details ||
|| **order**
[`object`](../../data-types.md) | Sorting. The key is a field code from the article [Site Fields](./base-fields.md), the value is the direction: `ASC` for ascending or `DESC` for descending, case-insensitive. For example, `{"ID": "DESC"}`.

You can pass several fields, for example `{"TITLE": "ASC", "ID": "DESC"}`: sites are sorted by the first field, then by the next one. Any other direction value or an unknown field results in the `SYSTEM_ERROR` error.

If the parameter is not passed, the order of sites is not guaranteed ||
|| **group**
[`string[]`](../../data-types.md) | List of fields for grouping the selection rows, for example `["ID"]`. Usually the parameter is not needed. If not an array, the parameter is converted to an empty array. When filtering by access rights, `ID` is added to the grouping ||
|| **limit**
[`integer`](../../data-types.md) | Maximum number of sites in the response. Not limited by default: the method returns all matching sites in one response, there is no pagination via `start` ||
|| **offset**
[`integer`](../../data-types.md) | How many sites to skip from the beginning of the selection. Use it together with `limit` and `order` to get sites in portions. Defaults to `0` ||
|#

### Filter by Site Type {#type-scope}

The `TYPE` and `=TYPE` keys in `params.filter` filter exactly only by one value that is available in the current `scope`. In other cases, the type filter is not applied, and the method returns sites of all types of the current `scope`:

- an array is passed in the filter, for example `["PAGE", "STORE"]`
- a type unavailable in the current `scope` is passed, for example `KNOWLEDGE` without `scope`
- the value `STORE` is passed: the method replaces it with the array `["STORE", "SMN"]`, so without `scope` sites of the `PAGE`, `STORE`, `SMN`, and `VIBE` types are returned

To get only online stores, pass the key with the `@` operator in the filter: `{"@TYPE": ["STORE", "SMN"]}`. Site types and `scope` values are described in the article [Working with Site Types and Scopes](../types.md).

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "params": {
          "select": [
            "ID",
            "TITLE",
            "TYPE"
          ],
          "filter": {
            "@TYPE": ["STORE", "SMN"],
            "=DELETED": "N"
          },
          "order": {
            "ID": "DESC"
          }
        }
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.site.getList"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "params": {
          "select": [
            "ID",
            "TITLE",
            "TYPE"
          ],
          "filter": {
            "@TYPE": ["STORE", "SMN"],
            "=DELETED": "N"
          },
          "order": {
            "ID": "DESC"
          }
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/landing.site.getList"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each site item returned in result[]
    type SiteItem = {
      ID: string
      TITLE: string
      TYPE: string
    }

    try {
      // landing.site.getList returns all matching sites in one response, without pagination.
      // To fetch sites in portions, pass params.limit and params.offset.
      const response = await $b24.actions.v2.call.make<SiteItem[]>({
        method: 'landing.site.getList',
        params: {
          params: {
            select: [
              'ID',
              'TITLE',
              'TYPE',
            ],
            filter: {
              // Only online stores: the @ operator filters by several types
              '@TYPE': ['STORE', 'SMN'],
              '=DELETED': 'N',
            },
            order: {
              ID: 'DESC',
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Sites fetched:', result.length, result)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function getSiteList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // landing.site.getList returns all matching sites in one response, without pagination.
          // To fetch sites in portions, pass params.limit and params.offset.
          const response = await $b24.actions.v2.call.make({
            method: 'landing.site.getList',
            params: {
              params: {
                select: [
                  'ID',
                  'TITLE',
                  'TYPE',
                ],
                filter: {
                  // Only online stores: the @ operator filters by several types
                  '@TYPE': ['STORE', 'SMN'],
                  '=DELETED': 'N',
                },
                order: {
                  ID: 'DESC',
                },
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Sites fetched:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getSiteList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.get_list(
            params={
                "select": [
                    "ID",
                    "TITLE",
                    "TYPE",
                ],
                "filter": {
                    "@TYPE": ["STORE", "SMN"],
                    "=DELETED": "N",
                },
                "order": {
                    "ID": "DESC",
                },
            },
        ).response
        result = bitrix_response.result
        print(result)
    except BitrixAPIError as error:
        print(
            "Bitrix API error",
            f"error: {error.error}",
            f"error_description: {error.error_description}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK error: {error.message}")
    except Exception as error:
        print(f"Unexpected error: {error}")
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'landing.site.getList',
                [
                    'params' => [
                        'select' => [
                            'ID',
                            'TITLE',
                            'TYPE',
                        ],
                        'filter' => [
                            '@TYPE' => ['STORE', 'SMN'],
                            '=DELETED' => 'N',
                        ],
                        'order' => [
                            'ID' => 'DESC',
                        ],
                    ]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting site list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.site.getList',
        {
            params: {
                select: [
                    'ID',
                    'TITLE',
                    'TYPE'
                ],
                filter: {
                    '@TYPE': ['STORE', 'SMN'],
                    '=DELETED': 'N'
                },
                order: {
                    ID: 'DESC'
                }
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

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'landing.site.getList',
        [
            'params' => [
                'select' => [
                    'ID',
                    'TITLE',
                    'TYPE',
                ],
                'filter' => [
                    '@TYPE' => ['STORE', 'SMN'],
                    '=DELETED' => 'N',
                ],
                'order' => [
                    'ID' => 'DESC',
                ],
            ]
        ]
    );

    echo '<pre>';
    print_r($result);
    echo '</pre>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "landing.site.getList", b24.Params{
    	"params": b24.Params{
    		"select": []string{"ID", "TITLE", "TYPE"},
    		"filter": b24.Params{
    			"@TYPE":    []string{"STORE", "SMN"},
    			"=DELETED": "N",
    		},
    		"order": b24.Params{
    			"ID": "DESC",
    		},
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("landing.site.getList: %w", err)
    }

    var items []struct {
    	ID    b24.ID `json:"ID"`
    	Title string `json:"TITLE"`
    	Type  string `json:"TYPE"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Title)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "params": {
            "select": ["ID", "TITLE", "TYPE"],
            "filter": {"@TYPE": ["STORE", "SMN"], "=DELETED": "N"},
            "order": {"ID": "DESC"}
        }
    });
    let result: Value = client.call_json("landing.site.getList", &params).await?;
    ```

{% endlist %}

To get knowledge bases, pass the top-level `scope` parameter in the same request. In this case, you do not need a type filter: with `scope`, the method returns sites of this type only. Request body:

```json
{
    "scope": "KNOWLEDGE",
    "params": {
        "select": ["ID", "TITLE", "TYPE"],
        "filter": {
            "=DELETED": "N"
        }
    }
}
```

## Response Handling

HTTP Status: **200**

```json
{
    "result": [
        {
            "ID": "161",
            "TITLE": "Gift Shop",
            "TYPE": "STORE"
        },
        {
            "ID": "147",
            "TITLE": "Online Store",
            "TYPE": "STORE"
        }
    ],
    "time": {
        "start": 1773269838,
        "finish": 1773269838.647153,
        "duration": 0.6471529006958008,
        "processing": 0,
        "date_start": "2026-03-12T01:57:18+01:00",
        "date_finish": "2026-03-12T01:57:18+01:00",
        "operating_reset_at": 1773270438,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object[]`](../../data-types.md) | List of sites [(detailed description)](#site). The method may return `result: []` without an error if there are no suitable sites according to the filter or if the user does not have "view" access permission for these sites. ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request. ||
|#

#### Site Object {#site}

The object contains the fields listed in `select`, and always `ID` and `TYPE`. If `select` is not passed, the object contains all fields below except `DOMAIN_NAME`, `PUBLIC_URL`, `PREVIEW_PICTURE`, and `PHONE`. Numeric fields are returned as strings, empty string fields as `null`. For a detailed description and allowed field values, see the article [Site Fields](./base-fields.md).

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`string`](../../data-types.md) | Identifier of the site. This field is always present in the response ||
|| **TYPE**
[`string`](../../data-types.md) | Type of the site: `PAGE`, `STORE`, `SMN`, `KNOWLEDGE`, `GROUP`, or `VIBE`. This field is always present in the response ||
|| **TITLE**
[`string`](../../data-types.md) | Site name ||
|| **CODE**
[`string`](../../data-types.md) | Symbolic code of the site in the `/code/` format ||
|| **ACTIVE**
[`string`](../../data-types.md) | Publication status: `Y` — published, `N` — not published ||
|| **DELETED**
[`string`](../../data-types.md) | Trash flag: `Y` — the site is in the trash, `N` — not in the trash ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Site description ||
|| **XML_ID**
[`string`](../../data-types.md) \| `null` | External identifier of the site ||
|| **DOMAIN_ID**
[`string`](../../data-types.md) | Identifier of the site domain. For sites without a domain, for example of the `VIBE` type, — `"0"` ||
|| **LANG**
[`string`](../../data-types.md) \| `null` | Two-letter code of the site language, for example `en` ||
|| **TPL_ID**
[`string`](../../data-types.md) | Identifier of the site view template, `"0"` — no template set ||
|| **TPL_CODE**
[`string`](../../data-types.md) \| `null` | Code of the solution preset the site was created from ||
|| **LANDING_ID_INDEX**
[`string`](../../data-types.md) \| `null` | Identifier of the site home page. Also returned if `PREVIEW_PICTURE` is requested in `select` ||
|| **LANDING_ID_404**
[`string`](../../data-types.md) | Identifier of the `404` error page, `"0"` — no page set ||
|| **LANDING_ID_503**
[`string`](../../data-types.md) | Identifier of the `503` error page, `"0"` — no page set ||
|| **SPECIAL**
[`string`](../../data-types.md) | Technical site flag: `Y` or `N` ||
|| **SMN_SITE_ID**
[`string`](../../data-types.md) \| `null` | Identifier of the main module site the site is linked to ||
|| **VERSION**
[`string`](../../data-types.md) | Internal version of the site ||
|| **CREATED_BY_ID**
[`string`](../../data-types.md) | Identifier of the user who created the site ||
|| **MODIFIED_BY_ID**
[`string`](../../data-types.md) | Identifier of the user who last modified the site ||
|| **DOMAIN_NAME**
[`string`](../../data-types.md) | Domain of the site, returned when selecting the field `DOMAIN_NAME` ||
|| **PUBLIC_URL**
[`string`](../../data-types.md) | Public URL of the site, returned when selecting the field `PUBLIC_URL`. It may be an empty string if the URL could not be determined ||
|| **PREVIEW_PICTURE**
[`string`](../../data-types.md) | URL of the preview of the main page of the site, returned when selecting the field `PREVIEW_PICTURE`. It may be an empty string if the preview is unavailable ||
|| **PHONE**
[`string`](../../data-types.md) \| `null` | Phone number from the contact details of my company in CRM, returned when selecting the field `PHONE`. If no contact details are set — `null` ||
|| **DATE_CREATE**
[`string`](../../data-types.md) | Creation date in the format of the portal regional settings, for example `07/16/2026 08:05:17 am` ||
|| **DATE_MODIFY**
[`string`](../../data-types.md) | Modification date in the format of the portal regional settings, for example `07/16/2026 08:05:17 am` ||
|| **DATE_CREATE_ISO**
[`string`](../../data-types.md) | Creation date in ISO 8601 format with the time zone, for example `2026-07-16T08:05:17+01:00`. Returned together with `DATE_CREATE` ||
|| **DATE_MODIFY_ISO**
[`string`](../../data-types.md) | Modification date in ISO 8601 format with the time zone, for example `2026-07-16T08:05:17+01:00`. Returned together with `DATE_MODIFY` ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "SYSTEM_ERROR",
    "error_description": "Internal error. See the event log for details."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `TYPE_ERROR` | Invalid type of the call argument: params | `params` is not an object ||
|| `400` | `ACCESS_DENIED` | Insufficient permission. | The user has no access to the Sites and Stores section ||
|| `400` | `SYSTEM_ERROR` | Internal error. See the event log for details. | An unknown field is passed in `select`, `filter`, or `order`, for example `DATE_CREATE_ISO` or `DATE_MODIFY_ISO` in `select`, or a direction other than `ASC` and `DESC` is specified in `order` ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./landing-site-add.md)
- [{#T}](./landing-site-update.md)
- [{#T}](./landing-site-delete.md)
- [{#T}](./landing-site-get-public-url.md)
- [{#T}](./landing-site-get-folders.md)
- [{#T}](./base-fields.md)
- [{#T}](../types.md)