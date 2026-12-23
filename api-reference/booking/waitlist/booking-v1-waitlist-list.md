# Get a list of records from the waitlist booking.v1.waitlist.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `booking.v1.waitlist.list` returns a list of records from the waitlist.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **filter**
[`object`](../../data-types.md) | Record filter. Supports a single key, `createdWithin`, which is the record creation period [(detailed description)](#createdWithin). The method skips other keys without an error ||
|| **start**
[`integer`](../../data-types.md) | Offset for pagination. The method returns up to 50 records per call; request the next page with `start` = 50, 100, and so on. Default is `0` ||
|#

### Parameter createdWithin {#createdWithin}

#|
|| **Name**
`type` | **Description** ||
|| **from***
[`date`](../../data-types.md) | Start of the period, inclusive ||
|| **to***
[`date`](../../data-types.md) | End of the period, exclusive ||
|#

{% note warning "" %}

The `createdWithin` filter currently does not work: for any `from` and `to` values, the method returns error `422` `Invalid date`. Retrieve records without the filter.

{% endnote %}

The method does not accept the `select` and `order` parameters: the response always contains the `id` and `note` fields, and the record order cannot be set. Deleted records are not included in the list.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"start":0}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.waitlist.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.waitlist.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type WaitListResult = {
      waitList: {
        id: number
        note: string | null
      }[]
    }

    try {
      // booking.v1.waitlist.list returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<WaitListResult>({
        method: 'booking.v1.waitlist.list',
        params: {
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Waitlist entries:', result.waitList, 'Count:', result.waitList.length)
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
      async function fetchWaitList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // booking.v1.waitlist.list returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.waitlist.list',
            params: {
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
          console.info('Waitlist entries:', result.waitList, 'Count:', result.waitList.length)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchWaitList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.booking.v1.waitlist.list(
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
                'booking.v1.waitlist.list',
                [
                    'start' => 0,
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

    ```js
    BX24.callMethod(
        "booking.v1.waitlist.list",
        {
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
        'booking.v1.waitlist.list',
        [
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
    res, err := client.Core().Call(ctx, "booking.v1.waitlist.list", b24.Params{
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("booking.v1.waitlist.list: %w", err)
    }

    // The method wraps the response in an object with the "waitList" key.
    raw, ok := b24.Unwrap(res.Result, "waitList")
    if !ok {
    	return fmt.Errorf("no waitList key in the response")
    }

    var items []struct {
    	ID   b24.ID `json:"id"`
    	Note string `json:"note"`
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
    let params = json!({"start": 0});
    let page = client.call("booking.v1.waitlist.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "waitList": [
            {
                "id": 15,
                "note": "The client asks to be booked for Saturday if a slot opens up"
            },
            {
                "id": 16,
                "note": null
            }
        ]
    },
    "total": 0,
    "time": {
        "start": 1796296351.214587,
        "finish": 1796296351.392041,
        "duration": 0.17745399475097656,
        "processing": 0.06113290786743164,
        "date_start": "2026-12-03T12:12:31+01:00",
        "date_finish": "2026-12-03T12:12:31+01:00",
        "operating_reset_at": 1796296951,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response. Contains the `waitList` array, which holds the waitlist records [(detailed description)](#waitList). If there are no records, the array is empty ||
|| **total**
[`integer`](../../data-types.md) | Internal field, always `0`. To find out whether there is a next page, check the number of records: if there are 50, request the next page with `start` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

#### waitList Element {#waitList}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Identifier of the record in the waitlist ||
|| **note**
[`string`](../../data-types.md) | Note for the record. If the note is not set, `null` is returned ||
|#


## Error Handling

HTTP status: **400**

```json
{
    "error": "422",
    "error_description": "Invalid date"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `422` | Invalid date | Dates are passed in `createdWithin`. Currently, this error is returned for any values ||
|| `400` | `0` | Required fields: to | `from` or `to` is not passed in `createdWithin`; the message lists the missing fields ||
|| `400` | `0` | Required fields: createdWithin | `createdWithin` is not an object ||
|| `400` | `0` | Booking tool is disabled. Please contact your administrator. | The Booking tool has been disabled by an administrator ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./booking-v1-waitlist-add.md)
- [{#T}](./booking-v1-waitlist-update.md)
- [{#T}](./booking-v1-waitlist-get.md)
- [{#T}](./booking-v1-waitlist-delete.md)
- [{#T}](./booking-v1-waitlist-createfrombooking.md)
- [{#T}](./client/booking-v1-waitlist-client-list.md)
- [{#T}](./booking-v1-waitlist-delete.md)