# Set Network Address Ranges timeman.networkrange.set

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Who can execute the method: administrator, and in cloud Bitrix24 also an integrator

The method `timeman.networkrange.set` sets the network address ranges for the office network.

The method replaces the entire list of ranges: pass both the new ranges and the existing ones you want to retain. You can retrieve the current list using the [timeman.networkrange.get](./timeman-networkrange-get.md) method.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **RANGES***
[`array`](../../data-types.md) | Network address ranges in the form of a list of objects. Each object contains a description of the [network address range](#ip_range). An empty array clears the list of ranges.

```json
{
    "RANGES": [
        {
            "ip_range": "10.0.0.0-10.255.255.255",
            "name": "Office Network 10.x.x.x"
        },
        {
            "ip_range": "10.10.0.1",
            "name": "Address 10.10.0.1"
        }
    ]
}
```

The range can contain:
- a block of addresses, for example, `10.0.0.0-10.255.255.255`
- a single address, for example, `10.10.0.1` ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ranges":[{"ip_range":"10.0.0.0-10.255.255.255","name":"Office Network 10.x.x.x"},{"ip_range":"172.16.0.0-172.31.255.255","name":"Office Network 172.x.x.x"},{"ip_range":"192.168.0.0-192.168.255.255","name":"Office Network 192.168.x.x"}]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/timeman.networkrange.set
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ranges":[{"ip_range":"10.0.0.0-10.255.255.255","name":"Office Network 10.x.x.x"},{"ip_range":"172.16.0.0-172.31.255.255","name":"Office Network 172.x.x.x"},{"ip_range":"192.168.0.0-192.168.255.255","name":"Office Network 192.168.x.x"}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/timeman.networkrange.set
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NetworkRangeSetResult = {
      result: boolean
      error_ranges?: Array<{
        ip_range: string
        name: string
      }>
    }

    try {
      const response = await $b24.actions.v2.call.make<NetworkRangeSetResult>({
        method: 'timeman.networkrange.set',
        params: {
          ranges: [
            {
              ip_range: '10.0.0.0-10.255.255.255',
              name: 'Office Network 10.x.x.x',
            },
            {
              ip_range: '172.16.0.0-172.31.255.255',
              name: 'Office Network 172.x.x.x',
            },
            {
              ip_range: '192.168.0.0-192.168.255.255',
              name: 'Office Network 192.168.x.x',
            },
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Set result:', result.result, 'Error ranges:', result.error_ranges)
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
      async function setNetworkRanges() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'timeman.networkrange.set',
            params: {
              ranges: [
                {
                  ip_range: '10.0.0.0-10.255.255.255',
                  name: 'Office Network 10.x.x.x',
                },
                {
                  ip_range: '172.16.0.0-172.31.255.255',
                  name: 'Office Network 172.x.x.x',
                },
                {
                  ip_range: '192.168.0.0-192.168.255.255',
                  name: 'Office Network 192.168.x.x',
                },
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Set result:', result.result, 'Error ranges:', result.error_ranges)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', setNetworkRanges)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.timeman.networkrange.set(
            ranges=[
                {
                    "ip_range": "10.0.0.0-10.255.255.255",
                    "name": "Office Network 10.x.x.x",
                },
                {
                    "ip_range": "172.16.0.0-172.31.255.255",
                    "name": "Office Network 172.x.x.x",
                },
                {
                    "ip_range": "192.168.0.0-192.168.255.255",
                    "name": "Office Network 192.168.x.x",
                },
            ],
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
                'timeman.networkrange.set',
                [
                    'ranges' => [
                        [
                            "ip_range" => "10.0.0.0-10.255.255.255",
                            "name"     => "Office Network 10.x.x.x"
                        ],
                        [
                            "ip_range" => "172.16.0.0-172.31.255.255",
                            "name"     => "Office Network 172.x.x.x"
                        ],
                        [
                            "ip_range" => "192.168.0.0-192.168.255.255",
                            "name"     => "Office Network 192.168.x.x"
                        ]
                    ]
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error setting network ranges: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'timeman.networkrange.set',
        {
            ranges: [
                {
                    "ip_range": "10.0.0.0-10.255.255.255",
                    "name": "Office Network 10.x.x.x"
                },
                {
                    "ip_range": "172.16.0.0-172.31.255.255",
                    "name": "Office Network 172.x.x.x"
                },
                {
                    "ip_range": "192.168.0.0-192.168.255.255",
                    "name": "Office Network 192.168.x.x"
                }
            ]
        },
        function(result){
            if(result.error())
            {
                console.error(result.error().ex);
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
        'timeman.networkrange.set',
        [
            'ranges' => [
                [
                    'ip_range' => '10.0.0.0-10.255.255.255',
                    'name' => 'Office Network 10.x.x.x'
                ],
                [
                    'ip_range' => '172.16.0.0-172.31.255.255',
                    'name' => 'Office Network 172.x.x.x'
                ],
                [
                    'ip_range' => '192.168.0.0-192.168.255.255',
                    'name' => 'Office Network 192.168.x.x'
                ]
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
    res, err := client.Core().Call(ctx, "timeman.networkrange.set", b24.Params{
    	"RANGES": []b24.Params{
    		{
    			"ip_range": "10.0.0.0-10.255.255.255",
    			"name":     "Office Network 10.x.x.x",
    		},
    		{
    			"ip_range": "172.16.0.0-172.31.255.255",
    			"name":     "Office Network 172.x.x.x",
    		},
    		{
    			"ip_range": "192.168.0.0-192.168.255.255",
    			"name":     "Office Network 192.168.x.x",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("timeman.networkrange.set: %w", err)
    }

    var item struct {
    	Result bool `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "ranges": [
            {
                "ip_range": "10.0.0.0-10.255.255.255",
                "name": "Office Network 10.x.x.x"
            },
            {
                "ip_range": "172.16.0.0-172.31.255.255",
                "name": "Office Network 172.x.x.x"
            },
            {
                "ip_range": "192.168.0.0-192.168.255.255",
                "name": "Office Network 192.168.x.x"
            }
        ]
    });
    let result: Value = client.call_json("timeman.networkrange.set", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "result": true
    },
    "time": {
        "start": 1742999863.0244141,
        "finish": 1742999863.057137,
        "duration": 0.03272294998168945,
        "processing": 0.0023658275604248047,
        "date_start": "2025-03-26T17:37:43+02:00",
        "date_finish": "2025-03-26T17:37:43+02:00",
        "operating_reset_at": 1743000463,
        "operating": 0
    }
}
```

### If a Range Contains an Error

HTTP Status: **200**

```json
{
    "result": {
        "result": false,
        "error_ranges": [
            {
                "ip_range": "a172.16.0.0-172.31.255.255",
                "name": "Office Network 172.x.x.x"
            }
        ]
    },
    "time": {
        "start": 1743058773.526674,
        "finish": 1743058773.5625639,
        "duration": 0.035889863967895508,
        "processing": 0.0005609989166259766,
        "date_start": "2025-03-27T09:59:33+02:00",
        "date_finish": "2025-03-27T09:59:33+02:00",
        "operating_reset_at": 1743059373,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response ||
|| **result.result**
[`boolean`](../../data-types.md) | Whether the ranges were stored. Can have values:
- `true` — all ranges were stored
- `false` — there are ranges with errors. In this case, the method does not store any range, and the previous list remains unchanged ||
|| **result.error_ranges**
 [`array`](../../data-types.md) | Array of [ranges](#ip_range) where errors were found. Returned only if `result.result` is `false` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Range Object {#ip_range}

#|
|| **Name**
`type` | **Description** ||
|| **ip_range**
 [`string`](../../data-types.md) | Network address range ||
|| **name**
 [`string`](../../data-types.md) | Name of the range ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "INVALID_FORMAT",
    "error_description": "A wrong format for the RANGES field is passed"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `TIMEMAN_TOOL_DISABLED` | Time management is disabled. | The time tracking tool is disabled ||
|| `ACCESS_ERROR` | You don't have access to user this method | The method was called by a user who is not an administrator. In cloud Bitrix24, the method is also available to an integrator ||
|| `INVALID_FORMAT` | A wrong format for the RANGES field is passed | The `RANGES` parameter was not passed or was not passed as an array ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./timeman-networkrange-get.md)
- [{#T}](./timeman-networkrange-check.md)
