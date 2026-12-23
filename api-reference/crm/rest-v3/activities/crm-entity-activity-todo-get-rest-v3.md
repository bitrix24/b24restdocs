# Get a To-do Activity v 3.0 crm.[type].activity.todo.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to view the CRM item the activity is bound to

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.<type>.activity.todo.get` method returns a universal To-do activity by ID: the activity fields, color, reminders, clients, address, link, and calendar event. The object type is set by the `<type>` segment of the method name.

The method finds only a To-do activity bound to an item of this object type. It does not find an activity of another kind, such as a call or an email, or an activity bound only to items of another type. An activity of any kind is returned by the [crm.&lt;type&gt;.activity.get](./crm-entity-activity-get-rest-v3.md) method.

## Method Name for the Object Type

#|
|| **Object Type** | **Method** ||
|| Deal | `crm.deal.activity.todo.get` ||
|| Lead | `crm.lead.activity.todo.get` ||
|| Contact | `crm.contact.activity.todo.get` ||
|| Company | `crm.company.activity.todo.get` ||
|| Vendor Contact | `crm.contractorcontact.activity.todo.get` ||
|| Signing Contact | `crm.documentcontact.activity.todo.get` ||
|| Vendor | `crm.contractorcompany.activity.todo.get` ||
|| Invoice | `crm.smartinvoice.activity.todo.get` ||
|| SPA | `crm.smartprocess<entityTypeId>.activity.todo.get`, for example `crm.smartprocess1038.activity.todo.get` ||
|#

For an SPA, substitute its type ID `entityTypeId` in the method name. SPA type IDs `entityTypeId` are returned by the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method.

Estimates, CRM documents, my company, and B2E documents have no To-do activity methods. The method name is written in lowercase: `crm.smartinvoice.activity.todo.get`, rather than `crm.smartInvoice.activity.todo.get`. A name with different capitalization returns the [Method Not Found](#method-not-found) error.

## Method Parameters

{% include [Note on Required Parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../data-types.md) | Activity ID.

Activity IDs of an item can be retrieved with the [crm.&lt;type&gt;.activity.todo.list](./crm-entity-activity-todo-list-rest-v3.md) method ||
|| **select**
[`array`](../../../data-types.md) | List of activity fields to return, for example, `["id","subject","deadlineTime"]`. The available fields are described in the [To-do Activity Fields](#item) section. For `bindings`, `clients`, and `calendar`, you can select nested fields using dot notation: `bindings.entityId`.

Default: all activity fields ||
|#

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.deal.activity.todo.get`

{% endnote %}

The examples retrieve the subject, deadline, status, reminders, and bindings of the deal To-do activity `8885`. For another object type, replace the method name using the table above.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":8885,"select":["id","subject","deadlineTime","isCompleted","pingOffsets","bindings"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.activity.todo.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":8885,"select":["id","subject","deadlineTime","isCompleted","pingOffsets","bindings"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.activity.todo.get
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type TodoGetResult = {
      item: {
        id: number
        subject: string
        deadlineTime: string
        isCompleted: boolean
        pingOffsets: number[]
        bindings: Array<{ entityTypeId: number; entityId: number }>
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<TodoGetResult>({
        method: 'crm.deal.activity.todo.get',
        params: {
          id: 8885,
          select: ['id', 'subject', 'deadlineTime', 'isCompleted', 'pingOffsets', 'bindings'],
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const item = response.getData()!.result.item
        console.info(item.subject, item.deadlineTime, item.isCompleted)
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
      async function getTodo() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.deal.activity.todo.get',
            params: {
              id: 8885,
              select: ['id', 'subject', 'deadlineTime', 'isCompleted', 'pingOffsets', 'bindings'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const item = response.getData().result.item
          console.info(item.subject, item.deadlineTime, item.isCompleted)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getTodo)
    </script>
    ```

- Python

    CRM methods have no ready-made wrappers in `b24pysdk`, and the SDK sends only methods from the `Config().api_v3_methods` list to REST 3.0. Add the method to this list and call it through `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.activity.todo.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 8885,
                "select": ["id", "subject", "deadlineTime", "isCompleted", "pingOffsets", "bindings"],
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
        print(item["subject"], item["deadlineTime"], item["isCompleted"])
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
                'crm.deal.activity.todo.get',
                [
                    'id' => 8885,
                    'select' => ['id', 'subject', 'deadlineTime', 'isCompleted', 'pingOffsets', 'bindings'],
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
        'crm.deal.activity.todo.get',
        {
            id: 8885,
            select: ['id', 'subject', 'deadlineTime', 'isCompleted', 'pingOffsets', 'bindings'],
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
        'crm.deal.activity.todo.get',
        [
            'id' => 8885,
            'select' => ['id', 'subject', 'deadlineTime', 'isCompleted', 'pingOffsets', 'bindings'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "crm.deal.activity.todo.get", b24.Params{
    	"id":     8885,
    	"select": []string{"id", "subject", "deadlineTime", "isCompleted", "pingOffsets", "bindings"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.activity.todo.get: %w", err)
    }

    var result struct {
    	Item struct {
    		ID           int    `json:"id"`
    		Subject      string `json:"subject"`
    		DeadlineTime string `json:"deadlineTime"`
    		IsCompleted  bool   `json:"isCompleted"`
    		PingOffsets  []int  `json:"pingOffsets"`
    		Bindings     []struct {
    			EntityTypeID int `json:"entityTypeId"`
    			EntityID     int `json:"entityId"`
    		} `json:"bindings"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parsing the response: %w", err)
    }
    fmt.Println(result.Item.Subject, result.Item.DeadlineTime, result.Item.IsCompleted)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 8885,
        "select": [
            "id",
            "subject",
            "deadlineTime",
            "isCompleted",
            "pingOffsets",
            "bindings"
        ]
    });
    let result: Value = client.call_json("crm.deal.activity.todo.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "subject": "Call the client",
            "deadlineTime": "2026-12-22T15:00:00+03:00",
            "bindings": [
                {
                    "entityTypeId": 2,
                    "entityId": 10223
                }
            ],
            "pingOffsets": [
                15,
                60
            ],
            "id": 8885,
            "isCompleted": false
        }
    },
    "time": {
        "start": 1797331721.568802,
        "finish": 1797331721.598608,
        "duration": 0.029805898666381836,
        "processing": 0.016288042068481445,
        "date_start": "2026-12-15T13:48:41+03:00",
        "date_finish": "2026-12-15T13:48:41+03:00",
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
|| **result.item**
[`object`](../../../data-types.md) | To-do activity. [Field description](#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Request execution time information ||
|#

#### To-do Activity Fields {#item}

Fields marked "Yes" in the "Write" column are accepted by the [crm.&lt;type&gt;.activity.todo.add](./crm-entity-activity-todo-add-rest-v3.md) and [crm.&lt;type&gt;.activity.todo.update](./crm-entity-activity-todo-update-rest-v3.md) methods. The other fields are read-only.

#|
|| **Field**
`type` | **Description** | **Write** | **Filter** | **Sort** ||
|| **id**
[`integer`](../../../data-types.md) | Activity ID | No | Yes | Yes ||
|| **providerId**
[`string`](../../../data-types.md) | Activity provider, always `CRM_TODO` for a To-do activity | No | Yes | No ||
|| **subject**
[`string`](../../../data-types.md) | Activity subject | Yes | No | No ||
|| **description**
[`string`](../../../data-types.md) | Activity description | Yes | No | No ||
|| **deadlineTime**
[`datetime`](../../../data-types.md) | Deadline in ISO 8601 format, for example, `2026-12-22T15:00:00+03:00`. Required when creating an activity. Matches the start of the calendar event, if there is one | Yes | Yes | Yes ||
|| **isImportant**
[`boolean`](../../../data-types.md) | `true` — the activity has high importance | Yes | No | No ||
|| **isCompleted**
[`boolean`](../../../data-types.md) | `true` — the activity is completed, `false` — in progress. A completed activity cannot be updated | No | Yes | No ||
|| **assignedById**
[`integer`](../../../data-types.md) | ID of the responsible person, an active employee. By default, the responsible person is the user who created the activity | Yes | Yes | No ||
|| **authorId**
[`integer`](../../../data-types.md) | Author ID | No | No | No ||
|| **editorId**
[`integer`](../../../data-types.md) | ID of the employee who last updated the activity | No | No | No ||
|| **colorId**
[`string`](../../../data-types.md) | Activity card color in the timeline, for example, `default`. `null` if no color is set. An unknown color returns an error | Yes | No | No ||
|| **pingOffsets**
[`integer[]`](../../../data-types.md) | Reminders: how many minutes before the deadline to remind the responsible person, for example, `[15, 60]`. The method removes duplicates and sorts the values in ascending order. A negative value returns an error. If the field is not passed on creation, the reminders are `[0, 15]` | Yes | No | No ||
|| **bindings**
[`object[]`](../../../data-types.md) | CRM items the activity is bound to: `entityTypeId` — object type, `entityId` — item ID. In the `add` and `update` methods, the set is replaced entirely and must still contain an item of the type from the method name | Yes | No | No ||
|| **clients**
[`object[]`](../../../data-types.md) | Contacts and companies of the activity as `entityTypeId` and `entityId` pairs. The method does not return clients the user cannot view | Yes | No | No ||
|| **address**
[`string`](../../../data-types.md) | Meeting address as free text. Cannot be passed together with the meeting room `calendar.locationId` | Yes | No | No ||
|| **link**
[`string`](../../../data-types.md) | Link, for example, to a video meeting | Yes | No | No ||
|| **files**
[`object[]`](../../../data-types.md) | Activity files. In the `add` and `update` methods, the set is replaced entirely: a file that is already attached to the activity and must stay is passed as an object `{"id": <ID>}` | Yes | No | No ||
|| **calendar**
[`object`](../../../data-types.md) | Calendar event of the activity. `null` if there is no event. [Object description](#calendar) | Yes | No | No ||
|| **calendarEventId**
[`integer`](../../../data-types.md) | Calendar event ID. `null` if there is no event | No | No | No ||
|| **isOverlappingEvent**
[`boolean`](../../../data-types.md) | `true` — one of the event attendees is busy at this time | No | No | No ||
|| **createdTime**
[`datetime`](../../../data-types.md) | Creation date and time | No | Yes | Yes ||
|| **updatedTime**
[`datetime`](../../../data-types.md) | Date and time of the last update | No | Yes | Yes ||
|| **startTime**
[`datetime`](../../../data-types.md) | Activity start, matches the deadline | No | Yes | Yes ||
|| **endTime**
[`datetime`](../../../data-types.md) | Activity end | No | No | Yes ||
|#

If there are no bindings, clients, or files, `bindings`, `clients`, and `files` are returned as an empty array `[]`.

#### Calendar Object {#calendar}

The method creates an event if a calendar `sectionId` is passed in `calendar`. The event starts at the activity deadline `deadlineTime`.

#|
|| **Field**
`type` | **Description** ||
|| **sectionId**
[`integer`](../../../data-types.md) | ID of the calendar the event is added to. The calendar must be available to the user ||
|| **startTime**
[`datetime`](../../../data-types.md) | Event start. Must match `deadlineTime`, otherwise the method returns an error ||
|| **endTime**
[`datetime`](../../../data-types.md) | Event end, no earlier than the start ||
|| **attendeesId**
[`integer[]`](../../../data-types.md) | IDs of the attendees, active employees ||
|| **locationId**
[`string`](../../../data-types.md) | Calendar meeting room. Cannot be passed together with `address` ||
|| **hostId**
[`integer`](../../../data-types.md) | ID of the event host, read-only ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Entity with ID 999999999 was not found."
    }
}
```

{% include notitle [Error Handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Activity Not Found {#not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Entity with ID `999999999` was not found | Check `id` and the method name. The activity does not exist, is of another kind, is not bound to an item of this object type, or you do not have permission to view the item. Activity IDs are returned by the [crm.&lt;type&gt;.activity.todo.list](./crm-entity-activity-todo-list-rest-v3.md) method ||
|#

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `id` | Required field `id` is missing | Pass the activity `id` ||
|#

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Unknown field `foo` found in entity `TodoActivityDto` | Pass fields from the [To-do Activity Fields](#item) section in `select` ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Method `crm.deal.activity.todo.Get` was not found | Write the method name in lowercase, for example, `crm.deal.activity.todo.get`. Check the object type against the table at the beginning of the page: estimates have no To-do activity methods ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-entity-activity-todo-add-rest-v3.md)
- [{#T}](./crm-entity-activity-todo-update-rest-v3.md)
- [{#T}](./crm-entity-activity-todo-list-rest-v3.md)
- [{#T}](./crm-entity-activity-complete-rest-v3.md)
