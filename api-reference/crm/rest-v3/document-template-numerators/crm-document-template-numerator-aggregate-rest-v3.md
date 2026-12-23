# Count Numerators v 3.0 crm.document.template.numerator.aggregate

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to modify document generator templates

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.document.template.numerator.aggregate` method counts document template numerators that match the filter.

## Method Parameters

{% include [Note on Required Parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select***
[`object`](../../../data-types.md) | What to count. The method accepts only `{"count": ["id"]}` — the number of numerators. Other functions and fields cause a [select format error](#invalid-select) ||
|| **filter**
[`array`](../../../data-types.md) | Filter conditions in the REST 3.0 format, for example, `[["template","=","{NUMBER}"]]`. The fields and operators are the same as for the [crm.document.template.numerator.list](./crm-document-template-numerator-list-rest-v3.md) method.

If the parameter is not passed, the method counts all numerators ||
|#

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.document.template.numerator.aggregate`

{% endnote %}

The examples count numerators with the `{NUMBER}` template.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":{"count":["id"]},"filter":[["template","=","{NUMBER}"]]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.document.template.numerator.aggregate
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":{"count":["id"]},"filter":[["template","=","{NUMBER}"]],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.document.template.numerator.aggregate
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type NumeratorAggregateResult = {
      result: {
        count: { id: number }
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<NumeratorAggregateResult>({
        method: 'crm.document.template.numerator.aggregate',
        params: {
          select: {
            count: ['id'],
          },
          filter: [
            ['template', '=', '{NUMBER}'],
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Numerators:', result.result.count.id)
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
      async function countNumerators() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.document.template.numerator.aggregate',
            params: {
              select: {
                count: ['id'],
              },
              filter: [
                ['template', '=', '{NUMBER}'],
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Numerators:', result.result.count.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', countNumerators)
    </script>
    ```

- Python

    CRM methods have no ready-made wrappers in `b24pysdk`, and the SDK sends only methods from the `Config().api_v3_methods` list to REST 3.0. Add the method to this list and call it through `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.document.template.numerator.aggregate"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "select": {
                    "count": ["id"],
                },
                "filter": [
                    ["template", "=", "{NUMBER}"],
                ],
            },
            prefer_version=3,
        )
        print(response["result"]["result"]["count"]["id"])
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
                'crm.document.template.numerator.aggregate',
                [
                    'select' => [
                        'count' => ['id'],
                    ],
                    'filter' => [
                        ['template', '=', '{NUMBER}'],
                    ],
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

    The SDK does not yet support calls to `/rest/api/`. Use a direct HTTP request, for example, through cURL or fetch.

    ```js
    BX24.callMethod(
        'crm.document.template.numerator.aggregate',
        {
            select: {
                count: ['id'],
            },
            filter: [
                ['template', '=', '{NUMBER}'],
            ],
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

    The SDK does not yet support calls to `/rest/api/`. Use a direct HTTP request, for example, through cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.document.template.numerator.aggregate',
        [
            'select' => [
                'count' => ['id'],
            ],
            'filter' => [
                ['template', '=', '{NUMBER}'],
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "crm.document.template.numerator.aggregate", b24.Params{
    	"select": b24.Params{
    		"count": []string{"id"},
    	},
    	"filter": []any{
    		[]string{"template", "=", "{NUMBER}"},
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.document.template.numerator.aggregate: %w", err)
    }

    var result struct {
    	Result struct {
    		Count struct {
    			ID int `json:"id"`
    		} `json:"count"`
    	} `json:"result"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parsing the response: %w", err)
    }
    fmt.Println(result.Result.Count.ID)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "select": {"count": ["id"]},
        "filter": [["template", "=", "{NUMBER}"]]
    });
    let result: Value = client.call_json("crm.document.template.numerator.aggregate", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "result": {
            "count": {
                "id": 493
            }
        }
    },
    "time": {
        "start": 1797332421.533034,
        "finish": 1797332421.560239,
        "duration": 0.02720499038696289,
        "processing": 0.0062830448150634766,
        "date_start": "2026-12-15T14:00:21+03:00",
        "date_finish": "2026-12-15T14:00:21+03:00",
        "operating_reset_at": 1797333000,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Response data object ||
|| **result.result.count.id**
[`integer`](../../../data-types.md) | Number of numerators that match the filter ||
|| **time**
[`time`](../../../data-types.md#time) | Request execution time information ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION",
        "message": "Invalid field in \"select\": {\"sum\":[\"id\"]}."
    }
}
```

{% include notitle [Error Handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Select Format Error {#invalid-select}

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Invalid field in `select`: `{"sum":["id"]}` | Pass `{"count": ["id"]}` ||
|#

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `select` | Required field `select` is missing | Pass `select` with the `{"count": ["id"]}` value ||
|#

#### Access Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Access denied | Call the method as a user with permission to modify document generator templates ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Method `crm.document.template.numerator.Aggregate` was not found | Write the method name in lowercase: `crm.document.template.numerator.aggregate` ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-document-template-numerator-list-rest-v3.md)
- [{#T}](./crm-document-template-numerator-get-rest-v3.md)
