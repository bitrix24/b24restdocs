# Get Resource Schedule Exceptions v 3.0 booking.resource.dateslots.list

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

The `booking.resource.dateslots.list` method returns the exceptions in a resource schedule for a period: dates when the resource works outside its weekly schedule or does not work.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **resourceId***
[`integer`](../../../data-types.md) | Resource identifier.

You can retrieve resource identifiers with the [booking.resource.list](../booking-resource-list-rest-v3.md) method ||
|| **dateFrom***
[`string`](../../../data-types.md) | Start of the period in the `Y-m-d` format, for example, `2027-01-01` ||
|| **dateTo***
[`string`](../../../data-types.md) | End of the period in the `Y-m-d` format. The period includes both dates and is no longer than 62 calendar days ||
|| **select**
[`array`](../../../data-types.md) | List of fields to return, for example, `["date"]`. [Exception fields](#dateslots).

By default, the method returns all fields ||
|#

The method returns only dates with exceptions. Dates on which the weekly schedule applies are not included in the response.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/booking.resource.dateslots.list`

{% endnote %}

The examples retrieve the exceptions of resource `99` for January 2027.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"resourceId":99,"dateFrom":"2027-01-01","dateTo":"2027-01-31"}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.resource.dateslots.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"resourceId":99,"dateFrom":"2027-01-01","dateTo":"2027-01-31","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.resource.dateslots.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type Result = {
      items: Array<{
        date: string
        slots: Array<{
          from: number
          to: number
        }>
      }>
    }

    try {
      const response = await $b24.actions.v3.call.make<Result>({
        method: 'booking.resource.dateslots.list',
        params: {
          resourceId: 99,
          dateFrom: '2027-01-01',
          dateTo: '2027-01-31',
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const { items } = response.getData()!.result
        console.info(items)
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
      async function callResourceDateslotsList() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.resource.dateslots.list',
            params: {
              resourceId: 99,
              dateFrom: '2027-01-01',
              dateTo: '2027-01-31',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const { items } = response.getData().result
          console.info(items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', callResourceDateslotsList)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.resource.dateslots.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "resourceId": 99,
                "dateFrom": "2027-01-01",
                "dateTo": "2027-01-31",
            },
            prefer_version=3,
        )
        print(response["result"]["items"])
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
                'booking.resource.dateslots.list',
                [
                    'resourceId' => 99,
                    'dateFrom' => '2027-01-01',
                    'dateTo' => '2027-01-31',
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
        'booking.resource.dateslots.list',
        {
            resourceId: 99,
            dateFrom: '2027-01-01',
            dateTo: '2027-01-31',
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
        'booking.resource.dateslots.list',
        [
            'resourceId' => 99,
            'dateFrom' => '2027-01-01',
            'dateTo' => '2027-01-31',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "booking.resource.dateslots.list", b24.Params{
    	"resourceId": 99,
    	"dateFrom":   "2027-01-01",
    	"dateTo":     "2027-01-31",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.resource.dateslots.list: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("the response has no items key")
    }

    var items []struct {
    	Date  string     `json:"date"`
    	Slots []struct {
    		From int `json:"from"`
    		To   int `json:"to"`
    	} `json:"slots"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Printf("%+v\n", it)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "resourceId": 99,
        "dateFrom": "2027-01-01",
        "dateTo": "2027-01-31"
    });
    let result: Value = client.call_json("booking.resource.dateslots.list", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "items": [
            {
                "date": "2027-01-11",
                "slots": [
                    {
                        "from": 600,
                        "to": 720
                    }
                ]
            },
            {
                "date": "2027-01-12",
                "slots": []
            }
        ]
    },
    "time": {
        "start": 1797328465.327561,
        "finish": 1797328465.361004,
        "duration": 0.03344321250915527,
        "processing": 0.018146038055419922,
        "date_start": "2026-12-15T12:54:25+01:00",
        "date_finish": "2026-12-15T12:54:25+01:00",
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
|| **result.items**
[`array`](../../../data-types.md) | Exceptions by date. [Exception fields](#dateslots) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### Exception Fields {#dateslots}

#|
|| **Name**
`type` | **Description** ||
|| **date**
[`string`](../../../data-types.md) | Date in the `Y-m-d` format ||
|| **slots**
[`array`](../../../data-types.md) | Working intervals on the date: `from` and `to` in minutes from the start of the day. An empty array means a day off ||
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
                "message": "The period exceeds 62 calendar days.",
                "field": "dateTo"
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
|| `dateTo` | The period exceeds 62 calendar days. | Shorten the period to 62 days ||
|| `dateFrom` | An ordered calendar period in Y-m-d format is required. | Pass the dates in the `Y-m-d` format, with `dateFrom` no later than `dateTo` ||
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
|| `-` | Method `booking.resource.dateslots.List` was not found | Write the method name in lowercase: `booking.resource.dateslots.list` ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./booking-resource-dateslots-set-rest-v3.md)
- [{#T}](./booking-resource-dateslots-unset-rest-v3.md)
- [{#T}](./booking-resource-slots-list-rest-v3.md)
- [{#T}](./index.md)
