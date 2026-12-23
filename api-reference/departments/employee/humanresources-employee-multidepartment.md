# Get Employees in Multiple Departments humanresources.employee.multidepartment

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Who can execute the method: authorized user linked to a department in the company structure

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The method `humanresources.employee.multidepartment` returns employees who belong to multiple departments, along with the list of these departments for each employee. A single call returns all such employees of the company. Departments are counted regardless of the current user's permissions.

## Method Parameters

No parameters.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

```plaintext
https://{installation_address}/rest/api/{user_id}/{webhook_token}/humanresources.employee.multidepartment
```

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.employee.multidepartment
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.employee.multidepartment
    ```


- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type MultidepartmentResult = {
      employees: {
        userId: number
        name: string
        workPosition: string | null
        departments: {
          id: number
          name: string
        }[]
      }[]
      total: number
    }

    try {
      const response = await $b24.actions.v3.call.make<MultidepartmentResult>({
        method: 'humanresources.employee.multidepartment',
        params: {},
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Total employees in multiple departments:', result.total)
        console.info('Employees:', result.employees)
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
      async function getMultidepartmentEmployees() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.employee.multidepartment',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Total employees in multiple departments:', result.total)
          console.info('Employees:', result.employees)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getMultidepartmentEmployees)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "humanresources.employee.multidepartment"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={},
            prefer_version=3,
        )
        result = response["result"]
        print(result)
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
                'humanresources.employee.multidepartment',
                [],
                ApiVersion::v3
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

    The SDK does not yet support calls to the `/rest/api/` address. Use a direct HTTP request, for example, via cURL or fetch.

    ```js
    BX24.callMethod(
        'humanresources.employee.multidepartment',
        {},
        function(result){
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    The SDK does not yet support calls to the `/rest/api/` address. Use a direct HTTP request, for example, via cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'humanresources.employee.multidepartment',
        []
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "humanresources.employee.multidepartment", nil)
    if err != nil {
    	return fmt.Errorf("humanresources.employee.multidepartment: %w", err)
    }

    var item struct {
    	Total int `json:"total"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Total)
    ```

- Rust

    ```rust
    // REST 3.0 · OAuth
    let result: Value = client.call_json("humanresources.employee.multidepartment", &()).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "employees": [
            {
                "userId": 7,
                "name": "John Smith",
                "workPosition": null,
                "departments": [
                    {
                        "id": 15,
                        "name": "Sales Department"
                    },
                    {
                        "id": 22,
                        "name": "Development Department"
                    }
                ]
            },
            {
                "userId": 11,
                "name": "Mary Johnson",
                "workPosition": "Department Head",
                "departments": [
                    {
                        "id": 22,
                        "name": "Development Department"
                    },
                    {
                        "id": 31,
                        "name": "Project Office"
                    }
                ]
            }
        ],
        "total": 2
    },
    "time": {
        "start": 1780407700,
        "finish": 1780407700.166208,
        "duration": 0.16620802879333496,
        "processing": 0.12675189971923828,
        "date_start": "2026-06-02T16:41:40+02:00",
        "date_finish": "2026-06-02T16:41:40+02:00",
        "operating_reset_at": 1780408300,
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
|| **result.employees**
[`object[]`](../../data-types.md) | Employees who belong to multiple departments. [Element fields](#employees). If there are no such employees, the array is empty ||
|| **result.total**
[`integer`](../../data-types.md) | Number of employees in `employees` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Employees Array Element {#employees}

#|
|| **Name**
`type` | **Description** ||
|| **userId**
[`integer`](../../data-types.md) | User identifier ||
|| **name**
[`string`](../../data-types.md) | Employee's first and last name ||
|| **workPosition**
[`string`](../../data-types.md) \| [`null`](../../data-types.md) | Employee position. If the position is not specified, `null` is returned ||
|| **departments**
[`object[]`](../../data-types.md) | Employee departments, excluding teams. Element fields:
- `id` — department identifier, `integer`
- `name` — department name, `string` ||
|#

## Error Handling

HTTP Status: **403**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION",
        "message": "Access denied"
    }
}
```

{% include notitle [error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Access denied | Ensure the current user is linked to a department in the company structure ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./humanresources-employee-search.md)
- [{#T}](./humanresources-employee-count.md)
- [{#T}](./index.md)
