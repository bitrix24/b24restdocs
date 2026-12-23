# Get the Status of the SIP Connector voximplant.sip.connector.status

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`telephony`](../../../scopes/permissions.md)
>
> Who can execute the method: user with the Manage Numbers — Edit access permission

The method `voximplant.sip.connector.status` returns the current status of the SIP connector.

## Method Parameters

No parameters.

## Code Examples

{% include [Examples Note](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/voximplant.sip.connector.status
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/voximplant.sip.connector.status
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ConnectorStatusResult = {
      FREE_MINUTES: number
      PAID: boolean
      PAID_DATE_END?: ISODate | null
    }

    try {
      const response = await $b24.actions.v2.call.make<ConnectorStatusResult>({
        method: 'voximplant.sip.connector.status',
        params: {},
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Free minutes:', result.FREE_MINUTES, '| Paid:', result.PAID)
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
      async function fetchConnectorStatus() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'voximplant.sip.connector.status',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Free minutes:', result.FREE_MINUTES, '| Paid:', result.PAID)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchConnectorStatus)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.voximplant.sip.connector.status().response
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
                'voximplant.sip.connector.status',
                []
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'voximplant.sip.connector.status',
        {},
        function(result)
        {
            if (result.error())
            {
                console.error(result.error(), result.error_description());
            }
            else
            {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'voximplant.sip.connector.status',
        []
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "voximplant.sip.connector.status", nil)
    if err != nil {
    	return fmt.Errorf("voximplant.sip.connector.status: %w", err)
    }

    var item struct {
    	FreeMinutes int  `json:"FREE_MINUTES"`
    	Paid        bool `json:"PAID"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.FreeMinutes, item.Paid)
    ```

- Rust

    ```rust
    // REST v1
    let result: Value = client.call_json("voximplant.sip.connector.status", &()).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

Example response if the connector is not paid:

```json
{
    "result": {
        "FREE_MINUTES": 60,
        "PAID": false
    },
    "time": {
        "start": 1773323233,
        "finish": 1773323233.979212,
        "duration": 0.9792120456695557,
        "processing": 0,
        "date_start": "2026-03-12T16:47:13+01:00",
        "date_finish": "2026-03-12T16:47:13+01:00",
        "operating_reset_at": 1773323833,
        "operating": 0.1122438907623291
    }
}
```

Example response if the connector is paid:

```json
{
    "result": {
        "FREE_MINUTES": 0,
        "PAID": true,
        "PAID_DATE_END": "2026-12-31T00:00:00+01:00"
    },
    "time": {
        "start": 1773323233,
        "finish": 1773323233.979212,
        "duration": 0.9792120456695557,
        "processing": 0,
        "date_start": "2026-03-12T16:47:13+01:00",
        "date_finish": "2026-03-12T16:47:13+01:00",
        "operating_reset_at": 1773323833,
        "operating": 0.1122438907623291
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Object containing the status of the SIP connector ||
|| **FREE_MINUTES**
[`integer`](../../../data-types.md) | Number of free minutes available for setting up and testing the integration ||
|| **PAID**
[`boolean`](../../../data-types.md) | Indicates whether the SIP connector is paid:

- `true` — the connector is paid
- `false` — the connector is not paid ||
|| **PAID_DATE_END**
[`string`](../../../data-types.md) | End date of the paid period in ISO 8601 format, for example, `2026-12-31T00:00:00+01:00`. This field is returned only if `PAID` = `true` ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **403**

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "Access denied!"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `403` | `ACCESS_DENIED` | Access denied! | Insufficient permissions to retrieve the status of the SIP connector ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./voximplant-sip-add.md)
- [{#T}](./voximplant-sip-update.md)
- [{#T}](./voximplant-sip-get.md)
- [{#T}](./voximplant-sip-delete.md)
- [{#T}](./voximplant-sip-status.md)