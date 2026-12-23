# Update Document crm.documentgenerator.document.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permissions to view and modify document generator documents and access to the document. If the document template exists and has not been deleted, access to it is required; an exception applies to administrators according to the document generator settings

The method `crm.documentgenerator.document.update` updates an existing document.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id**^*^
[`integer`](../../../data-types.md) | Document identifier ||
|| **values**
[`object`](../../../data-types.md) | An object containing the field values of the document. The provided values replace the stored values of the corresponding fields. Fields that are not provided retain their previously assigned values.

Format:

```json
{
    "field_1": "value_1",
    "field_2": "value_2"
}
```

where:
- `field_n` — document field code
- `value_n` — field value

The `stampsEnabled` value inside `values` is ignored. To control stamp and signature inclusion, pass the separate `stampsEnabled` parameter.

The list of available fields depends on the template and document.

You can view the fields using the method [crm.documentgenerator.document.getfields](./crm-document-generator-document-get-fields.md) ||
|| **stampsEnabled**
[`integer`](../../../data-types.md) | Include stamp and signature:
- `1` — include
- `0` — do not include

Default is `1` ||
|#

{% note info "Method Feature" %}

`pdfUrl` and `imageUrl` may be absent immediately after the update, as conversion is performed asynchronously. Check the final status using [crm.documentgenerator.document.get](./crm-document-generator-document-get.md)

{% endnote %}

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

Example of updating a document where:
- Document `id` — `61`
- New document number — `2026-002`
- Stamp inclusion is enabled

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":61,"values":{"DocumentNumber":"2026-002"},"stampsEnabled":1}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.documentgenerator.document.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":61,"values":{"DocumentNumber":"2026-002"},"stampsEnabled":1,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.documentgenerator.document.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type DocumentUpdateResult = {
      document: {
        id: string
        title: string
        number: string
        createTime: ISODate
        updateTime: ISODate
        createdBy: string | null
        updatedBy: number | null
        changeStampsEnabled: boolean
        changeStampsDisabledReason?: string
        changeQrCodeEnabled: boolean
        qrCodeEnabled: boolean
        changeQrCodeDisabledReason?: string
        products?: {
          currencyId: string | null
          totalSum: string | number | null
          totalRows: string | number | null
        }
        stampsEnabled: boolean
        downloadUrl: string
        downloadUrlMachine: string
        publicUrl: string | null
        isTransformationError: boolean
        templateId: string
        pullTag: string
        emailDiskFile: number
        entityTypeId: string
        entityId: string
        values: Record<string, unknown>
        imageUrl?: string
        pdfUrl?: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<DocumentUpdateResult>({
        method: 'crm.documentgenerator.document.update',
        params: {
          id: 61,
          values: {
            DocumentNumber: '2026-002',
          },
          stampsEnabled: 1,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.document.id, result.document.number, result.document.title)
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
      async function updateDocument() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.documentgenerator.document.update',
            params: {
              id: 61,
              values: {
                DocumentNumber: '2026-002',
              },
              stampsEnabled: 1,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.document.id, result.document.number, result.document.title)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateDocument)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.documentgenerator.document.update(
            bitrix_id=61,
            values={
                "DocumentNumber": "2026-002",
            },
            stamps_enabled=1,
        ).response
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
                'crm.documentgenerator.document.update',
                [
                    'id' => 61,
                    'values' => [
                        'DocumentNumber' => '2026-002',
                    ],
                    'stampsEnabled' => 1,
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
        echo 'Error updating document: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'crm.documentgenerator.document.update',
        {
            id: 61,
            values: {
                DocumentNumber: '2026-002',
            },
            stampsEnabled: 1,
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
        'crm.documentgenerator.document.update',
        [
            'id' => 61,
            'values' => [
                'DocumentNumber' => '2026-002',
            ],
            'stampsEnabled' => 1,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.documentgenerator.document.update", b24.Params{
    	"id": 61,
    	"values": b24.Params{
    		"DocumentNumber": "2026-002",
    	},
    	"stampsEnabled": 1,
    })
    if err != nil {
    	return fmt.Errorf("crm.documentgenerator.document.update: %w", err)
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
    let params = json!({
        "id": 61,
        "values": {"DocumentNumber": "2026-002"},
        "stampsEnabled": 1
    });
    let result: Value = client.call_json("crm.documentgenerator.document.update", &params).await?;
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
            "number": "2026-002",
            "id": "61",
            "createTime": "2026-03-20T14:42:39+03:00",
            "createdBy": null,
            "updateTime": "2026-03-20T14:42:40+03:00",
            "updatedBy": 577,
            "stampsEnabled": true,
            "isTransformationError": false,
            "values": {
                "productsTableVariant": "",
                "_creationMethod": "rest",
                "stampsEnabled": true,
                "DocumentNumber": "2026-002"
            },
            "templateId": "39",
            "pullTag": "TRANSFORMDOCUMENT61",
            "imageUrl": "https://bitrix.bitrix24.com/bitrix/services/main/ajax.php?action=crm.documentgenerator.document.getImage&SITE_ID=s1&id=61",
            "pdfUrl": "https://bitrix.bitrix24.com/bitrix/services/main/ajax.php?action=crm.documentgenerator.document.getPdf&SITE_ID=s1&id=61",
            "emailDiskFile": 5611,
            "entityId": "101",
            "entityTypeId": "2",
            "downloadUrlMachine": "https://bitrix.bitrix24.com/rest/crm.documentgenerator.document.download.json?..."
        }
    },
    "time": {
        "start": 1774006958,
        "finish": 1774006960.122164,
        "duration": 2.122164011001587,
        "processing": 2,
        "date_start": "2026-03-20T14:42:38+03:00",
        "date_finish": "2026-03-20T14:42:40+03:00",
        "operating_reset_at": 1774007558,
        "operating": 1.9965031147003174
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
[`object`](../../../data-types.md) | Data of the updated document. Structure is described in the [`document`](#document) type ||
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
[`datetime`](../../../data-types.md) | Create date ||
|| **updateTime**
[`datetime`](../../../data-types.md) | Update date ||
|| **createdBy**
```integer | string | null``` | Identifier of the user who created the document ||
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
[`object`](../../../data-types.md) | Summary information about the document's products: `currencyId` — currency code, a string or `null`; `totalSum` — total amount, a number, numeric string, or `null`; `totalRows` — row count, a number, numeric string, or `null` ||
|| **stampsEnabled**
[`boolean`](../../../data-types.md) | Stamp and signature inclusion flag ||
|| **downloadUrl**
[`string`](../../../data-types.md) | Link to download the document ||
|| **downloadUrlMachine**
[`string`](../../../data-types.md) | Link to download the document for machine access ||
|| **publicUrl**
```string | null``` | Public link to the document ||
|| **isTransformationError**
[`boolean`](../../../data-types.md) | Flag indicating a document conversion error ||
|| **transformationErrorMessage**
[`string`](../../../data-types.md) | Text of the conversion error if `isTransformationError = true` ||
|| **transformationErrorCode**
```integer | string``` | Code of the conversion error if `isTransformationError = true` ||
|| **templateId**
```integer | string``` | Identifier of the template ||
|| **pullTag**
[`string`](../../../data-types.md) | Event tag for document transformation ||
|| **emailDiskFile**
[`integer`](../../../data-types.md) | Identifier of the file in Drive for sending via email ||
|| **entityTypeId**
```integer | string``` | Identifier of the CRM object type ||
|| **entityId**
```integer | string``` | Identifier of the CRM object ||
|| **values**
[`object`](../../../data-types.md) | Field values of the document after the update ||
|| **imageUrl**
[`string`](../../../data-types.md) | Link to the document image, if already created ||
|| **pdfUrl**
[`string`](../../../data-types.md) | Link to the PDF file of the document, if already created ||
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
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Could not find value for parameter {id} | Required parameter `id` not provided ||
|| `400` | `DOCGEN_ACCESS_ERROR` | Access denied | No access to the document ||
|| `400` | `0` | Document was not found | Document with the specified `id` not found or unavailable ||
|| `400` | `0` | Document not found | Document does not belong to the CRM module ||
|| `400` | `0` | You do not have permissions to modify this document | Insufficient permissions to modify the document ||
|| `400` | `0` | Module documentgenerator is not installed | The `documentgenerator` module is not available ||
|| `400` | `0` | Cant update not saved document | Attempt to update an unsaved document ||
|| `400` | `0` | Cannot create document because the template is invalid or damaged | Template file is corrupted or has an invalid structure ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-document-generator-document-add.md)
- [{#T}](./crm-document-generator-document-get.md)
- [{#T}](./crm-document-generator-document-list.md)
- [{#T}](./crm-document-generator-document-delete.md)
- [{#T}](./crm-document-generator-document-get-fields.md)
- [{#T}](../templates/crm-document-generator-template-get-fields.md)
- [{#T}](../../../../tutorials/crm/how-to-add-crm-objects/how-to-generate-documents.md)
