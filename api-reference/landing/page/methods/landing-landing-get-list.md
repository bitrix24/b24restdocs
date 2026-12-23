# Get a List of Pages landing.landing.getList

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`landing`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with "view" access permission for the site

The method `landing.landing.getList` retrieves a list of pages based on the selection parameters.

{% note warning %}

By default, the method does not return pages from the trash. To retrieve only these pages, pass `DELETED: "Y"` in the filter; to retrieve all pages, pass `DELETED: ["Y", "N"]`. The method does not return pages of sites that are in the trash.

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **scope**
[`string`](../../../data-types.md) | Internal landing parameter: the type of sites the method works with. It is not related to the REST scope `landing`.

For Knowledge Base pages, pass `KNOWLEDGE`; for group knowledge base pages, pass `GROUP`. The value is case-insensitive. Without `scope`, Knowledge Base pages are not included in the response. For sites of the `PAGE`, `STORE`, `SMN`, and `VIBE` types, the parameter is not needed [(detailed description)](../../types.md) ||
|| **params**
[`object`](../../../data-types.md) | Parameters for selecting pages [(detailed description)](#params) ||
|#

### Parameter params {#params}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`string[]`](../../../data-types.md) | List of fields to select from [Page Object Fields](../fields.md). If the parameter is not passed or is equal to `null`, `["*"]` is used.

The method only accepts simple field names of the page. Elements with `.` are ignored.

If you list fields in `select`, add `ID`: without it, the method returns only one page, and the `get_preview`, `get_urls`, and `check_area` flags do not work. ||
|| **filter**
[`object`](../../../data-types.md) | Filter by fields from [Page Object Fields](../fields.md). If the parameter is not passed or is in an incorrect format, the selection is performed without custom conditions. Keys with `.` and `CHECK_PERMISSIONS` are ignored.

If `SITE_ID` is passed in the filter, the method additionally excludes pages that are in folders of that site marked as deleted.

The site identifier can be obtained using the method [landing.site.getList](../../site/landing-site-get-list.md) ||
|| **order**
[`object`](../../../data-types.md) | Sorting in the format `{"FIELD": "ASC"}` or `{"FIELD": "DESC"}`. If the parameter is not passed, no special sorting is applied. ||
|| **group**
[`array`](../../../data-types.md) | Grouping in ORM format. The method does not have a default value. ||
|| **limit**
[`integer`](../../../data-types.md) | How many pages to return. Without `limit`, the method returns all matching pages in one call. ||
|| **offset**
[`integer`](../../../data-types.md) | How many pages to skip. With `limit` and `offset`, you can retrieve the list in parts: for example, `limit: 50` and `offset: 50` skip the first 50 pages and return the next 50.

The method has no standard REST pagination: it ignores the `start` parameter, and the response contains no `next` or `total`. ||
|| **get_preview**
[`boolean`](../../../data-types.md) \| [`integer`](../../../data-types.md) | If the value evaluates to `true`, each result element includes a `PREVIEW` field with a link to the page preview. The flag works only if `select` is not passed, equals `["*"]`, or contains `ID`. ||
|| **get_urls**
[`boolean`](../../../data-types.md) \| [`integer`](../../../data-types.md) | If the value evaluates to `true`, each result element includes a `PUBLIC_URL` field with the public address of the page. The flag works only if `select` is not passed, equals `["*"]`, or contains `ID`. ||
|| **check_area**
[`boolean`](../../../data-types.md) \| [`integer`](../../../data-types.md) | If the value evaluates to `true`, each result element includes an `IS_AREA` field indicating whether the page is an included area. The flag works only if `select` is not passed, equals `["*"]`, or contains `ID`. ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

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
            "SITE_ID",
            "DATE_MODIFY"
          ],
          "filter": {
            "SITE_ID": 205,
            "=DELETED": "N"
          },
          "order": {
            "ID": "DESC"
          },
          "get_urls": true,
          "get_preview": true,
          "check_area": true
        }
      }' \
      "https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/landing.landing.getList.json"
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
            "SITE_ID",
            "DATE_MODIFY"
          ],
          "filter": {
            "SITE_ID": 205,
            "=DELETED": "N"
          },
          "order": {
            "ID": "DESC"
          },
          "get_urls": true,
          "get_preview": true,
          "check_area": true
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put_your_bitrix24_address**/rest/landing.landing.getList.json"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each LandingItem returned in result[]
    type LandingItem = {
      ID: string
      TITLE: string
      SITE_ID: string
      DATE_MODIFY: string
      DOMAIN_ID: string | null
      PUBLIC_URL?: string | null
      PREVIEW?: string | null
      IS_AREA?: boolean
    }

    try {
      // landing.landing.getList returns all matching pages in one call; use params.limit and params.offset to get them in parts
      const response = await $b24.actions.v2.call.make<LandingItem[]>({
        method: 'landing.landing.getList',
        params: {
          params: {
            select: [
              'ID',
              'TITLE',
              'SITE_ID',
              'DATE_MODIFY',
            ],
            filter: {
              SITE_ID: 205,
              '=DELETED': 'N',
            },
            order: {
              ID: 'DESC',
            },
            get_urls: true,
            get_preview: true,
            check_area: true,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Pages count:', result.length, 'First page:', result[0])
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
      async function getLandingList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // landing.landing.getList returns all matching pages in one call; use params.limit and params.offset to get them in parts
          const response = await $b24.actions.v2.call.make({
            method: 'landing.landing.getList',
            params: {
              params: {
                select: [
                  'ID',
                  'TITLE',
                  'SITE_ID',
                  'DATE_MODIFY',
                ],
                filter: {
                  SITE_ID: 205,
                  '=DELETED': 'N',
                },
                order: {
                  ID: 'DESC',
                },
                get_urls: true,
                get_preview: true,
                check_area: true,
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
          console.info('Pages count:', result.length, 'First page:', result[0])
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getLandingList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.landing.get_list(
            params={
                "select": [
                    "ID",
                    "TITLE",
                    "SITE_ID",
                    "DATE_MODIFY",
                ],
                "filter": {
                    "SITE_ID": 205,
                    "=DELETED": "N",
                },
                "order": {
                    "ID": "DESC",
                },
                "get_urls": True,
                "get_preview": True,
                "check_area": True,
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
                'landing.landing.getList',
                [
                    'params' => [
                        'select' => [
                            'ID',
                            'TITLE',
                            'SITE_ID',
                            'DATE_MODIFY',
                        ],
                        'filter' => [
                            'SITE_ID' => 205,
                            '=DELETED' => 'N',
                        ],
                        'order' => [
                            'ID' => 'DESC',
                        ],
                        'get_urls' => true,
                        'get_preview' => true,
                        'check_area' => true,
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting landing list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.landing.getList',
        {
            params: {
                select: [
                    'ID',
                    'TITLE',
                    'SITE_ID',
                    'DATE_MODIFY'
                ],
                filter: {
                    SITE_ID: 205,
                    '=DELETED': 'N'
                },
                order: {
                    ID: 'DESC'
                },
                get_urls: true,
                get_preview: true,
                check_area: true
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
        'landing.landing.getList',
        [
            'params' => [
                'select' => [
                    'ID',
                    'TITLE',
                    'SITE_ID',
                    'DATE_MODIFY',
                ],
                'filter' => [
                    'SITE_ID' => 205,
                    '=DELETED' => 'N',
                ],
                'order' => [
                    'ID' => 'DESC',
                ],
                'get_urls' => true,
                'get_preview' => true,
                'check_area' => true,
            ],
        ]
    );

    echo '<pre>';
    print_r($result);
    echo '</pre>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "landing.landing.getList", b24.Params{
    	"params": b24.Params{
    		"select": []string{"ID", "TITLE", "SITE_ID", "DATE_MODIFY"},
    		"filter": b24.Params{
    			"SITE_ID":  205,
    			"=DELETED": "N",
    		},
    		"order": b24.Params{
    			"ID": "DESC",
    		},
    		"get_urls":    true,
    		"get_preview": true,
    		"check_area":  true,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("landing.landing.getList: %w", err)
    }

    var items []struct {
    	ID         b24.ID `json:"ID"`
    	Title      string `json:"TITLE"`
    	SiteID     b24.ID `json:"SITE_ID"`
    	DateModify string `json:"DATE_MODIFY"`
    	DomainID   b24.ID `json:"DOMAIN_ID"`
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
            "select": ["ID", "TITLE", "SITE_ID", "DATE_MODIFY"],
            "filter": {"SITE_ID": 205, "=DELETED": "N"},
            "order": {"ID": "DESC"},
            "get_urls": true,
            "get_preview": true,
            "check_area": true
        }
    });
    let result: Value = client.call_json("landing.landing.getList", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": [
        {
            "ID": "985",
            "TITLE": "Detailed News",
            "SITE_ID": "205",
            "DATE_MODIFY": "10/10/2022 03:25:30 pm",
            "DOMAIN_ID": "5",
            "PUBLIC_URL": "https://mysite.bitrix24site.com/news-detail/",
            "PREVIEW": "https://mysite.bitrix24site.com/news-detail/preview.jpg",
            "IS_AREA": false
        },
        {
            "ID": "573",
            "TITLE": "Home",
            "SITE_ID": "205",
            "DATE_MODIFY": "10/10/2022 03:25:30 pm",
            "DOMAIN_ID": "5",
            "PUBLIC_URL": "https://mysite.bitrix24site.com/",
            "PREVIEW": "https://mysite.bitrix24site.com/preview.jpg",
            "IS_AREA": false
        }
    ],
    "time": {
        "start": 1773712560,
        "finish": 1773712560.955928,
        "duration": 0.9559280872344971,
        "processing": 0,
        "date_start": "2026-03-17T04:56:00+01:00",
        "date_finish": "2026-03-17T04:56:00+01:00",
        "operating_reset_at": 1773713160,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object[]`](../../../data-types.md) | List of pages [(detailed description)](#page). The method may return `result: []` without an error if there are no matching pages for the filter or if the user does not have "view" access permission for these sites. ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the execution time of the request. ||
|#

#### Object page {#page}

#|
|| **Name**
`type` | **Description** ||
|| **FIELD**
[`string`](../../../data-types.md) \| `null` | Any field of the page from [Page Object Fields](../fields.md), if it is requested in `params.select` or if `params.select` is not passed. ||
|| **DOMAIN_ID**
[`string`](../../../data-types.md) \| `null` | Identifier of the domain of the site to which the page is linked. Returned even if the field is not in `params.select`. ||
|| **PUBLIC_URL**
[`string`](../../../data-types.md) \| `null` | Public address of the page. Returned only if the `get_urls` flag is enabled. ||
|| **PREVIEW**
[`string`](../../../data-types.md) \| `null` | Link to the page preview. Returned only if the `get_preview` flag is enabled. ||
|| **IS_AREA**
[`boolean`](../../../data-types.md) | Indicates whether the page is used as an included area. Returned only if the `check_area` flag is enabled. ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "Insufficient permission."
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** ||
|| `ACCESS_DENIED` | Insufficient permissions to call the method. ||
|| `TYPE_ERROR` | Data type error in the method call parameters. ||
|| `SYSTEM_ERROR` | Internal error while executing the method. ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./landing-landing-add.md)
- [{#T}](./landing-landing-update.md)
- [{#T}](./landing-landing-delete.md)
- [{#T}](./landing-landing-get-additional-fields.md)
- [{#T}](./landing-landing-get-preview.md)
- [{#T}](./landing-landing-get-public-url.md)