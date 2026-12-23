# Set Booking Clients v 3.0 booking.booking.client.set

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `booking.booking.client.set` method replaces the list of booking clients: clients that are not in the request are unlinked. An empty array unlinks all clients.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **bookingId***
[`integer`](../../../data-types.md) | Booking identifier.

You can retrieve booking identifiers with the [booking.booking.list](../booking-booking-list-rest-v3.md) method ||
|| **clients***
[`array`](../../../data-types.md) | Clients — CRM contacts and companies. The element format is the same as for the [clients](../booking-booking-add-rest-v3.md#clients) parameter of the [booking.booking.add](../booking-booking-add-rest-v3.md) method ||
|#

The method first checks the entire list: if at least one client does not exist or the user has no permission to read it, the previous clients are kept.

You cannot change the clients of an Online Booking group session with this method: group participants are set in the group itself.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/booking.booking.client.set`

{% endnote %}

The examples make contact `5049` the only client of booking `105`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"bookingId":105,"clients":[{"id":5049,"type":{"module":"crm","code":"CONTACT"}}]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.booking.client.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"bookingId":105,"clients":[{"id":5049,"type":{"module":"crm","code":"CONTACT"}}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.booking.client.set
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      result: boolean
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.booking.client.set',
        params: {
          bookingId: 105,
          clients: [
            {
              id: 5049,
              type: {
                module: 'crm',
                code: 'CONTACT',
              },
            },
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        console.info(response.getData()!.result.result)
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
      async function callBookingClientSet() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.booking.client.set',
            params: {
              bookingId: 105,
              clients: [
                {
                  id: 5049,
                  type: {
                    module: 'crm',
                    code: 'CONTACT',
                  },
                },
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          console.info(response.getData().result.result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', callBookingClientSet)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.booking.client.set"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "bookingId": 105,
                "clients": [
                    {
                        "id": 5049,
                        "type": {
                            "module": "crm",
                            "code": "CONTACT",
                        },
                    },
                ],
            },
            prefer_version=3,
        )
        print(response["result"]["result"])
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
                'booking.booking.client.set',
                [
                    'bookingId' => 105,
                    'clients' => [
                        [
                            'id' => 5049,
                            'type' => [
                                'module' => 'crm',
                                'code' => 'CONTACT',
                            ],
                        ],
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via cURL or fetch.

    ```js
    BX24.callMethod(
        'booking.booking.client.set',
        {
            bookingId: 105,
            clients: [
                {
                    id: 5049,
                    type: {
                        module: 'crm',
                        code: 'CONTACT',
                    },
                },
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'booking.booking.client.set',
        [
            'bookingId' => 105,
            'clients' => [
                [
                    'id' => 5049,
                    'type' => [
                        'module' => 'crm',
                        'code' => 'CONTACT',
                    ],
                ],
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
    res, err := client.Core().Call(ctx, "booking.booking.client.set", b24.Params{
    	"bookingId": 105,
    	"clients":   []any{
    		b24.Params{
    			"id":   5049,
    			"type": b24.Params{
    				"module": "crm",
    				"code":   "CONTACT",
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("booking.booking.client.set: %w", err)
    }

    var out struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(out.Result)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "bookingId": 105,
        "clients": [
            {
                "id": 5049,
                "type": {"module": "crm", "code": "CONTACT"}
            }
        ]
    });
    let result: Value = client.call_json("booking.booking.client.set", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "result": true
    },
    "time": {
        "start": 1797328549.166559,
        "finish": 1797328549.332239,
        "duration": 0.165679931640625,
        "processing": 0.15029191970825195,
        "date_start": "2026-12-15T12:55:49+01:00",
        "date_finish": "2026-12-15T12:55:49+01:00",
        "operating_reset_at": 1797329100,
        "operating": 0.15001988410949707
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Object with response data ||
|| **result.result**
[`boolean`](../../../data-types.md) | `true` if the clients were replaced ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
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
                "message": "Client not found.",
                "field": "clients"
            }
        ]
    }
}
```

{% include notitle [Error handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `bookingId` | Required field `bookingId` is missing | Pass `bookingId` ||
|| `clients` | Client not found. | There is no contact or company with this `id`, or the user has no permission to read it. Check the client with the [crm.contact.list](../../../crm/contacts/crm-contact-list.md) or [crm.company.list](../../../crm/companies/crm-company-list.md) method ||
|| `clients.type` | An object is required. | Pass the `type` object with the `module` and `code` fields for the client ||
|#

#### Booking Not Found {#not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Entity with ID `99999999` was not found | There is no booking with this `bookingId`, or it was deleted. Check the identifier with the [booking.booking.list](../booking-booking-list-rest-v3.md) method ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `booking.booking.client.Set` was not found | Write the method name in lowercase: `booking.booking.client.set` ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./booking-booking-client-list-rest-v3.md)
- [{#T}](./booking-booking-client-unset-rest-v3.md)
- [{#T}](../booking-booking-add-rest-v3.md)
- [{#T}](./index.md)
