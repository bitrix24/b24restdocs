# Save a Sent SMS v 3.0 crm.[type].activity.sms.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to edit the CRM item

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 Overview](../../../rest-v3.md).

{% endnote %}

Saves as an activity of a CRM item an SMS that has already been sent by other means, for example, through an external messaging service. The method itself does not send the message.

## Method Name for the Object Type

#|
|| **Object Type** | **Method** ||
|| Deal | `crm.deal.activity.sms.add` ||
|| Lead | `crm.lead.activity.sms.add` ||
|| Contact | `crm.contact.activity.sms.add` ||
|| Company | `crm.company.activity.sms.add` ||
|| Vendor Contact | `crm.contractorcontact.activity.sms.add` ||
|| Signing Contact | `crm.documentcontact.activity.sms.add` ||
|| Vendor | `crm.contractorcompany.activity.sms.add` ||
|| Estimate | `crm.quote.activity.sms.add` ||
|| Invoice | `crm.smartinvoice.activity.sms.add` ||
|| CRM Document | `crm.smartdocument.activity.sms.add` ||
|| SPA | `crm.smartprocess<entityTypeId>.activity.sms.add`, for example `crm.smartprocess1038.activity.sms.add` ||
|#

For an SPA, substitute its type ID `entityTypeId` in the method name. SPA type IDs `entityTypeId` are returned by the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method.

The method name is written in lowercase: `crm.smartinvoice.activity.sms.add`, rather than `crm.smartInvoice.activity.Sms.add`. A name with different capitalization returns the [Method Not Found](#method-not-found) error.

## Method Parameters

{% include [Note on Required Parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../../data-types.md) | Message fields. Required fields are `ownerId`, `body`, and `to`. [Parameter Description](#fields) ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **ownerId***
[`integer`](../../../data-types.md) | ID of the CRM item the message relates to. The item must belong to the object type specified in the method name. This field is not returned in the response.

The ID can be retrieved with the [crm.&lt;type&gt;.list](../items/crm-entity-list-rest-v3.md) method ||
|| **body***
[`string`](../../../data-types.md) | Message text. Empty strings and whitespace-only strings are not accepted ||
|| **to***
[`string`](../../../data-types.md) | Recipient phone number. The number must be among the phone numbers of the item itself or of its contacts and companies available to you.

Recipient numbers are returned by the [crm.&lt;type&gt;.activity.sms.sendconfig](./crm-entity-activity-sms-send-config-rest-v3.md) method in the `recipients` array ||
|| **toEntityTypeId**
[`integer`](../../../data-types.md) | ID of the CRM object type that owns the `to` number, for example, `3` for a contact. Passed together with `toEntityId`. This field is not returned in the response ||
|| **toEntityId**
[`integer`](../../../data-types.md) | ID of the CRM item that owns the `to` number. Passed together with `toEntityTypeId`. This field is not returned in the response ||
|#

The `toEntityTypeId` and `toEntityId` fields specify the recipient when several clients of the item have the same number. Without them, the recipient is the first item in `recipients` that has this number.

The saved message:

- becomes a completed outgoing activity with `providerId` = `CRM_SMS`, with the user who called the method as the responsible person
- is bound to the item specified in `ownerId` and to the recipient
- is returned with empty `senderId`, `from`, `messageId`, and `deliveryStatus`: the message did not pass through the Bitrix24 messaging service

The method ignores the `Idempotency-Key` header: repeating a request with the same key creates a second activity. To send an SMS and save it in a single call, use the [crm.&lt;type&gt;.activity.sms.send](./crm-entity-activity-sms-send-rest-v3.md) method.

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.deal.activity.sms.add`

{% endnote %}

The examples save in a deal an SMS that was sent to a deal contact through an external service. For another object type, replace the method name using the table above.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"ownerId":741,"body":"Your order #1075 is ready for pickup","to":"+49300000011","toEntityTypeId":3,"toEntityId":2297}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.activity.sms.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"ownerId":741,"body":"Your order #1075 is ready for pickup","to":"+49300000011","toEntityTypeId":3,"toEntityId":2297},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.activity.sms.add
    ```

- JS (TS)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type SmsAddResult = {
      item: {
        id: number
        body: string
        to: string | null
        deliveryStatus: string | null
        createdTime: string
        bindings: Array<{ entityTypeId: number; entityId: number }>
      }
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<SmsAddResult>(
        'crm.deal.activity.sms.add',
        {
          fields: {
            ownerId: 741,
            body: 'Your order #1075 is ready for pickup',
            to: '+49300000011',
            toEntityTypeId: 3,
            toEntityId: 2297,
          },
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('SMS saved:', result.item.id)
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
      async function addSms() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.deal.activity.sms.add',
            {
              fields: {
                ownerId: 741,
                body: 'Your order #1075 is ready for pickup',
                to: '+49300000011',
                toEntityTypeId: 3,
                toEntityId: 2297,
              },
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('SMS saved:', result.item.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addSms)
    </script>
    ```

- Python

    CRM methods have no ready-made wrappers in `b24pysdk`, and the SDK sends only methods from the `Config().api_v3_methods` list to REST 3.0. Add the method to this list and call it through `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.activity.sms.add"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "fields": {
                    "ownerId": 741,
                    "body": "Your order #1075 is ready for pickup",
                    "to": "+49300000011",
                    "toEntityTypeId": 3,
                    "toEntityId": 2297,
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

    The SDK does not yet support calls to `/rest/api/`. Use a direct HTTP request, for example, through cURL or fetch.

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.deal.activity.sms.add',
                [
                    'fields' => [
                        'ownerId' => 741,
                        'body' => 'Your order #1075 is ready for pickup',
                        'to' => '+49300000011',
                        'toEntityTypeId' => 3,
                        'toEntityId' => 2297,
                    ],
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
        'crm.deal.activity.sms.add',
        {
            fields: {
                ownerId: 741,
                body: 'Your order #1075 is ready for pickup',
                to: '+49300000011',
                toEntityTypeId: 3,
                toEntityId: 2297,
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
        'crm.deal.activity.sms.add',
        [
            'fields' => [
                'ownerId' => 741,
                'body' => 'Your order #1075 is ready for pickup',
                'to' => '+49300000011',
                'toEntityTypeId' => 3,
                'toEntityId' => 2297,
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx have already been created — see the "SDK for Go" section
    res, err := client.Core().Call(ctx, "crm.deal.activity.sms.add", b24.Params{
    	"fields": b24.Params{
    		"ownerId":        741,
    		"body":           "Your order #1075 is ready for pickup",
    		"to":             "+49300000011",
    		"toEntityTypeId": 3,
    		"toEntityId":     2297,
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.activity.sms.add: %w", err)
    }

    var result struct {
    	Item struct {
    		ID          int     `json:"id"`
    		Body        string  `json:"body"`
    		To          *string `json:"to"`
    		CreatedTime string  `json:"createdTime"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parsing the response: %w", err)
    }
    fmt.Println(result.Item.ID, result.Item.Body)
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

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
        "start": 1796210345,
        "finish": 1796210346.297522,
        "duration": 1.2975220680236816,
        "processing": 1,
        "date_start": "2026-12-02T12:19:05+01:00",
        "date_finish": "2026-12-02T12:19:06+01:00",
        "operating_reset_at": 1796210940,
        "operating": 1.353581190109253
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
[`object`](../../../data-types.md) | The saved message with all fields. The fields are the same as in the [Item Object](./crm-entity-activity-sms-get-rest-v3.md#item) of the `crm.<type>.activity.sms.get` method. The `ownerId`, `toEntityTypeId`, and `toEntityId` fields are not returned: the item and the recipient are returned in `bindings` and `communications` ||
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
                "message": "Specify a phone number of the CRM item or of its customers that you have access to.",
                "field": "to"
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
|| `fields` | Required field `fields` is missing | Pass the message fields in `fields` ||
|| `ownerId` | This request requires data type `int` in field `ownerId` | Pass the item ID as a number ||
|| `to` | to must be a non-empty phone number | Pass a phone number in `to` ||
|| `body` | body must be a non-empty string | Pass the message text in `body` ||
|| `to` | Specify a phone number of the CRM item or of its customers that you have access to | The number is not among the phone numbers of the item and its clients, or it belongs to an item other than the one specified in `toEntityTypeId` and `toEntityId`. Take a number from `recipients` in the [crm.&lt;type&gt;.activity.sms.sendconfig](./crm-entity-activity-sms-send-config-rest-v3.md) method response ||
|| `toEntityId` | toEntityTypeId and toEntityId are given together or not at all | Pass `toEntityTypeId` and `toEntityId` together or pass neither of them. If `toEntityTypeId` is missing, the error is returned for that field ||
|| `-` | The activity was not saved. Check the values of its custom fields | Bitrix24 has a required custom activity field that the method does not fill. If an error text is set in the field settings, it is returned for the field code. Make the field optional in the activity settings ||
|#

#### Field Validation Errors

Error code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `body` | Required field "body" is empty | Pass the message text. The method validates `to` and `ownerId` in the same way ||
|| `ownerId` | Field value must be 1 or greater | Pass a positive item ID. The method validates `toEntityTypeId` and `toEntityId` in the same way ||
|| `id` | Field "id" is read-only | Remove fields from `fields` that are not in the [Parameter fields](#fields) table ||
|#

#### Unknown Field Error

Error code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Unknown field `foo` found in entity `SmsActivityDto` | Check the field names in `fields` against the [Parameter fields](#fields) table ||
|#

#### Item Not Found

Error code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Entity with ID `999999999` was not found | The item from `ownerId` does not exist for this object type, or you do not have permission to edit it. Check `ownerId` and the method name ||
|#

#### Access Error

Error code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP status **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Access denied | For `crm.lead.activity.sms.add`: leads are disabled in Bitrix24. Enable leads or save the message in an item of another object type ||
|#

#### Method Not Found {#method-not-found}

Error code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Method `crm.deal.activity.Sms.add` was not found | Check the method name: it is written in lowercase, for example, `crm.deal.activity.sms.add`. For an SPA, check `entityTypeId` with the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method. My company and B2E documents have no SMS methods ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Exploring

- [{#T}](./index.md)
- [{#T}](./crm-entity-activity-sms-send-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-get-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-list-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-send-config-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-field-list-rest-v3.md)
