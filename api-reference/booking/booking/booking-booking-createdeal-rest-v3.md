# Create a Deal from a Booking v 3.0 booking.booking.createdeal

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

The `booking.booking.createdeal` method creates a CRM deal from a booking and links them. If the booking is already linked to a deal, the method returns the [BOOKING_1062](#deal-linked) error.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **bookingId***
[`integer`](../../data-types.md) | Booking identifier.

You can retrieve booking identifiers with the [booking.booking.list](./booking-booking-list-rest-v3.md) method ||
|| **categoryId**
[`integer`](../../data-types.md) | Deal pipeline identifier. `0` is the default pipeline. You can retrieve the list of pipelines with the [crm.category.list](../../crm/universal/category/crm-category-list.md) method with `entityTypeId = 2` ||
|#

You can check whether a booking is linked to a deal with the [booking.booking.externaldata.list](./external-data/booking-booking-externaldata-list-rest-v3.md) method: a linked booking has a `crm` / `DEAL` object. To create a new deal instead of the previous one, first remove the link with the [booking.booking.externaldata.unset](./external-data/booking-booking-externaldata-unset-rest-v3.md) method.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/booking.booking.createdeal`

{% endnote %}

The examples create a deal in the default pipeline from booking `105`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"bookingId":105,"categoryId":0}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.booking.createdeal
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"bookingId":105,"categoryId":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.booking.createdeal
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      id: number
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.booking.createdeal',
        params: {
          bookingId: 105,
          categoryId: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        console.info(response.getData()!.result.id)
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
      async function callBookingCreatedeal() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.booking.createdeal',
            params: {
              bookingId: 105,
              categoryId: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          console.info(response.getData().result.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', callBookingCreatedeal)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.booking.createdeal"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "bookingId": 105,
                "categoryId": 0,
            },
            prefer_version=3,
        )
        print(response["result"]["id"])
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
                'booking.booking.createdeal',
                [
                    'bookingId' => 105,
                    'categoryId' => 0,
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
        'booking.booking.createdeal',
        {
            bookingId: 105,
            categoryId: 0,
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
        'booking.booking.createdeal',
        [
            'bookingId' => 105,
            'categoryId' => 0,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "booking.booking.createdeal", b24.Params{
    	"bookingId":  105,
    	"categoryId": 0,
    })
    if err != nil {
    	return fmt.Errorf("booking.booking.createdeal: %w", err)
    }

    var out struct {
    	ID int `json:"id"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(out.ID)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"bookingId": 105, "categoryId": 0});
    let result: Value = client.call_json("booking.booking.createdeal", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "id": 10215
    },
    "time": {
        "start": 1797328569.712007,
        "finish": 1797328570.170591,
        "duration": 0.4585840702056885,
        "processing": 0.44414281845092773,
        "date_start": "2026-12-15T12:56:09+01:00",
        "date_finish": "2026-12-15T12:56:10+01:00",
        "operating_reset_at": 1797329160,
        "operating": 0.4437861442565918
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object with response data ||
|| **result.id**
[`integer`](../../data-types.md) | Identifier of the created deal ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BOOKING_1062",
        "message": "Error validating request object.",
        "validation": [
            {
                "message": "Booking operation failed.",
                "field": 1062
            }
        ]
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

#### Deal Already Linked {#deal-linked}

Error Code: `BOOKING_1062`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `1062` | Booking operation failed. | The booking is already linked to a deal. Check the link with the [booking.booking.externaldata.list](./external-data/booking-booking-externaldata-list-rest-v3.md) method ||
|#

#### Pipeline Not Found

Error Code: `BOOKING_CATEGORY_NOT_FOUND`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `CATEGORY_NOT_FOUND` | Booking operation failed. | There is no pipeline with this `categoryId`. Check the identifier with the [crm.category.list](../../crm/universal/category/crm-category-list.md) method ||
|#

#### Booking Not Found {#not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Entity with ID `99999999` was not found | There is no booking with this `id`, or it was deleted. Check the identifier with the [booking.booking.list](./booking-booking-list-rest-v3.md) method ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `booking.booking.Createdeal` was not found | Write the method name in lowercase: `booking.booking.createdeal` ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./external-data/booking-booking-externaldata-list-rest-v3.md)
- [{#T}](./booking-booking-get-rest-v3.md)
- [{#T}](./index.md)
