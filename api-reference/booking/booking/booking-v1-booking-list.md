# Get the list of bookings booking.v1.booking.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `booking.v1.booking.list` returns a filtered list of bookings. Each call returns one page with up to 50 bookings.

## Method Parameters

#|
|| **filter**
[`object`](../../data-types.md) | Object for filtering the list of bookings, description of available fields [below](#filter) ||
|| **order**
[`object`](../../data-types.md) | Object for sorting the list of bookings. The sorting direction can take the following values:
- `asc` — ascending
- `desc` — descending

The default value is `{id: 'ASC'}`. Description of available fields [below](#order) ||
|| **start**
[`integer`](../../data-types.md) | Offset for pagination.

The page size is 50 records. Pass `0` for the first page, `50` for the second, `100` for the third, and so on.

The default value is `0` ||
|#

### Filter Parameters {#filter}

#|
|| **Name**
`type` | **Description** ||
|| **resourceId**
[`array`](../../data-types.md) | Array of resource identifiers.

The method returns bookings associated with the specified resources ||
|| **within**
[`object`](../../data-types.md) | Object for filtering by booking time in the format `{"dateFrom": "0", "dateTo": "1739262600"}`, where
- `dateFrom` — required start of the period, an `integer` in Unix timestamp format
- `dateTo` — required end of the period, an `integer` in Unix timestamp format
  
Both fields are required ||
|| **createdWithin**
[`object`](../../data-types.md) | Object for filtering by booking creation date with the following required fields:

- `from` — start of the period, type `date`
- `to` — end of the period, type `date` ||
|| **client**
[`object`](../../data-types.md) | Object for filtering by client.

Contains the required `entities` array. Each array item contains the following required fields:

- `code` — client type code, `string`
- `module` — module identifier, `string`
- `id` — client identifier, `string`

Available types and module for clients are returned by the method [booking.v1.clienttype.list](../booking-v1-clienttype-list.md). 

All listed fields are required ||
|#

### Order Parameters {#order}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`string`](../../data-types.md) | Sort by identifier ||
|| **dateFrom**
[`string`](../../data-types.md) | Sort by start date ||
|| **dateTo**
[`string`](../../data-types.md) | Sort by end date ||
|#

## Code Examples

{% include [Examples Note](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":{"within":{"dateFrom":0,"dateTo":1739262600},"client":{"entities":[{"code":"CONTACT","module":"crm","id":"1"},{"code":"COMPANY","module":"crm","id":"1"}]}},"order":{"id":"ASC","dateFrom":"DESC","dateTo":"ASC"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.booking.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":{"within":{"dateFrom":0,"dateTo":1739262600},"client":{"entities":[{"code":"CONTACT","module":"crm","id":"1"},{"code":"COMPANY","module":"crm","id":"1"}]}},"order":{"id":"ASC","dateFrom":"DESC","dateTo":"ASC"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.booking.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type BookingListResult = {
      booking: {
        datePeriod: {
          from: { timestamp: number; timezone: string }
          to: { timestamp: number; timezone: string }
        }
        description: string | null
        id: number
        name: string
        resourceIds: number[]
      }[]
    }

    try {
      // booking.v1.booking.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<BookingListResult>({
        method: 'booking.v1.booking.list',
        params: {
          filter: {
            within: {
              dateFrom: 0,
              dateTo: 1739262600,
            },
            client: {
              entities: [
                {
                  code: 'CONTACT',
                  module: 'crm',
                  id: '1',
                },
                {
                  code: 'COMPANY',
                  module: 'crm',
                  id: '1',
                },
              ],
            },
          },
          order: {
            id: 'ASC',
            dateFrom: 'DESC',
            dateTo: 'ASC',
          },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.booking.length, result.booking)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function fetchBookingList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // booking.v1.booking.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.booking.list',
            params: {
              filter: {
                within: {
                  dateFrom: 0,
                  dateTo: 1739262600,
                },
                client: {
                  entities: [
                    {
                      code: 'CONTACT',
                      module: 'crm',
                      id: '1',
                    },
                    {
                      code: 'COMPANY',
                      module: 'crm',
                      id: '1',
                    },
                  ],
                },
              },
              order: {
                id: 'ASC',
                dateFrom: 'DESC',
                dateTo: 'ASC',
              },
              start: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.booking.length, result.booking)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchBookingList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException
    try:
        bitrix_response = client.booking.v1.booking.list(filter={
            "resourceId": [1],
            "within": {
                "dateFrom": 0,
                "dateTo": 1739262600,
            },
            "client": {
                "entities": [
                    {
                        "code": "CONTACT",
                        "module": "crm",
                        "id": "1",
                    },
                    {
                        "code": "COMPANY",
                        "module": "crm",
                        "id": "1",
                    },
                ],
            },
        }, order={
            "id": "desc",
            "dateFrom": "DESC",
            "dateTo": "ASC",
        }).response
        result = bitrix_response.result
        print(result)
    except BitrixAPIError as error:
        print(
            "Bitrix API error",
            f"error: {error.error}",
            f"error_description: {error.error_description}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK error: {error.message}")
    except Exception as error:
        print(f"Unexpected error: {error}")
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'booking.v1.booking.list',
                [
                    'filter' => [
                        'within' => [
                            'dateFrom' => 0,
                            'dateTo'   => 1739262600,
                        ],
                        'client' => [
                            'entities' => [
                                [
                                    'code'   => 'CONTACT',
                                    'module' => 'crm',
                                    'id'     => '1',
                                ],
                                [
                                    'code'   => 'COMPANY',
                                    'module' => 'crm',
                                    'id'     => '1',
                                ],
                            ],
                        ],
                    ],
                    'order' => [
                        'id'       => 'ASC',
                        'dateFrom' => 'DESC',
                        'dateTo'   => 'ASC',
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
        // Your required data processing logic
        processData($result);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching booking list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "booking.v1.booking.list",
        {
            filter: {
                within: {
                    dateFrom: 0,
                    dateTo: 1739262600,
                },
                client: {
                    entities: [
                        {
                            "code": "CONTACT",
                            "module": "crm",
                            "id": "1"
                        },
                        {
                            "code": "COMPANY",
                            "module": "crm",
                            "id": "1"
                        }
                    ]
                }
            },
            order: {
                id: "ASC",
                dateFrom: "DESC",
                dateTo: "ASC",
            }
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

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'booking.v1.booking.list',
        [
            'filter' => [
                'within' => [
                    'dateFrom' => 0,
                    'dateTo' => 1739262600,
                ],
                'client' => [
                    'entities' => [
                        [
                            'code' => 'CONTACT',
                            'module' => 'crm',
                            'id' => '1'
                        },
                        [
                            'code' => 'COMPANY',
                            'module' => 'crm',
                            'id' => '1'
                        ]
                    ]
                ]
            ],
            'order' => [
                'id' => 'ASC',
                'dateFrom' => 'DESC',
                'dateTo' => 'ASC',
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "booking.v1.booking.list", b24.Params{
	"filter": b24.Params{
    		"within": b24.Params{
    			"dateFrom": 0,
    			"dateTo":   1739262600,
    		},
    		"client": b24.Params{
    			"entities": []b24.Params{
    				{
    					"code":   "CONTACT",
    					"module": "crm",
    					"id":     "1",
    				},
    				{
    					"code":   "COMPANY",
    					"module": "crm",
    					"id":     "1",
    				},
    			},
    		},
    	},
	"order": b24.Params{
    		"id":       "ASC",
    		"dateFrom": "DESC",
    		"dateTo":   "ASC",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.v1.booking.list: %w", err)
    }

    // The method wraps the response in an object with the "booking" key.
    raw, ok := b24.Unwrap(res.Result, "booking")
    if !ok {
    	return fmt.Errorf("no booking key in the response")
    }

    var items []struct {
    	ID   b24.ID `json:"id"`
    	Name string `json:"name"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID)
    }
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "booking": [
            {
                "datePeriod": {
                    "from": {
                        "timestamp": 1723446900,
                        "timezone": "Europe/Berlin"
                    },
                    "to": {
                        "timestamp": 1723447800,
                        "timezone": "Europe/Berlin"
                    }
                },
                "description": null,
                "id": 15,
                "name": "booking 15",
                "resourceIds": [
                    1,
                    2
                ]
            }
        ]
    },
    "time": {
        "start": 1724068028.331234,
        "finish": 1724068028.726591,
        "duration": 0.3953571319580078,
        "processing": 0.13033390045166016,
        "date_start": "2025-01-21T13:47:08+02:00",
        "date_finish": "2025-01-21T13:47:08+02:00",
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response. 

Contains an array of objects with information about bookings. The structure is described [below](#booking)  ||
|| **time**
[`time`](../../data-types.md#time) | Information about the time taken to execute the request ||
|#

#### Booking {#booking}

#|
|| **datePeriod**
[`object`](../../data-types.md) | Booking time period. The structure is described [below](#date-period) ||
|| **description**
[`string`](../../data-types.md) | Description of the booking. Can be `null` ||
|| **id**
[`integer`](../../data-types.md) | Identifier of the booking ||
|| **name**
[`string`](../../data-types.md) | Name of the booking ||
|| **resourceIds**
[`array`](../../data-types.md) | Array of resource identifiers associated with the booking. Resource descriptions can be obtained using the method [booking.v1.resource.get](../resource/booking-v1-resource-get.md) ||
|#

#### datePeriod Fields {#date-period}

#|
|| **Name**
`type` | **Description** ||
|| **from.timestamp**
[`integer`](../../data-types.md) | Booking start date and time as a Unix timestamp ||
|| **from.timezone**
[`string`](../../data-types.md) | Start time zone as an IANA identifier ||
|| **to.timestamp**
[`integer`](../../data-types.md) | Booking end date and time as a Unix timestamp ||
|| **to.timezone**
[`string`](../../data-types.md) | End time zone as an IANA identifier ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": 422,
    "error_description": "Invalid date period"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `1018` | `Empty resource collection` | Empty array of resources or such resources do not exist ||
|| `0` | `Required fields:` | Required parameter not provided within `filter` ||
|| `100` | `Could not find value for parameter ` | Required parameter not provided ||
|| `422` | `Invalid date period` | Incorrect time period ||
|#

{% include [system errors](./../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./booking-v1-booking-createfromwaitlist.md)
- [{#T}](./booking-v1-booking-delete.md)
- [{#T}](./booking-v1-booking-add.md)
- [{#T}](./booking-v1-booking-update.md)
- [{#T}](./booking-v1-booking-get.md)
