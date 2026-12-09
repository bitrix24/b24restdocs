# Get SMS Sending Settings v 3.0 crm.[type].activity.sms.sendconfig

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

Returns everything needed to send an SMS from a CRM item: SMS channels with sender numbers, recipients with phone numbers, and the channel the user selected by default.

## Method Name for the Object Type

#|
|| **Object Type** | **Method** ||
|| Deal | `crm.deal.activity.sms.sendconfig` ||
|| Lead | `crm.lead.activity.sms.sendconfig` ||
|| Contact | `crm.contact.activity.sms.sendconfig` ||
|| Company | `crm.company.activity.sms.sendconfig` ||
|| Vendor Contact | `crm.contractorcontact.activity.sms.sendconfig` ||
|| Signing Contact | `crm.documentcontact.activity.sms.sendconfig` ||
|| Vendor | `crm.contractorcompany.activity.sms.sendconfig` ||
|| Estimate | `crm.quote.activity.sms.sendconfig` ||
|| Invoice | `crm.smartinvoice.activity.sms.sendconfig` ||
|| CRM Document | `crm.smartdocument.activity.sms.sendconfig` ||
|| SPA | `crm.smartprocess<entityTypeId>.activity.sms.sendconfig`, for example `crm.smartprocess1038.activity.sms.sendconfig` ||
|#

For an SPA, substitute its type ID `entityTypeId` in the method name. SPA type IDs `entityTypeId` are returned by the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method.

The method name is written in lowercase: `crm.smartinvoice.activity.sms.sendconfig`, rather than `crm.smartInvoice.activity.sms.sendConfig`. A name with different capitalization returns the [Method Not Found](#method-not-found) error.

## Method Parameters

{% include [Note on Required Parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ownerId***
[`integer`](../../../data-types.md) | ID of the CRM item to send an SMS from. The item must belong to the object type specified in the method name.

The ID can be retrieved with the [crm.&lt;type&gt;.list](../items/crm-entity-list-rest-v3.md) method ||
|#

Call the method before [crm.&lt;type&gt;.activity.sms.send](./crm-entity-activity-sms-send-rest-v3.md): the channel code `senderId`, the sender `from`, and the recipient number `to` are taken from the response. The recipient number for [crm.&lt;type&gt;.activity.sms.add](./crm-entity-activity-sms-add-rest-v3.md) must also be among the phone numbers in `recipients`.

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.deal.activity.sms.sendconfig`

{% endnote %}

The examples retrieve the SMS sending settings for a deal. For another object type, replace the method name using the table above.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ownerId":741}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.activity.sms.sendconfig
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ownerId":741,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.activity.sms.sendconfig
    ```

- JS (TS)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type SmsSendConfigResult = {
      isAvailable: boolean
      channels: Array<{
        id: string
        name: string
        shortName: string
        canUse: boolean
        isDefault: boolean
        isTemplatesBased: boolean
        fromList: Array<{ id: string; name: string; isDefault: boolean }>
      }>
      recipients: Array<{ entityTypeId: number; entityId: number; phones: string[] }>
      defaults: { senderId: string | null; from: string | null } | null
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<SmsSendConfigResult>(
        'crm.deal.activity.sms.sendconfig',
        {
          ownerId: 741,
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        const channel = result.channels.find(item => item.canUse)
        console.info(channel?.id, channel?.fromList, result.recipients)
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
      async function getSmsSendConfig() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.deal.activity.sms.sendconfig',
            {
              ownerId: 741,
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          const channel = result.channels.find(item => item.canUse)
          console.info(channel?.id, channel?.fromList, result.recipients)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getSmsSendConfig)
    </script>
    ```

- Python

    CRM methods have no ready-made wrappers in `b24pysdk`, and the SDK sends only methods from the `Config().api_v3_methods` list to REST 3.0. Add the method to this list and call it through `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.activity.sms.sendconfig"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "ownerId": 741,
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
                'crm.deal.activity.sms.sendconfig',
                [
                    'ownerId' => 741,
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
        'crm.deal.activity.sms.sendconfig',
        {
            ownerId: 741,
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
        'crm.deal.activity.sms.sendconfig',
        [
            'ownerId' => 741,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx have already been created — see the "SDK for Go" section
    res, err := client.Core().Call(ctx, "crm.deal.activity.sms.sendconfig", b24.Params{
    	"ownerId": 741,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.activity.sms.sendconfig: %w", err)
    }

    var result struct {
    	IsAvailable bool `json:"isAvailable"`
    	Channels    []struct {
    		ID       string `json:"id"`
    		Name     string `json:"name"`
    		CanUse   bool   `json:"canUse"`
    		FromList []struct {
    			ID        string `json:"id"`
    			Name      string `json:"name"`
    			IsDefault bool   `json:"isDefault"`
    		} `json:"fromList"`
    	} `json:"channels"`
    	Recipients []struct {
    		EntityTypeID int      `json:"entityTypeId"`
    		EntityID     int      `json:"entityId"`
    		Phones       []string `json:"phones"`
    	} `json:"recipients"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parsing the response: %w", err)
    }
    fmt.Println(result.IsAvailable, len(result.Channels), len(result.Recipients))
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "isAvailable": true,
        "channels": [
            {
                "id": "rest",
                "name": "SMS via REST API",
                "shortName": "REST",
                "canUse": true,
                "isDefault": false,
                "isTemplatesBased": false,
                "fromList": [
                    {
                        "id": "b4f8c2a19e7d4f0c8a6b3e5d1c9f2a7e|smsprovider",
                        "name": "[SMS Mailings] Main sender",
                        "isDefault": true
                    },
                    {
                        "id": "b4f8c2a19e7d4f0c8a6b3e5d1c9f2a7e|smsreserve",
                        "name": "[SMS Mailings] Backup sender",
                        "isDefault": false
                    }
                ]
            }
        ],
        "recipients": [
            {
                "entityTypeId": 3,
                "entityId": 2297,
                "phones": [
                    "+49300000011"
                ]
            }
        ],
        "defaults": {
            "senderId": null,
            "from": null
        }
    },
    "time": {
        "start": 1796210315,
        "finish": 1796210315.577907,
        "duration": 0.5779070854187012,
        "processing": 0,
        "date_start": "2026-12-02T12:18:35+01:00",
        "date_finish": "2026-12-02T12:18:35+01:00",
        "operating_reset_at": 1796210880,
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
|| **result.isAvailable**
[`boolean`](../../../data-types.md) | Indicates whether messages can be sent in Bitrix24.

Possible values:

- `true` — the messaging service is installed
- `false` — the messaging service is not installed. In this case, `channels` and `recipients` are empty arrays, and `defaults` is `null` ||
|| **result.channels**
[`object[]`](../../../data-types.md) | SMS channels in the messaging service order. The list includes only channels that have at least one SMS sender. If there are no channels, the array is empty. [Object Description](#channels) ||
|| **result.recipients**
[`object[]`](../../../data-types.md) | Recipients with phone numbers: the item itself and its contacts and companies that the user can view. The order is the same as in the message editor in the item card. [Object Description](#recipients) ||
|| **result.defaults**
[```object | null```](../../../data-types.md) | The channel and sender the user selected by default in the message editor in the item card. If the user has not selected them, the general Bitrix24 settings are used. [Object Description](#defaults) ||
|| **time**
[`time`](../../../data-types.md#time) | Request execution time information ||
|#

#### Channels Object {#channels}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`string`](../../../data-types.md) | Channel code. Passed in the `senderId` field of the [crm.&lt;type&gt;.activity.sms.send](./crm-entity-activity-sms-send-rest-v3.md) method, for example, `rest` for an application SMS provider ||
|| **name**
[`string`](../../../data-types.md) | Channel name ||
|| **shortName**
[`string`](../../../data-types.md) | Short channel name ||
|| **canUse**
[`boolean`](../../../data-types.md) | Indicates that the channel is configured and messages can be sent through it.

Possible values:

- `true` — the channel can be passed in `senderId`
- `false` — the channel is not configured, and the `send` method will not accept it ||
|| **isDefault**
[`boolean`](../../../data-types.md) | Indicates the default channel in Bitrix24 ||
|| **isTemplatesBased**
[`boolean`](../../../data-types.md) | Indicates a channel that sends messages only using templates ||
|| **fromList**
[`object[]`](../../../data-types.md) | Channel senders: the numbers or names an SMS is sent from. [Object Description](#from-list) ||
|#

#### FromList Object {#from-list}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`string`](../../../data-types.md) | Sender ID. Passed in the `from` field of the [crm.&lt;type&gt;.activity.sms.send](./crm-entity-activity-sms-send-rest-v3.md) method ||
|| **name**
[`string`](../../../data-types.md) | Sender name. For an application SMS provider, the application name is shown in square brackets ||
|| **isDefault**
[`boolean`](../../../data-types.md) | Indicates the default sender in the channel ||
|#

#### Recipients Object {#recipients}

#|
|| **Name**
`type` | **Description** ||
|| **entityTypeId**
[`integer`](../../../data-types.md) | CRM object type ID of the recipient, for example, `3` — contact, `4` — company ||
|| **entityId**
[`integer`](../../../data-types.md) | CRM item ID of the recipient ||
|| **phones**
[`string[]`](../../../data-types.md) | Recipient phone numbers. One of them is passed in the `to` field of the [crm.&lt;type&gt;.activity.sms.send](./crm-entity-activity-sms-send-rest-v3.md) and [crm.&lt;type&gt;.activity.sms.add](./crm-entity-activity-sms-add-rest-v3.md) methods ||
|#

#### Defaults Object {#defaults}

#|
|| **Name**
`type` | **Description** ||
|| **senderId**
[```string | null```](../../../data-types.md) | Default channel code, `null` if no channel is selected ||
|| **from**
[```string | null```](../../../data-types.md) | Default sender ID, `null` if no sender is selected ||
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
                "message": "Required field \"ownerId\" is missing.",
                "field": "ownerId"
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
|| `ownerId` | Required field `ownerId` is missing | Pass the item ID in `ownerId` ||
|| `ownerId` | Field value must be 1 or greater | Pass a positive item ID ||
|| `ownerId` | This request requires data type `int` in field `ownerId` | Pass the item ID as a number ||
|#

#### Item Not Found

Error code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Entity with ID `999999999` was not found | The item from `ownerId` does not exist for this object type, or you do not have permission to view it. Check `ownerId` and the method name ||
|#

#### Access Error

Error code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP status **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Access denied | For `crm.lead.activity.sms.sendconfig`: leads are disabled in Bitrix24. Enable leads or send the SMS from an item of another object type ||
|#

#### Method Not Found {#method-not-found}

Error code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Method `crm.deal.activity.sms.sendConfig` was not found | Check the method name: it is written in lowercase, for example, `crm.deal.activity.sms.sendconfig`. For an SPA, check `entityTypeId` with the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method. My company and B2E documents have no SMS methods ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Exploring

- [{#T}](./index.md)
- [{#T}](./crm-entity-activity-sms-send-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-add-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-list-rest-v3.md)
- [{#T}](./crm-entity-activity-sms-field-list-rest-v3.md)
