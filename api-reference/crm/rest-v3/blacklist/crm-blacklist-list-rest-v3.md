# Get a List of Entries in the CRM Exceptions List v 3.0 crm.blacklist.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with the "Read" permission for exceptions. Permissions are described in the [overview of methods](./index.md#permissions)

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.blacklist.list` method returns phone numbers and email addresses from the CRM exceptions list. You can select entries by type, by part of the phone number, address, or comment, and by the date they were added.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../../data-types.md) | Entry fields to return, for example, `["id", "value"]`. [Entry fields](#item).

If the parameter is not passed, the method returns all fields ||
|| **filter**
[`array`](../../../data-types.md) | Selection conditions in the format `[["field", "operator", "value"]]`. Conditions are combined with AND logic. [Parameter description](#filter) ||
|| **order**
[`object`](../../../data-types.md) | Sorting in the format `{"field": "ASC"}` or `{"field": "DESC"}`. You can sort by `id` and `createdTime`.

If the parameter is not passed, the order of entries is not guaranteed ||
|| **pagination**
[`object`](../../../data-types.md) | Pagination parameters. [Parameter description](#pagination)

If the parameter is not passed, the method returns the first 50 entries ||
|#

### The filter Parameter {#filter}

#|
|| **Field** | **Operators** | **Example** ||
|| `type` | `=`, `in` | `["type", "=", "PHONE"]`, `["type", "in", ["PHONE", "EMAIL"]]` ||
|| `value` | `like` | `["value", "like", "%partner-shop.com%"]` ||
|| `comment` | `like` | `["comment", "like", "%not to receive%"]` ||
|| `createdTime` | `>`, `>=`, `<`, `<=`, `between` | `["createdTime", ">=", "2026-12-01T00:00:00+01:00"]` ||
|#

Filter rules:

- `like` searches for part of a value: pass the text between `%` signs, for example, `%partner-shop%`. Escape `%` and `_` inside the text with a backslash
- you can pass one condition for each of the `type`, `value`, and `comment` fields
- pass the date in the `YYYY-MM-DDThh:mm:ss+hh:mm` format
- negation and OR logic are not supported
- filtering by `id` is not available

### The pagination Parameter {#pagination}

#|
|| **Name**
`type` | **Description** ||
|| **limit**
[`integer`](../../../data-types.md) | Number of entries per page. For values greater than `100`, the method returns no more than 100 entries. Zero and negative values cause an error.

Default: `50` ||
|| **page**
[`integer`](../../../data-types.md) | Page number, starting from `1`. The offset is calculated as `(page - 1) × limit` ||
|| **offset**
[`integer`](../../../data-types.md) | Number of entries to skip from the beginning of the list. A negative value causes an error.

Default: `0` ||
|#

The response does not contain the total number of entries. If a page returns fewer entries than specified in `limit`, it is the last page.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.blacklist.list`

{% endnote %}

The examples retrieve email addresses of the `partner-shop.com` domain, newest entries first.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","type","value","comment","createdTime"],"filter":[["type","=","EMAIL"],["value","like","%partner-shop.com%"]],"order":{"id":"DESC"},"pagination":{"limit":50}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.blacklist.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","type","value","comment","createdTime"],"filter":[["type","=","EMAIL"],["value","like","%partner-shop.com%"]],"order":{"id":"DESC"},"pagination":{"limit":50},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.blacklist.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type BlacklistEntry = {
      id: number
      type: 'PHONE' | 'EMAIL'
      value: string
      comment: string | null
      createdTime: string
    }

    type BlacklistListResult = {
      items: BlacklistEntry[]
    }

    try {
      const response = await $b24.actions.v3.call.make<BlacklistListResult>({
        method: 'crm.blacklist.list',
        params: {
          select: ['id', 'type', 'value', 'comment', 'createdTime'],
          filter: [
            ['type', '=', 'EMAIL'],
            ['value', 'like', '%partner-shop.com%'],
          ],
          order: {
            id: 'DESC',
          },
          pagination: {
            limit: 50,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        result.items.forEach((entry) => console.info(entry.id, entry.type, entry.value))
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
      async function listEntries() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.blacklist.list',
            params: {
              select: ['id', 'type', 'value', 'comment', 'createdTime'],
              filter: [
                ['type', '=', 'EMAIL'],
                ['value', 'like', '%partner-shop.com%'],
              ],
              order: {
                id: 'DESC',
              },
              pagination: {
                limit: 50,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          result.items.forEach((entry) => console.info(entry.id, entry.type, entry.value))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listEntries)
    </script>
    ```

- Python

    `b24pysdk` has no ready-made wrappers for CRM methods, and the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.blacklist.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "select": ["id", "type", "value", "comment", "createdTime"],
                "filter": [
                    ["type", "=", "EMAIL"],
                    ["value", "like", "%partner-shop.com%"],
                ],
                "order": {
                    "id": "DESC",
                },
                "pagination": {
                    "limit": 50,
                },
            },
            prefer_version=3,
        )
        result = response["result"]
        for entry in result["items"]:
            print(entry["id"], entry["type"], entry["value"])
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
                'crm.blacklist.list',
                [
                    'select' => ['id', 'type', 'value', 'comment', 'createdTime'],
                    'filter' => [
                        ['type', '=', 'EMAIL'],
                        ['value', 'like', '%partner-shop.com%'],
                    ],
                    'order' => [
                        'id' => 'DESC',
                    ],
                    'pagination' => [
                        'limit' => 50,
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'crm.blacklist.list',
        {
            select: ['id', 'type', 'value', 'comment', 'createdTime'],
            filter: [
                ['type', '=', 'EMAIL'],
                ['value', 'like', '%partner-shop.com%'],
            ],
            order: {
                id: 'DESC',
            },
            pagination: {
                limit: 50,
            },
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.blacklist.list',
        [
            'select' => ['id', 'type', 'value', 'comment', 'createdTime'],
            'filter' => [
                ['type', '=', 'EMAIL'],
                ['value', 'like', '%partner-shop.com%'],
            ],
            'order' => [
                'id' => 'DESC',
            ],
            'pagination' => [
                'limit' => 50,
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
    res, err := client.Core().Call(ctx, "crm.blacklist.list", b24.Params{
    	"select": []string{"id", "type", "value", "comment", "createdTime"},
    	"filter": []any{
    		[]any{"type", "=", "EMAIL"},
    		[]any{"value", "like", "%partner-shop.com%"},
    	},
    	"order": b24.Params{
    		"id": "DESC",
    	},
    	"pagination": b24.Params{
    		"limit": 50,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.blacklist.list: %w", err)
    }

    var out struct {
    	Items []struct {
    		ID          int     `json:"id"`
    		Type        string  `json:"type"`
    		Value       string  `json:"value"`
    		Comment     *string `json:"comment"`
    		CreatedTime string  `json:"createdTime"`
    	} `json:"items"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, e := range out.Items {
    	fmt.Println(e.ID, e.Type, e.Value)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "select": ["id", "type", "value", "comment", "createdTime"],
        "filter": [
            ["type", "=", "EMAIL"],
            ["value", "like", "%partner-shop.com%"]
        ],
        "order": {"id": "DESC"},
        "pagination": {"limit": 50}
    });
    let result: Value = client.call_json("crm.blacklist.list", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 29,
                "type": "EMAIL",
                "value": "sales@partner-shop.com",
                "comment": null,
                "createdTime": "2026-12-17T12:36:06+01:00"
            },
            {
                "id": 27,
                "type": "EMAIL",
                "value": "news@partner-shop.com",
                "comment": "The client asked not to receive emails",
                "createdTime": "2026-12-17T12:36:06+01:00"
            }
        ]
    },
    "time": {
        "start": 1797507375.720324,
        "finish": 1797507375.737828,
        "duration": 0.017503976821899414,
        "processing": 0.0031800270080566406,
        "date_start": "2026-12-17T12:36:15+01:00",
        "date_finish": "2026-12-17T12:36:15+01:00",
        "operating_reset_at": 1797507960,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Object with response data ||
|| **result.items**
[`object[]`](../../../data-types.md) | Array of exceptions list entries. [Entry fields](#item). If there are no entries, the array is empty ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### Entry Fields {#item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../../data-types.md) | Entry ID ||
|| **type**
[`string`](../../../data-types.md) | Value type: `PHONE` — phone number, `EMAIL` — email address ||
|| **value**
[`string`](../../../data-types.md) | Phone number or address in a normalized form: the address in lowercase, the phone number in international format ||
|| **comment**
[`string`](../../../data-types.md) | Comment. If there is no comment, `null` ||
|| **createdTime**
[`datetime`](../../../data-types.md) | Date and time the entry was added ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION",
        "message": "Invalid filter \"Specify one like \"%text%\" filter for \"value\".\"."
    }
}
```

{% include notitle [Error handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Filter Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Invalid filter `Specify one like "%text%" filter for "value".` | For `value` and `comment`, use the `like` operator with the text between `%` signs. Pass no more than one condition per field ||
|| `-` | Invalid filter `The "value" filter takes like "%text%" with no unescaped % or _ inside the text.` | Escape `%` and `_` inside the text with a backslash ||
|| `-` | Invalid filter `Specify the "type" filter only once.` | Pass one condition by `type`. To select both types, use `in` ||
|| `-` | Invalid filter `Use = or in with one or two distinct stop list types (PHONE, EMAIL).` | For `type`, use `=` or `in` with the `PHONE` and `EMAIL` values ||
|| `-` | Invalid filter `Use >, >=, <, <= or between with DATE_ATOM values for "createdTime".` | Pass the date in the `YYYY-MM-DDThh:mm:ss+hh:mm` format with one of the `>`, `>=`, `<`, `<=`, `between` operators ||
|| `-` | Invalid filter `Only AND filters without negation are supported.` | Remove OR logic and negation from the filter ||
|| `-` | Invalid filter `This field is not filterable.` | Filter only by `type`, `value`, `comment`, and `createdTime` ||
|#

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `order` | Use id or createdTime ordered ASC or DESC. | Sort by `id` or `createdTime` in the `ASC` or `DESC` direction ||
|| `id` | DTO `BlacklistEntryDto` in field `id` requires attribute `Filterable` to perform this request | Remove `id` from the filter ||
|#

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown field `foo` found in entity `BlacklistEntryDto` | Check the names in `select` against the [entry fields table](#item) ||
|#

#### Select Format Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Invalid field in `select`: `1` | Pass an array of field names as strings in `select`, for example, `["id","value"]` ||
|#

#### Pagination Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Incorrect `pagination` parameter value: `{"limit":0}` | Pass a positive number in `limit` and a non-negative number in `offset` ||
|#

#### Access Denied

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP status: **403**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Access denied | The user does not have the "Read" permission for exceptions. Execute the method as a user with this permission ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `crm.Blacklist.list` was not found | Write the method name in lowercase: `crm.blacklist.list` ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-blacklist-add-rest-v3.md)
- [{#T}](./crm-blacklist-delete-rest-v3.md)
- [{#T}](./crm-blacklist-exclude-entity-rest-v3.md)
- [{#T}](./crm-blacklist-field-list-rest-v3.md)
- [{#T}](./crm-blacklist-field-get-rest-v3.md)
