# Add to waitlist booking.v1.waitlist.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`booking`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `booking.v1.waitlist.add` adds an entry to the waitlist.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Fields of the new entry [(detailed description)](#fields). You can pass an empty object `{}` ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **note**
[`string`](../../data-types.md) | Note for the entry, for example, the client's preferred time. If the note is not passed or an empty string is passed, the note is not set, and the read methods return `null` ||
|#

The method does not accept other fields in `fields` and skips them without an error. Link clients after creating the entry using the [booking.v1.waitlist.client.set](./client/booking-v1-waitlist-client-set.md) method, and a deal using the [booking.v1.waitlist.externalData.set](./external-data/booking-v1-waitlist-externaldata-set.md) method.

## Code Examples

{% include [Footnote on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"note":"The client asks to be booked for Saturday if a slot opens up"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/booking.v1.waitlist.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"note":"The client asks to be booked for Saturday if a slot opens up"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/booking.v1.waitlist.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type WaitlistAddResult = number

    try {
      const response = await $b24.actions.v2.call.make<WaitlistAddResult>({
        method: 'booking.v1.waitlist.add',
        params: {
          fields: {
            note: 'The client asks to be booked for Saturday if a slot opens up',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Added to waitlist, id:', result)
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
      async function addToWaitlist() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'booking.v1.waitlist.add',
            params: {
              fields: {
                note: 'The client asks to be booked for Saturday if a slot opens up',
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Added to waitlist, id:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addToWaitlist)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.booking.v1.waitlist.add(
            fields={
                "note": "The client asks to be booked for Saturday if a slot opens up",
            },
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
                'booking.v1.waitlist.add',
                [
                    'fields' => [
                        'note' => 'The client asks to be booked for Saturday if a slot opens up',
                    ],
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
        "booking.v1.waitlist.add",
        {
            fields: {
                note: "The client asks to be booked for Saturday if a slot opens up",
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
        'booking.v1.waitlist.add',
        [
            'fields' => [
                'note' => 'The client asks to be booked for Saturday if a slot opens up'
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
    res, err := client.Core().Call(ctx, "booking.v1.waitlist.add", b24.Params{
    	"fields": b24.Params{
    		"note": "The client asks to be booked for Saturday if a slot opens up",
    	},
    })
    if err != nil {
    	return fmt.Errorf("booking.v1.waitlist.add: %w", err)
    }

    var id b24.ID
    if err := json.Unmarshal(res.Result, &id); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(id)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "note": "The client asks to be booked for Saturday if a slot opens up"
        }
    });
    let result: Value = client.call_json("booking.v1.waitlist.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": 584,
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
[`integer`](../../data-types.md) | Identifier of the created entry. Pass it in `id` of the [booking.v1.waitlist.get](./booking-v1-waitlist-get.md), [booking.v1.waitlist.update](./booking-v1-waitlist-update.md), and [booking.v1.waitlist.delete](./booking-v1-waitlist-delete.md) methods and in `waitListId` of the client and link methods ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "100",
    "error_description": "Could not find value for parameter {fields}"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Could not find value for parameter {fields} | The `fields` parameter is not provided ||
|| `400` | `100` | Invalid value {abc} to match with parameter {fields}. Should be value of type array. | The `fields` parameter is not an object ||
|| `400` | `0` | Feature is not available | The waitlist is not available on the current plan ||
|| `400` | `0` | Booking tool is disabled. Please contact your administrator. | The Booking tool has been disabled by an administrator ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./booking-v1-waitlist-update.md)
- [{#T}](./booking-v1-waitlist-get.md)
- [{#T}](./booking-v1-waitlist-list.md)
- [{#T}](./booking-v1-waitlist-delete.md)
- [{#T}](./booking-v1-waitlist-createfrombooking.md)
- [{#T}](./client/booking-v1-waitlist-client-set.md)
- [{#T}](./external-data/booking-v1-waitlist-externaldata-set.md)
