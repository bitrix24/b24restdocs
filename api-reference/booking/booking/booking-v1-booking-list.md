# Get the list of bookings booking.v1.booking.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `booking.v1.booking.list` returns a list of bookings with filtering and sorting.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **filter**
[`object`](../../data-types.md) | Booking filter. Supports the `resourceId`, `groupId`, `within`, `createdWithin`, and `client` keys [(detailed description)](#filter).

Conditions from different keys are combined with AND logic. The method skips unknown keys without an error ||
|| **order**
[`object`](../../data-types.md) | Sorting in the `{"field": "direction"}` format. Supports the `id`, `dateFrom`, and `dateTo` fields [(detailed description)](#order).

The direction is `ASC` for ascending or `DESC` for descending; it is case-insensitive. The method skips unknown fields without an error.

If `order` is not passed, the order of bookings is not guaranteed ||
|| **start**
[`integer`](../../data-types.md) | Offset for pagination. The method returns up to 50 bookings per call; request the next page with `start` = 50, 100, and so on. Default is `0` ||
|#

### Filter Parameter {#filter}

#|
|| **Name**
`type` | **Description** ||
|| **resourceId**
[`array`](../../data-types.md) | Array of resource identifiers. The method returns bookings that involve at least one of the specified resources.

The method skips an empty array or a non-array value without an error.

Resource identifiers are returned by the [booking.v1.resource.list](../resource/booking-v1-resource-list.md) method ||
|| **groupId**
[`integer`](../../data-types.md) | Group session identifier. The method returns the bookings of this session.

The identifier is returned in the `groupId` field of the [booking.v1.booking.get](./booking-v1-booking-get.md) and [booking.v1.booking.list](./booking-v1-booking-list.md) methods ||
|| **within**
[`object`](../../data-types.md) | Booking time period [(detailed description)](#within) ||
|| **createdWithin**
[`object`](../../data-types.md) | Booking creation period [(detailed description)](#createdWithin) ||
|| **client**
[`object`](../../data-types.md) | Booking client [(detailed description)](#client) ||
|#

### Within Parameter {#within}

#|
|| **Name**
`type` | **Description** ||
|| **dateFrom***
[`integer`](../../data-types.md) | Start of the period in Unix timestamp format ||
|| **dateTo***
[`integer`](../../data-types.md) | End of the period in Unix timestamp format ||
|#

The method returns bookings whose time overlaps the period, including bookings that started before `dateFrom` or end after `dateTo`.

### CreatedWithin Parameter {#createdWithin}

#|
|| **Name**
`type` | **Description** ||
|| **from***
[`date`](../../data-types.md) | Start of the period, inclusive ||
|| **to***
[`date`](../../data-types.md) | End of the period, exclusive ||
|#

{% note warning "" %}

The `createdWithin` filter currently does not work: for any `from` and `to` values, the method returns error `422` `Invalid date`. Select bookings by booking time using `within`.

{% endnote %}

### Client Parameter {#client}

#|
|| **Name**
`type` | **Description** ||
|| **entities***
[`array`](../../data-types.md) | Array with the client description [(detailed description)](#entities) ||
|#

#### Entities Element {#entities}

#|
|| **Name**
`type` | **Description** ||
|| **code***
[`string`](../../data-types.md) | Client type code in uppercase: `CONTACT` or `COMPANY`.

Available client types are returned by the [booking.v1.clienttype.list](../booking-v1-clienttype-list.md) method ||
|| **module***
[`string`](../../data-types.md) | Client type module: `crm` ||
|| **id***
[`integer`](../../data-types.md) | Client identifier. The method accepts a number or a string containing a number.

To find bookings of several clients of the same type, pass an array of identifiers, for example, `[1, 2]` ||
|#

{% note warning "" %}

The method returns a booking if at least one of its clients is in `entities`. You can pass a contact and a company in one request: the method returns bookings that have the contact or the company.

If the array contains several elements of the same type, the method uses only the first of them. To find bookings of several contacts, pass their identifiers as an array in `id`.

If `code` or `module` does not match the client type, for example, if `code` is passed in lowercase, the method skips the `client` filter without an error.

{% endnote %}

### Order Parameter {#order}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`string`](../../data-types.md) | Sort by booking identifier: `ASC` or `DESC` ||
|| **dateFrom**
[`string`](../../data-types.md) | Sort by booking start time: `ASC` or `DESC` ||
|| **dateTo**
[`string`](../../data-types.md) | Sort by booking end time: `ASC` or `DESC` ||
|#

## Code Examples

{% include [Examples Note](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":{"resourceId":[1],"within":{"dateFrom":1767225600,"dateTo":1769904000},"client":{"entities":[{"code":"CONTACT","module":"crm","id":1}]}},"order":{"dateFrom":"ASC"},"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.booking.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":{"resourceId":[1],"within":{"dateFrom":1767225600,"dateTo":1769904000},"client":{"entities":[{"code":"CONTACT","module":"crm","id":1}]}},"order":{"dateFrom":"ASC"},"start":0,"auth":"**put_access_token_here**"}' \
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
        groupId: number | null
        id: number
        name: string | null
        resourceIds: number[]
        visitStatus: 'unknown' | 'visited' | 'notVisited'
        isConfirmed: 'Y' | 'N'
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
            resourceId: [1],
            within: {
              dateFrom: 1767225600,
              dateTo: 1769904000,
            },
            client: {
              entities: [
                {
                  code: 'CONTACT',
                  module: 'crm',
                  id: 1,
                },
              ],
            },
          },
          order: {
            dateFrom: 'ASC',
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
                resourceId: [1],
                within: {
                  dateFrom: 1767225600,
                  dateTo: 1769904000,
                },
                client: {
                  entities: [
                    {
                      code: 'CONTACT',
                      module: 'crm',
                      id: 1,
                    },
                  ],
                },
              },
              order: {
                dateFrom: 'ASC',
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
        bitrix_response = client.booking.v1.booking.list(
            filter={
                "resourceId": [1],
                "within": {
                    "dateFrom": 1767225600,
                    "dateTo": 1769904000,
                },
                "client": {
                    "entities": [
                        {
                            "code": "CONTACT",
                            "module": "crm",
                            "id": 1,
                        },
                    ],
                },
            },
            order={
                "dateFrom": "ASC",
            },
            start=0,
        ).response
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
                        'resourceId' => [1],
                        'within'     => [
                            'dateFrom' => 1767225600,
                            'dateTo'   => 1769904000,
                        ],
                        'client'     => [
                            'entities' => [
                                [
                                    'code'   => 'CONTACT',
                                    'module' => 'crm',
                                    'id'     => 1,
                                ],
                            ],
                        ],
                    ],
                    'order'  => [
                        'dateFrom' => 'ASC',
                    ],
                    'start'  => 0,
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
                resourceId: [1],
                within: {
                    dateFrom: 1767225600,
                    dateTo: 1769904000
                },
                client: {
                    entities: [
                        {
                            code: "CONTACT",
                            module: "crm",
                            id: 1
                        }
                    ]
                }
            },
            order: {
                dateFrom: "ASC"
            },
            start: 0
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
                'resourceId' => [1],
                'within' => [
                    'dateFrom' => 1767225600,
                    'dateTo' => 1769904000
                ],
                'client' => [
                    'entities' => [
                        [
                            'code' => 'CONTACT',
                            'module' => 'crm',
                            'id' => 1
                        ]
                    ]
                ]
            ],
            'order' => [
                'dateFrom' => 'ASC'
            ],
            'start' => 0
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
    		"resourceId": []int{1},
    		"within": b24.Params{
    			"dateFrom": 1767225600,
    			"dateTo":   1769904000,
    		},
    		"client": b24.Params{
    			"entities": []b24.Params{
    				{
    					"code":   "CONTACT",
    					"module": "crm",
    					"id":     1,
    				},
    			},
    		},
    	},
    	"order": b24.Params{
    		"dateFrom": "ASC",
    	},
    	"start": 0,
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

- Rust

    ```rust
    // REST v1
    let params = json!({
        "filter": {
            "resourceId": [1],
            "within": {"dateFrom": 1767225600, "dateTo": 1769904000},
            "client": {
                "entities": [{"code": "CONTACT", "module": "crm", "id": 1}]
            }
        },
        "order": {"dateFrom": "ASC"},
        "start": 0
    });
    let page = client.call("booking.v1.booking.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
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
                "groupId": null,
                "id": 15,
                "isConfirmed": "Y",
                "name": "booking 15",
                "resourceIds": [
                    1,
                    2
                ],
                "visitStatus": "unknown"
            }
        ]
    },
    "total": 0,
    "time": {
        "start": 1724068028.331234,
        "finish": 1724068028.726591,
        "duration": 0.3953571319580078,
        "processing": 0.13033390045166016,
        "date_start": "2025-01-21T13:47:08+02:00",
        "date_finish": "2025-01-21T13:47:08+02:00",
        "operating_reset_at": 1724068628,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response [(detailed description)](#result) ||
|| **total**
[`integer`](../../data-types.md) | Internal field, always `0`. To find out whether there is a next page, check the number of bookings: if there are 50, request the next page with `start` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the time taken to execute the request ||
|#

#### result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **booking**
[`array`](../../data-types.md) | Array of bookings on the page [(detailed description)](#booking). If there are no bookings, the array is empty ||
|#

#### booking Element {#booking}

#|
|| **Name**
`type` | **Description** ||
|| **datePeriod**
[`object`](../../data-types.md) | Booking time period [(detailed description)](#date-period) ||
|| **description**
[`string`](../../data-types.md) | Description of the booking. If the description is not set, `null` is returned ||
|| **groupId**
[`integer`](../../data-types.md) | Identifier of the group session the booking belongs to. `null` means the booking does not belong to a group session ||
|| **id**
[`integer`](../../data-types.md) | Identifier of the booking ||
|| **isConfirmed**
[`string`](../../data-types.md) | Whether the booking is confirmed. Possible values:
- `Y` — confirmed
- `N` — not confirmed ||
|| **name**
[`string`](../../data-types.md) | Name of the booking. If the name is not set, `null` is returned ||
|| **resourceIds**
[`array`](../../data-types.md) | Array of resource identifiers associated with the booking. The resource description is returned by the [booking.v1.resource.get](../resource/booking-v1-resource-get.md) method ||
|| **visitStatus**
[`string`](../../data-types.md) | Visit status. Possible values:
- `unknown` — it is unknown whether the client came
- `visited` — the client came
- `notVisited` — the client did not come ||
|#

#### datePeriod Object {#date-period}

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
    "error": "0",
    "error_description": "Required fields: dateTo"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `0` | Required fields: dateTo | `dateFrom` or `dateTo` is not passed in `within`, `from` or `to` in `createdWithin`, `entities` in `client`, or `code`, `module`, or `id` in an `entities` element. The message lists the missing fields ||
|| `400` | `0` | Required fields: within | `within`, `createdWithin`, or `client` is not an object. The message contains the key name ||
|| `400` | `422` | Invalid date | Dates are passed in `createdWithin`. Currently, this error is returned for any values ||
|| `400` | `100` | Invalid order "XYZ" | A sort direction other than `ASC` and `DESC` is passed in `order`. The message contains the passed value in uppercase ||
|| `400` | `100` | Invalid value {abc} to match with parameter {filter}. Should be value of type array. | `filter` or `order` is not an object ||
|| `400` | `0` | Booking tool is disabled. Please contact your administrator. | The Booking tool has been disabled by an administrator ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./booking-v1-booking-add.md)
- [{#T}](./booking-v1-booking-update.md)
- [{#T}](./booking-v1-booking-get.md)
- [{#T}](./booking-v1-booking-delete.md)
- [{#T}](./booking-v1-booking-createfromwaitlist.md)
- [{#T}](./client/booking-v1-booking-client-list.md)
- [{#T}](./external-data/booking-v1-booking-externaldata-list.md)
- [{#T}](../booking-v1-clienttype-list.md)
