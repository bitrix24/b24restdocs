# Update a Waitlist Entry v 3.0 booking.waitlist.update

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

The `booking.waitlist.update` method updates the comment of a waitlist entry. The clients and related objects of the entry are kept.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Waitlist entry identifier.

You can retrieve entry identifiers with the [booking.waitlist.list](./booking-waitlist-list-rest-v3.md) method ||
|| **fields***
[`object`](../../data-types.md) | New field values. [Parameter description](#fields) ||
|| **select**
[`array`](../../data-types.md) | List of fields to return: `id`, `note`.

By default, the method returns all fields ||
|#

### The fields Parameter {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **note**
[`string`](../../data-types.md) | New comment. An empty string `""` deletes the comment, after which `note` is `null`. The method does not accept `null`.

If the field is not passed, the comment does not change ||
|#

The method does not support the `filter` parameter.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/booking.waitlist.update`

{% endnote %}

The examples change the comment of entry `597`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":597,"fields":{"note":"W-test v3 Call back in the morning"},"select":["id","note"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/booking.waitlist.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":597,"fields":{"note":"W-test v3 Call back in the morning"},"select":["id","note"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/booking.waitlist.update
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
        method: 'booking.waitlist.update',
        params: {
          id: 597,
          fields: {
            note: 'W-test v3 Call back in the morning',
          },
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
      async function callWaitlistUpdate() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'booking.waitlist.update',
            params: {
              id: 597,
              fields: {
                note: 'W-test v3 Call back in the morning',
              },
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

      document.addEventListener('DOMContentLoaded', callWaitlistUpdate)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "booking.waitlist.update"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})
    bitrix_token = client.get_token()

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 597,
                "fields": {
                    "note": "W-test v3 Call back in the morning",
                },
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
                'booking.waitlist.update',
                [
                    'id' => 597,
                    'fields' => [
                        'note' => 'W-test v3 Call back in the morning',
                    ],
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
        'booking.waitlist.update',
        {
            id: 597,
            fields: {
                note: 'W-test v3 Call back in the morning',
            },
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
        'booking.waitlist.update',
        [
            'id' => 597,
            'fields' => [
                'note' => 'W-test v3 Call back in the morning',
            ],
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
    res, err := client.Core().Call(ctx, "booking.waitlist.update", b24.Params{
    	"id":     597,
    	"fields": b24.Params{
    		"note": "W-test v3 Call back in the morning",
    	},
    	"select": []string{"id", "note"},
    })
    if err != nil {
    	return fmt.Errorf("booking.waitlist.update: %w", err)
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
    let params = json!({
        "id": 597,
        "fields": {"note": "W-test v3 Call back in the morning"},
        "select": ["id", "note"]
    });
    let result: Value = client.call_json("booking.waitlist.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "id": 597,
            "note": "W-test v3 Call back in the morning"
        }
    },
    "time": {
        "start": 1797328599.59367,
        "finish": 1797328599.688613,
        "duration": 0.09494304656982422,
        "processing": 0.08011889457702637,
        "date_start": "2026-12-15T12:56:39+01:00",
        "date_finish": "2026-12-15T12:56:39+01:00",
        "operating_reset_at": 1797329160,
        "operating": 0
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
[`object`](../../data-types.md) | The entry after the update. [Entry fields](./booking-waitlist-get-rest-v3.md#item) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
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
                "message": "A string is required.",
                "field": "note"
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
|| `-` | At least one of the required fields must be not empty: id, filter | Pass `id` ||
|| `id` | A positive integer identifier is required. | Pass `id` as a positive integer ||
|| `filter` | Filtering is not supported for this action. | Remove `filter` from the request: the method works with a single object by `id` ||
|| `note` | A string is required. | Pass `note` as a string. To delete the comment, pass an empty string `""` ||
|#

#### Waitlist Entry Not Found {#not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Entity with ID `99999999` was not found | There is no entry with this `id`, or it was deleted. Check the identifier with the [booking.waitlist.list](./booking-waitlist-list-rest-v3.md) method ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `booking.waitlist.Update` was not found | Write the method name in lowercase: `booking.waitlist.update` ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./booking-waitlist-get-rest-v3.md)
- [{#T}](./client/booking-waitlist-client-set-rest-v3.md)
- [{#T}](./external-data/booking-waitlist-externaldata-set-rest-v3.md)
- [{#T}](./index.md)
