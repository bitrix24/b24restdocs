# Move a Booking to the Waitlist v 3.0 booking.waitlist.createfrombooking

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

The `booking.waitlist.createfrombooking` method moves a booking to the waitlist: it creates a waitlist entry and deletes the booking. The comment, clients, and related objects, for example, a deal, are carried over to the entry. The booking name, description, time, resources, and services are not kept.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **bookingId***
[`integer`](../../data-types.md) | Booking identifier.

You can retrieve booking identifiers with the [booking.booking.list](../booking/booking-booking-list-rest-v3.md) method ||
|| **select**
[`array`](../../data-types.md) | List of entry fields to return: `id`, `note`.

By default, the method returns all fields ||
|#

A repeated call with the same `bookingId` returns the ["Booking Not Found"](#not-found) error: the booking has already been moved. You can move the entry back to a booking with the [booking.booking.createfromwaitlist](../booking/booking-booking-createfromwaitlist-rest-v3.md) method.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/booking.waitlist.createfrombooking`

{% endnote %}

The examples move booking `109` to the waitlist.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"bookingId":109,"select":["id","note"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.waitlist.createfrombooking
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"bookingId":109,"select":["id","note"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.waitlist.createfrombooking
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      item: {
        id: number
        note: string
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.waitlist.createfrombooking',
        params: {
          bookingId: 109,
          select: ['id', 'note'],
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
      async function callWaitlistCreatefrombooking() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.waitlist.createfrombooking',
            params: {
              bookingId: 109,
              select: ['id', 'note'],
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

      document.addEventListener('DOMContentLoaded', callWaitlistCreatefrombooking)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.waitlist.createfrombooking"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "bookingId": 109,
                "select": ["id", "note"],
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
                'booking.waitlist.createfrombooking',
                [
                    'bookingId' => 109,
                    'select' => ['id', 'note'],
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
        'booking.waitlist.createfrombooking',
        {
            bookingId: 109,
            select: ['id', 'note'],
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
        'booking.waitlist.createfrombooking',
        [
            'bookingId' => 109,
            'select' => ['id', 'note'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "booking.waitlist.createfrombooking", b24.Params{
    	"bookingId": 109,
    	"select":    []string{"id", "note"},
    })
    if err != nil {
    	return fmt.Errorf("booking.waitlist.createfrombooking: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("the response has no item key")
    }

    var item struct {
    	ID   int    `json:"id"`
    	Note string `json:"note"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Printf("%+v\n", item)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"bookingId": 109, "select": ["id", "note"]});
    let result: Value = client.call_json("booking.waitlist.createfrombooking", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "id": 599,
            "note": "W-test v3 Call back in the morning"
        }
    },
    "time": {
        "start": 1797328610.962326,
        "finish": 1797328611.088554,
        "duration": 0.12622785568237305,
        "processing": 0.11351490020751953,
        "date_start": "2026-12-15T12:56:50+01:00",
        "date_finish": "2026-12-15T12:56:51+01:00",
        "operating_reset_at": 1797329160,
        "operating": 0.11326313018798828
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object with response data ||
|| **result.item**
[`object`](../../data-types.md) | The created waitlist entry. [Entry fields](./booking-waitlist-get-rest-v3.md#item) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Entity with ID 109 was not found."
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `bookingId` | Required field `bookingId` is missing | Pass `bookingId` ||
|#

#### Booking Not Found {#not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Entity with ID `109` was not found | There is no booking with this `bookingId`, or it has already been moved. Check the identifier with the [booking.booking.list](../booking/booking-booking-list-rest-v3.md) method ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `booking.waitlist.Createfrombooking` was not found | Write the method name in lowercase: `booking.waitlist.createfrombooking` ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](../booking/booking-booking-createfromwaitlist-rest-v3.md)
- [{#T}](./booking-waitlist-get-rest-v3.md)
- [{#T}](./client/booking-waitlist-client-list-rest-v3.md)
- [{#T}](./index.md)
