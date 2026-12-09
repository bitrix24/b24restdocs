# Get a List of Email Templates v 3.0 crm.emailtemplate.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to read CRM items of the type passed in the filter. The method returns only the templates available to the user

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.emailtemplate.list` method returns the CRM email templates that the user can use in emails sent from items of the specified type.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **filter***
[`array`](../../../data-types.md) | CRM object type for which templates are needed, in the format `[["entityTypeId", "=", value]]`, for example, `[["entityTypeId", "=", 2]]`. [Parameter description](#filter) ||
|| **select**
[`array`](../../../data-types.md) | List of fields to return for each template, for example, `["id","title"]`.

Available fields:

- `id` — email template ID
- `title` — template title

The fields are described on the [crm.emailtemplate.get](./crm-email-template-get-rest-v3.md#item) method page. A single field can be passed as a string: `"select": "title"`.

If the parameter is not passed, the method returns all fields ||
|| **pagination**
[`object`](../../../data-types.md) | Pagination parameters. [Parameter description](#pagination)

If the parameter is not passed, the method returns the first 50 templates ||
|#

The method returns active templates bound to the passed object type and templates not bound to any type, which can be used in an email from any item. Of these, the response includes the user's personal templates, common templates, and templates shared with the user.

Templates are sorted in the order set in the template settings; templates with the same sort value are returned newest first. The method does not accept the `order` parameter and returns the [unknown field](#unknown-field) error for it.

### The filter Parameter {#filter}

The filter contains exactly one condition, by CRM object type:

```json
{
    "filter": [
        ["entityTypeId", "=", 2]
    ]
}
```

The condition can also be passed without the outer array: `["entityTypeId", "=", 2]`.

The `entityTypeId` value is the numeric ID of the CRM object type, for example:

- `1` — lead
- `2` — deal
- `3` — contact
- `4` — company
- `7` — estimate
- `31` — invoice

The full list is in the [CRM Object Type](../../data-types.md#object_type) table. The `entityTypeId` IDs of SPA types are returned by the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method.

Filter limitations:

- only the `=` operator is allowed: conditions with `in`, `!=`, `>`, and other operators cause a [filter error](#filter-error)
- a second condition, for example, by `id` or `title`, causes a filter error
- pass the `entityTypeId` value as a positive number: the string `"2"`, zero, and a negative number cause a filter error
- the ID of a nonexistent type, for example, an SPA that does not exist in Bitrix24, causes a filter error
- `logic` and `conditions` condition groups are not supported

### The pagination Parameter {#pagination}

#|
|| **Name**
`type` | **Description** ||
|| **limit**
[`integer`](../../../data-types.md) | Number of templates per page. For values greater than `1000`, the method returns no more than 1000 templates. Zero and negative values cause an error.

Default: `50` ||
|| **page**
[`integer`](../../../data-types.md) | Page number, starting from `1`. The offset is calculated as `(page - 1) × limit`.

If `page` is passed, the `offset` parameter is ignored ||
|| **offset**
[`integer`](../../../data-types.md) | Number of templates to skip from the beginning of the list. A negative value causes an error.

Default: `0` ||
|#

The response does not contain the total number of templates. If a page returns fewer templates than specified in `limit`, it is the last page.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.emailtemplate.list`

{% endnote %}

The examples retrieve up to 20 email templates available for emails sent from deals.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["entityTypeId","=",2]],"select":["id","title"],"pagination":{"limit":20}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.emailtemplate.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"filter":[["entityTypeId","=",2]],"select":["id","title"],"pagination":{"limit":20},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.emailtemplate.list
    ```

- JS (TS)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type EmailTemplateListResult = {
      items: {
        id: number
        title: string
      }[]
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<EmailTemplateListResult>(
        'crm.emailtemplate.list',
        {
          filter: [
            ['entityTypeId', '=', 2],
          ],
          select: ['id', 'title'],
          pagination: {
            limit: 20,
          },
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const items = response.getData()!.result.items
        items.forEach(item => console.info(item.id, item.title))
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(B24Js.ApiVersion.v3).call`.

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function listEmailTemplates() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.emailtemplate.list',
            {
              filter: [
                ['entityTypeId', '=', 2],
              ],
              select: ['id', 'title'],
              pagination: {
                limit: 20,
              },
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const items = response.getData().result.items
          items.forEach(item => console.info(item.id, item.title))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listEmailTemplates)
    </script>
    ```

- Python

    `b24pysdk` has no ready-made wrappers for CRM methods, and the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.emailtemplate.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "filter": [
                    ["entityTypeId", "=", 2],
                ],
                "select": ["id", "title"],
                "pagination": {
                    "limit": 20,
                },
            },
            prefer_version=3,
        )
        for item in response["result"]["items"]:
            print(item["id"], item["title"])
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.emailtemplate.list',
                [
                    'filter' => [
                        ['entityTypeId', '=', 2],
                    ],
                    'select' => ['id', 'title'],
                    'pagination' => [
                        'limit' => 20,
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'crm.emailtemplate.list',
        {
            filter: [
                ['entityTypeId', '=', 2],
            ],
            select: ['id', 'title'],
            pagination: {
                limit: 20,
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
        'crm.emailtemplate.list',
        [
            'filter' => [
                ['entityTypeId', '=', 2],
            ],
            'select' => ['id', 'title'],
            'pagination' => [
                'limit' => 20,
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
    res, err := client.Core().Call(ctx, "crm.emailtemplate.list", b24.Params{
    	"filter": []any{
    		[]any{"entityTypeId", "=", 2},
    	},
    	"select": []string{"id", "title"},
    	"pagination": b24.Params{
    		"limit": 20,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.emailtemplate.list: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("response has no items key")
    }

    var items []struct {
    	ID    int    `json:"id"`
    	Title string `json:"title"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Title)
    }
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 3,
                "title": "Thank you for contacting us"
            },
            {
                "id": 1,
                "title": "Deal proposal"
            }
        ]
    },
    "time": {
        "start": 1796815436,
        "finish": 1796815436.182311,
        "duration": 0.18231105804443359,
        "processing": 0,
        "date_start": "2026-12-09T12:23:56+01:00",
        "date_finish": "2026-12-09T12:23:56+01:00",
        "operating_reset_at": 1796816036,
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
[`array`](../../../data-types.md) | Array of email templates on the current page. If no templates are available or the page is beyond the end of the list, the array is empty ||
|| **result.items[]**
[`object`](../../../data-types.md) | Email template. The set of fields is defined by the `select` parameter. [Field description](./crm-email-template-get-rest-v3.md#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION",
        "message": "Error validating request object filters.",
        "validation": [
            {
                "message": "Filter for required field \"entityTypeId\" is required.",
                "field": "filter.entityTypeId"
            }
        ]
    }
}
```

{% include notitle [Error handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Error

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `filter` | Required field `filter` is missing | Pass `filter` with the object type, for example, `[["entityTypeId", "=", 2]]` ||
|#

#### Filter Validation Error

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTFILTERVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `filter.entityTypeId` | Filter for required field `entityTypeId` is required | An empty `filter: []` was passed. Add the condition `["entityTypeId", "=", 2]` ||
|#

#### Filter Errors {#filter-error}

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Invalid filter `[["entityTypeId","in",[1,2]]]` | Use only the `=` operator. To retrieve templates for several types, call the method for each type ||
|| `-` | Invalid filter `[["entityTypeId","=",2],["id","=",1]]` | Leave a single condition by `entityTypeId` in the filter. A template by ID is returned by the [crm.emailtemplate.get](./crm-email-template-get-rest-v3.md) method ||
|| `-` | Invalid filter `[["entityTypeId","=","2"]]` | Pass `entityTypeId` as a positive number, not as a string ||
|| `-` | Invalid filter `["entityTypeId","=",9999]` | There is no object type with this `entityTypeId`. Check the ID against the [CRM Object Type](../../data-types.md#object_type) table or with the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method ||
|| `-` | Invalid filter `{"logic":"and","conditions":[["entityTypeId","=",2]]}` | Pass `filter` as an array with a single condition, not as a group object ||
|#

#### Unknown Field Error {#unknown-field}

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown field `order` found in entity `EmailTemplateDto` | Remove `order`: the method does not support sorting ||
|| `-` | Unknown field `entityTypeId` found in entity `EmailTemplateDto` | Pass only `id` and `title` in `select` ||
|#

#### Select Format Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Invalid field in `select`: `1` | Pass field names as strings in `select`, for example, `["id","title"]` ||
|#

#### Pagination Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Incorrect `pagination` parameter value: `{"limit":0}` | Pass a positive number in `limit` and a non-negative number in `offset` ||
|#

#### Access Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Access denied | The user has no permission to read CRM items of this type or has no access to CRM. Execute the method as a user with read permission ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `crm.emailTemplate.list` was not found | Write the method name in lowercase: `crm.emailtemplate.list` ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-email-template-get-rest-v3.md)
- [{#T}](./crm-email-template-field-list-rest-v3.md)
- [{#T}](../activities/crm-entity-activity-email-send-rest-v3.md)
- [{#T}](../smart-process-types/crm-smart-process-list-rest-v3.md)
