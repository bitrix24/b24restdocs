# Get a List of Mailboxes mail.mailbox.list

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

The `mail.mailbox.list` method retrieves a list of mailboxes that the current user has access to.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **name**
[`string`](../../data-types.md) | A fragment of the mailbox name. The method returns mailboxes whose name contains this string, case-insensitive. A mailbox name usually matches its address.

If the parameter is not passed, the method does not filter mailboxes by name ||
|| **email**
[`string`](../../data-types.md) | A fragment of the mailbox address, for example the domain `example.com`. The search is case-insensitive.

If both `name` and `email` are passed, the method returns mailboxes that match both conditions ||
|| **select**
[`array`](../../data-types.md) | A list of mailbox fields. The method validates the field names and returns an error for an unknown field, but the response always contains all fields.

Available fields:
- `id` — mailbox identifier
- `name` — mailbox name
- `email` — mailbox address
- `senderName` — sender name ||
|| **pagination**
[`object`](../../data-types.md) | Pagination parameters. The structure is described [below](#pagination) ||
|#

### Pagination Parameter {#pagination}

#|
|| **Name**
`type` | **Description** ||
|| **page**
[`integer`](../../data-types.md) | Page number, starting from `1`. If passed, the method calculates the offset as `(page - 1) * limit` and ignores `offset` ||
|| **limit**
[`integer`](../../data-types.md) | Number of mailboxes per page. The method reduces a value greater than `100` to `100`. A value of `0` or less causes an error.

Default: `25` if `pagination` is not passed, and `50` if `pagination` is passed without `limit` ||
|| **offset**
[`integer`](../../data-types.md) | How many mailboxes to skip from the beginning of the list. A non-negative number.

Default: `0` ||
|#

The method returns only active IMAP mailboxes: the user's own mailboxes and the mailboxes shared with the user. The user's own mailboxes come first, then shared ones, each group sorted from newest to oldest.

The method does not support the standard REST 3.0 parameters `filter` and `order` and returns a validation error for them. The total number of mailboxes is not returned: request the next pages as long as the method returns as many records as specified in `limit`, but no more than `100`.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/mail.mailbox.list`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"name":"sales","email":"example.com","pagination":{"page":1,"limit":20}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/mail.mailbox.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"name":"sales","email":"example.com","pagination":{"page":1,"limit":20},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/mail.mailbox.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type MailboxListResult = {
      items: {
        id: number
        name: string
        email: string
        senderName: string
      }[]
    }

    try {
      const response = await $b24.actions.v3.call.make<MailboxListResult>({
        method: 'mail.mailbox.list',
        params: {
          name: 'sales',
          email: 'example.com',
          pagination: {
            page: 1,
            limit: 20,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Mailboxes found:', result.items.length, result.items)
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
      async function getMailboxList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'mail.mailbox.list',
            params: {
              name: 'sales',
              email: 'example.com',
              pagination: {
                page: 1,
                limit: 20,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Mailboxes found:', result.items.length, result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getMailboxList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    # client = Client(bitrix_token, prefer_version=3)
    # mail methods are available only with a REST 3.0 client

    pagination = {
        "page": 1,
        "limit": 20,
    }

    try:
        bitrix_response = client.mail.mailbox.list(
            name='sales',
            email='example.com',
            pagination=pagination,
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
                'mail.mailbox.list',
                [
                    'name' => 'sales',
                    'email' => 'example.com',
                    'pagination' => [
                        'page' => 1,
                        'limit' => 20,
                    ]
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
        'mail.mailbox.list',
        {
            name: 'sales',
            email: 'example.com',
            pagination: {
                page: 1,
                limit: 20,
            }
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
        'mail.mailbox.list',
        [
            'name' => 'sales',
            'email' => 'example.com',
            'pagination' => [
                'page' => 1,
                'limit' => 20,
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "mail.mailbox.list", b24.Params{
    	"name":  "sales",
    	"email": "example.com",
    	"pagination": b24.Params{
    		"page":  1,
    		"limit": 20,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("mail.mailbox.list: %w", err)
    }

    // The method wraps the response in an object with the "items" key.
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("no items key in the response")
    }

    var items []struct {
    	ID         b24.ID `json:"id"`
    	Name       string `json:"name"`
    	Email      string `json:"email"`
    	SenderName string `json:"senderName"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "name": "sales",
        "email": "example.com",
        "pagination": {"page": 1, "limit": 20}
    });
    let result: Value = client.call_json("mail.mailbox.list", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 15,
                "name": "sales@example.com",
                "email": "sales@example.com",
                "senderName": "Sales Department"
            }
        ]
    },
    "time": {
        "start": 1796745289,
        "finish": 1796745289.829898,
        "duration": 0.8298981189727783,
        "processing": 0,
        "date_start": "2026-12-08T16:54:49+01:00",
        "date_finish": "2026-12-08T16:54:49+01:00",
        "operating_reset_at": 1796745840,
        "operating": 0
    }
}
```

If no mailbox matches the conditions or the user has no mailboxes, the method returns an empty array `"items": []`.

### Returned Data {#returned-data}

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Response data object ||
|| **items**
[`array`](../../data-types.md) | Array of mailboxes. All mailbox fields are returned regardless of `select` ||
|| **id**
[`integer`](../../data-types.md) | Mailbox identifier. Used in [mail.mailbox.get](./mail-mailbox-get.md) and in the `mailboxId` parameter of the [mail.message.list](../message/mail-message-list.md) and [mail.message.send](../message/mail-message-send.md) methods ||
|| **name**
[`string`](../../data-types.md) | Mailbox name. By default, it matches the mailbox address ||
|| **email**
[`string`](../../data-types.md) | Mailbox address ||
|| **senderName**
[`string`](../../data-types.md) | Sender name specified in the mailbox settings. If the name is not specified, an empty string `""` is returned ||
|| **time**
[`time`](../../data-types.md#time) | Request execution time information ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION",
        "message": "Incorrect \"pagination\" parameter value: {\"limit\":0}."
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Pagination Errors
Error code: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to fix** ||
|| `limit` | Incorrect `pagination` parameter value: `{"limit":0}` | Pass an integer greater than `0`. A string, such as `"abc"`, causes the same error ||
|| `offset` | Incorrect `pagination` parameter value: `{"offset":-1}` | Pass an integer starting from `0` ||
|| `page` | Incorrect `pagination` parameter value: `{"page":"x"}` | Pass the page number as a number ||
|#

#### Request Validation Errors
Error code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to fix** ||
|| `filter` | DTO `MailboxDto` in field `id` requires attribute `Filterable` to perform this request | The method does not support `filter`. Filter mailboxes with the `name` and `email` parameters ||
|| `order` | DTO `MailboxDto` in field `id` requires attribute `Sortable` to perform this request | The method does not support `order`. Remove the parameter from the request ||
|#

#### Errors in the select Parameter
Error code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error description** | **How to fix** ||
|| `select` | Unknown field `foo` found in entity `MailboxDto` | Pass only the fields listed in the `select` parameter ||
|#

Error code: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

#|
|| **Field** | **Error description** | **How to fix** ||
|| `select` | Invalid field in `select`: `["id"]` | A `select` element is an array or an object, for example `{"select":[["id"]]}` or `{"select":[{"a":"id"}]}`. Pass a flat array of strings: `["id","email"]` ||
|#

#### Access Errors
Error code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error description** | **How to fix** ||
|| `-` | Access denied | Check that the application or webhook has the `mail` scope ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./mail-mailbox-get.md)
- [{#T}](./mail-mailbox-senders.md)
- [{#T}](./mail-mailbox-field-list.md)
- [{#T}](../message/mail-message-list.md)
- [{#T}](./index.md)
