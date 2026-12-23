# Set Resource Schedule Exceptions v 3.0 booking.resource.dateslots.set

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

The `booking.resource.dateslots.set` method sets a resource schedule for individual dates, for example, a shortened day or a day off. For the passed dates, the method replaces the previous exceptions; exceptions for other dates do not change.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **resourceId***
[`integer`](../../../data-types.md) | Resource identifier.

You can retrieve resource identifiers with the [booking.resource.list](../booking-resource-list-rest-v3.md) method ||
|| **dates***
[`array`](../../../data-types.md) | Exceptions — from 1 to 62 objects. [Exception description](#dates) ||
|#

### The dates Parameter {#dates}

#|
|| **Name**
`type` | **Description** ||
|| **date***
[`string`](../../../data-types.md) | Date in the `Y-m-d` format, for example, `2027-01-11`. Dates in the list must not be repeated ||
|| **slots***
[`array`](../../../data-types.md) | Working intervals on this date, up to 720 objects. `from` and `to` are minutes from the start of the day in the time zone of the weekly schedule, `0 <= from < to <= 1440`. An empty array `[]` makes the date a day off ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/booking.resource.dateslots.set`

{% endnote %}

The examples set a shortened day for resource `99` on January 11, 2027, from 10:00 to 12:00 and make January 12 a day off.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"resourceId":99,"dates":[{"date":"2027-01-11","slots":[{"from":600,"to":720}]},{"date":"2027-01-12","slots":[]}]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.resource.dateslots.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"resourceId":99,"dates":[{"date":"2027-01-11","slots":[{"from":600,"to":720}]},{"date":"2027-01-12","slots":[]}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.resource.dateslots.set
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
        method: 'booking.resource.dateslots.set',
        params: {
          resourceId: 99,
          dates: [
            {
              date: '2027-01-11',
              slots: [
                {
                  from: 600,
                  to: 720,
                },
              ],
            },
            {
              date: '2027-01-12',
              slots: [],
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
      async function callResourceDateslotsSet() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.resource.dateslots.set',
            params: {
              resourceId: 99,
              dates: [
                {
                  date: '2027-01-11',
                  slots: [
                    {
                      from: 600,
                      to: 720,
                    },
                  ],
                },
                {
                  date: '2027-01-12',
                  slots: [],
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

      document.addEventListener('DOMContentLoaded', callResourceDateslotsSet)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.resource.dateslots.set"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "resourceId": 99,
                "dates": [
                    {
                        "date": "2027-01-11",
                        "slots": [
                            {
                                "from": 600,
                                "to": 720,
                            },
                        ],
                    },
                    {
                        "date": "2027-01-12",
                        "slots": [],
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
                'booking.resource.dateslots.set',
                [
                    'resourceId' => 99,
                    'dates' => [
                        [
                            'date' => '2027-01-11',
                            'slots' => [
                                [
                                    'from' => 600,
                                    'to' => 720,
                                ],
                            ],
                        ],
                        [
                            'date' => '2027-01-12',
                            'slots' => [],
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
        'booking.resource.dateslots.set',
        {
            resourceId: 99,
            dates: [
                {
                    date: '2027-01-11',
                    slots: [
                        {
                            from: 600,
                            to: 720,
                        },
                    ],
                },
                {
                    date: '2027-01-12',
                    slots: [],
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
        'booking.resource.dateslots.set',
        [
            'resourceId' => 99,
            'dates' => [
                [
                    'date' => '2027-01-11',
                    'slots' => [
                        [
                            'from' => 600,
                            'to' => 720,
                        ],
                    ],
                ],
                [
                    'date' => '2027-01-12',
                    'slots' => [],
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
    res, err := client.Core().Call(ctx, "booking.resource.dateslots.set", b24.Params{
    	"resourceId": 99,
    	"dates":      []any{
    		b24.Params{
    			"date":  "2027-01-11",
    			"slots": []any{
    				b24.Params{
    					"from": 600,
    					"to":   720,
    				},
    			},
    		},
    		b24.Params{
    			"date":  "2027-01-12",
    			"slots": []any{},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("booking.resource.dateslots.set: %w", err)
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
        "resourceId": 99,
        "dates": [
            {
                "date": "2027-01-11",
                "slots": [{"from": 600, "to": 720}]
            },
            {"date": "2027-01-12", "slots": []}
        ]
    });
    let result: Value = client.call_json("booking.resource.dateslots.set", &params).await?;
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
        "start": 1797328464.342533,
        "finish": 1797328464.394153,
        "duration": 0.0516200065612793,
        "processing": 0.02559494972229004,
        "date_start": "2026-12-15T12:54:24+01:00",
        "date_finish": "2026-12-15T12:54:24+01:00",
        "operating_reset_at": 1797329040,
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
|| **result.result**
[`boolean`](../../../data-types.md) | `true` if the exceptions were set ||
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
                "message": "Unique calendar dates in Y-m-d format are required.",
                "field": "dates"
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
|| `dates` | A list of 1 to 62 dates is required. | Pass from 1 to 62 exceptions ||
|| `dates` | Unique calendar dates in Y-m-d format are required. | Remove duplicate dates and pass the dates in the `Y-m-d` format ||
|| `slots` | Integer minutes must satisfy 0 <= from < to <= 1440. | Pass minutes from the start of the day: `from` less than `to`, both from `0` to `1440` ||
|#

#### Resource Not Found {#not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Entity with ID `999999` was not found | There is no resource with this `resourceId`. Check the identifier with the [booking.resource.list](../booking-resource-list-rest-v3.md) method ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `booking.resource.dateslots.Set` was not found | Write the method name in lowercase: `booking.resource.dateslots.set` ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./booking-resource-dateslots-list-rest-v3.md)
- [{#T}](./booking-resource-dateslots-unset-rest-v3.md)
- [{#T}](./booking-resource-slots-set-rest-v3.md)
- [{#T}](./index.md)
