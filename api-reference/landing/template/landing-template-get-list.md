# Get a List of View Templates landing.template.getlist

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`landing`](../../scopes/permissions.md)
>
> Who can execute the method: a user with access permission to the "Sites and Stores" section

The method `landing.template.getlist` retrieves a list of view templates for the current account based on the selection parameters.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **params**
[`object`](../../data-types.md) | An object containing the selection parameters for view templates in the following format:

```json
{
    "select": ["field_1", "field_2"],
    "filter": {
        "field": "value"
    },
    "order": {
        "field": "ASC"
    },
    "group": ["field"],
    "limit": 50,
    "offset": 0
}
```

The list of available fields is described [below](#params).

If `params` is not passed or an empty object `{}` is passed, the method returns all fields of all templates of the account, including inactive ones ||
|#

### Parameter params {#params}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`string[]`](../../data-types.md) | A list of fields from the [fields of the View Template object](./fields.md).

If the parameter is not provided, the method returns all available fields of the template.

Fields like `CREATED_BY.NAME` are not supported. An unknown field in `select` results in the `SYSTEM_ERROR` error ||
|| **filter**
[`object`](../../data-types.md) | A filter for fields from the [fields of the View Template object](./fields.md).

If the parameter is not provided, the method returns all templates of the current account, including inactive ones.

You can specify an operator before the field name: `=` — equal to, `!` — not equal to, `>`, `>=`, `<`, `<=` — comparison. To select several values, pass an array, for example `{"=XML_ID": ["empty", "header_only"]}`. Search for templates by `XML_ID`, not by `TITLE`: the database stores the title in a different form than the one returned in the response, so a filter by `TITLE` finds nothing.

Fields like `CREATED_BY.NAME` are not supported. An unknown field in `filter` results in the `SYSTEM_ERROR` error ||
|| **order**
[`object`](../../data-types.md) | Sorting in the format `{"FIELD": "ASC"}` or `{"FIELD": "DESC"}`.

Multiple fields can be provided. If the parameter is not provided, templates are returned in ascending order of `ID` ||
|| **group**
[`string[]`](../../data-types.md) | An array of field names for grouping, such as `["ACTIVE"]` or `["ACTIVE", "SORT"]`.

The method returns unique combinations of values of the fields from `select`. Specify only the grouping fields in `select`: if `select` contains `ID` or is not passed, each template is returned as a separate row and grouping has no effect.

Calculated fields via `runtime` are not supported ||
|| **limit**
[`integer`](../../data-types.md) | The maximum number of items in the response.

If `limit` is not specified, the method returns all found templates without restriction. Use together with `offset` for pagination ||
|| **offset**
[`integer`](../../data-types.md) | The offset from the start of the selection. Use together with `limit` for pagination ||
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
            "XML_ID",
            "SORT",
            "ACTIVE",
            "DATE_MODIFY"
          ],
          "filter": {
            "=ACTIVE": "Y"
          },
          "order": {
            "SORT": "ASC",
            "ID": "ASC"
          },
          "limit": 2,
          "offset": 0
        }
      }' \
      "https://**put.your-domain-here**/rest/**user_id**/**webhook_code**/landing.template.getlist.json"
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
            "XML_ID",
            "SORT",
            "ACTIVE",
            "DATE_MODIFY"
          ],
          "filter": {
            "=ACTIVE": "Y"
          },
          "order": {
            "SORT": "ASC",
            "ID": "ASC"
          },
          "limit": 2,
          "offset": 0
        },
        "auth": "**put_access_token_here**"
      }' \
      "https://**put.your-domain-here**/rest/landing.template.getlist.json"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each template item returned in result[]
    type TemplateItem = {
      ID: string
      TITLE: string
      XML_ID: string
      SORT: string
      ACTIVE: string
      DATE_MODIFY: string
    }

    try {
      // landing.template.getlist returns all matching templates unless `limit` is set;
      // page through the result with `limit` and `offset`, not `start`
      const response = await $b24.actions.v2.call.make<TemplateItem[]>({
        method: 'landing.template.getlist',
        params: {
          params: {
            select: [
              'ID',
              'TITLE',
              'XML_ID',
              'SORT',
              'ACTIVE',
              'DATE_MODIFY',
            ],
            filter: {
              '=ACTIVE': 'Y',
            },
            order: {
              SORT: 'ASC',
              ID: 'ASC',
            },
            limit: 2,
            offset: 0,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Templates count:', result.length, result)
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
      async function getTemplateList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // landing.template.getlist returns all matching templates unless `limit` is set;
          // page through the result with `limit` and `offset`, not `start`
          const response = await $b24.actions.v2.call.make({
            method: 'landing.template.getlist',
            params: {
              params: {
                select: [
                  'ID',
                  'TITLE',
                  'XML_ID',
                  'SORT',
                  'ACTIVE',
                  'DATE_MODIFY',
                ],
                filter: {
                  '=ACTIVE': 'Y',
                },
                order: {
                  SORT: 'ASC',
                  ID: 'ASC',
                },
                limit: 2,
                offset: 0,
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
          console.info('Templates count:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getTemplateList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.template.getlist(
            params={
                "select": [
                    "ID",
                    "TITLE",
                    "XML_ID",
                    "SORT",
                    "ACTIVE",
                    "DATE_MODIFY",
                ],
                "filter": {
                    "=ACTIVE": "Y",
                },
                "order": {
                    "SORT": "ASC",
                    "ID": "ASC",
                },
                "limit": 2,
                "offset": 0,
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
                'landing.template.getlist',
                [
                    'params' => [
                        'select' => [
                            'ID',
                            'TITLE',
                            'XML_ID',
                            'SORT',
                            'ACTIVE',
                            'DATE_MODIFY',
                        ],
                        'filter' => [
                            '=ACTIVE' => 'Y',
                        ],
                        'order' => [
                            'SORT' => 'ASC',
                            'ID' => 'ASC',
                        ],
                        'limit' => 2,
                        'offset' => 0,
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting template list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.template.getlist',
        {
            params: {
                select: [
                    'ID',
                    'TITLE',
                    'XML_ID',
                    'SORT',
                    'ACTIVE',
                    'DATE_MODIFY'
                ],
                filter: {
                    '=ACTIVE': 'Y'
                },
                order: {
                    SORT: 'ASC',
                    ID: 'ASC'
                },
                limit: 2,
                offset: 0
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
        'landing.template.getlist',
        [
            'params' => [
                'select' => [
                    'ID',
                    'TITLE',
                    'XML_ID',
                    'SORT',
                    'ACTIVE',
                    'DATE_MODIFY',
                ],
                'filter' => [
                    '=ACTIVE' => 'Y',
                ],
                'order' => [
                    'SORT' => 'ASC',
                    'ID' => 'ASC',
                ],
                'limit' => 2,
                'offset' => 0,
            ],
        ]
    );

    if (isset($result['error']))
    {
        echo 'Error: ' . $result['error_description'];
    }
    else
    {
        echo '<pre>';
        print_r($result['result']);
        echo '</pre>';
    }
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "landing.template.getlist", b24.Params{
    	"params": b24.Params{
    		"select": []string{"ID", "TITLE", "XML_ID", "SORT", "ACTIVE", "DATE_MODIFY"},
    		"filter": b24.Params{
    			"=ACTIVE": "Y",
    		},
    		"order": b24.Params{
    			"SORT": "ASC",
    			"ID":   "ASC",
    		},
    		"limit":  2,
    		"offset": 0,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("landing.template.getlist: %w", err)
    }

    var items []struct {
    	ID         b24.ID `json:"ID"`
    	Title      string `json:"TITLE"`
    	XMLID      string `json:"XML_ID"`
    	Sort       string `json:"SORT"`
    	Active     string `json:"ACTIVE"`
    	DateModify string `json:"DATE_MODIFY"`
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
            "select": [
                "ID",
                "TITLE",
                "XML_ID",
                "SORT",
                "ACTIVE",
                "DATE_MODIFY"
            ],
            "filter": {"=ACTIVE": "Y"},
            "order": {"SORT": "ASC", "ID": "ASC"},
            "limit": 2,
            "offset": 0
        }
    });
    let result: Value = client.call_json("landing.template.getlist", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": [
        {
            "ID": "1",
            "TITLE": "Empty",
            "XML_ID": "empty",
            "SORT": "100",
            "ACTIVE": "Y",
            "DATE_MODIFY": "04/20/2020 01:48:10 pm"
        },
        {
            "ID": "3",
            "TITLE": "With Left Sidebar",
            "XML_ID": "sidebar_left",
            "SORT": "200",
            "ACTIVE": "Y",
            "DATE_MODIFY": "04/20/2020 01:48:10 pm"
        }
    ],
    "time": {
        "start": 1774765200,
        "finish": 1774765200.411258,
        "duration": 0.4112579822540283,
        "processing": 0,
        "date_start": "2026-03-29T10:00:00+02:00",
        "date_finish": "2026-03-29T10:00:00+02:00",
        "operating_reset_at": 1774765800,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object[]`](../../data-types.md) | A list of view templates [(detailed description)](#template).

If nothing is found by the filter, the method returns `result: []` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

#### Object template {#template}

#|
|| **Name**
`type` | **Description** ||
|| **FIELD**
[`string`](../../data-types.md) | A field of the view template from the [fields of the View Template object](./fields.md), if it was included in the selection. All values are returned as strings, including the numeric fields `ID`, `SORT`, and `AREA_COUNT`. To find out the area numbers of a template, add the `AREA_COUNT` and `CONTENT` fields to `select`: in `CONTENT`, the areas are denoted by the macros `#AREA_1#`, `#AREA_2#`, and so on.

For the fields `DATE_CREATE` and `DATE_MODIFY`, the method always returns a string, for example `04/20/2020 01:48:10 pm` ||
|#

Response Features:

- The `TITLE` field is usually returned as the name in the current language of the account
- If a translation for a system template is not found, the `TITLE` may return a language key like `#...#`, for example `#HEADER_ONLY#`

## Error Handling

HTTP Status: **400**

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "Insufficient permissions."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ACCESS_DENIED` | Insufficient permission. | The user does not have access to the "Sites and Stores" section ||
|| `400` | `TYPE_ERROR` | Invalid type of the call argument: params | `params` is passed as something other than an object, for example as a string ||
|| `400` | `SYSTEM_ERROR` | Internal error. See the event log for details. | A nonexistent field is passed in `select` or `filter` ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./landing-template-get-landing-ref.md)
- [{#T}](./landing-template-get-site-ref.md)
- [{#T}](./landing-template-set-landing-ref.md)
- [{#T}](./landing-template-set-site-ref.md)
- [Fields of the View Template object](./fields.md)