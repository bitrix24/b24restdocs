# Update a To-do Activity v 3.0 crm.[type].activity.todo.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to edit the activity and the CRM item it is bound to

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.<type>.activity.todo.update` method updates an uncompleted To-do activity and returns it. The object type is set by the `<type>` segment of the method name.

The method changes only the passed fields:

- `null` keeps the previous value
- an empty array `[]` clears the list, for example, the `pingOffsets` reminders
- `bindings`, `clients`, and `files` are replaced entirely. Pass a file that is already attached and must stay as an object `{"id": <ID>}`

A completed activity cannot be updated: the method returns the [Activity Completed](#completed) error. To return the activity to work, use the [crm.&lt;type&gt;.activity.uncomplete](./crm-entity-activity-uncomplete-rest-v3.md) method.

## Method Name for the Object Type

#|
|| **Object Type** | **Method** ||
|| Deal | `crm.deal.activity.todo.update` ||
|| Lead | `crm.lead.activity.todo.update` ||
|| Contact | `crm.contact.activity.todo.update` ||
|| Company | `crm.company.activity.todo.update` ||
|| Vendor Contact | `crm.contractorcontact.activity.todo.update` ||
|| Signing Contact | `crm.documentcontact.activity.todo.update` ||
|| Vendor | `crm.contractorcompany.activity.todo.update` ||
|| Invoice | `crm.smartinvoice.activity.todo.update` ||
|| SPA | `crm.smartprocess<entityTypeId>.activity.todo.update`, for example `crm.smartprocess1038.activity.todo.update` ||
|#

For an SPA, substitute its type ID `entityTypeId` in the method name. SPA type IDs `entityTypeId` are returned by the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method.

Estimates, CRM documents, my company, and B2E documents have no To-do activity methods. The method name is written in lowercase: `crm.smartinvoice.activity.todo.update`, rather than `crm.smartInvoice.activity.todo.update`. A name with different capitalization returns the [Method Not Found](#method-not-found) error.

## Method Parameters

{% include [Note on Required Parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../data-types.md) | Activity ID.

Activity IDs of an item can be retrieved with the [crm.&lt;type&gt;.activity.todo.list](./crm-entity-activity-todo-list-rest-v3.md) method ||
|| **fields***
[`object`](../../../data-types.md) | Fields to update. Accepts the same fields as the [crm.&lt;type&gt;.activity.todo.add](./crm-entity-activity-todo-add-rest-v3.md#fields) method, all optional. An empty object `{}` changes nothing, and the method returns the activity ||
|| **select**
[`array`](../../../data-types.md) | List of activity fields to return in the response, for example, `["id","deadlineTime"]`. The available fields are described in the [To-do Activity Fields](./crm-entity-activity-todo-get-rest-v3.md#item) section.

Default: all activity fields ||
|#

The method updates one activity per call: the `filter` parameter returns a validation error. If `calendar.startTime` is passed in `fields`, it must match the deadline `deadlineTime`.

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.deal.activity.todo.update`

{% endnote %}

The examples move the deadline of activity `8885` to December 23, 2026, at 11:00 and set the card color to `default`. For another object type, replace the method name using the table above.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":8885,"fields":{"deadlineTime":"2026-12-23T11:00:00+03:00","colorId":"default"},"select":["id","deadlineTime","colorId","updatedTime"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.activity.todo.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":8885,"fields":{"deadlineTime":"2026-12-23T11:00:00+03:00","colorId":"default"},"select":["id","deadlineTime","colorId","updatedTime"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.activity.todo.update
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type TodoUpdateResult = {
      item: {
        id: number
        deadlineTime: string
        colorId: string | null
        updatedTime: string
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<TodoUpdateResult>({
        method: 'crm.deal.activity.todo.update',
        params: {
          id: 8885,
          fields: {
            deadlineTime: '2026-12-23T11:00:00+03:00',
            colorId: 'default',
          },
          select: ['id', 'deadlineTime', 'colorId', 'updatedTime'],
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const item = response.getData()!.result.item
        console.info('New deadline:', item.deadlineTime)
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
      async function updateTodo() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.deal.activity.todo.update',
            params: {
              id: 8885,
              fields: {
                deadlineTime: '2026-12-23T11:00:00+03:00',
                colorId: 'default',
              },
              select: ['id', 'deadlineTime', 'colorId', 'updatedTime'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const item = response.getData().result.item
          console.info('New deadline:', item.deadlineTime)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateTodo)
    </script>
    ```

- Python

    CRM methods have no ready-made wrappers in `b24pysdk`, and the SDK sends only methods from the `Config().api_v3_methods` list to REST 3.0. Add the method to this list and call it through `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.activity.todo.update"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 8885,
                "fields": {
                    "deadlineTime": "2026-12-23T11:00:00+03:00",
                    "colorId": "default",
                },
                "select": ["id", "deadlineTime", "colorId", "updatedTime"],
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
        print(item["deadlineTime"], item["colorId"])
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
                'crm.deal.activity.todo.update',
                [
                    'id' => 8885,
                    'fields' => [
                        'deadlineTime' => '2026-12-23T11:00:00+03:00',
                        'colorId' => 'default',
                    ],
                    'select' => ['id', 'deadlineTime', 'colorId', 'updatedTime'],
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
        'crm.deal.activity.todo.update',
        {
            id: 8885,
            fields: {
                deadlineTime: '2026-12-23T11:00:00+03:00',
                colorId: 'default',
            },
            select: ['id', 'deadlineTime', 'colorId', 'updatedTime'],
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
        'crm.deal.activity.todo.update',
        [
            'id' => 8885,
            'fields' => [
                'deadlineTime' => '2026-12-23T11:00:00+03:00',
                'colorId' => 'default',
            ],
            'select' => ['id', 'deadlineTime', 'colorId', 'updatedTime'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "crm.deal.activity.todo.update", b24.Params{
    	"id": 8885,
    	"fields": b24.Params{
    		"deadlineTime": "2026-12-23T11:00:00+03:00",
    		"colorId":      "default",
    	},
    	"select": []string{"id", "deadlineTime", "colorId", "updatedTime"},
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.activity.todo.update: %w", err)
    }

    var result struct {
    	Item struct {
    		ID           int     `json:"id"`
    		DeadlineTime string  `json:"deadlineTime"`
    		ColorID      *string `json:"colorId"`
    		UpdatedTime  string  `json:"updatedTime"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parsing the response: %w", err)
    }
    fmt.Println(result.Item.ID, result.Item.DeadlineTime)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 8885,
        "fields": {
            "deadlineTime": "2026-12-23T11:00:00+03:00",
            "colorId": "default"
        },
        "select": ["id", "deadlineTime", "colorId", "updatedTime"]
    });
    let result: Value = client.call_json("crm.deal.activity.todo.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "deadlineTime": "2026-12-23T11:00:00+03:00",
            "colorId": "default",
            "id": 8885,
            "updatedTime": "2026-12-15T13:48:41+03:00"
        }
    },
    "time": {
        "start": 1797331721.858284,
        "finish": 1797331722.040056,
        "duration": 0.18177199363708496,
        "processing": 0.1673750877380371,
        "date_start": "2026-12-15T13:48:41+03:00",
        "date_finish": "2026-12-15T13:48:42+03:00",
        "operating_reset_at": 1797332220,
        "operating": 0.8103811740875244
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Response data object ||
|| **result.item**
[`object`](../../../data-types.md) | The updated activity with the fields from `select`. [Field description](./crm-entity-activity-todo-get-rest-v3.md#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Request execution time information ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "CRM_ACTIVITY_COMPLETED",
        "message": "Cannot update a completed activity."
    }
}
```

{% include notitle [Error Handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Activity Completed {#completed}

Error Code: `CRM_ACTIVITY_COMPLETED`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Cannot update a completed activity | Return the activity to work with the [crm.&lt;type&gt;.activity.uncomplete](./crm-entity-activity-uncomplete-rest-v3.md) method and repeat the request ||
|#

#### Activity Not Found

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Entity with ID `999999999` was not found | Check `id` and the method name. The activity does not exist, is of another kind, or is not bound to an item of this object type ||
|#

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `id` | Required field `id` is missing | Pass the activity `id` ||
|| `filter` | A to-do is changed by its id; filter is not accepted | Remove `filter` and pass the `id` of a single activity ||
|| `colorId` | Activity color was not found | Pass a color that exists in Bitrix24, for example, `default` ||
|| `assignedById` | Only an active employee can be assigned as the responsible person | Pass the ID of an active employee ||
|| `pingOffsets` | Reminder time cannot be negative | Pass reminders in minutes, `0` or greater ||
|| `calendar.startTime` | Calendar event start time does not match the activity deadline | Pass the same time in `calendar.startTime` as in `deadlineTime`, or do not pass it ||
|#

If there are several violations, the method returns all of them in the `validation` array.

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Method `crm.deal.activity.todo.Update` was not found | Write the method name in lowercase, for example, `crm.deal.activity.todo.update`. Check the object type against the table at the beginning of the page ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-entity-activity-todo-get-rest-v3.md)
- [{#T}](./crm-entity-activity-todo-add-rest-v3.md)
- [{#T}](./crm-entity-activity-todo-list-rest-v3.md)
- [{#T}](./crm-entity-activity-uncomplete-rest-v3.md)
