# Add a Phone Number or Email Address to the CRM Exceptions List v 3.0 crm.blacklist.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with the "Read" and "Edit" permissions for exceptions. The permissions are described in the [overview of methods](./index.md#permissions)

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.blacklist.add` method adds a phone number or email address to the CRM exceptions list and returns the entry identifier.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../../data-types.md) | Object with the exceptions list entry fields. [Field description](#fields) ||
|#

### The fields Parameter {#fields}

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **type***
[`string`](../../../data-types.md) | Value type.

Possible values:

- `PHONE` — phone number
- `EMAIL` — email address

The type is written in uppercase ||
|| **value***
[`string`](../../../data-types.md) | Phone number or email address, up to 255 characters.

The method stores the value in a normalized form: it converts an email address to lowercase and a phone number to international format. For example, `+49 30 1234-5678` is stored as `+493012345678` ||
|| **comment**
[`string`](../../../data-types.md) | Entry comment, up to 255 characters. For example, why the client was added to the exceptions list. An empty string is stored as `null`.

Default: `null` ||
|#

If the value is already in the exceptions list, the method returns the identifier of the existing entry. No new entry is created, and the comment of the existing entry does not change. To change the comment, delete the entry with the [crm.blacklist.delete](./crm-blacklist-delete-rest-v3.md) method and add it again.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.blacklist.add`

{% endnote %}

The examples add an email address with a comment to the exceptions list.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"type":"EMAIL","value":"News@Partner-Shop.com","comment":"The client asked not to receive emails"}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.blacklist.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"type":"EMAIL","value":"News@Partner-Shop.com","comment":"The client asked not to receive emails"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.blacklist.add
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type BlacklistAddResult = {
      id: number
    }

    try {
      const response = await $b24.actions.v3.call.make<BlacklistAddResult>({
        method: 'crm.blacklist.add',
        params: {
          fields: {
            type: 'EMAIL',
            value: 'News@Partner-Shop.com',
            comment: 'The client asked not to receive emails',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Entry ID:', result.id)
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
      async function addEntry() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.blacklist.add',
            params: {
              fields: {
                type: 'EMAIL',
                value: 'News@Partner-Shop.com',
                comment: 'The client asked not to receive emails',
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Entry ID:', result.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addEntry)
    </script>
    ```

- Python

    `b24pysdk` has no ready-made wrappers for CRM methods, and the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.blacklist.add"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "fields": {
                    "type": "EMAIL",
                    "value": "News@Partner-Shop.com",
                    "comment": "The client asked not to receive emails",
                },
            },
            prefer_version=3,
        )
        result = response["result"]
        print("Entry ID:", result["id"])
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
                'crm.blacklist.add',
                [
                    'fields' => [
                        'type' => 'EMAIL',
                        'value' => 'News@Partner-Shop.com',
                        'comment' => 'The client asked not to receive emails',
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
        'crm.blacklist.add',
        {
            fields: {
                type: 'EMAIL',
                value: 'News@Partner-Shop.com',
                comment: 'The client asked not to receive emails',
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
        'crm.blacklist.add',
        [
            'fields' => [
                'type' => 'EMAIL',
                'value' => 'News@Partner-Shop.com',
                'comment' => 'The client asked not to receive emails',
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
    res, err := client.Core().Call(ctx, "crm.blacklist.add", b24.Params{
    	"fields": b24.Params{
    		"type":    "EMAIL",
    		"value":   "News@Partner-Shop.com",
    		"comment": "The client asked not to receive emails",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.blacklist.add: %w", err)
    }

    var out struct {
    	ID int `json:"id"`
    }
    if err := json.Unmarshal(res.Result, &out); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("Entry ID:", out.ID)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "fields": {
            "type": "EMAIL",
            "value": "News@Partner-Shop.com",
            "comment": "The client asked not to receive emails"
        }
    });
    let result: Value = client.call_json("crm.blacklist.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "id": 27
    },
    "time": {
        "start": 1797507366.416723,
        "finish": 1797507366.437087,
        "duration": 0.020364046096801758,
        "processing": 0.004514932632446289,
        "date_start": "2026-12-17T12:36:06+01:00",
        "date_finish": "2026-12-17T12:36:06+01:00",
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
|| **result.id**
[`integer`](../../../data-types.md) | Exceptions list entry identifier. If the value was already in the exceptions list, the identifier of the existing entry ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

The address from the example is stored as `news@partner-shop.com`. You can check how the value was stored with the [crm.blacklist.list](./crm-blacklist-list-rest-v3.md) method.

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating request object.",
        "validation": [
            {
                "message": "Use PHONE or EMAIL.",
                "field": "fields.type"
            }
        ]
    }
}
```

{% include notitle [Error handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `fields` | Required field `fields` is missing | Pass the entry fields in the `fields` object ||
|| `value` | This request requires data type `string` in field `value` | Pass the phone number or email address as a string, for example, `"+493012345678"` ||
|| `fields.type` | Use PHONE or EMAIL. | Pass `PHONE` or `EMAIL` in uppercase ||
|| `fields.value` | A valid communication value of up to 255 characters is required. | Pass a phone number or email address in a valid format, up to 255 characters long. The value type must match `type` ||
|| `fields.comment` | The comment must be at most 255 characters. | Shorten the comment to 255 characters ||
|#

#### Object Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `type` | Required field "type" is empty | Pass `fields.type` ||
|| `value` | Required field "value" is empty | Pass `fields.value` ||
|#

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown field `foo` found in entity `BlacklistEntryDto` | In `fields`, pass only `type`, `value`, and `comment`. The method returns the error with the field name `0` if `fields` is passed as a string, not as an object ||
|#

#### Access Denied

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP status: **403**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Access denied | The user does not have the "Read" or "Edit" permission for exceptions. Call the method on behalf of a user with these permissions ||
|#

#### Internal Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INTERNAL_INTERNALEXCEPTION`, HTTP status: **500**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Something's gone wrong | Another request added the same value at the same time. Check whether the value is in the exceptions list with the [crm.blacklist.list](./crm-blacklist-list-rest-v3.md) method ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `crm.Blacklist.add` was not found | Write the method name in lowercase: `crm.blacklist.add` ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-blacklist-list-rest-v3.md)
- [{#T}](./crm-blacklist-delete-rest-v3.md)
- [{#T}](./crm-blacklist-exclude-entity-rest-v3.md)
- [{#T}](./crm-blacklist-field-list-rest-v3.md)
- [{#T}](./crm-blacklist-field-get-rest-v3.md)
