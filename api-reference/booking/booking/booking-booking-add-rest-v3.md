# Add a Booking v 3.0 booking.booking.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The `booking.booking.add` method creates an online booking: it books a client for a resource at the selected time. In one call, you can also link clients and a CRM deal. You can find available time with the [booking.availability.slots](../booking-availability-slots-rest-v3.md) method.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Booking field values. [Parameter description](#fields) ||
|| **clients**
[`array`](../../data-types.md) | Booking clients — CRM contacts and companies. [Parameter description](#clients).

If the parameter is not passed or is empty, the booking is created without clients ||
|| **externalData**
[`array`](../../data-types.md) | Related objects, for example, a CRM deal. [Parameter description](#external-data) ||
|| **allowOverbooking**
[`boolean`](../../data-types.md) | Whether to allow an overlap with other bookings.

Possible values:

- `true` — the `isOverbookingAllowed` resource setting and the plan settings apply
- `false` — any overlap is prohibited, and the method returns the [BOOKING_1026](#overlap) error

Default: `true` ||
|| **select**
[`array`](../../data-types.md) | List of fields to return in the response. [Booking fields](./booking-booking-get-rest-v3.md#item).

By default, the method returns all fields ||
|#

### The fields Parameter {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **resourceIds***
[`array`](../../data-types.md) | Identifiers of the resources to book. The first one in the list is the main resource. You can retrieve resource identifiers with the [booking.resource.list](../resource/booking-resource-list-rest-v3.md) method ||
|| **datePeriod***
[`object`](../../data-types.md) | Booking time. [Object description](#date-period) ||
|| **name**
[`string`](../../data-types.md) | Booking name ||
|| **description**
[`string`](../../data-types.md) | Booking description ||
|| **visitStatus**
[`string`](../../data-types.md) | Client visit status.

Possible values:

- `unknown` — the visit status is not specified
- `visited` — the client showed up
- `notVisited` — the client did not show up

Default: `unknown` ||
|| **skuIds**
[`array`](../../data-types.md) | Catalog service identifiers — up to 1000 positive numbers. You can retrieve the list of services with the [catalog.product.service.list](../../catalog/product/service/catalog-product-service-list.md) method. To pass the field, you need permission to read the catalog ||
|#

You cannot pass the `isConfirmed` field on creation: the method returns the "Unsupported field." error. You can confirm a booking with the [booking.booking.update](./booking-booking-update-rest-v3.md) method.

### The datePeriod Object {#date-period}

Pass all four fields in `datePeriod`.

#|
|| **Name**
`type` | **Description** ||
|| **from***
[`datetime`](../../data-types.md) | Start of the booking in the ISO 8601 format with seconds and an offset, for example, `2027-01-13T10:00:00+01:00` ||
|| **to***
[`datetime`](../../data-types.md) | End of the booking in the same format. Later than `from` ||
|| **timeZoneFrom***
[`string`](../../data-types.md) | Time zone of the start in the IANA format, for example, `Europe/Berlin`. The offset in `from` must match it ||
|| **timeZoneTo***
[`string`](../../data-types.md) | Time zone of the end in the IANA format. The offset in `to` must match it ||
|#

### The clients Parameter {#clients}

An array of objects. The same client must not be repeated.

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | CRM contact or company identifier. You can retrieve contact and company identifiers with the [crm.contact.list](../../crm/contacts/crm-contact-list.md) and [crm.company.list](../../crm/companies/crm-company-list.md) methods ||
|| **type***
[`object`](../../data-types.md) | Client type — an object with the `module` and `code` fields: `{"module": "crm", "code": "CONTACT"}` or `{"module": "crm", "code": "COMPANY"}`. The types are returned by the [booking.clienttype.list](../booking-clienttype-list-rest-v3.md) method ||
|#

### The externalData Parameter {#external-data}

An array of objects. Online Booking links the booking to the `calendar` / `EVENT` calendar event on its own, and you cannot pass such a link.

#|
|| **Name**
`type` | **Description** ||
|| **moduleId***
[`string`](../../data-types.md) | Module of the related object, for example, `crm` ||
|| **entityTypeId***
[`string`](../../data-types.md) | Type of the related object, for example, `DEAL` ||
|| **value***
[`string`](../../data-types.md) | Identifier of the related object as a string, for example, `"10207"`. You can retrieve deal identifiers with the [crm.deal.list](../../crm/deals/crm-deal-list.md) method ||
|#

If the resource has deal creation enabled in `isDealCreationEnabled` and no deal is passed in `externalData`, Bitrix24 creates a deal after the booking is created and links it to the booking. If a deal is passed but `clients` are not, the clients are taken from the deal.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/booking.booking.add`

{% endnote %}

The examples book contact `5049` for resource `99` on January 13, 2027, from 10:00 to 11:00 Berlin time. Overlapping with other bookings is prohibited.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"resourceIds":[99],"name":"W-test v3 Consultation","description":"Initial appointment","datePeriod":{"from":"2027-01-13T10:00:00+01:00","to":"2027-01-13T11:00:00+01:00","timeZoneFrom":"Europe/Berlin","timeZoneTo":"Europe/Berlin"}},"clients":[{"id":5049,"type":{"module":"crm","code":"CONTACT"}}],"allowOverbooking":false}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.booking.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"resourceIds":[99],"name":"W-test v3 Consultation","description":"Initial appointment","datePeriod":{"from":"2027-01-13T10:00:00+01:00","to":"2027-01-13T11:00:00+01:00","timeZoneFrom":"Europe/Berlin","timeZoneTo":"Europe/Berlin"}},"clients":[{"id":5049,"type":{"module":"crm","code":"CONTACT"}}],"allowOverbooking":false,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.booking.add
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      item: {
        id: number
        resourceIds: number[]
        name: string
        isConfirmed: boolean
        source: string
        dateFrom: string
        dateTo: string
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.booking.add',
        params: {
          fields: {
            resourceIds: [99],
            name: 'W-test v3 Consultation',
            description: 'Initial appointment',
            datePeriod: {
              from: '2027-01-13T10:00:00+01:00',
              to: '2027-01-13T11:00:00+01:00',
              timeZoneFrom: 'Europe/Berlin',
              timeZoneTo: 'Europe/Berlin',
            },
          },
          clients: [
            {
              id: 5049,
              type: {
                module: 'crm',
                code: 'CONTACT',
              },
            },
          ],
          allowOverbooking: false,
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const { item } = response.getData()!.result
        console.info(item)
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
      async function callBookingAdd() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.booking.add',
            params: {
              fields: {
                resourceIds: [99],
                name: 'W-test v3 Consultation',
                description: 'Initial appointment',
                datePeriod: {
                  from: '2027-01-13T10:00:00+01:00',
                  to: '2027-01-13T11:00:00+01:00',
                  timeZoneFrom: 'Europe/Berlin',
                  timeZoneTo: 'Europe/Berlin',
                },
              },
              clients: [
                {
                  id: 5049,
                  type: {
                    module: 'crm',
                    code: 'CONTACT',
                  },
                },
              ],
              allowOverbooking: false,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const { item } = response.getData().result
          console.info(item)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', callBookingAdd)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.booking.add"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "fields": {
                    "resourceIds": [99],
                    "name": "W-test v3 Consultation",
                    "description": "Initial appointment",
                    "datePeriod": {
                        "from": "2027-01-13T10:00:00+01:00",
                        "to": "2027-01-13T11:00:00+01:00",
                        "timeZoneFrom": "Europe/Berlin",
                        "timeZoneTo": "Europe/Berlin",
                    },
                },
                "clients": [
                    {
                        "id": 5049,
                        "type": {
                            "module": "crm",
                            "code": "CONTACT",
                        },
                    },
                ],
                "allowOverbooking": False,
            },
            prefer_version=3,
        )
        print(response["result"]["item"])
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
                'booking.booking.add',
                [
                    'fields' => [
                        'resourceIds' => [99],
                        'name' => 'W-test v3 Consultation',
                        'description' => 'Initial appointment',
                        'datePeriod' => [
                            'from' => '2027-01-13T10:00:00+01:00',
                            'to' => '2027-01-13T11:00:00+01:00',
                            'timeZoneFrom' => 'Europe/Berlin',
                            'timeZoneTo' => 'Europe/Berlin',
                        ],
                    ],
                    'clients' => [
                        [
                            'id' => 5049,
                            'type' => [
                                'module' => 'crm',
                                'code' => 'CONTACT',
                            ],
                        ],
                    ],
                    'allowOverbooking' => false,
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
        'booking.booking.add',
        {
            fields: {
                resourceIds: [99],
                name: 'W-test v3 Consultation',
                description: 'Initial appointment',
                datePeriod: {
                    from: '2027-01-13T10:00:00+01:00',
                    to: '2027-01-13T11:00:00+01:00',
                    timeZoneFrom: 'Europe/Berlin',
                    timeZoneTo: 'Europe/Berlin',
                },
            },
            clients: [
                {
                    id: 5049,
                    type: {
                        module: 'crm',
                        code: 'CONTACT',
                    },
                },
            ],
            allowOverbooking: false,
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
        'booking.booking.add',
        [
            'fields' => [
                'resourceIds' => [99],
                'name' => 'W-test v3 Consultation',
                'description' => 'Initial appointment',
                'datePeriod' => [
                    'from' => '2027-01-13T10:00:00+01:00',
                    'to' => '2027-01-13T11:00:00+01:00',
                    'timeZoneFrom' => 'Europe/Berlin',
                    'timeZoneTo' => 'Europe/Berlin',
                ],
            ],
            'clients' => [
                [
                    'id' => 5049,
                    'type' => [
                        'module' => 'crm',
                        'code' => 'CONTACT',
                    ],
                ],
            ],
            'allowOverbooking' => false,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "booking.booking.add", b24.Params{
    	"fields":           b24.Params{
    		"resourceIds": []int{99},
    		"name":        "W-test v3 Consultation",
    		"description": "Initial appointment",
    		"datePeriod":  b24.Params{
    			"from":         "2027-01-13T10:00:00+01:00",
    			"to":           "2027-01-13T11:00:00+01:00",
    			"timeZoneFrom": "Europe/Berlin",
    			"timeZoneTo":   "Europe/Berlin",
    		},
    	},
    	"clients":          []any{
    		b24.Params{
    			"id":   5049,
    			"type": b24.Params{
    				"module": "crm",
    				"code":   "CONTACT",
    			},
    		},
    	},
    	"allowOverbooking": false,
    })
    if err != nil {
    	return fmt.Errorf("booking.booking.add: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("the response has no item key")
    }

    var item struct {
    	ID          int    `json:"id"`
    	ResourceIDs []int  `json:"resourceIds"`
    	Name        string `json:"name"`
    	IsConfirmed bool   `json:"isConfirmed"`
    	Source      string `json:"source"`
    	DateFrom    string `json:"dateFrom"`
    	DateTo      string `json:"dateTo"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Printf("%+v\n", item)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "fields": {
            "resourceIds": [99],
            "name": "W-test v3 Consultation",
            "description": "Initial appointment",
            "datePeriod": {
                "from": "2027-01-13T10:00:00+01:00",
                "to": "2027-01-13T11:00:00+01:00",
                "timeZoneFrom": "Europe/Berlin",
                "timeZoneTo": "Europe/Berlin"
            }
        },
        "clients": [
            {
                "id": 5049,
                "type": {"module": "crm", "code": "CONTACT"}
            }
        ],
        "allowOverbooking": false
    });
    let result: Value = client.call_json("booking.booking.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "id": 105,
            "resourceIds": [
                99
            ],
            "datePeriod": {
                "from": "2027-01-13T10:00:00+01:00",
                "to": "2027-01-13T11:00:00+01:00",
                "timeZoneFrom": "Europe/Berlin",
                "timeZoneTo": "Europe/Berlin"
            },
            "name": "W-test v3 Consultation",
            "description": "Initial appointment",
            "visitStatus": "unknown",
            "isConfirmed": false,
            "skuIds": [],
            "skus": [],
            "source": "rest",
            "createdBy": 1295,
            "updatedAt": "2026-12-15T12:55:04+01:00",
            "dateFrom": "2027-01-13T10:00:00+01:00",
            "dateTo": "2027-01-13T11:00:00+01:00"
        }
    },
    "time": {
        "start": 1797328504.731979,
        "finish": 1797328505.220515,
        "duration": 0.48853611946105957,
        "processing": 0.4705240726470947,
        "date_start": "2026-12-15T12:55:04+01:00",
        "date_finish": "2026-12-15T12:55:05+01:00",
        "operating_reset_at": 1797329100,
        "operating": 0.47019505500793457
    }
}
```

Clients and related objects are not included in the response. They are returned by the [booking.booking.client.list](./client/booking-booking-client-list-rest-v3.md) and [booking.booking.externaldata.list](./external-data/booking-booking-externaldata-list-rest-v3.md) methods.

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object with response data ||
|| **result.item**
[`object`](../../data-types.md) | The created booking with the fields from `select`. [Booking fields](./booking-booking-get-rest-v3.md#item) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BOOKING_1026",
        "message": "Error validating request object.",
        "validation": [
            {
                "message": "Booking overlaps with an existing booking.",
                "field": 1026
            }
        ],
        "data": {
            "intersections": [
                {
                    "id": 105,
                    "resourceIds": [
                        99
                    ],
                    "datePeriod": {
                        "from": "2027-01-13T10:00:00+01:00",
                        "to": "2027-01-13T11:00:00+01:00",
                        "timeZoneFrom": "Europe/Berlin",
                        "timeZoneTo": "Europe/Berlin"
                    }
                }
            ]
        }
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `fields` | resourceIds and datePeriod are required. | Pass the `resourceIds` and `datePeriod` fields in `fields` ||
|| `fields` | Unsupported field. | Remove from `fields` the field that cannot be passed on creation, for example, `isConfirmed` ||
|| `datePeriod.from` | An ISO 8601 moment with an offset is required. | Pass the time with an offset, for example, `2027-01-13T10:00:00+01:00` ||
|| `timeZoneFrom` | The timezone offset must match the moment. | Pass the offset that matches the time zone on this date ||
|| `timeZoneFrom` | An IANA timezone is required. | Pass all four fields in `datePeriod` ||
|| `datePeriod` | The end must be after the start. | Pass `to` later than `from` ||
|| `resourceIds` | A list of positive integer identifiers is required. | Pass a non-empty array of resource identifiers ||
|| `visitStatus` | Unknown visit status. | Pass `unknown`, `visited`, or `notVisited` ||
|| `name` | A string is required. | Pass a string. For an empty name, pass `""`, not `null` ||
|| `clients` | Client not found. | There is no contact or company with this `id`, or the user has no permission to read it. Check the client with the [crm.contact.list](../../crm/contacts/crm-contact-list.md) or [crm.company.list](../../crm/companies/crm-company-list.md) method ||
|| `clients` | Duplicate clients are not allowed. | Remove the duplicate: the same client is passed twice ||
|| `clients` | Only CRM CONTACT and COMPANY clients are supported. | Pass the `CONTACT` or `COMPANY` type of the `crm` module ||
|| `clients.type` | An object is required. | Pass the `type` object with the `module` and `code` fields for the client ||
|| `externalData` | Calendar event links are managed by Booking. | Online Booking maintains the link to the calendar event on its own. Remove `calendar` / `EVENT` from the request ||
|#

#### Overlap with Another Booking {#overlap}

Error Code: `BOOKING_1026`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `1026` | Booking overlaps with an existing booking. | Choose available time with the [booking.availability.slots](../booking-availability-slots-rest-v3.md) method, or pass `allowOverbooking: true` if the resource allows overlaps. The overlapping bookings are listed in `error.data.intersections` ||
|#

#### Resource Not Found

Error Code: `BOOKING_1018`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `1018` | Booking operation failed. | There is no resource with this identifier. Check `resourceIds` with the [booking.resource.list](../resource/booking-resource-list-rest-v3.md) method ||
|#

#### Service Not Found

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **422**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `skuIds` | A booked service does not exist. | Check the service identifiers with the [catalog.product.service.list](../../catalog/product/service/catalog-product-service-list.md) method ||
|#

#### Access Denied {#access-denied}

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP status: **403**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Access denied | There is no deal with this identifier, or the user has no permission to read it. Check the deal with the [crm.deal.list](../../crm/deals/crm-deal-list.md) method ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `booking.booking.Add` was not found | Write the method name in lowercase: `booking.booking.add` ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./booking-booking-get-rest-v3.md)
- [{#T}](./booking-booking-update-rest-v3.md)
- [{#T}](../booking-availability-slots-rest-v3.md)
- [{#T}](./client/booking-booking-client-set-rest-v3.md)
- [{#T}](./index.md)
