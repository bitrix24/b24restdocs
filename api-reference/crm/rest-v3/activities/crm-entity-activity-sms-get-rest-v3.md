# Get an SMS v 3.0 crm.[type].activity.sms.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to view the activity

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 Overview](../../../rest-v3.md).

{% endnote %}

Returns an SMS bound to a CRM item: the text, recipient number, channel, sender, and delivery status.

## Method Name for the Object Type

#|
|| **Object Type** | **Method** ||
|| Deal | `crm.deal.activity.sms.get` ||
|| Lead | `crm.lead.activity.sms.get` ||
|| Contact | `crm.contact.activity.sms.get` ||
|| Company | `crm.company.activity.sms.get` ||
|| Vendor Contact | `crm.contractorcontact.activity.sms.get` ||
|| Signing Contact | `crm.documentcontact.activity.sms.get` ||
|| Vendor | `crm.contractorcompany.activity.sms.get` ||
|| Estimate | `crm.quote.activity.sms.get` ||
|| Invoice | `crm.smartinvoice.activity.sms.get` ||
|| CRM Document | `crm.smartdocument.activity.sms.get` ||
|| SPA | `crm.smartprocess<entityTypeId>.activity.sms.get`, for example `crm.smartprocess1038.activity.sms.get` ||
|#

For an SPA, substitute its type ID `entityTypeId` in the method name. SPA type IDs `entityTypeId` are returned by the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method.

The method name is written in lowercase: `crm.smartinvoice.activity.sms.get`, rather than `crm.smartInvoice.activity.Sms.get`. A name with different capitalization returns the [Method Not Found](#method-not-found) error.

## Method Parameters

{% include [Note on Required Parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../data-types.md) | SMS ID — the ID of an activity with `providerId` = `CRM_SMS`.

The ID can be retrieved with the [crm.&lt;type&gt;.activity.sms.list](./crm-entity-activity-sms-list-rest-v3.md) method ||
|| **select**
[`array`](../../../data-types.md) | List of message fields to return, for example, `["id","body","to","deliveryStatus"]`. The available fields are described in the [Item Object](#item) table. For `bindings` and `communications`, you can select nested fields using dot notation: `communications.value`.

Default: all message fields ||
|#

The object type is set by the `<type>` segment of the method name: the method finds the message only if it is bound to at least one item of this type. If `id` belongs to an activity of another kind, such as a call or an email, the method returns a "not found" error. General activity fields, such as `subject`, are returned by the [crm.&lt;type&gt;.activity.get](./crm-entity-activity-get-rest-v3.md) method.

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.deal.activity.sms.get`

{% endnote %}

The examples retrieve a deal SMS with all fields. For another object type, replace the method name using the table above.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":8715}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.activity.sms.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":8715,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.activity.sms.get
    ```

- JS (TS)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type SmsGetResult = {
      item: {
        id: number
        direction: string
        body: string | null
        to: string | null
        senderId: string | null
        from: string | null
        messageId: number | null
        deliveryStatus: string | null
        createdTime: string
        communications: Array<{ type: string; value: string | null; entityTypeId: number; entityId: number }>
        bindings: Array<{ entityTypeId: number; entityId: number }>
      }
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<SmsGetResult>(
        'crm.deal.activity.sms.get',
        {
          id: 8715,
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const item = response.getData()!.result.item
        console.info(item.body, item.to, item.deliveryStatus)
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
      async function getSms() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.deal.activity.sms.get',
            {
              id: 8715,
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const item = response.getData().result.item
          console.info(item.body, item.to, item.deliveryStatus)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getSms)
    </script>
    ```

- Python

    CRM methods have no ready-made wrappers in `b24pysdk`, and the SDK sends only methods from the `Config().api_v3_methods` list to REST 3.0. Add the method to this list and call it through `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.activity.sms.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 8715,
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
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
                'crm.deal.activity.sms.get',
                [
                    'id' => 8715,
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
        'crm.deal.activity.sms.get',
        {
            id: 8715,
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
        'crm.deal.activity.sms.get',
        [
            'id' => 8715,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx have already been created — see the "SDK for Go" section
    res, err := client.Core().Call(ctx, "crm.deal.activity.sms.get", b24.Params{
    	"id": 8715,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.activity.sms.get: %w", err)
    }

    var result struct {
    	Item struct {
    		ID             int     `json:"id"`
    		Body           *string `json:"body"`
    		To             *string `json:"to"`
    		SenderID       *string `json:"senderId"`
    		From           *string `json:"from"`
    		MessageID      *int    `json:"messageId"`
    		DeliveryStatus *string `json:"deliveryStatus"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parsing the response: %w", err)
    }
    fmt.Println(result.Item.ID, result.Item.To)
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

The message was saved by the [crm.&lt;type&gt;.activity.sms.add](./crm-entity-activity-sms-add-rest-v3.md) method without sending, so `senderId`, `from`, `messageId`, and `deliveryStatus` are empty:

```json
{
    "result": {
        "item": {
            "direction": "outgoing",
            "communications": [
                {
                    "type": "PHONE",
                    "value": "+49300000011",
                    "entityTypeId": 3,
                    "entityId": 2297
                }
            ],
            "body": "Your order #1075 is ready for pickup",
            "to": "+49300000011",
            "senderId": null,
            "from": null,
            "messageId": null,
            "deliveryStatus": null,
            "id": 8715,
            "providerId": "CRM_SMS",
            "isCompleted": true,
            "assignedById": 1,
            "authorId": 1,
            "editorId": 1,
            "createdTime": "2026-12-02T12:19:06+01:00",
            "updatedTime": "2026-12-02T12:19:06+01:00",
            "startTime": "2026-12-02T12:19:06+01:00",
            "endTime": "2026-12-02T12:19:06+01:00",
            "deadlineTime": "2026-12-02T12:19:06+01:00",
            "bindings": [
                {
                    "entityTypeId": 2,
                    "entityId": 741
                },
                {
                    "entityTypeId": 3,
                    "entityId": 2297
                }
            ]
        }
    },
    "time": {
        "start": 1796210354,
        "finish": 1796210354.271472,
        "duration": 0.2714719772338867,
        "processing": 0,
        "date_start": "2026-12-02T12:19:14+01:00",
        "date_finish": "2026-12-02T12:19:14+01:00",
        "operating_reset_at": 1796210940,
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
[`object`](../../../data-types.md) | Message with the fields from `select`; without `select`, with all fields. [Field Description](#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Request execution time information ||
|#

#### Item Object {#item}

The "Filter" and "Sorting" columns apply to the [crm.&lt;type&gt;.activity.sms.list](./crm-entity-activity-sms-list-rest-v3.md) method.

#|
|| **Name**
`type` | **Description** | **Filter** | **Sorting** ||
|| **id**
[`integer`](../../../data-types.md) | Message ID | + | + ||
|| **providerId**
[`string`](../../../data-types.md) | Activity provider, always `CRM_SMS` for SMS messages | + | — ||
|| **isCompleted**
[`boolean`](../../../data-types.md) | Indicates that the activity is completed. A sent or saved message is created as a completed activity | + | — ||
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
[`datetime`](../../../data-types.md) | Activity start date and time | + | + ||
|| **endTime**
[`datetime`](../../../data-types.md) | Activity end date and time | — | + ||
|| **deadlineTime**
[`datetime`](../../../data-types.md) | Activity deadline, `null` if there is no deadline | + | + ||
|| **bindings**
[`object[]`](../../../data-types.md) | CRM items the message is bound to. [Object Description](#bindings) | — | — ||
|| **direction**
[`string`](../../../data-types.md) | Message direction. Possible values:

- `incoming` — incoming
- `outgoing` — outgoing
- `undefined` — no direction | + | — ||
|| **communications**
[`object[]`](../../../data-types.md) | Message recipient. [Object Description](#communications) | — | — ||
|| **body**
[`string`](../../../data-types.md) | Message text | — | — ||
|| **to**
[`string`](../../../data-types.md) | Recipient phone number | — | — ||
|| **senderId**
[`string`](../../../data-types.md) | Code of the channel the message was sent through, for example, `rest`. Channels are returned by the [crm.&lt;type&gt;.activity.sms.sendconfig](./crm-entity-activity-sms-send-config-rest-v3.md) method. `null` if the message was saved without sending or the channel data was not saved in the activity | — | — ||
|| **from**
[`string`](../../../data-types.md) | Sender ID in the channel. `null` if the message was saved without sending or the sender data was not saved in the activity | — | — ||
|| **messageId**
[`integer`](../../../data-types.md) | Message ID in the Bitrix24 messaging service. `null` if the message was saved without sending | — | — ||
|| **deliveryStatus**
[`string`](../../../data-types.md) | Delivery status. The method takes the current status from the messaging service or, if it is not there, the status saved in the activity. `null` if there is no status, for example, for a message saved without sending.

Possible values:

- `queued` — queued
- `sending` — being sent
- `sent` — sent
- `delivered` — delivered
- `read` — read
- `undelivered` — not delivered
- `failed` — not sent due to an error
- `unknown` — status unknown | — | — ||
|#

The `body`, `to`, `senderId`, `from`, `messageId`, and `deliveryStatus` fields cannot be used in the filter or for sorting.

#### Bindings Object {#bindings}

#|
|| **Name**
`type` | **Description** ||
|| **entityTypeId**
[`integer`](../../../data-types.md) | CRM object type ID, for example, `2` — deal, `3` — contact ||
|| **entityId**
[`integer`](../../../data-types.md) | CRM item ID ||
|#

#### Communications Object {#communications}

#|
|| **Name**
`type` | **Description** ||
|| **type**
[`string`](../../../data-types.md) | Communication channel type, `PHONE` for SMS messages ||
|| **value**
[`string`](../../../data-types.md) | Phone number. If you have no access to the number, `null` is returned ||
|| **entityTypeId**
[`integer`](../../../data-types.md) | CRM object type ID of the recipient ||
|| **entityId**
[`integer`](../../../data-types.md) | CRM item ID of the recipient ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Entity with ID 7953 was not found."
    }
}
```

{% include notitle [Error Handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `id` | Required field `id` is missing | Pass the message `id` ||
|| `id` | This request requires data type `int` in field `id` | Pass the ID as a number ||
|| `id` | Field value must be 1 or greater | Pass a positive ID ||
|#

#### Message Not Found

Error code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Entity with ID `7953` was not found | The activity does not exist, is not an SMS, the message is not bound to an item of this object type, or you do not have permission to view it. Check `id` with the [crm.&lt;type&gt;.activity.sms.list](./crm-entity-activity-sms-list-rest-v3.md) method and the method name ||
|#

#### Unknown Field Error

Error code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Unknown field `subject` found in entity `SmsActivityDto` | Check the field names in `select` against the [Item Object](#item) table. The `subject`, `description`, and `type` fields and activity files are returned by the [crm.&lt;type&gt;.activity.get](./crm-entity-activity-get-rest-v3.md) method ||
|| `-` | Unknown field `foo` found in entity `ItemIdentifierDto` | Check the nested field in `select`: `bindings` has only `entityTypeId` and `entityId` ||
|#

#### Access Error

Error code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP status **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Access denied | For `crm.lead.activity.sms.get`: leads are disabled in Bitrix24. Enable leads or read the message through another object type it is also bound to ||
|#

#### Method Not Found {#method-not-found}

Error code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Method `crm.deal.activity.Sms.get` was not found | Check the method name: it is written in lowercase, for example, `crm.deal.activity.sms.get`. For an SPA, check `entityTypeId` with the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method. My company and B2E documents have no SMS methods ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Exploring

- [{#T}](./index.md)
- [{#T}](./crm-entity-activity-sms-list-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-send-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-add-rest-v3.md)
- [{#T}](./crm-entity-activity-get-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-field-list-rest-v3.md)
