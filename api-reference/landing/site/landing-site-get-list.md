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

{% note warning %}

By default, only sites with `DELETED = "N"` are included in the selection. To retrieve deleted sites, pass `DELETED` or `=DELETED` in the filter.

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **scope**
[`string`](../../data-types.md) | Internal scope of landings. It is not related to the REST scope `landing` in the method name.

For `GROUP`, `KNOWLEDGE`, and `MAINPAGE`, pass the corresponding `scope` [(detailed description)](#type-scope) ||
|| **params**
[`object`](../../data-types.md) | Parameters for selecting sites [(detailed description)](#params) ||
|#

### Parameter params {#params}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`string[]`](../../data-types.md) | List of fields to select from [basic site fields](./base-fields.md). If the parameter is not passed or is not an array, `["*"]` is used. The method always adds `ID` and `TYPE` to the selection.

The `DATE_CREATE_ISO` and `DATE_MODIFY_ISO` fields cannot be passed in `select`: the method returns the `SYSTEM_ERROR` error. To retrieve them, request `DATE_CREATE` and `DATE_MODIFY`. ||
|| **filter**
[`object`](../../data-types.md) | Filter by fields from [basic site fields](./base-fields.md). If the parameter is not passed or is not an array, an empty filter `{}` is used.

If the parameter `TYPE` or `=TYPE` specifies the value `STORE`, the public method converts it to `["STORE", "SMN"]`.

Exact filtering by type works only for one value that is allowed in the current internal `scope`. If an array or a value not available in the current scope is passed, the method will substitute a list of allowed types. ||
|| **order**
[`object`](../../data-types.md) | Sorting in the format `{"FIELD": "ASC DESC"}`. If the parameter is not passed, no special sorting is applied. ||
|| **group**
[`array`](../../data-types.md) | Grouping in ORM format. If not an array, the parameter is converted to an empty array. When filtering by access rights, `ID` is added to the grouping. ||
|| **limit**
[`integer`](../../data-types.md) | Limit on the number of rows in the selection at the ORM level. By default, it is not set. ||
|| **offset**
[`integer`](../../data-types.md) | Offset for the selection at the ORM level. If the parameter is not passed, the default ORM behavior is applied. ||
|#

### TYPE and scope Mapping {#type-scope}

The types of sites and the rules for selecting the `scope` parameter are described in the article [Working with Site Types and Scopes](../types.md).
The table below applies to `params.filter.TYPE` and `params.filter.=TYPE`.

#|
|| **params.filter.TYPE** | **scope in request** | **When to use** ||
|| `PAGE`, `STORE`, `SMN` | do not pass | Selection of sites and stores in the standard `scope` ||
|| `GROUP` | `GROUP` | Selection of group sites ||
|| `KNOWLEDGE` | `KNOWLEDGE` | Selection of knowledge bases ||
|| `MAINPAGE` | `MAINPAGE` | Selection of the main page or vibe ||
|#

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
            "=DELETED": "N"
          },
          "order": {
            "ID": "DESC"
          }
        }
      }' \
      "https://**put.your-domain-here**/rest/**user_id**/**webhook_code**/landing.site.getList.json"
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
            "=DELETED": "N"
          },
          "order": {
            "ID": "DESC"
          }
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put.your-domain-here**/rest/landing.site.getList.json"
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
      // landing.site.getList returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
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
              '=DELETED': 'N',
            },
            order: {
              ID: 'DESC',
            },
          },
          start: 0,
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

          // landing.site.getList returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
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
                  '=DELETED': 'N',
                },
                order: {
                  ID: 'DESC',
                },
              },
              start: 0,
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

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": [
        {
            "ID": "157",
            "TITLE": "Randu Villa",
            "TYPE": "PAGE"
        },
        {
            "ID": "147",
            "TITLE": "Test Test yesss",
            "TYPE": "STORE"
        },
        {
            "ID": "3",
            "TITLE": "Fork Museum",
            "TYPE": "PAGE"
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

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`string`](../../data-types.md) | Identifier of the site. This field is always present in the response. ||
|| **TYPE**
[`string`](../../data-types.md) | Type of the site. This field is always present in the response. ||
|| **DOMAIN_NAME**
[`string`](../../data-types.md) | Domain of the site, returned when selecting the field `DOMAIN_NAME`. ||
|| **PUBLIC_URL**
[`string`](../../data-types.md) | Public URL of the site, returned when selecting the field `PUBLIC_URL`.

It may be an empty string if the URL could not be determined. ||
|| **PREVIEW_PICTURE**
[`string`](../../data-types.md) | URL of the preview of the main page of the site, returned when selecting the field `PREVIEW_PICTURE`. It may be an empty string if the preview is unavailable. ||
|| **PHONE**
[`string`](../../data-types.md) \| `null` | Phone number of the company from CRM, returned when selecting the field `PHONE`. ||
|| **DATE_CREATE**
[`string`](../../data-types.md) | Creation date in string format, returned when selecting the field `DATE_CREATE`. ||
|| **DATE_MODIFY**
[`string`](../../data-types.md) | Modification date in string format, returned when selecting the field `DATE_MODIFY`. ||
|| **DATE_CREATE_ISO**
[`string`](../../data-types.md) | Creation date in ISO 8601 format with the time zone, for example `2026-07-16T10:05:17+02:00`. Returned together with `DATE_CREATE`. ||
|| **DATE_MODIFY_ISO**
[`string`](../../data-types.md) | Modification date in ISO 8601 format with the time zone, for example `2026-07-16T10:05:17+02:00`. Returned together with `DATE_MODIFY`. ||
|| **LANDING_ID_INDEX**
[`string`](../../data-types.md) \| `null` | May be present if `PREVIEW_PICTURE` is requested in `select`. ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "Access denied"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** ||
|| `ACCESS_DENIED` | Insufficient rights to call landing methods. ||
|| `TYPE_ERROR` | Data type error in method call parameters. ||
|| `SYSTEM_ERROR` | Internal error during method execution, for example, the `DATE_CREATE_ISO` or `DATE_MODIFY_ISO` field is passed in `select`. ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./landing-site-add.md)
- [{#T}](./landing-site-update.md)
- [{#T}](./landing-site-delete.md)
- [{#T}](./landing-site-get-public-url.md)
- [{#T}](./landing-site-get-folders.md)