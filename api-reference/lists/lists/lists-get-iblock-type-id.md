# Get the Information Block Type ID lists.get.iblock.type.id

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to read the list

The method `lists.get.iblock.type.id` returns the type ID of any information block available to the user, including a list, by its identifier or symbolic code.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **IBLOCK_ID**
[`integer`](../../data-types.md) | ID of a list or another information block. Required if `IBLOCK_CODE` is not passed.

The ID can be obtained from the result of the [lists.add](./lists-add.md) method or using the [lists.get](./lists-get.md) method ||
|| **IBLOCK_CODE**
[`string`](../../data-types.md) | Symbolic code of a list or another information block. Required if `IBLOCK_ID` is not passed.

The [lists.add](./lists-add.md) method does not create lists with a duplicate code, but information blocks created in other ways may have the same code. In this case, the method returns the type of the first information block found.

The code can be obtained using the [lists.get](./lists-get.md) method.

Pass only one of the parameters ||
|#

{% note warning "" %}

Do not pass `IBLOCK_ID` and `IBLOCK_CODE` at the same time. In this case, the method does not filter information blocks and returns the type of the first available information block in Bitrix24, not of the required list.

{% endnote %}

Pass the retrieved type in the `IBLOCK_TYPE_ID` parameter of the [lists.get](./lists-get.md), [lists.update](./lists-update.md), [lists.delete](./lists-delete.md), and other `lists.*` methods.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_ID":253}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.get.iblock.type.id
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_ID":253,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.get.iblock.type.id
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<string | null>({
        method: 'lists.get.iblock.type.id',
        params: {
          IBLOCK_ID: 253,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Iblock type id:', result)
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
      async function getIblockTypeId() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.get.iblock.type.id',
            params: {
              IBLOCK_ID: 253,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Iblock type id:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getIblockTypeId)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.lists.get.iblock.type.id(
            iblock_id=253,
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
                'lists.get.iblock.type.id',
                [
                    'IBLOCK_ID' => 253
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
     'lists.get.iblock.type.id',
     {
        IBLOCK_ID: 253
     },
        function(res) {
            if (res.error()) {
                console.error(res.error());
            } else {
                console.log(res.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'lists.get.iblock.type.id',
        [
            'IBLOCK_ID' => 253
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "lists.get.iblock.type.id", b24.Params{
    	"IBLOCK_ID": 253,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("lists.get.iblock.type.id: %w", err)
    }

    var value *string
    if err := json.Unmarshal(res.Result, &value); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    if value == nil {
    	fmt.Println("information block not found or access denied")
    } else {
    	fmt.Println("information block type:", *value)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"IBLOCK_ID": 253});
    let result: Value = client.call_json("lists.get.iblock.type.id", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": "lists",
    "time": {
        "start": 1796745425,
        "finish": 1796745425.699608,
        "duration": 0.6996080875396729,
        "processing": 0,
        "date_start": "2026-12-08T16:57:05+01:00",
        "date_finish": "2026-12-08T16:57:05+01:00",
        "operating_reset_at": 1796746025,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`string`](../../data-types.md) | Information block type ID, for example `lists`, `bitrix_processes`, or `lists_socnet`.

Returns `null` if the list is not found, the user does not have permission to read it, or a non-numeric value is passed in `IBLOCK_ID`. In these cases, the method does not return an error ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "ERROR_REQUIRED_PARAMETERS_MISSING",
    "error_description": "Required parameter \"IBLOCK_ID\" is missing"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_ID" is missing | Neither `IBLOCK_ID` nor `IBLOCK_CODE` is passed ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./lists-add.md)
- [{#T}](./lists-update.md)
- [{#T}](./lists-get.md)
- [{#T}](./lists-delete.md)
