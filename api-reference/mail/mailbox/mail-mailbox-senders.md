# Get Senders mail.mailbox.senders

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

The `mail.mailbox.senders` method returns the addresses the current user can send emails from.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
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
[`integer`](../../data-types.md) | Number of senders per page. The method reduces a value greater than `100` to `100`. A value of `0` or less causes an error.

Default: `25` if `pagination` is not passed, and `50` if `pagination` is passed without `limit` ||
|| **offset**
[`integer`](../../data-types.md) | How many senders to skip from the beginning of the list. A non-negative number.

Default: `0` ||
|#

The list includes two kinds of senders:

- addresses of mailboxes the user has access to. They have the `mailboxId` field filled in
- confirmed sender addresses that the user added, and shared addresses available to all employees. Their `mailboxId` is `null`

The same address can be returned several times with different `senderId` or `mailboxId` values, for example, if it is connected as a mailbox and also added as a sender. The total number of senders is not returned: request the next pages as long as the method returns as many records as specified in `limit`, but no more than `100`.

The method does not accept filtering or sorting. The method validates the `select` parameter against the mailbox fields, not the sender fields, and does not apply it to the response. Do not pass `select` to this method.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{install_address}/rest/api/{user_id}/{webhook_token}/mail.mailbox.senders`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"pagination":{"page":1,"limit":20}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/mail.mailbox.senders
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"pagination":{"page":1,"limit":20},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/mail.mailbox.senders
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type MailboxSendersResult = {
      items: {
        email: string
        name: string
        sender: string
        senderId: number | null
        mailboxId: number | null
      }[]
    }

    try {
      const response = await $b24.actions.v3.call.make<MailboxSendersResult>({
        method: 'mail.mailbox.senders',
        params: {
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
        console.info('Senders:', result.items)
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
      async function getMailboxSenders() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'mail.mailbox.senders',
            params: {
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
          console.info('Senders:', result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getMailboxSenders)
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
        bitrix_response = client.mail.mailbox.senders(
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
                'mail.mailbox.senders',
                [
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
        'mail.mailbox.senders',
        {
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
        'mail.mailbox.senders',
        [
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
    res, err := client.Core().Call(ctx, "mail.mailbox.senders", b24.Params{
    	"pagination": b24.Params{
    		"page":  1,
    		"limit": 20,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("mail.mailbox.senders: %w", err)
    }

    // The method wraps the response in an object with the "items" key.
    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("no items key in the response")
    }

    var items []struct {
    	Email     string  `json:"email"`
    	Name      string  `json:"name"`
    	Sender    string  `json:"sender"`
    	SenderID  *b24.ID `json:"senderId"`
    	MailboxID *b24.ID `json:"mailboxId"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.Email)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"pagination": {"page": 1, "limit": 20}});
    let result: Value = client.call_json("mail.mailbox.senders", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "items": [
            {
                "email": "sales@example.com",
                "name": "Sales Department",
                "sender": "Sales Department <sales@example.com>",
                "senderId": 19,
                "mailboxId": 15
            },
            {
                "email": "anna@example.com",
                "name": "Anna Schmidt",
                "sender": "Anna Schmidt <anna@example.com>",
                "senderId": 5,
                "mailboxId": null
            }
        ]
    },
    "time": {
        "start": 1796745301,
        "finish": 1796745301.612437,
        "duration": 0.6124370098114014,
        "processing": 0,
        "date_start": "2026-12-08T16:55:01+01:00",
        "date_finish": "2026-12-08T16:55:01+01:00",
        "operating_reset_at": 1796745901,
        "operating": 0
    }
}
```

If there are no available addresses, the method returns an empty array `"items": []`.

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Response data object ||
|| **items**
[`array`](../../data-types.md) | Array of senders ||
|| **email**
[`string`](../../data-types.md) | Sender address. Passed in the `from` parameter of the [mail.message.send](../message/mail-message-send.md) method ||
|| **name**
[`string`](../../data-types.md) | Sender name:
- if a custom name is enabled and filled in the sender or mailbox settings, this name is returned. It usually matches the mailbox `senderName` from [mail.mailbox.get](./mail-mailbox-get.md)
- otherwise, the first and last name of the current user, even if the mailbox `senderName` is empty ||
|| **sender**
[`string`](../../data-types.md) | Sender in the `Name <address>` format ||
|| **senderId**
[`integer`](../../data-types.md) | Sender identifier. Passed in the `senderId` parameter of the [mail.message.send](../message/mail-message-send.md) method if the address is available through several senders.

If the mailbox has no separate sender, the value matches `mailboxId`. If the sender identifier is not defined, `null` is returned ||
|| **mailboxId**
[`integer`](../../data-types.md) | Identifier of the mailbox the email is sent through. Passed in the `mailboxId` parameter of the [mail.message.send](../message/mail-message-send.md) method.

For addresses not linked to a mailbox, `null` is returned ||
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
|| `filter` | DTO `MailboxDto` in field `email` requires attribute `Filterable` to perform this request | A mailbox field was passed in `filter`: `id`, `name`, `email`, or `senderName`. The method does not support `filter`: remove the parameter and filter senders in your own code ||
|| `order` | DTO `MailboxDto` in field `email` requires attribute `Sortable` to perform this request | The method does not support `order`. Remove the parameter from the request ||
|#

#### Errors in the select and filter Parameters
Error code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error description** | **How to fix** ||
|| `select` | Unknown field `senderId` found in entity `MailboxDto` | A field that the mailbox does not have was passed in `select`, including the sender fields `senderId`, `mailboxId`, or `sender`. The method does not apply `select`, remove the parameter from the request ||
|| `filter` | Unknown field `mailboxId` found in entity `MailboxDto` | A field that the mailbox does not have was passed in `filter`, including a sender field. Remove `filter` and filter senders in your own code ||
|#

Error code: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

#|
|| **Field** | **Error description** | **How to fix** ||
|| `select` | Invalid field in `select`: `["id"]` | A `select` element is an array or an object, for example `{"select":[["id"]]}`. The method does not apply `select`, remove the parameter from the request ||
|#

#### Access Errors
Error code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error description** | **How to fix** ||
|| `-` | Access denied | Check that the application or webhook has the `mail` scope ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](../message/mail-message-send.md)
- [{#T}](./mail-mailbox-list.md)
- [{#T}](./mail-mailbox-get.md)
- [{#T}](../../../tutorials/mail/how-to-send-email-from-mailbox.md)
- [{#T}](./index.md)
