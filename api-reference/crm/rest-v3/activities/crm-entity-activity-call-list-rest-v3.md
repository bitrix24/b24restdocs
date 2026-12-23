# Get a List of Item Calls v 3.0 crm.[type].activity.call.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to view the CRM item whose calls are requested

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.<type>.activity.call.list` method returns telephony calls bound to a single CRM item, with direction, duration, outcome, recording, and number. The object type is set by the `<type>` segment of the method name, and the item by the `ownerId` condition in the filter.

The list includes only calls: the method skips activities of other kinds, and they do not take up space on the page. All activities of the item are returned by the [crm.&lt;type&gt;.activity.list](./crm-entity-activity-list-rest-v3.md) method.

## Method Name for the Object Type

#|
|| **Object type** | **Method** ||
|| Deal | `crm.deal.activity.call.list` ||
|| Lead | `crm.lead.activity.call.list` ||
|| Contact | `crm.contact.activity.call.list` ||
|| Company | `crm.company.activity.call.list` ||
|| Vendor contact | `crm.contractorcontact.activity.call.list` ||
|| Signing contact | `crm.documentcontact.activity.call.list` ||
|| Vendor | `crm.contractorcompany.activity.call.list` ||
|| Estimate | `crm.quote.activity.call.list` ||
|| Invoice | `crm.smartinvoice.activity.call.list` ||
|| CRM document | `crm.smartdocument.activity.call.list` ||
|| SPA | `crm.smartprocess<entityTypeId>.activity.call.list`, for example, `crm.smartprocess1038.activity.call.list` ||
|#

For an SPA, the method name includes the type ID `entityTypeId`. SPA type IDs `entityTypeId` are returned by the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method.

The method name is written in lowercase: `crm.smartinvoice.activity.call.list`, not `crm.smartInvoice.activity.Call.list`. If the name is written in a different case, the method returns the ["Method Not Found"](#method-not-found) error.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **filter***
[`array`](../../../data-types.md) | Filter in the REST 3.0 format: an array of conditions of the form `["field", "operator", "value"]`. The `["ownerId","=",<item ID>]` condition is required, for example, `[["ownerId","=",41],["direction","=","incoming"]]`. [Parameter description](#filter) ||
|| **select**
[`array`](../../../data-types.md) | List of call fields to return, for example, `["id","direction","duration","outcome"]`. The available fields are described in the [Items Element](#items) table. For `bindings`, `communications`, and `record`, you can select nested fields using dot notation: `record.downloadUrl`.

Default: all call fields ||
|| **order**
[`object`](../../../data-types.md) | Sorting in the `{"field": "direction"}` format. You can sort by the `id`, `createdTime`, `updatedTime`, `startTime`, `endTime`, and `deadlineTime` fields.

Possible direction values:

- `asc` — ascending
- `desc` — descending

Default: `{"id": "asc"}` ||
|| **pagination**
[`object`](../../../data-types.md) | Pagination object. [Parameter description](#pagination) ||
|#

### Parameter filter {#filter}

The `ownerId` condition sets the item whose calls you want to retrieve. Rules for it:

- a single condition at the top level of the filter, with the `=` operator and a positive integer
- `ownerId` cannot be specified in a condition group, under negation, with another operator, twice, or outside `filter`
- if the item does not exist, is in the Recycle Bin, or you have no permission to view it, the method returns a "not found" error, not an empty list

The other conditions are combined with it by AND. You can filter by `id`, `providerId`, `isCompleted`, `assignedById`, `direction`, `createdTime`, `updatedTime`, `startTime`, `deadlineTime`. REST 3.0 operators and condition groups are supported; the syntax is described in the [REST 3.0 overview](../../../rest-v3.md#filter). A condition group is written with the `"type": "filter"` key: `{"type":"filter","logic":"or","conditions":[...]}`.

Fields from the telephony statistics — `duration`, `outcome`, `record`, `comment`, `clientVote`, `portalLine`, `phoneNumber`, `callId`, `isCallback` — cannot be used in filtering and sorting. For example, to find missed calls, retrieve the item's calls and select the records with `outcome` = `missed` on your side.

### Parameter pagination {#pagination}

#|
|| **Name**
`type` | **Description** ||
|| **limit**
[`integer`](../../../data-types.md) | Number of calls per page. Values greater than `200` are reduced to `200`. Zero and negative values cause an error.

Default: `50` ||
|| **page**
[`integer`](../../../data-types.md) | Page number, starting from `1`. If `page` is passed, the `offset` parameter is ignored ||
|| **offset**
[`integer`](../../../data-types.md) | Number of calls to skip from the beginning of the list.

Default: `0` ||
|#

{% note info "" %}

The response does not contain the total number of calls. If a page returns fewer calls than specified in `limit`, it is the last page.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.smartprocess1038.activity.call.list`

{% endnote %}

The examples retrieve incoming calls of an SPA item with the type ID `1038`, newest first. For a different object type, replace the method name according to the table above.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["ownerId","=",41],["direction","=","incoming"]],"select":["id","startTime","duration","outcome","phoneNumber","record.downloadUrl"],"order":{"startTime":"desc"},"pagination":{"limit":50}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.smartprocess1038.activity.call.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["ownerId","=",41],["direction","=","incoming"]],"select":["id","startTime","duration","outcome","phoneNumber","record.downloadUrl"],"order":{"startTime":"desc"},"pagination":{"limit":50},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.smartprocess1038.activity.call.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type CallListResult = {
      items: Array<{
        id: number
        startTime: string | null
        duration: number | null
        outcome: string | null
        phoneNumber: string | null
        record: { downloadUrl: string } | null
      }>
    }

    try {
      const response = await $b24.actions.v3.call.make<CallListResult>({
        method: 'crm.smartprocess1038.activity.call.list',
        params: {
          filter: [
            ['ownerId', '=', 41],
            ['direction', '=', 'incoming'],
          ],
          select: ['id', 'startTime', 'duration', 'outcome', 'phoneNumber', 'record.downloadUrl'],
          order: {
            startTime: 'desc',
          },
          pagination: {
            limit: 50,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Calls:', result.items)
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
      async function listCalls() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.smartprocess1038.activity.call.list',
            params: {
              filter: [
                ['ownerId', '=', 41],
                ['direction', '=', 'incoming'],
              ],
              select: ['id', 'startTime', 'duration', 'outcome', 'phoneNumber', 'record.downloadUrl'],
              order: {
                startTime: 'desc',
              },
              pagination: {
                limit: 50,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Calls:', result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listCalls)
    </script>
    ```

- Python

    `b24pysdk` has no ready-made wrappers for CRM methods, and the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.smartprocess1038.activity.call.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "filter": [
                    ["ownerId", "=", 41],
                    ["direction", "=", "incoming"],
                ],
                "select": ["id", "startTime", "duration", "outcome", "phoneNumber", "record.downloadUrl"],
                "order": {
                    "startTime": "desc",
                },
                "pagination": {
                    "limit": 50,
                },
            },
            prefer_version=3,
        )
        result = response["result"]
        print(result)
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
                'crm.smartprocess1038.activity.call.list',
                [
                    'filter' => [
                        ['ownerId', '=', 41],
                        ['direction', '=', 'incoming'],
                    ],
                    'select' => ['id', 'startTime', 'duration', 'outcome', 'phoneNumber', 'record.downloadUrl'],
                    'order' => [
                        'startTime' => 'desc',
                    ],
                    'pagination' => [
                        'limit' => 50,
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'crm.smartprocess1038.activity.call.list',
        {
            filter: [
                ['ownerId', '=', 41],
                ['direction', '=', 'incoming'],
            ],
            select: ['id', 'startTime', 'duration', 'outcome', 'phoneNumber', 'record.downloadUrl'],
            order: {
                startTime: 'desc',
            },
            pagination: {
                limit: 50,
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.smartprocess1038.activity.call.list',
        [
            'filter' => [
                ['ownerId', '=', 41],
                ['direction', '=', 'incoming'],
            ],
            'select' => ['id', 'startTime', 'duration', 'outcome', 'phoneNumber', 'record.downloadUrl'],
            'order' => [
                'startTime' => 'desc',
            ],
            'pagination' => [
                'limit' => 50,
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
    res, err := client.Core().Call(ctx, "crm.smartprocess1038.activity.call.list", b24.Params{
    	"filter": []any{
    		[]any{"ownerId", "=", 41},
    		[]any{"direction", "=", "incoming"},
    	},
    	"select": []string{"id", "startTime", "duration", "outcome", "phoneNumber", "record.downloadUrl"},
    	"order": b24.Params{
    		"startTime": "desc",
    	},
    	"pagination": b24.Params{
    		"limit": 50,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.smartprocess1038.activity.call.list: %w", err)
    }

    var result struct {
    	Items []struct {
    		ID          int     `json:"id"`
    		StartTime   *string `json:"startTime"`
    		Duration    *int    `json:"duration"`
    		Outcome     *string `json:"outcome"`
    		PhoneNumber *string `json:"phoneNumber"`
    		Record      *struct {
    			DownloadURL string `json:"downloadUrl"`
    		} `json:"record"`
    	} `json:"items"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, item := range result.Items {
    	fmt.Println(item.ID, item.Outcome, item.Duration)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "filter": [["ownerId", "=", 41], ["direction", "=", "incoming"]],
        "select": [
            "id",
            "startTime",
            "duration",
            "outcome",
            "phoneNumber",
            "record.downloadUrl"
        ],
        "order": {"startTime": "desc"},
        "pagination": {"limit": 50}
    });
    let result: Value = client.call_json("crm.smartprocess1038.activity.call.list", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "items": [
            {
                "duration": 95,
                "outcome": "successful",
                "record": {
                    "downloadUrl": "/bitrix/tools/crm_show_file.php?fileId=9079&ownerTypeId=6&ownerId=8471"
                },
                "phoneNumber": "+49300000001",
                "id": 8471,
                "startTime": "2026-11-10T11:19:38+01:00"
            },
            {
                "duration": 0,
                "outcome": "missed",
                "record": null,
                "phoneNumber": "+49300000002",
                "id": 8465,
                "startTime": "2026-11-09T16:02:11+01:00"
            }
        ]
    },
    "time": {
        "start": 1795430960,
        "finish": 1795430960.333926,
        "duration": 0.3339259624481201,
        "processing": 0,
        "date_start": "2026-11-23T13:49:20+01:00",
        "date_finish": "2026-11-23T13:49:20+01:00",
        "operating_reset_at": 1795431540,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Object with response data ||
|| **result.items**
[`object[]`](../../../data-types.md) | Array of calls with the fields from `select`; without `select`, with all fields. If the item has no matching calls, the array is empty. [Field description](#items) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### Items Element {#items}

All fields are read-only: calls are created and changed by telephony.

#|
|| **Name**
`type` | **Description** | **Filter** | **Sorting** ||
|| **id**
[`integer`](../../../data-types.md) | Call ID | + | + ||
|| **providerId**
[`string`](../../../data-types.md) | Activity provider, always `VOXIMPLANT_CALL` for calls | + | — ||
|| **isCompleted**
[`boolean`](../../../data-types.md) | Indicates that the call is completed as an activity | + | — ||
|| **assignedById**
[`integer`](../../../data-types.md) | ID of the responsible person | + | — ||
|| **authorId**
[`integer`](../../../data-types.md) | Author ID | — | — ||
|| **editorId**
[`integer`](../../../data-types.md) | ID of the user who last changed the activity | — | — ||
|| **createdTime**
[`datetime`](../../../data-types.md) | Creation date and time | + | + ||
|| **updatedTime**
[`datetime`](../../../data-types.md) | Date and time of the last change | + | + ||
|| **startTime**
[`datetime`](../../../data-types.md) | Call start date and time | + | + ||
|| **endTime**
[`datetime`](../../../data-types.md) | Call end date and time | — | + ||
|| **deadlineTime**
[`datetime`](../../../data-types.md) | Activity deadline, `null` if there is no deadline | + | + ||
|| **bindings**
[`object[]`](../../../data-types.md) | CRM items the call is bound to: `entityTypeId` is the object type ID, `entityId` is the item ID | — | — ||
|| **direction**
[`string`](../../../data-types.md) | Call direction. Possible values:

- `incoming` — incoming
- `outgoing` — outgoing
- `undefined` — no direction | + | — ||
|| **communications**
[`object[]`](../../../data-types.md) | Call participants: `type` is the `PHONE` communication channel type, `value` is the number, `entityTypeId` and `entityId` are the participant's CRM item. If you have no access to the number, `value` is `null` | — | — ||
|| **callId**
[`string`](../../../data-types.md) | Call ID in telephony, `null` if the call was not created by telephony | — | — ||
|| **isCallback**
[`boolean`](../../../data-types.md) | Indicates a callback requested by the client. The field is not returned if the call has no telephony data | — | — ||
|| **duration**
[`integer`](../../../data-types.md) | Conversation duration in seconds | — | — ||
|| **outcome**
[`string`](../../../data-types.md) | Call outcome, `null` if there is no outcome yet. Possible values:

- `successful` — successful call
- `missed` — missed
- `declined` — declined
- `canceled` — canceled
- `busy` — busy
- `unavailable` — subscriber unavailable
- `invalidNumber` — invalid number
- `insufficientFunds` — insufficient funds
- `unavailableOnPlan` — not available on the plan
- `forbidden` — forbidden
- `blocked` — blocked
- `routeUnavailable` — route unavailable
- `serverError` — server error
- `other` — other outcome | — | — ||
|| **record**
[`object`](../../../data-types.md) | Call recording — the first audio file of the call, `null` if there is no recording. Fields: `id` is the file ID, `name` is the file name, `url` is a relative link to view the file, `downloadUrl` is a relative link to download it | — | — ||
|| **comment**
[`string`](../../../data-types.md) | Call comment in telephony | — | — ||
|| **clientVote**
[`integer`](../../../data-types.md) | Client rating from `1` to `5`, `null` if the client has not rated the call | — | — ||
|| **portalLine**
[`string`](../../../data-types.md) | Bitrix24 line the call went through | — | — ||
|| **phoneNumber**
[`string`](../../../data-types.md) | Phone number of the other party | — | — ||
|#

The `callId`, `duration`, `outcome`, `comment`, `clientVote`, `portalLine`, and `phoneNumber` fields are taken from the telephony statistics. If the call was not created by telephony, for example, manually, these fields are `null`. If you have no access to the call client, `record`, `comment`, `clientVote`, and `phoneNumber` are also `null`.

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating request object.",
        "validation": [
            {
                "message": "DTO \"CallActivityDto\" in field \"duration\" requires attribute \"Filterable\" to perform this request.",
                "field": "duration"
            }
        ]
    }
}
```

{% include notitle [Error handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `filter` | Required field `filter` is missing | Pass `filter` with a condition on `ownerId`. The error also occurs when `filter` is passed as a string ||
|| `ownerId` | ownerId is a condition of the filter: name it as ["ownerId", "=", N] there. | Remove `ownerId` from the request body and pass it as a condition in `filter` ||
|| `duration` | DTO `CallActivityDto` in field `duration` requires attribute `Filterable` to perform this request | Filter only by the fields marked in the "Filter" column of the [Items Element](#items) table ||
|| `duration` | DTO `CallActivityDto` in field `duration` requires attribute `Sortable` to perform this request | Sort only by `id`, `createdTime`, `updatedTime`, `startTime`, `endTime`, `deadlineTime` ||
|| `direction` | This request requires data type `Direction` in field `direction` | Pass a value from the `direction` field list: `incoming`, `outgoing`, `undefined` ||
|#

#### Filter Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `filter.ownerId` | Filter for required field `ownerId` is required | Add the `["ownerId","=",<item ID>]` condition to `filter` ||
|#

#### Filter Format Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Invalid filter `["ownerId",">",41]` | Check the `ownerId` condition: a single one, at the top level, with the `=` operator. Write condition groups with the `"type": "filter"` key ||
|#

#### Pagination Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Incorrect `pagination` parameter value: `{"limit":0}` | Pass `limit` greater than zero and `offset` not less than zero ||
|#

#### Item Not Found

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Entity with ID `999999999` was not found | The item from `ownerId` does not exist for this object type, is in the Recycle Bin, or you have no permission to view it. Check `ownerId` and the method name ||
|#

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown field `subject` found in entity `CallActivityDto` | Check the field names in `select`, `filter`, and `order` against the [Items Element](#items) table. The `subject`, `description`, `type` fields and activity files are returned by the [crm.&lt;type&gt;.activity.list](./crm-entity-activity-list-rest-v3.md) method ||
|| `-` | Unknown field `foo` found in entity `FileDto` | Check the nested recording field in `select`: `record.id`, `record.name`, `record.url`, `record.downloadUrl` ||
|#

#### Access Denied

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP status: **403**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Access denied | For `crm.lead.activity.call.list`: leads are disabled on Bitrix24. Enable leads or request calls of another object type ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `crm.deal.activity.Call.list` was not found | Check the method name: it is written in lowercase, for example, `crm.deal.activity.call.list`. For an SPA, check `entityTypeId` with the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method. My company and B2E documents have no call methods ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-entity-activity-call-get-rest-v3.md)
- [{#T}](./crm-entity-activity-list-rest-v3.md)
- [{#T}](./crm-entity-activity-openline-list-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-list-rest-v3.md)
