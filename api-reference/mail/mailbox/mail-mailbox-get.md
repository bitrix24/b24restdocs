# Get a Mailbox mail.mailbox.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`mail`](../../scopes/permissions.md)
>
> Who can execute the method: the mailbox owner or a user who has been granted access to the mailbox

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The `mail.mailbox.get` method retrieves a mailbox by its identifier.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Mailbox identifier.

The identifier can be obtained using the [mail.mailbox.list](./mail-mailbox-list.md) method. ||
|| **select**
[`array`](../../data-types.md) | A list of mailbox fields. The method validates the field names and returns an error for an unknown field, but the response always contains all fields.

Available fields:
- `id` — mailbox identifier
- `name` — mailbox name
- `email` — mailbox address
- `senderName` — sender name ||
|#

The method finds only active IMAP mailboxes that the user has access to. For a disabled mailbox, another user's mailbox without shared access, and a non-existent `id`, the method returns the same error `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{install_address}/rest/api/{user_id}/{webhook_token}/mail.mailbox.get`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15,"select":["id","name","email","senderName"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/mail.mailbox.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":15,"select":["id","name","email","senderName"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/mail.mailbox.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type MailboxGetResult = {
      item: {
        id: number
        name: string
        email: string
        senderName: string
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<MailboxGetResult>({
        method: 'mail.mailbox.get',
        params: {
          id: 15,
          select: [
            'id',
            'name',
            'email',
            'senderName',
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.item.id, result.item.name, result.item.email, result.item.senderName)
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
      async function getMailbox() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'mail.mailbox.get',
            params: {
              id: 15,
              select: [
                'id',
                'name',
                'email',
                'senderName',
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
          console.info(result.item.id, result.item.name, result.item.email, result.item.senderName)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getMailbox)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    # client = Client(bitrix_token, prefer_version=3)
    # mail methods are available only with a REST 3.0 client

    select = [
        "id",
        "name",
        "email",
        "senderName",
    ]

    try:
        bitrix_response = client.mail.mailbox.get(
            bitrix_id=15,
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
                'mail.mailbox.get',
                [
                    'id' => 15,
                    'select' => [
                        'id',
                        'name',
                        'email',
                        'senderName'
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
        'mail.mailbox.get',
        {
            id: 15,
            select: [
                'id',
                'name',
                'email',
                'senderName'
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
        'mail.mailbox.get',
        [
            'id' => 15,
            'select' => [
                'id',
                'name',
                'email',
                'senderName'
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
    res, err := client.Core().Call(ctx, "mail.mailbox.get", b24.Params{
    	"id":     15,
    	"select": []string{"id", "name", "email", "senderName"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("mail.mailbox.get: %w", err)
    }

    // The method wraps the response in an object with the "item" key.
    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("no item key in the response")
    }

    var item struct {
    	ID         b24.ID `json:"id"`
    	Name       string `json:"name"`
    	Email      string `json:"email"`
    	SenderName string `json:"senderName"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.Name)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"id": 15, "select": ["id", "name", "email", "senderName"]});
    let result: Value = client.call_json("mail.mailbox.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "id": 15,
            "name": "sales@example.com",
            "email": "sales@example.com",
            "senderName": "Sales Department"
        }
    },
    "time": {
        "start": 1796745315,
        "finish": 1796745315.412871,
        "duration": 0.4128708839416504,
        "processing": 0,
        "date_start": "2026-12-08T16:55:15+01:00",
        "date_finish": "2026-12-08T16:55:15+01:00",
        "operating_reset_at": 1796745915,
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
[`object`](../../data-types.md) | Mailbox object. All fields are returned regardless of `select` ||
|| **id**
[`integer`](../../data-types.md) | Mailbox identifier ||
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
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Entity with ID 999 was not found."
    }
}
```

{% include notitle [Error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors
Error code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to fix** ||
|| `id` | Required field `id` is missing | Add `id` to the request body ||
|#

#### Data Not Found Errors
Error code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error description** | **How to fix** ||
|| `id` | Entity with ID `999` was not found | The mailbox does not exist, is disabled, or the user has no access to it. The method treats a non-numeric `id` value, such as `abc`, as `0` and returns the same error with ID `0`. Retrieve the identifier with the [mail.mailbox.list](./mail-mailbox-list.md) method ||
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

- [{#T}](./mail-mailbox-list.md)
- [{#T}](./mail-mailbox-senders.md)
- [{#T}](./mail-mailbox-field-list.md)
- [{#T}](../message/mail-message-list.md)
- [{#T}](./index.md)
