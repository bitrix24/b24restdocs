# Create a To-do Activity v 3.0 crm.[type].activity.todo.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to edit the CRM item in which the activity is created

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.<type>.activity.todo.add` method creates a universal To-do activity in a CRM item and returns the created activity with all fields. The object type is set by the `<type>` segment of the method name, and the item by the `ownerId` field.

A To-do activity is the same activity a user creates in the item card timeline: subject, description, deadline, reminders, color, clients, address, link, and calendar event.

## Method Name for the Object Type

#|
|| **Object Type** | **Method** ||
|| Deal | `crm.deal.activity.todo.add` ||
|| Lead | `crm.lead.activity.todo.add` ||
|| Contact | `crm.contact.activity.todo.add` ||
|| Company | `crm.company.activity.todo.add` ||
|| Vendor Contact | `crm.contractorcontact.activity.todo.add` ||
|| Signing Contact | `crm.documentcontact.activity.todo.add` ||
|| Vendor | `crm.contractorcompany.activity.todo.add` ||
|| Invoice | `crm.smartinvoice.activity.todo.add` ||
|| SPA | `crm.smartprocess<entityTypeId>.activity.todo.add`, for example `crm.smartprocess1038.activity.todo.add` ||
|#

For an SPA, substitute its type ID `entityTypeId` in the method name. SPA type IDs `entityTypeId` are returned by the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method.

Estimates, CRM documents, my company, and B2E documents have no To-do activity methods. The method name is written in lowercase: `crm.smartinvoice.activity.todo.add`, rather than `crm.smartInvoice.activity.todo.add`. A name with different capitalization returns the [Method Not Found](#method-not-found) error.

## Method Parameters

{% include [Note on Required Parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../../data-types.md) | Fields of the new activity. [Parameter description](#fields) ||
|#

### Parameter fields {#fields}

{% include [Note on Required Parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ownerId***
[`integer`](../../../data-types.md) | ID of the item in which the activity is created. The item type is set by the method name: for `crm.deal.activity.todo.add`, it is a deal.

Item IDs can be retrieved with the [crm.&lt;type&gt;.list](../items/crm-entity-list-rest-v3.md) method ||
|| **deadlineTime***
[`datetime`](../../../data-types.md) | Deadline in ISO 8601 format, for example, `2026-12-22T15:00:00+03:00` ||
|| **subject**
[`string`](../../../data-types.md) | Activity subject ||
|| **description**
[`string`](../../../data-types.md) | Activity description ||
|| **isImportant**
[`boolean`](../../../data-types.md) | `true` — high importance ||
|| **assignedById**
[`integer`](../../../data-types.md) | ID of the responsible person, an active employee. Default: the user who calls the method ||
|| **pingOffsets**
[`integer[]`](../../../data-types.md) | Reminders: how many minutes before the deadline to remind the responsible person. Default: `[0, 15]` ||
|| **colorId**
[`string`](../../../data-types.md) | Activity card color in the timeline, for example, `default` ||
|| **bindings**
[`object[]`](../../../data-types.md) | CRM items to bind the activity to, as `entityTypeId` and `entityId` pairs ||
|| **clients**
[`object[]`](../../../data-types.md) | Contacts and companies of the activity as `entityTypeId` and `entityId` pairs ||
|| **address**
[`string`](../../../data-types.md) | Meeting address as free text ||
|| **link**
[`string`](../../../data-types.md) | Link, for example, to a video meeting ||
|| **files**
[`object[]`](../../../data-types.md) | Activity files ||
|| **calendar**
[`object`](../../../data-types.md) | Calendar event. [Object description](./crm-entity-activity-todo-get-rest-v3.md#calendar) ||
|#

Each field and its restrictions are described in detail in the [To-do Activity Fields](./crm-entity-activity-todo-get-rest-v3.md#item) section of the `crm.<type>.activity.todo.get` method.

The method validates all fields at once and returns a list of violations in a single response, for example, an unknown color together with an inactive responsible person.

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.deal.activity.todo.add`

{% endnote %}

The examples create a high-importance activity "Call the client" in deal `10223` with a deadline of December 22, 2026, at 15:00 and reminders 15 and 60 minutes before. For another object type, replace the method name using the table above.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"ownerId":10223,"deadlineTime":"2026-12-22T15:00:00+03:00","subject":"Call the client","description":"Confirm the delivery address","isImportant":true,"pingOffsets":[15,60]}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.activity.todo.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"ownerId":10223,"deadlineTime":"2026-12-22T15:00:00+03:00","subject":"Call the client","description":"Confirm the delivery address","isImportant":true,"pingOffsets":[15,60]},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.activity.todo.add
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type TodoAddResult = {
      item: {
        id: number
        subject: string
        deadlineTime: string
        pingOffsets: number[]
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<TodoAddResult>({
        method: 'crm.deal.activity.todo.add',
        params: {
          fields: {
            ownerId: 10223,
            deadlineTime: '2026-12-22T15:00:00+03:00',
            subject: 'Call the client',
            description: 'Confirm the delivery address',
            isImportant: true,
            pingOffsets: [15, 60],
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('To-do created:', result.item.id)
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
      async function addTodo() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.deal.activity.todo.add',
            params: {
              fields: {
                ownerId: 10223,
                deadlineTime: '2026-12-22T15:00:00+03:00',
                subject: 'Call the client',
                description: 'Confirm the delivery address',
                isImportant: true,
                pingOffsets: [15, 60],
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('To-do created:', result.item.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addTodo)
    </script>
    ```

- Python

    CRM methods have no ready-made wrappers in `b24pysdk`, and the SDK sends only methods from the `Config().api_v3_methods` list to REST 3.0. Add the method to this list and call it through `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.activity.todo.add"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "fields": {
                    "ownerId": 10223,
                    "deadlineTime": "2026-12-22T15:00:00+03:00",
                    "subject": "Call the client",
                    "description": "Confirm the delivery address",
                    "isImportant": True,
                    "pingOffsets": [15, 60],
                },
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
        print(item["id"], item["deadlineTime"])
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
                'crm.deal.activity.todo.add',
                [
                    'fields' => [
                        'ownerId' => 10223,
                        'deadlineTime' => '2026-12-22T15:00:00+03:00',
                        'subject' => 'Call the client',
                        'description' => 'Confirm the delivery address',
                        'isImportant' => true,
                        'pingOffsets' => [15, 60],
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
        'crm.deal.activity.todo.add',
        {
            fields: {
                ownerId: 10223,
                deadlineTime: '2026-12-22T15:00:00+03:00',
                subject: 'Call the client',
                description: 'Confirm the delivery address',
                isImportant: true,
                pingOffsets: [15, 60],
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
        'crm.deal.activity.todo.add',
        [
            'fields' => [
                'ownerId' => 10223,
                'deadlineTime' => '2026-12-22T15:00:00+03:00',
                'subject' => 'Call the client',
                'description' => 'Confirm the delivery address',
                'isImportant' => true,
                'pingOffsets' => [15, 60],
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
    res, err := client.Core().Call(ctx, "crm.deal.activity.todo.add", b24.Params{
    	"fields": b24.Params{
    		"ownerId":      10223,
    		"deadlineTime": "2026-12-22T15:00:00+03:00",
    		"subject":      "Call the client",
    		"description":  "Confirm the delivery address",
    		"isImportant":  true,
    		"pingOffsets":  []int{15, 60},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.activity.todo.add: %w", err)
    }

    var result struct {
    	Item struct {
    		ID           int    `json:"id"`
    		Subject      string `json:"subject"`
    		DeadlineTime string `json:"deadlineTime"`
    		PingOffsets  []int  `json:"pingOffsets"`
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
        "fields": {
            "ownerId": 10223,
            "deadlineTime": "2026-12-22T15:00:00+03:00",
            "subject": "Call the client",
            "description": "Confirm the delivery address",
            "isImportant": true,
            "pingOffsets": [15, 60]
        }
    });
    let result: Value = client.call_json("crm.deal.activity.todo.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "subject": "Call the client",
            "description": "Confirm the delivery address",
            "assignedById": 1295,
            "isImportant": true,
            "deadlineTime": "2026-12-22T15:00:00+03:00",
            "bindings": [
                {
                    "entityTypeId": 2,
                    "entityId": 10223
                }
            ],
            "files": [],
            "colorId": null,
            "pingOffsets": [
                15,
                60
            ],
            "clients": [],
            "address": null,
            "link": null,
            "calendar": null,
            "calendarEventId": null,
            "isOverlappingEvent": false,
            "id": 8885,
            "providerId": "CRM_TODO",
            "isCompleted": false,
            "authorId": 1295,
            "editorId": 1295,
            "createdTime": "2026-12-15T13:48:41+03:00",
            "updatedTime": "2026-12-15T13:48:41+03:00",
            "startTime": "2026-12-22T15:00:00+03:00",
            "endTime": "2026-12-22T15:00:00+03:00"
        }
    },
    "time": {
        "start": 1797331721.146043,
        "finish": 1797331721.276073,
        "duration": 0.13002991676330566,
        "processing": 0.11591100692749023,
        "date_start": "2026-12-15T13:48:41+03:00",
        "date_finish": "2026-12-15T13:48:41+03:00",
        "operating_reset_at": 1797332160,
        "operating": 0.5361058712005615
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
[`object`](../../../data-types.md) | The created activity with all fields. [Field description](./crm-entity-activity-todo-get-rest-v3.md#item) ||
|| **result.item.id**
[`integer`](../../../data-types.md) | ID of the created activity ||
|| **time**
[`time`](../../../data-types.md#time) | Request execution time information ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION",
        "message": "Error validating object.",
        "validation": [
            {
                "message": "Required field \"deadlineTime\" is empty.",
                "field": "deadlineTime"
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
|| `fields` | Required field `fields` is missing | Pass the activity fields in `fields` ||
|| `deadlineTime` | This request requires data type `DateTime` in field `deadlineTime` | Pass the date and time in ISO 8601 format, for example, `2026-12-22T15:00:00+03:00` ||
|| `colorId` | Activity color was not found | Pass a color that exists in Bitrix24, for example, `default` ||
|| `assignedById` | Only an active employee can be assigned as the responsible person | Pass the ID of an active employee ||
|| `pingOffsets` | Reminder time cannot be negative | Pass reminders in minutes, `0` or greater ||
|| `calendar.startTime` | Calendar event start time does not match the activity deadline | Pass the same time in `calendar.startTime` as in `deadlineTime`, or do not pass it ||
|#

#### Object Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `deadlineTime` | Required field "deadlineTime" is empty | Pass the deadline in `fields.deadlineTime` ||
|| `ownerId` | Required field "ownerId" is empty | Pass the item ID in `fields.ownerId` ||
|#

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Unknown field `foo` found in entity `TodoActivityDto` | Pass only fields from the [parameter description](#fields) in `fields` ||
|#

#### Access Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Access denied | Check `ownerId`: this object type has no item with this ID, or you do not have permission to edit it ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Method `crm.deal.activity.todo.Add` was not found | Write the method name in lowercase, for example, `crm.deal.activity.todo.add`. Check the object type against the table at the beginning of the page: estimates have no To-do activity methods ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-entity-activity-todo-get-rest-v3.md)
- [{#T}](./crm-entity-activity-todo-update-rest-v3.md)
- [{#T}](./crm-entity-activity-todo-list-rest-v3.md)
- [{#T}](./crm-entity-activity-complete-rest-v3.md)
