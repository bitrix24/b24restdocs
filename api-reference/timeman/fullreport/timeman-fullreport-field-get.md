# Get a Work Report Field timeman.fullreport.field.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`timeman`](../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The method `timeman.fullreport.field.get` returns the description of a work report field by name.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **name***
[`string`](../../data-types.md) | The name of the field whose description is to be retrieved.

Available fields:

- `id` — work report identifier
- `userId` — identifier of the employee who wrote the work report
- `periodType` — work report period type
- `dateFrom` — start of the work report period
- `dateTo` — end of the work report period
- `text` — work report text with BB codes
- `textPlain` — work report text without formatting
- `generatedText` — text prepared by artificial intelligence or an automation rule
- `generatedBy` — source of the generated text
- `plans` — employee's plans for the next period
- `assessment` — work report review status
- `assessedBy` — reviewer identifier
- `assessedAt` — review date and time
- `comments` — work report comments ||
|| **select**
[`array`](../../data-types.md) | List of description fields to return in the response.

Available fields:

- `name` — field name
- `type` — data type
- `title` — title
- `description` — description
- `validationRules` — validation rules
- `requiredGroups` — required groups
- `filterable` — filter availability status
- `sortable` — sort availability status
- `editable` — editability status
- `editableGroups` — operation groups in which the field is editable
- `multiple` — multiple value status
- `elementType` — element type for composite fields ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/timeman.fullreport.field.get`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"name":"dateFrom","select":["name","type","title","filterable","sortable"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/timeman.fullreport.field.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"name":"dateFrom","select":["name","type","title","filterable","sortable"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/timeman.fullreport.field.get
    ```

- JS (TS)

    The method is not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make` in `@bitrix24/b24jssdk` 1.x: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type FieldItem = {
      name: string
      type: string
      title: string
      filterable: boolean
      sortable: boolean
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type FullReportFieldGetResult = {
      item: FieldItem
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<FullReportFieldGetResult>(
        'timeman.fullreport.field.get',
        {
          name: 'dateFrom',
          select: [
            'name',
            'type',
            'title',
            'filterable',
            'sortable',
          ],
        },
        Text.getUuidRfc4122()
      )

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.item.name, result.item.type, result.item.title)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    The method is not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make` in `@bitrix24/b24jssdk` 1.x. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(B24Js.ApiVersion.v3).call`.

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function fetchFullReportField() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'timeman.fullreport.field.get',
            {
              name: 'dateFrom',
              select: [
                'name',
                'type',
                'title',
                'filterable',
                'sortable',
              ],
            },
            B24Js.Text.getUuidRfc4122()
          )

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.item.name, result.item.type, result.item.title)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchFullReportField)
    </script>
    ```

- Python

    The method is not yet included in the list of REST 3.0 methods known to `b24pysdk`, and there is no ready-made wrapper for it. Add the method to the `Config().api_v3_methods` list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "timeman.fullreport.field.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "name": "dateFrom",
                "select": ["name", "type", "title", "filterable", "sortable"],
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
        print(item["name"], item["type"], item["filterable"], item["sortable"])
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

    The SDK does not yet support calls to the `/rest/api/` address. Use a direct HTTP request, for example, via cURL or fetch.

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'timeman.fullreport.field.get',
                [
                    'name' => 'dateFrom',
                    'select' => [
                        'name',
                        'type',
                        'title',
                        'filterable',
                        'sortable',
                    ],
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

    The SDK does not yet support calls to the `/rest/api/` address. Use a direct HTTP request, for example, via cURL or fetch.

    ```js
    BX24.callMethod(
        'timeman.fullreport.field.get',
        {
            name: 'dateFrom',
            select: [
                'name',
                'type',
                'title',
                'filterable',
                'sortable',
            ],
        },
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
        'timeman.fullreport.field.get',
        [
            'name' => 'dateFrom',
            'select' => [
                'name',
                'type',
                'title',
                'filterable',
                'sortable',
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "timeman.fullreport.field.get", b24.Params{
    	"name":   "dateFrom",
    	"select": []string{"name", "type", "title", "filterable", "sortable"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("timeman.fullreport.field.get: %w", err)
    }

    // The method wraps the response in an object with the "item" key.
    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("no item key in the response")
    }

    var item struct {
    	Name       string `json:"name"`
    	Type       string `json:"type"`
    	Title      string `json:"title"`
    	Filterable bool   `json:"filterable"`
    	Sortable   bool   `json:"sortable"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Name, item.Type)
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "item": {
            "name": "dateFrom",
            "type": "object",
            "title": "Period start",
            "filterable": true,
            "sortable": true
        }
    },
    "time": {
        "start": 1796219183,
        "finish": 1796219183.881584,
        "duration": 0.8815839290618896,
        "processing": 0,
        "date_start": "2026-12-02T14:46:23+01:00",
        "date_finish": "2026-12-02T14:46:23+01:00",
        "operating_reset_at": 1796219760,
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
|| **item**
[`object`](../../data-types.md) | Object with the [field description](#field). The response structure depends on `select` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Field Description Object {#field}

#|
|| **Name**
`type` | **Description** ||
|| **name**
[`string`](../../data-types.md) | Field name, for example, `dateFrom` ||
|| **type**
[`string`](../../data-types.md) | Data type: `int`, `string`, or `object`. For `dateFrom`, `dateTo`, `assessedAt`, `assessment`, and `comments`, it is `object`, while in the [timeman.fullreport.list](./timeman-fullreport-list.md) response the dates and `assessment` are returned as strings ||
|| **title**
[`string`](../../data-types.md) | Field title in the Bitrix24 language, for example, `Period start` ||
|| **description**
[`string`](../../data-types.md) | Field description: purpose, value format, and filter conditions ||
|| **validationRules**
[`array`](../../data-types.md) | Value validation rules. Always an empty array for work report fields ||
|| **requiredGroups**
[`array`](../../data-types.md) | Required field groups. Always `null` for work report fields ||
|| **filterable**
[`boolean`](../../data-types.md) | Whether the field can be used for filtering in the [timeman.fullreport.list](./timeman-fullreport-list.md) method. `userId`, `dateFrom`, and `dateTo` are filterable ||
|| **sortable**
[`boolean`](../../data-types.md) | Whether the field can be used for sorting. `id`, `dateFrom`, and `dateTo` are sortable ||
|| **editable**
[`boolean`](../../data-types.md) | Whether the field value can be changed. Always `false` for work report fields ||
|| **editableGroups**
[`array`](../../data-types.md) | Operation groups in which the field is editable. Always `null` for work report fields ||
|| **multiple**
[`boolean`](../../data-types.md) | Whether the field can contain multiple values. `true` only for `comments` ||
|| **elementType**
[`string`](../../data-types.md) | Element type for composite fields. `object` for `comments`, `null` for other fields ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating request object.",
        "validation": [
            {
                "field": "name",
                "message": "Required field \"name\" is missing."
            }
        ]
    }
}
```

{% include notitle [error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`

HTTP Status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Insufficient access permissions: required scope is missing. | Add the `timeman` scope to the webhook or app ||
|#

#### Data Not Found Errors

Error Code: `BITRIX_REST_V3_REALISATION_EXCEPTION_FIELDNOTFOUNDEXCEPTION`

HTTP Status: **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `name` | Field "unknownField" was not found | Specify a field name from the list of available fields ||
|#

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

HTTP Status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `name` | Required field "name" is missing | Pass the `name` parameter with an existing field name ||
|#

#### Select Parameter Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

HTTP Status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `select` | Unknown field "foo" found in entity "DtoFieldDto" | Pass only fields from the list: `name`, `type`, `title`, `description`, `validationRules`, `requiredGroups`, `filterable`, `sortable`, `editable`, `editableGroups`, `multiple`, `elementType` ||
|#

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

HTTP Status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `select` | Invalid field in "select": ["name"] | Pass `select` as an array of strings, for example, `["name","type"]` ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./timeman-fullreport-field-list.md)
- [{#T}](./timeman-fullreport-list.md)
- [{#T}](./index.md)
