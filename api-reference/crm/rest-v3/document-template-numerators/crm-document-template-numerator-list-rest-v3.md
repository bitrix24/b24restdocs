# Get a List of Numerators v 3.0 crm.document.template.numerator.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to modify document generator templates

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.document.template.numerator.list` method returns document template numerators with filtering, sorting, and pagination. The list includes all CRM document numerators, including those created in the interface.

## Method Parameters

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../../data-types.md) | List of fields to return, for example, `["id","name","template"]`. The available fields are described in the [Numerator Fields](./crm-document-template-numerator-get-rest-v3.md#item) section of the [crm.document.template.numerator.get](./crm-document-template-numerator-get-rest-v3.md) method.

If the parameter is not passed, the method returns only `id` ||
|| **filter**
[`array`](../../../data-types.md) | Filter conditions in the REST 3.0 format, for example, `[["template","=","{NUMBER}"]]`. [Parameter Description](#filter) ||
|| **order**
[`object`](../../../data-types.md) | Sorting in the `{"field": "direction"}` format, for example, `{"id": "DESC"}`. You can sort by the same fields as you filter by.

Possible direction values:

- `ASC` — ascending
- `DESC` — descending ||
|| **pagination**
[`object`](../../../data-types.md) | Pagination parameters. [Parameter Description](#pagination) ||
|#

### Parameter filter {#filter}

You can filter only by the fields in the table. Operators and condition groups are described in the [REST 3.0 Overview](../../../rest-v3.md#filter). There is no `like` operator: the name is matched only as a whole.

#|
|| **Field**
`type` | **Description** ||
|| **id**
[`integer`](../../../data-types.md) | Numerator ID ||
|| **name**
[`string`](../../../data-types.md) | Numerator name ||
|| **template**
[`string`](../../../data-types.md) | Number template with placeholders, for example, `{NUMBER}` ||
|| **createdTime**
[`datetime`](../../../data-types.md) | Creation date and time ||
|| **updatedTime**
[`datetime`](../../../data-types.md) | Date and time of the last modification ||
|| **createdById**
[`integer`](../../../data-types.md) | ID of the user who created the numerator ||
|| **updatedById**
[`integer`](../../../data-types.md) | ID of the user who last modified the numerator ||
|#

The `settings`, `createdBy`, and `updatedBy` fields are not available in the filter.

### Parameter pagination {#pagination}

#|
|| **Name**
`type` | **Description** ||
|| **limit**
[`integer`](../../../data-types.md) | Number of numerators per page. Zero and negative values cause an error.

Default: `50` ||
|| **page**
[`integer`](../../../data-types.md) | Page number, starting from `1` ||
|| **offset**
[`integer`](../../../data-types.md) | Number of numerators to skip from the beginning of the list. A negative value causes an error.

Default: `0` ||
|#

The response does not contain the total number of numerators. You can count them with the [crm.document.template.numerator.aggregate](./crm-document-template-numerator-aggregate-rest-v3.md) method.

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.document.template.numerator.list`

{% endnote %}

The examples retrieve the first three numerators with the `{NUMBER}` template, sorted by `id`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["template","=","{NUMBER}"]],"select":["id","name","template"],"order":{"id":"ASC"},"pagination":{"limit":3}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.document.template.numerator.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["template","=","{NUMBER}"]],"select":["id","name","template"],"order":{"id":"ASC"},"pagination":{"limit":3},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.document.template.numerator.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type NumeratorListResult = {
      items: {
        id: number
        name: string
        template: string
      }[]
    }

    try {
      const response = await $b24.actions.v3.call.make<NumeratorListResult>({
        method: 'crm.document.template.numerator.list',
        params: {
          filter: [
            ['template', '=', '{NUMBER}'],
          ],
          select: ['id', 'name', 'template'],
          order: {
            id: 'ASC',
          },
          pagination: {
            limit: 3,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const items = response.getData()!.result.items
        items.forEach(item => console.info(item.id, item.name, item.template))
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function listNumerators() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.document.template.numerator.list',
            params: {
              filter: [
                ['template', '=', '{NUMBER}'],
              ],
              select: ['id', 'name', 'template'],
              order: {
                id: 'ASC',
              },
              pagination: {
                limit: 3,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const items = response.getData().result.items
          items.forEach(item => console.info(item.id, item.name, item.template))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listNumerators)
    </script>
    ```

- Python

    CRM methods have no ready-made wrappers in `b24pysdk`, and the SDK sends only methods from the `Config().api_v3_methods` list to REST 3.0. Add the method to this list and call it through `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.document.template.numerator.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "filter": [
                    ["template", "=", "{NUMBER}"],
                ],
                "select": ["id", "name", "template"],
                "order": {
                    "id": "ASC",
                },
                "pagination": {
                    "limit": 3,
                },
            },
            prefer_version=3,
        )
        for item in response["result"]["items"]:
            print(item["id"], item["name"], item["template"])
    except BitrixAPIError as error:
        print(
            "Bitrix API error",
            f"code: {error.code}",
            f"message: {error.error.message}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK error: {error.message}")
    except Exception as error:
        print(f"Unexpected error: {error}")
    ```

- PHP

    ```php
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.document.template.numerator.list',
                [
                    'filter' => [
                        ['template', '=', '{NUMBER}'],
                    ],
                    'select' => ['id', 'name', 'template'],
                    'order' => [
                        'id' => 'ASC',
                    ],
                    'pagination' => [
                        'limit' => 3,
                    ],
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    The SDK does not yet support calls to `/rest/api/`. Use a direct HTTP request, for example, through cURL or fetch.

    ```js
    BX24.callMethod(
        'crm.document.template.numerator.list',
        {
            filter: [
                ['template', '=', '{NUMBER}'],
            ],
            select: ['id', 'name', 'template'],
            order: {
                id: 'ASC',
            },
            pagination: {
                limit: 3,
            },
        },
        result => {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    The SDK does not yet support calls to `/rest/api/`. Use a direct HTTP request, for example, through cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.document.template.numerator.list',
        [
            'filter' => [
                ['template', '=', '{NUMBER}'],
            ],
            'select' => ['id', 'name', 'template'],
            'order' => [
                'id' => 'ASC',
            ],
            'pagination' => [
                'limit' => 3,
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "crm.document.template.numerator.list", b24.Params{
    	"filter": []any{
    		[]string{"template", "=", "{NUMBER}"},
    	},
    	"select": []string{"id", "name", "template"},
    	"order": b24.Params{
    		"id": "ASC",
    	},
    	"pagination": b24.Params{
    		"limit": 3,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.document.template.numerator.list: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("response has no items key")
    }

    var items []struct {
    	ID       int    `json:"id"`
    	Name     string `json:"name"`
    	Template string `json:"template"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parsing the response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Name, it.Template)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "filter": [["template", "=", "{NUMBER}"]],
        "select": ["id", "name", "template"],
        "order": {"id": "ASC"},
        "pagination": {"limit": 3}
    });
    let result: Value = client.call_json("crm.document.template.numerator.list", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 3,
                "name": "Invoice (Germany)",
                "template": "{NUMBER}"
            },
            {
                "id": 5,
                "name": "Packing sheet (Germany)",
                "template": "{NUMBER}"
            },
            {
                "id": 11,
                "name": "Order confirmation (Germany)",
                "template": "{NUMBER}"
            }
        ]
    },
    "time": {
        "start": 1797332421.126717,
        "finish": 1797332421.183925,
        "duration": 0.05720782279968262,
        "processing": 0.019570112228393555,
        "date_start": "2026-12-15T14:00:21+03:00",
        "date_finish": "2026-12-15T14:00:21+03:00",
        "operating_reset_at": 1797332880,
        "operating": 0.1501309871673584
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Response data object ||
|| **result.items**
[`object[]`](../../../data-types.md) | Numerators with the fields from `select`. [Field Description](./crm-document-template-numerator-get-rest-v3.md#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Request execution time information ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_UNKNOWNFILTEROPERATOREXCEPTION",
        "message": "Unknown filter operator \"like\"."
    }
}
```

{% include notitle [Error Handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `settings` | DTO `NumeratorDto` in field `settings` requires attribute `Filterable` to perform this request | Filter and sort only by the fields listed in the `filter` parameter description ||
|#

#### Unknown Filter Operator

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNFILTEROPERATOREXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Unknown filter operator `like` | Use REST 3.0 operators, for example, `=`, `in`. There are no `like` and `%` operators ||
|#

#### Pagination Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Incorrect `pagination` parameter value: `{"limit":0}` | Pass a positive number in `limit` ||
|#

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Unknown field `foo` found in entity `NumeratorDto` | Check the field names in `select`, `filter`, and `order` against the [Numerator Fields](./crm-document-template-numerator-get-rest-v3.md#item) section ||
|#

#### Access Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Access denied | Execute the method on behalf of a user with permission to modify document generator templates ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Method `crm.document.template.numerator.List` was not found | Write the method name in lowercase: `crm.document.template.numerator.list` ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-document-template-numerator-get-rest-v3.md)
- [{#T}](./crm-document-template-numerator-aggregate-rest-v3.md)
- [{#T}](./crm-document-template-numerator-add-rest-v3.md)
