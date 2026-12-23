# Get Document sign.b2e.document.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sign.b2e`](../scopes/permissions.md), [`crm`](../scopes/permissions.md)
>
> Who can execute the method: a user with document viewing permission in e-Signature for HR

The method `sign.b2e.document.get` returns information about the document and signing participants.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **uid***
[`string`](../data-types.md) | Unique identifier of the document.

You can retrieve `uid` from the response of the [sign.b2e.document.send](./sign-b2e-document-send.md) method or from the `data.documentUid` field of the [OnSignB2eDocumentStatusChanged](./events/on-sign-b2e-document-status-changed.md) and [OnSignB2eMemberStatusChanged](./events/on-sign-b2e-member-status-changed.md) events ||
|| **language**
[`string`](../data-types.md) | Language of status names in the response. A Bitrix24 interface language code, for example `ru` or `en`.

If the language is not supported, names are returned in English. Defaults to `en` ||
|#

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"uid":"b6f5f1f1-9d20-4b6b-ae0f-2f0a8a0c2b3c"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sign.b2e.document.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"uid":"b6f5f1f1-9d20-4b6b-ae0f-2f0a8a0c2b3c","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sign.b2e.document.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type DocumentGetResult = {
      uid: string
      state: {
        code: string
        name: string
      }
      members: {
        uid: string
        role: string
        party: number
        user: {
          employeeCode: string
          employeeId: number
          userId: number
        }
        state: {
          code: string
          name: string
        }
      }[]
    }

    try {
      const response = await $b24.actions.v2.call.make<DocumentGetResult>({
        method: 'sign.b2e.document.get',
        params: {
          uid: 'b6f5f1f1-9d20-4b6b-ae0f-2f0a8a0c2b3c',
          language: 'ru',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.uid, result.state.code, result.members.length)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function getDocument() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sign.b2e.document.get',
            params: {
              uid: 'b6f5f1f1-9d20-4b6b-ae0f-2f0a8a0c2b3c',
              language: 'ru',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.uid, result.state.code, result.members.length)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getDocument)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sign.b2e.document.get(
            uid="b6f5f1f1-9d20-4b6b-ae0f-2f0a8a0c2b3c",
            language="ru",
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
    try {
        $response = $b24Service
            ->core
            ->call(
                'sign.b2e.document.get',
                [
                    'uid' => 'b6f5f1f1-9d20-4b6b-ae0f-2f0a8a0c2b3c',
                    'language' => 'en'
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

    ```javascript
    BX24.callMethod(
        'sign.b2e.document.get',
        {
            uid: 'b6f5f1f1-9d20-4b6b-ae0f-2f0a8a0c2b3c',
            language: 'en'
        },
        result => {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.dir(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sign.b2e.document.get',
        [
            'uid' => 'b6f5f1f1-9d20-4b6b-ae0f-2f0a8a0c2b3c',
            'language' => 'en'
        ]
    );

    if (isset($result['error'])) {
        echo 'Error: ' . $result['error_description'];
    } else {
        echo '<PRE>';
        print_r($result['result']);
        echo '</PRE>';
    }
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sign.b2e.document.get", b24.Params{
    	"uid": "b6f5f1f1-9d20-4b6b-ae0f-2f0a8a0c2b3c",
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sign.b2e.document.get: %w", err)
    }

    var item struct {
    	Uid string `json:"uid"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Uid)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"uid": "b6f5f1f1-9d20-4b6b-ae0f-2f0a8a0c2b3c"});
    let result: Value = client.call_json("sign.b2e.document.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "uid": "b6f5f1f1-9d20-4b6b-ae0f-2f0a8a0c2b3c",
        "state": {
            "code": "in_progress",
            "name": "In Progress"
        },
        "members": [
            {
                "uid": "f1c2d3e4",
                "role": "signer",
                "party": 0,
                "user": {
                    "employeeCode": "EMP-001",
                    "employeeId": 123,
                    "userId": 25
                },
                "state": {
                    "code": "signed",
                    "name": "Signed"
                }
            }
        ]
    },
    "time": {
        "start": 1739860000.123,
        "finish": 1739860000.456,
        "duration": 0.333,
        "processing": 0.111,
        "date_start": "2025-02-18T09:19:34+01:00",
        "date_finish": "2025-02-18T09:19:34+01:00",
        "operating_reset_at": 1739860600,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../data-types.md) | Information about the document and signing participants ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

#### Fields of the result object

#|
|| **Name**
`type` | **Description** ||
|| **uid**
[`string`](../data-types.md) | Unique identifier of the document ||
|| **state**
[`object`](../data-types.md) | Current status of the document ||
|| **members**
[`array`](../data-types.md) | Signing participants ||
|#

#### Fields of the result.state object

#|
|| **Name**
`type` | **Description** ||
|| **code**
[`string`](../data-types.md) | Status code ||
|| **name**
[`string`](../data-types.md) | Status name ||
|#

#### Element of the result.members array

#|
|| **Name**
`type` | **Description** ||
|| **uid**
[`string`](../data-types.md) | Unique identifier of the participant ||
|| **role**
[`string`](../data-types.md) | Role of the participant ||
|| **party**
[`integer`](../data-types.md) | Signing party ||
|| **user**
[`object`](../data-types.md) | User data ||
|| **state**
[`object`](../data-types.md) | Status of the participant ||
|#

#### Fields of the result.members.user object

#|
|| **Name**
`type` | **Description** ||
|| **employeeCode**
[`string`](../data-types.md) | Employee code in HCM Link.

Returned only for companies linked with HCM Link ||
|| **employeeId**
[`integer`](../data-types.md) | Employee identifier in HCM Link.

Returned only for companies linked with HCM Link ||
|| **userId**
[`integer`](../data-types.md) | User identifier in Bitrix24 ||
|#

#### Fields of the result.members.state object

#|
|| **Name**
`type` | **Description** ||
|| **code**
[`string`](../data-types.md) | Status code of the participant ||
|| **name**
[`string`](../data-types.md) | Status name of the participant ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "",
    "error_description": "Document not found."
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `403` | `ACCESS_DENIED` | Access denied! User authorization required | The request was made without user authorization ||
|| `403` | `ACCESS_DENIED` | Access denied! | e-Signature for HR is not available on Bitrix24, the application lacks the `sign.b2e` or `crm` scope, or the user does not have the required permission in e-Signature for HR ||
|| `400` | `INTERNAL_ERROR` | Internal error | Error generating the response ||
|| `400` | Empty value | Document UID is required. | The `uid` parameter was not passed or is an empty string ||
|| `500` | `INTERNAL_SERVER_ERROR` | Internal server error | An array or object was passed in `uid`. Pass `uid` as a string ||
|| `400` | Empty value | Document not found. | No document with the specified `uid` exists ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./sign-b2e-document-send.md)
- [{#T}](./sign-b2e-hcmlink-document-get.md)
- [{#T}](./sign-b2e-company-provider-list.md)
- [{#T}](./events/on-sign-hcm-link-b2e-document-signed.md)
- [{#T}](./index.md)
