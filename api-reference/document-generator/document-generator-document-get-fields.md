# Get the list of fields for the document documentgenerator.document.getfields

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`documentgenerator`](../scopes/permissions.md)
>
> Who can execute the method: a user with permission to view documents and to modify this document

The method `documentgenerator.document.getfields` returns the fields of the document, along with their current and base values.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../data-types.md) | Document identifier.

You can obtain the document identifier after [creating the document](./document-generator-document-add.md) or by using the [get document list method](./document-generator-document-list.md) ||
|| **values**
[`object`](../data-types.md) | Field values in the `{"FieldCode":"Value"}` format, for example `{"Title":"Supply agreement"}`. The method substitutes them only in the response — the document does not change.

Use `values` to check in advance how the values will be interpreted and displayed when [creating](./document-generator-document-add.md) or [updating](./document-generator-document-update.md) the document.

If `values` is not provided, the method will return a structure of fields with current and base values ||
|#

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":51,"values":{"DocumentNumber":"DG-2026-001","CurrentDate":"2026-03-18T00:00:00+02:00","ClientName":"Müller GmbH","ClientPhone":"+49 30 12345678","Total":"51000","Comment":"Payment within 5 business days after signing","UserName":"Klaus Weber"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.document.getfields
  ```

- cURL (OAuth)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":51,"values":{"DocumentNumber":"DG-2026-001","CurrentDate":"2026-03-18T00:00:00+02:00","ClientName":"Müller GmbH","ClientPhone":"+49 30 12345678","Total":"51000","Comment":"Payment within 5 business days after signing","UserName":"Klaus Weber"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/documentgenerator.document.getfields
  ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type GetFieldsResult = {
      documentFields: Record<string, FieldInfo>
    }

    type FieldInfo = {
      title?: string
      value?: string
      default?: string
      group?: string[]
      chain?: string | unknown[]
      required?: 'Y' | 'N'
      type?: string
    }

    try {
      const response = await $b24.actions.v2.call.make<GetFieldsResult>({
        method: 'documentgenerator.document.getfields',
        params: {
          id: 51,
          values: {
            DocumentNumber: 'DG-2026-001',
            CurrentDate: '2026-03-18T00:00:00+03:00',
            ClientName: 'LLC Romashka',
            ClientPhone: '+49 30 12345678',
            Total: '51000',
            Comment: 'Payment within 5 business days after signing',
            UserName: 'Klaus Weber',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Document fields:', Object.keys(result.documentFields))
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
      async function getDocumentFields() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'documentgenerator.document.getfields',
            params: {
              id: 51,
              values: {
                DocumentNumber: 'DG-2026-001',
                CurrentDate: '2026-03-18T00:00:00+03:00',
                ClientName: 'LLC Romashka',
                ClientPhone: '+49 30 12345678',
                Total: '51000',
                Comment: 'Payment within 5 business days after signing',
                UserName: 'Klaus Weber',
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
          console.info('Document fields:', Object.keys(result.documentFields))
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getDocumentFields)
    </script>
    ```

- Python

  ```python
  from b24pysdk.errors import BitrixAPIError, BitrixSDKException

  try:
      bitrix_response = client.documentgenerator.document.getfields(
          bitrix_id=51,
          values={
              "DocumentNumber": "DG-2026-001",
              "CurrentDate": "2026-03-18T00:00:00+03:00",
              "ClientName": "Müller GmbH",
              "ClientPhone": "+49 30 12345678",
              "Total": "125000",
              "Comment": "Payment within 5 business days after signing",
              "UserName": "Klaus Weber",
          },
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
      $response = $b24Service->core->call(
          'documentgenerator.document.getfields',
          [
              'id' => 51,
              'values' => [
                  'DocumentNumber' => 'DG-2026-001',
                  'CurrentDate' => '2026-03-18T00:00:00+02:00',
                  'ClientName' => 'Müller GmbH',
                  'ClientPhone' => '+49 30 12345678',
                  'Total' => '51000',
                  'Comment' => 'Payment within 5 business days after signing',
                  'UserName' => 'Klaus Weber',
              ],
          ]
      );

      $result = $response->getResponseData()->getResult();
      print_r($result);
  } catch (Throwable $e) {
      echo $e->getMessage();
  }
  ```

- BX24.js

  ```js
  BX24.callMethod(
      'documentgenerator.document.getfields',
      {
          id: 51,
          values: {
              DocumentNumber: 'DG-2026-001',
              CurrentDate: '2026-03-18T00:00:00+02:00',
              ClientName: 'Müller GmbH',
              ClientPhone: '+49 30 12345678',
              Total: '51000',
              Comment: 'Payment within 5 business days after signing',
              UserName: 'Klaus Weber'
          }
      },
      function(result)
      {
          if (result.error())
          {
              console.error(result.error());
          }
          else
          {
              console.log(result.data());
          }
      }
  );
  ```

- PHP CRest

  ```php
  require_once('crest.php');

  $result = CRest::call(
      'documentgenerator.document.getfields',
      [
          'id' => 51,
          'values' => [
              'DocumentNumber' => 'DG-2026-001',
              'CurrentDate' => '2026-03-18T00:00:00+02:00',
              'ClientName' => 'Müller GmbH',
              'ClientPhone' => '+49 30 12345678',
              'Total' => '51000',
              'Comment' => 'Payment within 5 business days after signing',
              'UserName' => 'Klaus Weber',
          ],
      ]
  );

  print_r($result);
  ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "documentgenerator.document.getfields", b24.Params{
    	"id": 51,
    	"values": b24.Params{
    		"DocumentNumber": "DG-2026-001",
    		"CurrentDate":    "2026-03-18T00:00:00+03:00",
    		"ClientName":     "Müller GmbH",
    		"ClientPhone":    "+49 30 12345678",
    		"Total":          "51000",
    		"Comment":        "Payment within 5 business days after signing",
    		"UserName":       "Klaus Weber",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("documentgenerator.document.getfields: %w", err)
    }

    // The method wraps the response in an object with the "documentFields" key.
    raw, ok := b24.Unwrap(res.Result, "documentFields")
    if !ok {
    	return fmt.Errorf("no documentFields key in the response")
    }

    fmt.Printf("%s\n", raw)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 51,
        "values": {
            "DocumentNumber": "DG-2026-001",
            "CurrentDate": "2026-03-18T00:00:00+02:00",
            "ClientName": "Müller GmbH",
            "ClientPhone": "+49 30 12345678",
            "Total": "51000",
            "Comment": "Payment within 5 business days after signing",
            "UserName": "Klaus Weber"
        }
    });
    let result: Value = client.call_json("documentgenerator.document.getfields", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "documentFields": {
            "DocumentNumber": {
                "title": "Number",
                "value": "DG-2026-001",
                "required": "Y",
                "group": [
                    "Document"
                ],
                "chain": "this.DOCUMENT.DOCUMENT_NUMBER",
                "default": "DG-2026-001"
            },
            "CurrentDate": {
                "value": "2026-03-18T00:00:00+02:00",
                "default": ""
            },
            "ClientName": {
                "value": "Müller GmbH",
                "default": ""
            },
            "ClientPhone": {
                "value": "+49 30 12345678",
                "default": ""
            },
            "Total": {
                "value": "51000",
                "default": ""
            },
            "Comment": {
                "value": "Payment within 5 business days after signing",
                "default": ""
            },
            "UserName": {
                "value": "Klaus Weber",
                "default": ""
            },
            "DocumentTitle": {
                "title": "Document Title",
                "value": "SUPPLY_CONTRACT Template 1773843147554 DG-2026-001",
                "group": [
                    "Document"
                ],
                "chain": [
                    {},
                    "getTitle"
                ],
                "required": "Y",
                "default": "SUPPLY_CONTRACT Template 1773843147554 DG-2026-001"
            }
        }
    },
    "time": {
        "start": 1773931419,
        "finish": 1773931419.57404,
        "duration": 0.5740399360656738,
        "processing": 0,
        "date_start": "2026-03-19T17:43:39+02:00",
        "date_finish": "2026-03-19T17:43:39+02:00",
        "operating_reset_at": 1773932019,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../data-types.md) | Root element of the response [(detailed description)](#result) ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

#### Result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **documentFields**
[`object`](../data-types.md) | Document fields. The key is the field code from the template, the value is an object that describes the field [(detailed description)](#document-fields) ||
|#

#### DocumentFields Object {#document-fields}

#|
|| **Name**
`type` | **Description** ||
|| **title**
[`string`](../data-types.md) | Field name. Returned only for fields described by the data provider, for example `DocumentTitle` ||
|| **value**
[`string`](../data-types.md) | Current field value. If the `values` parameter is passed, contains the value from it. Returned for all fields ||
|| **default**
[`string`](../data-types.md) | Base field value. Returned for all fields ||
|| **group**
[`array`](../data-types.md) | Field group in the template. Returned together with `title` ||
|| **chain**
[`string`](../data-types.md) \| [`array`](../data-types.md) | Field chain, if available.

Can be a string (e.g., `this.DOCUMENT.DOCUMENT_NUMBER`) or an array (e.g., `[{}, "getTitle"]`). Returned together with `title` ||
|| **required**
[`string`](../data-types.md) | Field required indicator

Possible values:
- `Y` - field is required
- `N` - field is optional

Returned together with `title` ||
|| **type**
[`string`](../data-types.md) | Field type, if specified ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "0",
    "error_description": "You do not have permissions to view documents"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Could not find value for parameter {id} | Required parameter `id` not provided ||
|| `400` | `0` | Document was not found | Document with the specified `id` not found ||
|| `400` | `0` | You do not have permissions to view documents | No permission to view documents. The method checks this permission first, then the permission to modify the document ||
|| `400` | `0` | You do not have permissions to modify this document | The user can view documents but has no permission to modify the document with the specified `id` ||
|| `400` | `DOCGEN_ACCESS_ERROR` | Access denied | No access to the document with the specified `id` ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./document-generator-document-add.md)
- [{#T}](./document-generator-document-update.md)
- [{#T}](./document-generator-document-get.md)
- [{#T}](./document-generator-document-list.md)
- [{#T}](./document-generator-document-delete.md)
- [{#T}](./document-generator-document-enable-public-url.md)