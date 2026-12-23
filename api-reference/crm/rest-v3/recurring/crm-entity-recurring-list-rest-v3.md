# Get a List of Recurring Item Templates v 3.0 crm.[type].recurring.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to view items of this CRM object type

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.<type>.recurring.list` method returns recurring item templates of a single object type with filtering, sorting, and pagination. The object type is set by the `<type>` segment of the method name.

Only templates are included in the list. Items created from templates are returned by the [crm.&lt;type&gt;.list](../items/crm-entity-list-rest-v3.md) method.

## Method Name for the Object Type

#|
|| **Object Type** | **Method** ||
|| Deal | `crm.deal.recurring.list` ||
|| Invoice | `crm.smartinvoice.recurring.list` ||
|| SPA | `crm.smartprocess<entityTypeId>.recurring.list`, for example, `crm.smartprocess185.recurring.list` ||
|#

These methods are available only for SPAs with the `isRecurringEnabled: true` setting. For an SPA, the method name includes the type ID `entityTypeId`. SPA type IDs `entityTypeId` are returned by the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method.

The method name is written in lowercase: `crm.smartinvoice.recurring.list`, not `crm.smartInvoice.recurring.list`. If the name is written in a different case, the method returns the [Method Not Found](#method-not-found) error.

## Method Parameters

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../../data-types.md) | List of fields to return, for example, `["id","isActive","nextExecutionDate"]`. The item fields and the template fields described in the [Template Fields](./crm-entity-recurring-get-rest-v3.md#template-fields) section of the `crm.<type>.recurring.get` method are available.

If the parameter is not passed, the method returns all fields ||
|| **filter**
[`array`](../../../data-types.md) | Filter conditions in the REST 3.0 format, for example, `[["isActive","=",true]]`. [Parameter description](#filter) ||
|| **order**
[`object`](../../../data-types.md) | Sorting in the `{"field": "direction"}` format, for example, `{"nextExecutionDate": "ASC"}`. You can sort by the same fields as you filter by.

Possible direction values:

- `ASC` — ascending
- `DESC` — descending ||
|| **pagination**
[`object`](../../../data-types.md) | Pagination parameters. [Parameter description](#pagination) ||
|#

### Parameter filter {#filter}

You can filter only by the fields in the table. Operators and condition groups are described in the [REST 3.0 Overview](../../../rest-v3.md#filter). You can pass no more than 1000 values in all `in` conditions combined.

#|
|| **Field**
`type` | **Description** ||
|| **id**
[`integer`](../../../data-types.md) | Template ID ||
|| **isActive**
[`boolean`](../../../data-types.md) | `true` — the schedule is running, `false` — the template is paused ||
|| **nextExecutionDate**
[`date`](../../../data-types.md) | Date when Bitrix24 creates the next item ||
|| **createdCount**
[`integer`](../../../data-types.md) | Number of items created from the template ||
|| **startDate**
[`date`](../../../data-types.md) | Start date of the recurrence or the reference date of a one-time creation ||
|| **limitDate**
[`date`](../../../data-types.md) | End date of the recurrence or the calculated date of a one-time creation ||
|| **repeatLimit**
[`integer`](../../../data-types.md) | Number of items to create if the schedule is limited by count ||
|#

### Parameter pagination {#pagination}

#|
|| **Name**
`type` | **Description** ||
|| **limit**
[`integer`](../../../data-types.md) | Number of templates per page. Values greater than `100` are reduced to `100`. Zero and negative values cause an error.

Default: `50` ||
|| **page**
[`integer`](../../../data-types.md) | Page number, starting from `1` ||
|| **offset**
[`integer`](../../../data-types.md) | Number of templates to skip from the beginning of the list. A negative value causes an error.

Default: `0` ||
|#

Item fields, such as `title` or `opportunity`, are not used in filtering and sorting.

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.deal.recurring.list`

{% endnote %}

The examples retrieve the three most recent paused recurring deal templates. For another object type, replace the method name using the table above.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["isActive","=",false]],"select":["id","isActive","nextExecutionDate","createdCount"],"order":{"id":"DESC"},"pagination":{"limit":3}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.recurring.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["isActive","=",false]],"select":["id","isActive","nextExecutionDate","createdCount"],"order":{"id":"DESC"},"pagination":{"limit":3},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.recurring.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type RecurringListResult = {
      items: {
        id: number
        isActive: boolean
        nextExecutionDate: string | null
        createdCount: number
      }[]
    }

    try {
      const response = await $b24.actions.v3.call.make<RecurringListResult>({
        method: 'crm.deal.recurring.list',
        params: {
          filter: [
            ['isActive', '=', false],
          ],
          select: ['id', 'isActive', 'nextExecutionDate', 'createdCount'],
          order: {
            id: 'DESC',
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
        items.forEach(item => console.info(item.id, item.createdCount))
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
      async function listRecurringTemplates() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.deal.recurring.list',
            params: {
              filter: [
                ['isActive', '=', false],
              ],
              select: ['id', 'isActive', 'nextExecutionDate', 'createdCount'],
              order: {
                id: 'DESC',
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
          items.forEach(item => console.info(item.id, item.createdCount))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listRecurringTemplates)
    </script>
    ```

- Python

    CRM methods have no ready-made wrappers in `b24pysdk`, and the SDK sends only methods from the `Config().api_v3_methods` list to REST 3.0. Add the method to this list and call it through `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.recurring.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "filter": [
                    ["isActive", "=", False],
                ],
                "select": ["id", "isActive", "nextExecutionDate", "createdCount"],
                "order": {
                    "id": "DESC",
                },
                "pagination": {
                    "limit": 3,
                },
            },
            prefer_version=3,
        )
        for item in response["result"]["items"]:
            print(item["id"], item["createdCount"])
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
                'crm.deal.recurring.list',
                [
                    'filter' => [
                        ['isActive', '=', false],
                    ],
                    'select' => ['id', 'isActive', 'nextExecutionDate', 'createdCount'],
                    'order' => [
                        'id' => 'DESC',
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
        'crm.deal.recurring.list',
        {
            filter: [
                ['isActive', '=', false],
            ],
            select: ['id', 'isActive', 'nextExecutionDate', 'createdCount'],
            order: {
                id: 'DESC',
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
        'crm.deal.recurring.list',
        [
            'filter' => [
                ['isActive', '=', false],
            ],
            'select' => ['id', 'isActive', 'nextExecutionDate', 'createdCount'],
            'order' => [
                'id' => 'DESC',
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
    res, err := client.Core().Call(ctx, "crm.deal.recurring.list", b24.Params{
    	"filter": []any{
    		[]any{"isActive", "=", false},
    	},
    	"select": []string{"id", "isActive", "nextExecutionDate", "createdCount"},
    	"order": b24.Params{
    		"id": "DESC",
    	},
    	"pagination": b24.Params{
    		"limit": 3,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.recurring.list: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("response has no items key")
    }

    var items []struct {
    	ID                int     `json:"id"`
    	IsActive          bool    `json:"isActive"`
    	NextExecutionDate *string `json:"nextExecutionDate"`
    	CreatedCount      int     `json:"createdCount"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parsing the response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.CreatedCount)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "filter": [["isActive", "=", false]],
        "select": ["id", "isActive", "nextExecutionDate", "createdCount"],
        "order": {"id": "DESC"},
        "pagination": {"limit": 3}
    });
    let result: Value = client.call_json("crm.deal.recurring.list", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 10235,
                "isActive": false,
                "nextExecutionDate": null,
                "createdCount": 2
            },
            {
                "id": 10231,
                "isActive": false,
                "nextExecutionDate": null,
                "createdCount": 1
            },
            {
                "id": 7579,
                "isActive": false,
                "nextExecutionDate": null,
                "createdCount": 1
            }
        ]
    },
    "time": {
        "start": 1797332708.621594,
        "finish": 1797332708.808768,
        "duration": 0.18717408180236816,
        "processing": 0.08468389511108398,
        "date_start": "2026-12-15T14:05:08+03:00",
        "date_finish": "2026-12-15T14:05:08+03:00",
        "operating_reset_at": 1797333300,
        "operating": 0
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
[`object[]`](../../../data-types.md) | Templates with the fields from `select`. [Field descriptions](./crm-entity-recurring-get-rest-v3.md#template-fields) ||
|| **time**
[`time`](../../../data-types.md#time) | Request execution time information ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating request object.",
        "validation": [
            {
                "message": "DTO \"RecurringTemplateEntityTypeDealDto\" in field \"title\" requires attribute \"Filterable\" to perform this request.",
                "field": "title"
            }
        ]
    }
}
```

{% include notitle [Error Handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `title` | DTO `RecurringTemplateEntityTypeDealDto` in field `title` requires attribute `Filterable` to perform this request | Filter only by the fields listed in the `filter` parameter description ||
|| `title` | DTO `RecurringTemplateEntityTypeDealDto` in field `title` requires attribute `Sortable` to perform this request | Sort only by the fields listed in the `order` parameter description ||
|#

#### Filter Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Invalid filter `Filter collection operand limit exceeded.` | Pass no more than 1000 values in all `in` conditions combined ||
|#

#### Pagination Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Incorrect `pagination` parameter value: `{"limit":0}` | Pass a positive number in `limit` ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Method `crm.deal.recurring.List` was not found | Write the method name in lowercase, for example, `crm.deal.recurring.list` ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-entity-recurring-get-rest-v3.md)
- [{#T}](./crm-entity-recurring-add-rest-v3.md)
- [{#T}](../items/crm-entity-list-rest-v3.md)
