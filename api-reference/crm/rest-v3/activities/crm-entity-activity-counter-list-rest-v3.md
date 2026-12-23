# Get Activity Counters v 3.0 crm.[type].activitycounter.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to view CRM items of this type. Employees' activity counters — an administrator or a user with permission to view all items of the type

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.<type>.activitycounter.list` method returns the activity counters of the current user — the same ones the panel above the item list shows: how many inbound, planned, and other activities the user has. The object type is set by the `<type>` segment of the method name.

Counters let your app show how many activities are waiting for the user without going through the activities themselves. To retrieve the items with such activities, use the Activities view filter in the [crm.&lt;type&gt;.list](../items/crm-entity-list-rest-v3.md) method.

## Method Name for the Object Type

#|
|| **Object Type** | **Method** ||
|| Deal | `crm.deal.activitycounter.list` ||
|| Lead | `crm.lead.activitycounter.list` ||
|| Contact | `crm.contact.activitycounter.list` ||
|| Company | `crm.company.activitycounter.list` ||
|| Estimate | `crm.quote.activitycounter.list` ||
|| Invoice | `crm.smartinvoice.activitycounter.list` ||
|| SPA | `crm.smartprocess<entityTypeId>.activitycounter.list`, for example, `crm.smartprocess1038.activitycounter.list` ||
|#

The method exists only for SPAs with counters enabled — with the `isCountersEnabled: true` setting in the [crm.smartprocess.get](../smart-process-types/crm-smart-process-get-rest-v3.md) method. For an SPA, the ID of its type `entityTypeId` is inserted into the method name. SPA type IDs `entityTypeId` are returned by the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method.

My company has no such method. The method name is written in lowercase: `crm.deal.activitycounter.list`, not `crm.deal.activityCounter.list`. If the name is written in a different case, the method returns the [Method Not Found](#method-not-found) error.

## Method Parameters

#|
|| **Name**
`type` | **Description** ||
|| **filter**
[`array`](../../../data-types.md) | A filter in the REST 3.0 format: an array of conditions of the form `["field", "=", "value"]`. Accepts only conditions on `categoryId` and `activityViewUserScope`. [Parameter description](#filter) ||
|#

The method ignores the `select` and `pagination` parameters and always returns all counters with all fields. There is no sorting: the `order` parameter causes a [validation error](#validation).

### Parameter filter {#filter}

#|
|| **Field** | **Description** ||
|| **categoryId** | ID of the pipeline for which counters are needed, for example, `["categoryId","=",0]`. The condition works for deals, contacts, companies, and SPAs with pipelines; for estimates and invoices, it causes an error. For an SPA, `0` is the default pipeline.

If there is no condition, the method returns the counters of the list without a selected pipeline: for deals and SPAs with pipelines — across all pipelines, for contacts and companies — for pipeline `0`. Pipeline IDs can be retrieved with the [crm.&lt;type&gt;.category.list](../categories/crm-entity-category-list-rest-v3.md) method ||
|| **activityViewUserScope** | Whose activities to count:

- `my` — activities of the current user's items
- `others` — activities of other employees' items

Default: `my` ||
|#

Each condition is passed once with the `=` operator. Other operators, an unknown pipeline, and other `activityViewUserScope` values cause a [filter error](#filter-error).

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.deal.activitycounter.list`

{% endnote %}

The examples retrieve the activity counters of other employees in the general deal pipeline with ID `0`. For another object type, replace the method name using the table above.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["categoryId","=",0],["activityViewUserScope","=","others"]]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.activitycounter.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["categoryId","=",0],["activityViewUserScope","=","others"]],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.activitycounter.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type ActivityCounterListResult = {
      items: {
        type: string
        name: string
        value: number
      }[]
    }

    try {
      const response = await $b24.actions.v3.call.make<ActivityCounterListResult>({
        method: 'crm.deal.activitycounter.list',
        params: {
          filter: [
            ['categoryId', '=', 0],
            ['activityViewUserScope', '=', 'others'],
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const items = response.getData()!.result.items
        items.forEach(item => console.info(item.type, item.name, item.value))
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
      async function listCounters() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.deal.activitycounter.list',
            params: {
              filter: [
                ['categoryId', '=', 0],
                ['activityViewUserScope', '=', 'others'],
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const items = response.getData().result.items
          items.forEach(item => console.info(item.type, item.name, item.value))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listCounters)
    </script>
    ```

- Python

    CRM methods have no ready-made wrappers in `b24pysdk`, and the SDK sends only methods from the `Config().api_v3_methods` list to REST 3.0. Add the method to this list and call it through `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.activitycounter.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "filter": [
                    ["categoryId", "=", 0],
                    ["activityViewUserScope", "=", "others"],
                ],
            },
            prefer_version=3,
        )
        for item in response["result"]["items"]:
            print(item["type"], item["name"], item["value"])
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
                'crm.deal.activitycounter.list',
                [
                    'filter' => [
                        ['categoryId', '=', 0],
                        ['activityViewUserScope', '=', 'others'],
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
        'crm.deal.activitycounter.list',
        {
            filter: [
                ['categoryId', '=', 0],
                ['activityViewUserScope', '=', 'others'],
            ],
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
        'crm.deal.activitycounter.list',
        [
            'filter' => [
                ['categoryId', '=', 0],
                ['activityViewUserScope', '=', 'others'],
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
    res, err := client.Core().Call(ctx, "crm.deal.activitycounter.list", b24.Params{
    	"filter": []any{
    		[]any{"categoryId", "=", 0},
    		[]string{"activityViewUserScope", "=", "others"},
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.activitycounter.list: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("the response has no items key")
    }

    var items []struct {
    	Type  string `json:"type"`
    	Name  string `json:"name"`
    	Value int    `json:"value"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parsing the response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.Type, it.Name, it.Value)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "filter": [
            ["categoryId", "=", 0],
            ["activityViewUserScope", "=", "others"]
        ]
    });
    let result: Value = client.call_json("crm.deal.activitycounter.list", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "items": [
            {
                "type": "INCOMING_CHANNEL",
                "name": "Employees' inbound activities",
                "value": 0
            },
            {
                "type": "CURRENT",
                "name": "Employees' planned activities",
                "value": 69
            }
        ]
    },
    "time": {
        "start": 1797331939.68778,
        "finish": 1797331939.71856,
        "duration": 0.03078007698059082,
        "processing": 0.008224964141845703,
        "date_start": "2026-12-15T13:52:19+03:00",
        "date_finish": "2026-12-15T13:52:19+03:00",
        "operating_reset_at": 1797332100,
        "operating": 1.3045239448547363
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
[`object[]`](../../../data-types.md) | Counters in the order in which the panel above the list shows them. [Counter description](#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Request execution time information ||
|#

#### Counter {#item}

#|
|| **Name**
`type` | **Description** ||
|| **type**
[`string`](../../../data-types.md) | Counter code.

Possible values:

- `INCOMING_CHANNEL` — inbound
- `CURRENT` — planned
- `PENDING` — for today
- `OVERDUE` — overdue
- `IDLE` — items with no activities
- `READY_TODO` — activities that are due to be done

The set of counters matches the panel above the item list, so not every code may be present in the response ||
|| **name**
[`string`](../../../data-types.md) | Counter name in the response language. With the `activityViewUserScope` = `others` filter, the names change, for example, "Employees' inbound activities" ||
|| **value**
[`integer`](../../../data-types.md) | Counter value ||
|#

The `INCOMING_CHANNEL`, `PENDING`, `OVERDUE`, `IDLE`, and `READY_TODO` codes match the values of the `activityCounterType` condition in the filter of the [crm.&lt;type&gt;.list](../items/crm-entity-list-rest-v3.md) method. The `CURRENT` counter has no such condition.

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION",
        "message": "Invalid filter \"[\"categoryId\",\"=\",99999]\"."
    }
}
```

{% include notitle [Error Handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Filter Error {#filter-error}

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Invalid filter `["categoryId","=",99999]` | Pass the `categoryId` of an existing pipeline with the `=` operator, and `my` or `others` in `activityViewUserScope`. For estimates and invoices, do not pass `categoryId` ||
|#

#### Request Validation Errors {#validation}

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `categoryId` | This request requires data type `int` in field `categoryId` | Pass the pipeline ID as a number ||
|| `type` | DTO `ActivityCounterDto` in field `type` requires attribute `Filterable` to perform this request | Filter only by `categoryId` and `activityViewUserScope` ||
|| `type` | DTO `ActivityCounterDto` in field `type` requires attribute `Sortable` to perform this request | Remove the `order` parameter: the method returns counters in the panel order ||
|#

#### Access Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Access denied | Call the method on behalf of a user with permission to view the pipeline items. For `activityViewUserScope` = `others`, administrator permissions or permission to view all items of the type are required ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Method `crm.deal.activityCounter.list` was not found | Write the method name in lowercase, for example, `crm.deal.activitycounter.list`. For an SPA, check the `isCountersEnabled` setting with the [crm.smartprocess.get](../smart-process-types/crm-smart-process-get-rest-v3.md) method ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-entity-activity-list-rest-v3.md)
- [{#T}](./crm-entity-activity-todo-list-rest-v3.md)
- [{#T}](../items/crm-entity-list-rest-v3.md)
- [{#T}](../settings/crm-settings-get-rest-v3.md)
