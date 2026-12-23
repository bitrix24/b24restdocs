# Get a List of To-do Activities of an Item v 3.0 crm.[type].activity.todo.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to view the CRM item

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.<type>.activity.todo.list` method returns To-do activities of a single CRM item. The object type is set by the `<type>` segment of the method name, and the item by the `ownerId` condition in the filter.

The list includes only To-do activities: the method skips activities of other kinds, and they do not take up space on the page. All activities of the item are returned by the [crm.&lt;type&gt;.activity.list](./crm-entity-activity-list-rest-v3.md) method.

## Method Name for the Object Type

#|
|| **Object Type** | **Method** ||
|| Deal | `crm.deal.activity.todo.list` ||
|| Lead | `crm.lead.activity.todo.list` ||
|| Contact | `crm.contact.activity.todo.list` ||
|| Company | `crm.company.activity.todo.list` ||
|| Vendor Contact | `crm.contractorcontact.activity.todo.list` ||
|| Signing Contact | `crm.documentcontact.activity.todo.list` ||
|| Vendor | `crm.contractorcompany.activity.todo.list` ||
|| Invoice | `crm.smartinvoice.activity.todo.list` ||
|| SPA | `crm.smartprocess<entityTypeId>.activity.todo.list`, for example `crm.smartprocess1038.activity.todo.list` ||
|#

For an SPA, substitute its type ID `entityTypeId` in the method name. SPA type IDs `entityTypeId` are returned by the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method.

Estimates, CRM documents, my company, and B2E documents have no To-do activity methods. The method name is written in lowercase: `crm.smartinvoice.activity.todo.list`, rather than `crm.smartInvoice.activity.todo.list`. A name with different capitalization returns the [Method Not Found](#method-not-found) error.

## Method Parameters

{% include [Note on Required Parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **filter***
[`array`](../../../data-types.md) | Filter in the REST 3.0 format: an array of conditions of the form `["field", "operator", "value"]`. The `["ownerId","=",<item ID>]` condition is required, for example, `[["ownerId","=",10223],["isCompleted","=",false]]`. [Parameter Description](#filter) ||
|| **select**
[`array`](../../../data-types.md) | List of activity fields to return, for example, `["id","subject","deadlineTime"]`. The available fields are described in the [To-do Activity Fields](./crm-entity-activity-todo-get-rest-v3.md#item) section of the `crm.<type>.activity.todo.get` method.

Default: all activity fields ||
|| **order**
[`object`](../../../data-types.md) | Sorting in the `{"field": "direction"}` format. You can sort by the `id`, `createdTime`, `updatedTime`, `startTime`, `endTime`, and `deadlineTime` fields.

Possible direction values:

- `asc` — ascending
- `desc` — descending ||
|| **pagination**
[`object`](../../../data-types.md) | Pagination object. [Parameter Description](#pagination) ||
|#

### Parameter filter {#filter}

The `ownerId` condition sets the item whose activities you want to retrieve. Pass it once, at the top level of the filter, with the `=` operator. If this object type has no such item or you do not have permission to view it, the method returns the [Item Not Found](#not-found) error, not an empty list.

The other conditions are combined with it by AND. You can filter by `id`, `providerId`, `isCompleted`, `assignedById`, `createdTime`, `updatedTime`, `startTime`, and `deadlineTime`. REST 3.0 operators and condition groups are supported; the syntax is described in the [REST 3.0 Overview](../../../rest-v3.md#filter). A condition group is written with the `"type": "filter"` key: `{"type":"filter","logic":"or","conditions":[...]}`.

To-do fields — `colorId`, `pingOffsets`, `clients`, `address`, `link`, `calendar` — cannot be used in filtering and sorting.

### Parameter pagination {#pagination}

#|
|| **Name**
`type` | **Description** ||
|| **limit**
[`integer`](../../../data-types.md) | Number of activities per page. Zero and negative values cause an error.

Default: `50` ||
|| **page**
[`integer`](../../../data-types.md) | Page number, starting from `1` ||
|| **offset**
[`integer`](../../../data-types.md) | Number of activities to skip from the beginning of the list. A negative value causes an error.

Default: `0` ||
|#

The response does not contain the total number of activities. If a page returns fewer activities than specified in `limit`, it is the last page.

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.deal.activity.todo.list`

{% endnote %}

The examples retrieve up to 20 uncompleted To-do activities of deal `10223`, sorted by deadline. For another object type, replace the method name using the table above.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["ownerId","=",10223],["isCompleted","=",false]],"select":["id","subject","deadlineTime"],"order":{"deadlineTime":"ASC"},"pagination":{"limit":20}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.activity.todo.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["ownerId","=",10223],["isCompleted","=",false]],"select":["id","subject","deadlineTime"],"order":{"deadlineTime":"ASC"},"pagination":{"limit":20},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.activity.todo.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type TodoListResult = {
      items: {
        id: number
        subject: string
        deadlineTime: string
      }[]
    }

    try {
      const response = await $b24.actions.v3.call.make<TodoListResult>({
        method: 'crm.deal.activity.todo.list',
        params: {
          filter: [
            ['ownerId', '=', 10223],
            ['isCompleted', '=', false],
          ],
          select: ['id', 'subject', 'deadlineTime'],
          order: {
            deadlineTime: 'ASC',
          },
          pagination: {
            limit: 20,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const items = response.getData()!.result.items
        items.forEach(item => console.info(item.id, item.subject, item.deadlineTime))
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
      async function listTodos() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.deal.activity.todo.list',
            params: {
              filter: [
                ['ownerId', '=', 10223],
                ['isCompleted', '=', false],
              ],
              select: ['id', 'subject', 'deadlineTime'],
              order: {
                deadlineTime: 'ASC',
              },
              pagination: {
                limit: 20,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const items = response.getData().result.items
          items.forEach(item => console.info(item.id, item.subject, item.deadlineTime))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listTodos)
    </script>
    ```

- Python

    CRM methods have no ready-made wrappers in `b24pysdk`, and the SDK sends only methods from the `Config().api_v3_methods` list to REST 3.0. Add the method to this list and call it through `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.activity.todo.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "filter": [
                    ["ownerId", "=", 10223],
                    ["isCompleted", "=", False],
                ],
                "select": ["id", "subject", "deadlineTime"],
                "order": {
                    "deadlineTime": "ASC",
                },
                "pagination": {
                    "limit": 20,
                },
            },
            prefer_version=3,
        )
        for item in response["result"]["items"]:
            print(item["id"], item["subject"], item["deadlineTime"])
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
                'crm.deal.activity.todo.list',
                [
                    'filter' => [
                        ['ownerId', '=', 10223],
                        ['isCompleted', '=', false],
                    ],
                    'select' => ['id', 'subject', 'deadlineTime'],
                    'order' => [
                        'deadlineTime' => 'ASC',
                    ],
                    'pagination' => [
                        'limit' => 20,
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
        'crm.deal.activity.todo.list',
        {
            filter: [
                ['ownerId', '=', 10223],
                ['isCompleted', '=', false],
            ],
            select: ['id', 'subject', 'deadlineTime'],
            order: {
                deadlineTime: 'ASC',
            },
            pagination: {
                limit: 20,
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
        'crm.deal.activity.todo.list',
        [
            'filter' => [
                ['ownerId', '=', 10223],
                ['isCompleted', '=', false],
            ],
            'select' => ['id', 'subject', 'deadlineTime'],
            'order' => [
                'deadlineTime' => 'ASC',
            ],
            'pagination' => [
                'limit' => 20,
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
    res, err := client.Core().Call(ctx, "crm.deal.activity.todo.list", b24.Params{
    	"filter": []any{
    		[]any{"ownerId", "=", 10223},
    		[]any{"isCompleted", "=", false},
    	},
    	"select": []string{"id", "subject", "deadlineTime"},
    	"order": b24.Params{
    		"deadlineTime": "ASC",
    	},
    	"pagination": b24.Params{
    		"limit": 20,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.activity.todo.list: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("response has no items key")
    }

    var items []struct {
    	ID           int    `json:"id"`
    	Subject      string `json:"subject"`
    	DeadlineTime string `json:"deadlineTime"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parsing the response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Subject, it.DeadlineTime)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "filter": [["ownerId", "=", 10223], ["isCompleted", "=", false]],
        "select": ["id", "subject", "deadlineTime"],
        "order": {"deadlineTime": "ASC"},
        "pagination": {"limit": 20}
    });
    let result: Value = client.call_json("crm.deal.activity.todo.list", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "items": [
            {
                "subject": "Send the contract",
                "deadlineTime": "2026-12-21T11:00:00+03:00",
                "id": 8879
            },
            {
                "subject": "Call the client",
                "deadlineTime": "2026-12-23T11:00:00+03:00",
                "id": 8885
            }
        ]
    },
    "time": {
        "start": 1797331730.165546,
        "finish": 1797331730.207553,
        "duration": 0.0420069694519043,
        "processing": 0.022900819778442383,
        "date_start": "2026-12-15T13:48:50+03:00",
        "date_finish": "2026-12-15T13:48:50+03:00",
        "operating_reset_at": 1797332280,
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
[`object[]`](../../../data-types.md) | To-do activities of the item with the fields from `select`. [Field description](./crm-entity-activity-todo-get-rest-v3.md#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Request execution time information ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION",
        "message": "Error validating request object filters.",
        "validation": [
            {
                "message": "Filter for required field \"ownerId\" is required.",
                "field": "filter.ownerId"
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
|| `filter` | Required field `filter` is missing | Pass `filter` with the `ownerId` condition ||
|| `colorId` | DTO `TodoActivityDto` in field `colorId` requires attribute `Filterable` to perform this request | Filter only by the fields listed in the [parameter description](#filter) ||
|| `subject` | DTO `TodoActivityDto` in field `subject` requires attribute `Sortable` to perform this request | Sort only by `id`, `createdTime`, `updatedTime`, `startTime`, `endTime`, `deadlineTime` ||
|#

#### Filter Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `filter.ownerId` | Filter for required field `ownerId` is required | Add the `["ownerId","=",<item ID>]` condition to `filter` ||
|#

#### Filter Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Invalid filter `["ownerId",">",10223]` | Pass the `ownerId` condition with the `=` operator at the top level of the filter ||
|#

#### Pagination Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Incorrect `pagination` parameter value: `{"limit":0}` | Pass `limit` greater than zero and `offset` not less than zero ||
|#

#### Item Not Found {#not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Entity with ID `999999` was not found | Check `ownerId` and the method name. This object type has no such item, or you do not have permission to view it ||
|#

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Unknown field `foo` found in entity `TodoActivityDto` | Check the field names in `select`, `filter`, and `order` against the [To-do Activity Fields](./crm-entity-activity-todo-get-rest-v3.md#item) section ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Method `crm.deal.activity.todo.List` was not found | Write the method name in lowercase, for example, `crm.deal.activity.todo.list`. Check the object type against the table at the beginning of the page ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-entity-activity-todo-get-rest-v3.md)
- [{#T}](./crm-entity-activity-todo-add-rest-v3.md)
- [{#T}](./crm-entity-activity-todo-update-rest-v3.md)
- [{#T}](./crm-entity-activity-list-rest-v3.md)
