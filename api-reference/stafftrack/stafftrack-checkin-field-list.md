# Get a List of Check-in Marker Fields stafftrack.checkin.field.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`stafftrack`](../scopes/permissions.md)
>
> Who can execute the method: any user

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../rest-v3.md).

{% endnote %}

The method `stafftrack.checkin.field.list` returns a list of available check-in marker fields.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../data-types.md) | List of description fields to return in the response.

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

{% include [Note on examples](../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/stafftrack.checkin.field.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","type","title","filterable","sortable"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/stafftrack.checkin.field.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["name","type","title","filterable","sortable"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/stafftrack.checkin.field.list
    ```

- JS (TS)

    REST 3.0 `stafftrack.*` methods are not yet included in the list of methods known to `$b24.actions.v3.call.make`: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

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
    type CheckInFieldListResult = {
      items: FieldItem[]
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<CheckInFieldListResult>(
        'stafftrack.checkin.field.list',
        {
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
        console.info('Fields:', result.items)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    REST 3.0 `stafftrack.*` methods are not yet included in the list of methods known to `$b24.actions.v3.call.make`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(B24Js.ApiVersion.v3).call`.

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function fetchCheckInFields() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'stafftrack.checkin.field.list',
            {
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
          console.info('Fields:', result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchCheckInFields)
    </script>
    ```

- Python

    The SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list, and `stafftrack.*` methods are not in it yet. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "stafftrack.checkin.field.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "select": ["name", "type", "title", "filterable", "sortable"],
            },
            prefer_version=3,
        )
        for item in response["result"]["items"]:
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
                'stafftrack.checkin.field.list',
                [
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
        'stafftrack.checkin.field.list',
        {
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
        'stafftrack.checkin.field.list',
        [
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
    res, err := client.Core().Call(ctx, "stafftrack.checkin.field.list", b24.Params{
    	"select": []string{"name", "type", "title", "filterable", "sortable"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("stafftrack.checkin.field.list: %w", err)
    }

    // The method wraps the response in an object with the "items" key.
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("no items key in the response")
    }

    var items []struct {
    	Name       string `json:"name"`
    	Type       string `json:"type"`
    	Title      string `json:"title"`
    	Filterable bool   `json:"filterable"`
    	Sortable   bool   `json:"sortable"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.Name)
    }
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "items": [
            {
                "name": "id",
                "type": "int",
                "title": "id",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "userId",
                "type": "int",
                "title": "userId",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "kind",
                "type": "object",
                "title": "kind",
                "filterable": true,
                "sortable": false
            },
            {
                "name": "time",
                "type": "string",
                "title": "time",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "localDate",
                "type": "string",
                "title": "localDate",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "localTime",
                "type": "string",
                "title": "localTime",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "endTime",
                "type": "string",
                "title": "endTime",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "durationSec",
                "type": "int",
                "title": "durationSec",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "observedDurationSec",
                "type": "int",
                "title": "observedDurationSec",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "sources",
                "type": "array",
                "title": "sources",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "description",
                "type": "string",
                "title": "description",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "latitude",
                "type": "float",
                "title": "latitude",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "longitude",
                "type": "float",
                "title": "longitude",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "address",
                "type": "string",
                "title": "address",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "addressPending",
                "type": "bool",
                "title": "addressPending",
                "filterable": false,
                "sortable": false
            },
            {
                "name": "geoRemoved",
                "type": "bool",
                "title": "geoRemoved",
                "filterable": false,
                "sortable": false
            }
        ]
    },
    "time": {
        "start": 1796219190,
        "finish": 1796219190.615051,
        "duration": 0.6150510311126709,
        "processing": 0,
        "date_start": "2026-12-02T14:46:30+01:00",
        "date_finish": "2026-12-02T14:46:30+01:00",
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
[`object`](../data-types.md) | Object with response data ||
|| **items**
[`array`](../data-types.md) | Array of objects with [field descriptions](#field). The response structure depends on `select` ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

#### Field Description Object {#field}

#|
|| **Name**
`type` | **Description** ||
|| **name**
[`string`](../data-types.md) | Field name, for example, `kind` ||
|| **type**
[`string`](../data-types.md) | Data type: `int`, `float`, `bool`, `string`, `array`, or `object`. For `kind`, it is `object`, while in the [stafftrack.checkin.list](./stafftrack-checkin-list.md) response this field is returned as a string ||
|| **title**
[`string`](../data-types.md) | Field title. Matches `name` ||
|| **description**
[`string`](../data-types.md) | Field description in English ||
|| **validationRules**
[`array`](../data-types.md) | Value validation rules. Always an empty array for marker fields ||
|| **requiredGroups**
[`array`](../data-types.md) | Required field groups. Always `null` for marker fields ||
|| **filterable**
[`boolean`](../data-types.md) | Whether the field can be used for filtering in the [stafftrack.checkin.list](./stafftrack-checkin-list.md) method. Only `kind` is filterable ||
|| **sortable**
[`boolean`](../data-types.md) | Whether the field can be used for sorting. Always `false` for marker fields ||
|| **editable**
[`boolean`](../data-types.md) | Whether the field value can be changed. Always `false` for marker fields ||
|| **editableGroups**
[`array`](../data-types.md) | Operation groups in which the field is editable. Always `null` for marker fields ||
|| **multiple**
[`boolean`](../data-types.md) | Whether the field can contain multiple values. Always `false` for marker fields ||
|| **elementType**
[`string`](../data-types.md) | Element type for composite fields. `object` for `sources`, `null` for other fields ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION",
        "message": "Unknown field \"foo\" found in entity \"DtoFieldDto\"."
    }
}
```

{% include notitle [error handling](../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`

HTTP Status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Insufficient access permissions: required scope is missing. | Add the `stafftrack` scope to the webhook or app ||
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

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./stafftrack-checkin-field-get.md)
- [{#T}](./stafftrack-checkin-list.md)
- [{#T}](./index.md)
