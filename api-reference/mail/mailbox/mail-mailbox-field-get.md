# Get a Mailbox Field mail.mailbox.field.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`mail`](../../scopes/permissions.md)
>
> Who can execute the method: any user

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The `mail.mailbox.field.get` method returns the description of a mailbox field by name.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **name***
[`string`](../../data-types.md) | The name of the field whose description needs to be obtained. The name is case-sensitive: `email`, not `EMAIL`.

Available fields:

- `id` — mailbox identifier
- `name` — mailbox name
- `email` — mailbox address
- `senderName` — sender name ||
|| **select**
[`array`](../../data-types.md) | A list of description fields that should be returned in the response.

Available fields:

- `name` — field name
- `type` — data type
- `title` — header
- `description` — description
- `validationRules` — validation rules
- `requiredGroups` — mandatory groups
- `filterable` — filter availability flag
- `sortable` — sorting availability flag
- `editable` — editability flag
- `editableGroups` — editability groups
- `multiple` — multiple value flag
- `elementType` — item type for composite fields

If the parameter is not passed, the method returns all description fields ||
|#

All mailbox fields are read-only (`editable` is `false`), and you cannot filter or sort by them (`filterable` and `sortable` are `false`).

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/mail.mailbox.field.get`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"name":"email","select":["name","type","title"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/mail.mailbox.field.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"name":"email","select":["name","type","title"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/mail.mailbox.field.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type MailboxFieldGetResult = {
      item: {
        name?: string
        type?: string
        title?: string
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<MailboxFieldGetResult>({
        method: 'mail.mailbox.field.get',
        params: {
          name: 'email',
          select: [
            'name',
            'type',
            'title',
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.item)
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
      async function getMailboxField() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'mail.mailbox.field.get',
            params: {
              name: 'email',
              select: [
                'name',
                'type',
                'title',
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
          console.info(result.item)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getMailboxField)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    # client = Client(bitrix_token, prefer_version=3)
    # mail methods are available only with a REST 3.0 client

    select = [
        "name",
        "type",
        "title",
    ]

    try:
        bitrix_response = client.mail.mailbox.field.get(
            name='email',
            select=select,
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
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'mail.mailbox.field.get',
                [
                    'name' => 'email',
                    'select' => [
                        'name',
                        'type',
                        'title'
                    ],
                ],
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

    The SDK does not yet support calls to the `/rest/api/` address. Use a direct HTTP request, for example via cURL or fetch.

    ```js
    BX24.callMethod(
        'mail.mailbox.field.get',
        {
            name: 'email',
            select: [
                'name',
                'type',
                'title'
            ]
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

    The SDK does not yet support calls to the `/rest/api/` address. Use a direct HTTP request, for example via cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'mail.mailbox.field.get',
        [
            'name' => 'email',
            'select' => [
                'name',
                'type',
                'title'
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
    res, err := client.Core().Call(ctx, "mail.mailbox.field.get", b24.Params{
    	"name":   "email",
    	"select": []string{"name", "type", "title"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("mail.mailbox.field.get: %w", err)
    }

    // The method wraps the response in an object with the "item" key.
    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("no item key in the response")
    }

    var item struct {
    	Name  string `json:"name"`
    	Type  string `json:"type"`
    	Title string `json:"title"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Name, item.Type)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"name": "email", "select": ["name", "type", "title"]});
    let result: Value = client.call_json("mail.mailbox.field.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "name": "email",
            "type": "string",
            "title": "email"
        }
    },
    "time": {
        "start": 1796745341,
        "finish": 1796745341.381025,
        "duration": 0.3810250759124756,
        "processing": 0,
        "date_start": "2026-12-08T16:55:41+01:00",
        "date_finish": "2026-12-08T16:55:41+01:00",
        "operating_reset_at": 1796745941,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Response data object ||
|| **item**
[`object`](../../data-types.md) | Field description object. The set of keys depends on `select` ||
|| **name**
[`string`](../../data-types.md) | Field name ||
|| **type**
[`string`](../../data-types.md) | Data type: `int` for the `id` field, `string` for the other fields ||
|| **title**
[`string`](../../data-types.md) | Field title. Matches the field name ||
|| **description**
[`string`](../../data-types.md) | Field description. For mailbox fields, `null` is returned ||
|| **validationRules**
[`array`](../../data-types.md) | Validation rules. For mailbox fields, an empty array `[]` ||
|| **requiredGroups**
[`array`](../../data-types.md) | Required groups. For mailbox fields, `null` is returned ||
|| **filterable**
[`boolean`](../../data-types.md) | Whether the field can be used in a filter. For mailbox fields, `false` ||
|| **sortable**
[`boolean`](../../data-types.md) | Whether the field can be used for sorting. For mailbox fields, `false` ||
|| **editable**
[`boolean`](../../data-types.md) | Whether the field can be modified. For mailbox fields, `false` ||
|| **editableGroups**
[`array`](../../data-types.md) | Editability groups. For mailbox fields, `null` is returned ||
|| **multiple**
[`boolean`](../../data-types.md) | Whether the field is multiple. For mailbox fields, `false` ||
|| **elementType**
[`string`](../../data-types.md) | Element type for composite fields. For mailbox fields, `null` is returned ||
|| **time**
[`time`](../../data-types.md#time) | Request execution time information ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating request object.",
        "validation": [
            {
                "message": "Required field \"name\" is missing.",
                "field": "name"
            }
        ]
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors
Error code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to fix** ||
|| `name` | Required field `name` is missing | Pass the `name` parameter with an existing field name ||
|| `name` | This request requires data type `string` in field `name` | Pass the field name as a string, for example `"email"`, not as an array ||
|#

#### Data Not Found Errors
Error code: `BITRIX_REST_V3_REALISATION_EXCEPTION_FIELDNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to fix** ||
|| `name` | Field `EMAIL` was not found | Pass a field name from the list of the `name` parameter, respecting the case. You can retrieve the list of fields with the [mail.mailbox.field.list](./mail-mailbox-field-list.md) method ||
|#

#### Errors in the select Parameter

Error code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error description** | **How to fix** ||
|| `select` | Unknown field `foo` found in entity `DtoFieldDto` | Pass only the fields listed in the `select` parameter ||
|#

Error code: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

#|
|| **Field** | **Error description** | **How to fix** ||
|| `select` | Invalid field in `select`: `["name"]` | A `select` element is an array or an object, for example `{"select":[["name"]]}` or `{"select":[{"a":"name"}]}`. Pass a flat array of strings: `["name","type"]` ||
|#

#### Access Errors
Error code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error description** | **How to fix** ||
|| `-` | Access denied | Check that the application or webhook has the `mail` scope ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./mail-mailbox-field-list.md)
- [{#T}](./mail-mailbox-get.md)
- [{#T}](./mail-mailbox-list.md)
- [{#T}](./index.md)
