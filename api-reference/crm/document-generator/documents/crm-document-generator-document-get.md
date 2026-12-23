# Get Document crm.documentgenerator.document.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to view document generator documents and access to the specified document

The method `crm.documentgenerator.document.get` returns the document data by its identifier.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id**^*^
[`integer`](../../../data-types.md) | Document identifier. Can be retrieved using [crm.documentgenerator.document.list](./crm-document-generator-document-list.md) ||
|#

{% note info "Method Feature" %}

If the PDF or image has not yet been generated, the method may start document conversion.

Conversion is asynchronous. If the links are needed right away, repeat the request 30–40 seconds after creating or updating the document.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

Example of retrieving a document with identifier `61`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":61}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.documentgenerator.document.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":61,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.documentgenerator.document.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type DocumentGetResult = {
      document: {
        id: string
        title: string
        number: string
        createTime: ISODate
        updateTime: ISODate
        createdBy: string
        updatedBy: string | null
        changeStampsEnabled: boolean
        changeStampsDisabledReason?: string
        changeQrCodeEnabled: boolean
        qrCodeEnabled: boolean
        changeQrCodeDisabledReason?: string
        products?: {
          currencyId: string | null
          totalSum: number | string | null
          totalRows: number | string | null
        }
        stampsEnabled: boolean
        downloadUrl: string
        downloadUrlMachine: string
        imageUrl?: string
        imageUrlMachine: string
        pdfUrl?: string
        pdfUrlMachine: string
        publicUrl: string | null
        isTransformationError: boolean
        templateId?: string
        pullTag?: string
        emailDiskFile: number
        entityTypeId: string
        entityId: string
        values: Record<string, unknown>
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<DocumentGetResult>({
        method: 'crm.documentgenerator.document.get',
        params: {
          id: 61,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.document.id, result.document.title, result.document.downloadUrl)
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
            method: 'crm.documentgenerator.document.get',
            params: {
              id: 61,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.document.id, result.document.title, result.document.downloadUrl)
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
        bitrix_response = client.crm.documentgenerator.document.get(bitrix_id=61).response
        result = bitrix_response.result
        print(result)
    except BitrixAPIError as error:
        print(
            "Bitrix API Error",
            f"error: {error.error}",
            f"error_description: {error.error_description}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK Error: {error.message}")
    except Exception as error:
        print(f"Unexpected error: {error}")
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.documentgenerator.document.get',
                [
                    'id' => 61,
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo '<pre>';
        print_r($result);
        echo '</pre>';

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting document: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'crm.documentgenerator.document.get',
        {
            id: 61,
        },
        (result) => {
            result.error()
                ? console.error(result.error())
                : console.info(result.data())
            ;
        },
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.documentgenerator.document.get',
        [
            'id' => 61,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.documentgenerator.document.get", b24.Params{
    	"id": 61,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.documentgenerator.document.get: %w", err)
    }

    // The method wraps the response in an object with the "document" key.
    raw, ok := b24.Unwrap(res.Result, "document")
    if !ok {
    	return fmt.Errorf("no document key in the response")
    }

    var item struct {
    	ChangeStampsEnabled        bool   `json:"changeStampsEnabled"`
    	ChangeStampsDisabledReason string `json:"changeStampsDisabledReason"`
    	ChangeQrCodeEnabled        bool   `json:"changeQrCodeEnabled"`
    	QrCodeEnabled              bool   `json:"qrCodeEnabled"`
    	ChangeQrCodeDisabledReason string `json:"changeQrCodeDisabledReason"`
    	DownloadUrl                string `json:"downloadUrl"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ChangeStampsEnabled, item.ChangeStampsDisabledReason)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 61});
    let result: Value = client.call_json("crm.documentgenerator.document.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "document": {
            "changeStampsEnabled": false,
            "changeStampsDisabledReason": "No seals or signatures in the template",
            "changeQrCodeEnabled": false,
            "qrCodeEnabled": false,
            "changeQrCodeDisabledReason": "No QR code in the template",
            "products": {
                "currencyId": "UAH",
                "totalSum": "0.00",
                "totalRows": 0
            },
            "downloadUrl": "https://bitrix.bitrix24.com/bitrix/services/main/ajax.php?action=crm.documentgenerator.document.download&SITE_ID=s1&id=61",
            "publicUrl": null,
            "title": "Demonstration implementation of product 2026-001",
            "number": "2026-001",
            "id": "61",
            "createTime": "2026-03-20T13:51:45+03:00",
            "createdBy": "577",
            "updateTime": "2026-03-20T13:51:45+03:00",
            "updatedBy": null,
            "stampsEnabled": true,
            "isTransformationError": false,
            "values": {
                "productsTableVariant": "",
                "_creationMethod": "rest",
                "stampsEnabled": true
            },
            "templateId": "39",
            "pullTag": "TRANSFORMDOCUMENT61",
            "imageUrl": "https://bitrix.bitrix24.com/bitrix/services/main/ajax.php?action=crm.documentgenerator.document.getImage&SITE_ID=s1&id=61",
            "pdfUrl": "https://bitrix.bitrix24.com/bitrix/services/main/ajax.php?action=crm.documentgenerator.document.getPdf&SITE_ID=s1&id=61",
            "emailDiskFile": 5609,
            "entityId": "101",
            "entityTypeId": "2",
            "downloadUrlMachine": "https://bitrix.bitrix24.com/rest/crm.documentgenerator.document.download.json?...",
            "imageUrlMachine": "https://bitrix.bitrix24.com/rest/crm.documentgenerator.document.getImage.json?...",
            "pdfUrlMachine": "https://bitrix.bitrix24.com/rest/crm.documentgenerator.document.getPdf.json?..."
        }
    },
    "time": {
        "start": 1774006578,
        "finish": 1774006578.790473,
        "duration": 0.7904729843139648,
        "processing": 0,
        "date_start": "2026-03-20T14:36:18+03:00",
        "date_finish": "2026-03-20T14:36:18+03:00",
        "operating_reset_at": 1774007178,
        "operating": 0.23765993118286133
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Root element of the response. Returns the [`result`](#result) object ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### Result Type {#result}

#|
|| **Name**
`type` | **Description** ||
|| **document**
[`object`](../../../data-types.md) | Document data. The structure is described in the [`document`](#document) type ||
|#

#### Document Type {#document}

#|
|| **Name**
`type` | **Description** ||
|| **id**
```integer | string``` | Document identifier ||
|| **title**
[`string`](../../../data-types.md) | Document name ||
|| **number**
[`string`](../../../data-types.md) | Document number ||
|| **createTime**
[`datetime`](../../../data-types.md) | Date of document creation ||
|| **updateTime**
[`datetime`](../../../data-types.md) | Document update date ||
|| **createdBy**
```integer | string``` | Identifier of the user who created the document ||
|| **updatedBy**
```integer | string | null``` | Identifier of the user who updated the document ||
|| **changeStampsEnabled**
[`boolean`](../../../data-types.md) | Can the stamp and signature inclusion be changed ||
|| **changeStampsDisabledReason**
[`string`](../../../data-types.md) | Reason why the stamp and signature inclusion cannot be changed ||
|| **changeQrCodeEnabled**
[`boolean`](../../../data-types.md) | Can the QR code be enabled or disabled ||
|| **qrCodeEnabled**
[`boolean`](../../../data-types.md) | Current state of the QR code ||
|| **changeQrCodeDisabledReason**
[`string`](../../../data-types.md) | Reason why the QR code cannot be changed ||
|| **products**
[`object`](../../../data-types.md) | Summary information about the document's products [(Detailed Description)](#products). The field is present if data is available for at least one of the metrics ||
|| **stampsEnabled**
[`boolean`](../../../data-types.md) | Stamp and signature inclusion flag ||
|| **downloadUrl**
[`string`](../../../data-types.md) | Link to download the document ||
|| **downloadUrlMachine**
[`string`](../../../data-types.md) | Link to download the document for machine access ||
|| **imageUrl**
[`string`](../../../data-types.md) | Link to the document image. The field is present when the image has been generated ||
|| **imageUrlMachine**
[`string`](../../../data-types.md) | Link to the document image for machine access ||
|| **pdfUrl**
[`string`](../../../data-types.md) | Link to the PDF document. The field is present when the PDF has been generated ||
|| **pdfUrlMachine**
[`string`](../../../data-types.md) | Link to the PDF document for machine access ||
|| **publicUrl**
```string | null``` | Public link to the document ||
|| **publicUrlView**
[`object`](../../../data-types.md) | Public link view information. The field is present when a public link exists; contains the `time` field with the date and time of the view ||
|| **isTransformationError**
[`boolean`](../../../data-types.md) | `false` in a successful response ||
|| **transformationCancelReason**
[`object`](../../../data-types.md) | Reason for conversion cancellation, with the fields `message`, `code`, and `customData`. The field is present if a reason is set ||
|| **templateId**
```integer | string``` | Identifier of the document template. The field is present if the template is found ||
|| **pullTag**
[`string`](../../../data-types.md) | Event tag for document transformation. The field is present if the tag is set ||
|| **emailDiskFile**
[`integer`](../../../data-types.md) | Identifier of the file on Drive for sending via email. Returns `0` if no suitable file is found on Drive ||
|| **entityTypeId**
```integer | string``` | Identifier of the CRM object type ||
|| **entityId**
```integer | string``` | Identifier of the CRM object ||
|| **values**
[`object`](../../../data-types.md) | Field values of the document ||
|#

#### Products Type {#products}

#|
|| **Name**
`type` | **Description** ||
|| **currencyId**
```string | null``` | Currency code ||
|| **totalSum**
```number | string | null``` | Total product amount ||
|| **totalRows**
```number | string | null``` | Number of product items ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "DOCGEN_ACCESS_ERROR",
    "error_description": "Access denied"
}
```

{% include notitle [Error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `DOCGEN_ACCESS_ERROR` | Access denied | No access to the document ||
|| `0` | Document was not found | Document with the specified `id` not found ||
|| `0` | Document not found | Document does not belong to the `crm` module ||
|| `100` | Could not find value for parameter {id} | Required parameter `id` not provided ||
|| `0` | You do not have permissions to view documents | Insufficient permissions to view document generator documents ||
|| `0` | Module documentgenerator is not installed | The `documentgenerator` module is not available ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-document-generator-document-add.md)
- [{#T}](./crm-document-generator-document-update.md)
- [{#T}](./crm-document-generator-document-list.md)
- [{#T}](./crm-document-generator-document-delete.md)
- [{#T}](./crm-document-generator-document-get-fields.md)
- [{#T}](../templates/crm-document-generator-template-get.md)
