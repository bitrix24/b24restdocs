# Get a List of Item SMS v 3.0 crm.[type].activity.sms.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to view the CRM item

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 Overview](../../../rest-v3.md).

{% endnote %}

Returns SMS messages bound to a single CRM item, with the text, recipient number, channel, and delivery status. The object type is set by the `<type>` segment of the method name, and the item by the `ownerId` condition in the filter.

## Method Name for the Object Type

#|
|| **Object Type** | **Method** ||
|| Deal | `crm.deal.activity.sms.list` ||
|| Lead | `crm.lead.activity.sms.list` ||
|| Contact | `crm.contact.activity.sms.list` ||
|| Company | `crm.company.activity.sms.list` ||
|| Vendor Contact | `crm.contractorcontact.activity.sms.list` ||
|| Signing Contact | `crm.documentcontact.activity.sms.list` ||
|| Vendor | `crm.contractorcompany.activity.sms.list` ||
|| Estimate | `crm.quote.activity.sms.list` ||
|| Invoice | `crm.smartinvoice.activity.sms.list` ||
|| CRM Document | `crm.smartdocument.activity.sms.list` ||
|| SPA | `crm.smartprocess<entityTypeId>.activity.sms.list`, for example `crm.smartprocess1038.activity.sms.list` ||
|#

For an SPA, substitute its type ID `entityTypeId` in the method name. SPA type IDs `entityTypeId` are returned by the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method.

The method name is written in lowercase: `crm.smartinvoice.activity.sms.list`, rather than `crm.smartInvoice.activity.Sms.list`. A name with different capitalization returns the [Method Not Found](#method-not-found) error.

## Method Parameters

{% include [Note on Required Parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **filter***
[`array`](../../../data-types.md) | Filter in the REST 3.0 format: an array of conditions of the form `["field", "operator", "value"]`. The `["ownerId","=",<item ID>]` condition is required, for example, `[["ownerId","=",741],["direction","=","outgoing"]]`. [Parameter Description](#filter) ||
|| **select**
[`array`](../../../data-types.md) | List of message fields to return, for example, `["id","body","to","deliveryStatus"]`. The available fields are described in the [Item Object](./crm-entity-activity-sms-get-rest-v3.md#item) table of the `crm.<type>.activity.sms.get` method. For `bindings` and `communications`, you can select nested fields using dot notation: `communications.value`.

Default: all message fields ||
|| **order**
[`object`](../../../data-types.md) | Sorting in the `{"field": "direction"}` format. You can sort by the `id`, `createdTime`, `updatedTime`, `startTime`, `endTime`, and `deadlineTime` fields.

Possible direction values:

- `asc` — ascending
- `desc` — descending

Default: `{"id": "asc"}` ||
|| **pagination**
[`object`](../../../data-types.md) | Pagination object. [Parameter Description](#pagination) ||
|#

The list includes only SMS messages: the method skips activities of other kinds, and they do not take up space on the page. All activities of the item are returned by the [crm.&lt;type&gt;.activity.list](./crm-entity-activity-list-rest-v3.md) method.

### Parameter filter {#filter}

The `ownerId` condition sets the item whose messages you want to retrieve. Rules for it:

- a single condition at the top level of the filter, with the `=` operator and a positive integer
- `ownerId` cannot be specified in a condition group, under negation, with another operator, twice, or outside `filter`
- if the item does not exist, is in the Recycle Bin, or you do not have permission to view it, the method returns a "not found" error, not an empty list

The other conditions are combined with it by AND. You can filter by `id`, `providerId`, `isCompleted`, `assignedById`, `direction`, `createdTime`, `updatedTime`, `startTime`, and `deadlineTime`. REST 3.0 operators and condition groups are supported; the syntax is described in the [REST 3.0 Overview](../../../rest-v3.md#filter). A condition group is written with the `"type": "filter"` key: `{"type":"filter","logic":"or","conditions":[...]}`.

Message fields — `body`, `to`, `senderId`, `from`, `messageId`, `deliveryStatus` — cannot be used in filtering and sorting. For example, to find undelivered messages, retrieve the item's messages and select the records with `deliveryStatus` = `undelivered` on your side.

### Parameter pagination {#pagination}

#|
|| **Name**
`type` | **Description** ||
|| **limit**
[`integer`](../../../data-types.md) | Number of messages per page. Values greater than `200` are reduced to `200`. Zero and negative values cause an error.

Default: `50` ||
|| **page**
[`integer`](../../../data-types.md) | Page number, starting from `1`. If `page` is passed, the `offset` parameter is ignored ||
|| **offset**
[`integer`](../../../data-types.md) | Number of messages to skip from the beginning of the list.

Default: `0` ||
|#

The response does not contain the total number of messages. If a page returns fewer messages than specified in `limit`, it is the last page.

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.deal.activity.sms.list`

{% endnote %}

The examples retrieve outgoing SMS messages of a deal, newest first. For another object type, replace the method name using the table above.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["ownerId","=",741],["direction","=","outgoing"]],"select":["id","body","to","deliveryStatus","createdTime"],"order":{"id":"desc"},"pagination":{"limit":50}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.activity.sms.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["ownerId","=",741],["direction","=","outgoing"]],"select":["id","body","to","deliveryStatus","createdTime"],"order":{"id":"desc"},"pagination":{"limit":50},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.activity.sms.list
    ```

- JS (TS)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type SmsListResult = {
      items: Array<{
        id: number
        body: string | null
        to: string | null
        deliveryStatus: string | null
        createdTime: string
      }>
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<SmsListResult>(
        'crm.deal.activity.sms.list',
        {
          filter: [
            ['ownerId', '=', 741],
            ['direction', '=', 'outgoing'],
          ],
          select: ['id', 'body', 'to', 'deliveryStatus', 'createdTime'],
          order: { id: 'desc' },
          pagination: { limit: 50 },
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        for (const item of response.getData()!.result.items) {
          console.info(item.id, item.to, item.deliveryStatus)
        }
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(B24Js.ApiVersion.v3).call`.

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function listSms() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.deal.activity.sms.list',
            {
              filter: [
                ['ownerId', '=', 741],
                ['direction', '=', 'outgoing'],
              ],
              select: ['id', 'body', 'to', 'deliveryStatus', 'createdTime'],
              order: { id: 'desc' },
              pagination: { limit: 50 },
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          for (const item of response.getData().result.items) {
            console.info(item.id, item.to, item.deliveryStatus)
          }
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listSms)
    </script>
    ```

- Python

    CRM methods have no ready-made wrappers in `b24pysdk`, and the SDK sends only methods from the `Config().api_v3_methods` list to REST 3.0. Add the method to this list and call it through `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.activity.sms.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "filter": [
                    ["ownerId", "=", 741],
                    ["direction", "=", "outgoing"],
                ],
                "select": ["id", "body", "to", "deliveryStatus", "createdTime"],
                "order": {"id": "desc"},
                "pagination": {"limit": 50},
            },
            prefer_version=3,
        )
        for item in response["result"]["items"]:
            print(item)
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

    The SDK does not yet support calls to `/rest/api/`. Use a direct HTTP request, for example, through cURL or fetch.

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.deal.activity.sms.list',
                [
                    'filter' => [
                        ['ownerId', '=', 741],
                        ['direction', '=', 'outgoing'],
                    ],
                    'select' => ['id', 'body', 'to', 'deliveryStatus', 'createdTime'],
                    'order' => ['id' => 'desc'],
                    'pagination' => ['limit' => 50],
                ]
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
        'crm.deal.activity.sms.list',
        {
            filter: [
                ['ownerId', '=', 741],
                ['direction', '=', 'outgoing'],
            ],
            select: ['id', 'body', 'to', 'deliveryStatus', 'createdTime'],
            order: { id: 'desc' },
            pagination: { limit: 50 },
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
        'crm.deal.activity.sms.list',
        [
            'filter' => [
                ['ownerId', '=', 741],
                ['direction', '=', 'outgoing'],
            ],
            'select' => ['id', 'body', 'to', 'deliveryStatus', 'createdTime'],
            'order' => ['id' => 'desc'],
            'pagination' => ['limit' => 50],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx have already been created — see the "SDK for Go" section
    res, err := client.Core().Call(ctx, "crm.deal.activity.sms.list", b24.Params{
    	"filter": []any{
    		[]any{"ownerId", "=", 741},
    		[]any{"direction", "=", "outgoing"},
    	},
    	"select": []string{"id", "body", "to", "deliveryStatus", "createdTime"},
    	"order": b24.Params{
    		"id": "desc",
    	},
    	"pagination": b24.Params{
    		"limit": 50,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.activity.sms.list: %w", err)
    }

    var result struct {
    	Items []struct {
    		ID             int     `json:"id"`
    		Body           *string `json:"body"`
    		To             *string `json:"to"`
    		DeliveryStatus *string `json:"deliveryStatus"`
    		CreatedTime    string  `json:"createdTime"`
    	} `json:"items"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parsing the response: %w", err)
    }
    for _, item := range result.Items {
    	fmt.Println(item.ID, item.To, item.DeliveryStatus)
    }
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "items": [
            {
                "body": "Your order #1075 is ready for pickup",
                "to": "+49300000011",
                "deliveryStatus": null,
                "id": 8715,
                "createdTime": "2026-12-02T12:20:54+01:00"
            },
            {
                "body": "Order #1075 has been handed over for delivery",
                "to": "+49300000011",
                "deliveryStatus": null,
                "id": 8713,
                "createdTime": "2026-12-02T12:19:06+01:00"
            }
        ]
    },
    "time": {
        "start": 1796210465,
        "finish": 1796210465.160498,
        "duration": 0.16049790382385254,
        "processing": 0,
        "date_start": "2026-12-02T12:21:05+01:00",
        "date_finish": "2026-12-02T12:21:05+01:00",
        "operating_reset_at": 1796211060,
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
[`object[]`](../../../data-types.md) | Array of messages with the fields from `select`; without `select`, with all fields. If the item has no matching messages, the array is empty. The fields are described in the [Item Object](./crm-entity-activity-sms-get-rest-v3.md#item) table of the `crm.<type>.activity.sms.get` method ||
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
                "message": "DTO \"SmsActivityDto\" in field \"deliveryStatus\" requires attribute \"Filterable\" to perform this request.",
                "field": "deliveryStatus"
            }
        ]
    }
}
```

{% include notitle [Error Handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `filter` | Required field `filter` is missing | Pass `filter` with a condition on `ownerId` ||
|| `ownerId` | ownerId is a condition of the filter: name it as ["ownerId", "=", N] there | Remove `ownerId` from the request body and pass it as a condition in `filter` ||
|| `deliveryStatus` | DTO `SmsActivityDto` in field `deliveryStatus` requires attribute `Filterable` to perform this request | Filter only by the fields listed in the description of the [filter parameter](#filter) ||
|| `body` | DTO `SmsActivityDto` in field `body` requires attribute `Sortable` to perform this request | Sort only by `id`, `createdTime`, `updatedTime`, `startTime`, `endTime`, `deadlineTime` ||
|| `direction` | This request requires data type `Direction` in field `direction` | Pass a value from the `direction` field list: `incoming`, `outgoing`, `undefined` ||
|#

#### Filter Validation Errors

Error code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `filter.ownerId` | Filter for required field `ownerId` is required | Add the `["ownerId","=",<item ID>]` condition to `filter` ||
|#

#### Invalid Filter

Error code: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Invalid filter `["ownerId",">",741]` | Check the `ownerId` condition: a single one, at the top level, with the `=` operator. Write condition groups with the `"type": "filter"` key ||
|#

#### Invalid Pagination

Error code: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Incorrect `pagination` parameter value: `{"limit":0}` | Pass `limit` greater than zero and `offset` not less than zero ||
|#

#### Item Not Found

Error code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Entity with ID `999999999` was not found | The item from `ownerId` does not exist for this object type, is in the Recycle Bin, or you do not have permission to view it. Check `ownerId` and the method name ||
|#

#### Unknown Field Error

Error code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Unknown field `subject` found in entity `SmsActivityDto` | Check the field names in `select`, `filter`, and `order` against the [Item Object](./crm-entity-activity-sms-get-rest-v3.md#item) table. The `subject`, `description`, and `type` fields and activity files are returned by the [crm.&lt;type&gt;.activity.list](./crm-entity-activity-list-rest-v3.md) method ||
|#

#### Access Error

Error code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP status **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Access denied | For `crm.lead.activity.sms.list`: leads are disabled in Bitrix24. Enable leads or request messages of another object type ||
|#

#### Method Not Found {#method-not-found}

Error code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Method `crm.deal.activity.Sms.list` was not found | Check the method name: it is written in lowercase, for example, `crm.deal.activity.sms.list`. For an SPA, check `entityTypeId` with the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method. My company and B2E documents have no SMS methods ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Exploring

- [{#T}](./index.md)
- [{#T}](./crm-entity-activity-sms-get-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-send-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-add-rest-v3.md)
- [{#T}](./crm-entity-activity-list-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-field-list-rest-v3.md)
