# Create a New Document Based on a Template documentgenerator.document.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`documentgenerator`](../scopes/permissions.md)
>
> Who can execute the method: a user with permission to view documents and to create documents from the template

The method `documentgenerator.document.add` creates a new document based on a template.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **templateId***
[`integer`](../data-types.md) | Template identifier.

You can obtain the template identifier after [creating a template](./templates/document-generator-template-add.md) or by using the [get template list](./templates/document-generator-template-list.md) method. ||
|| **providerClassName**
[`string`](../data-types.md) | Data provider class.

When called via REST, `Bitrix\DocumentGenerator\DataProvider\Rest` is always used: the value passed is ignored, so this parameter can be omitted ||
|| **value***
[`string`](../data-types.md) | External identifier of the object for which the document is being generated.

The format of `value` is defined by the integration. Use a consistent format within your application to search and filter documents.

Recommended format: `<OBJECT_TYPE>_<ID>`, where:
- `<OBJECT_TYPE>` — string code of the object type in uppercase
- `<ID>` — numeric or string identifier of the object in the external system

Examples of `value` for CRM objects:
- lead — `LEAD_123`
- contact — `CONTACT_45`
- company — `COMPANY_78`
- deal — `DEAL_901`
- estimate — `QUOTE_55`
- invoice — `INVOICE_12`

Examples of `value` for other objects:
- order — `ORDER_1024`
- supply contract — `SUPPLY_CONTRACT_2026_015`
- external system record — `ERP_DOC_A-7741`

||
|| **values**
[`object`](../data-types.md) | Field values of the document in the format `{"FieldCode":"Value"}` ||
|| **stampsEnabled**
[`integer`](../data-types.md) | Seal and signature mode:
- `1` — enable
- `0` — disable

Defaults to the value from the template ||
|| **fields**
[`object`](../data-types.md) | Description of how to interpret and format values from `values` [(detailed description)](#fields).

The key of the `fields` object must match the field code from the template.

If you are only passing plain text, this parameter can be omitted.

Example structure of `fields`:

```json
{
    "CurrentDate": {
        "TYPE": "DATE",
        "FORMAT": {
            "format": "d.m.Y"
        },
        "TITLE": "Contract Date"
    }
}
```
||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **TYPE**
[`string`](../data-types.md) | Field type.

Types for which formatting can be specified:
- `DATE` — date or date-time
- `NAME` — full name
||
|| **FORMAT**
[`object`](../data-types.md) | Formatting parameters for the field type.

`FORMAT` is not fixed to one value; it should be chosen based on your template and output requirements.

For `DATE`, the `format` value is specified in the format of document generator date modifiers. Example: `{"format":"d.m.Y"}`

For `NAME`:
- `format` specifies the output template for name parts, e.g., `#NAME# #LAST_NAME#`
- `case` specifies the grammatical case

{% note tip "User Documentation" %}

- [What are modifiers in document templates](https://helpdesk.bitrix24.com/open/25799327/)

{% endnote %}
||
|| **PROVIDER**
[`string`](../data-types.md) | Provider class ||
|| **TITLE**
[`string`](../data-types.md) | Field title ||
|#

## Code Examples

{% include [Note on Examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"templateId":53,"value":"SUPPLY_CONTRACT_2026_015","values":{"DocumentNumber":"SC-2026-001","CurrentDate":"2026-03-18T00:00:00+01:00","ClientName":"ABC Corp","ClientPhone":"+49 30 12345678","Total":"125000","Comment":"Payment within 5 business days after signing","UserName":"Klaus Weber"},"fields":{"CurrentDate":{"TYPE":"DATE","FORMAT":{"format":"d.m.Y"},"TITLE":"Contract Date"}},"stampsEnabled":1}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.document.add
  ```

- cURL (OAuth)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"templateId":53,"value":"SUPPLY_CONTRACT_2026_015","values":{"DocumentNumber":"SC-2026-001","CurrentDate":"2026-03-18T00:00:00+01:00","ClientName":"ABC Corp","ClientPhone":"+49 30 12345678","Total":"125000","Comment":"Payment within 5 business days after signing","UserName":"Klaus Weber"},"fields":{"CurrentDate":{"TYPE":"DATE","FORMAT":{"format":"d.m.Y"},"TITLE":"Contract Date"}},"stampsEnabled":1,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/documentgenerator.document.add
  ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type DocumentAddResult = {
      document: {
        id: number
        title: string
        number: string
        templateId: string
        provider: string
        value: string
        values: Record<string, unknown>
        stampsEnabled: boolean
        downloadUrl: string
        downloadUrlMachine: string
        publicUrl: string | null
        isTransformationError: boolean
        pullTag: string
        emailDiskFile: number
        createTime: ISODate
        updateTime: ISODate
        createdBy: number
        updatedBy: number | null
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<DocumentAddResult>({
        method: 'documentgenerator.document.add',
        params: {
          templateId: 53,
          value: 'SUPPLY_CONTRACT_2026_015',
          values: {
            DocumentNumber: 'DG-2026-001',
            CurrentDate: '2026-03-18T00:00:00+03:00',
            ClientName: 'Romashka LLC',
            ClientPhone: '+49 30 12345678',
            Total: '125000',
            Comment: 'Payment within 5 business days after signing',
            UserName: 'Ivan Petrov',
          },
          fields: {
            CurrentDate: {
              TYPE: 'DATE',
              FORMAT: {
                format: 'd.m.Y',
              },
              TITLE: 'Contract date',
            },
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
        console.info('Created document id:', result.document.id, 'title:', result.document.title)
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
      async function addDocument() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'documentgenerator.document.add',
            params: {
              templateId: 53,
              value: 'SUPPLY_CONTRACT_2026_015',
              values: {
                DocumentNumber: 'DG-2026-001',
                CurrentDate: '2026-03-18T00:00:00+03:00',
                ClientName: 'Romashka LLC',
                ClientPhone: '+49 30 12345678',
                Total: '125000',
                Comment: 'Payment within 5 business days after signing',
                UserName: 'Ivan Petrov',
              },
              fields: {
                CurrentDate: {
                  TYPE: 'DATE',
                  FORMAT: {
                    format: 'd.m.Y',
                  },
                  TITLE: 'Contract date',
                },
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
          console.info('Created document id:', result.document.id, 'title:', result.document.title)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addDocument)
    </script>
    ```

- Python

  ```python
  from b24pysdk.errors import BitrixAPIError, BitrixSDKException

  try:
      bitrix_response = client.documentgenerator.document.add(
          template_id=53,
          value="SUPPLY_CONTRACT_2026_015",
          values={
              "DocumentNumber": "DG-2026-001",
              "CurrentDate": "2026-03-18T00:00:00+03:00",
              "ClientName": "Müller GmbH",
              "ClientPhone": "+49 30 12345678",
              "Total": "125000",
              "Comment": "Payment within 5 business days after signing",
              "UserName": "Klaus Weber",
          },
          fields={
              "CurrentDate": {
                  "TYPE": "DATE",
                  "FORMAT": {
                      "format": "d.m.Y",
                  },
                  "TITLE": "Contract date",
              },
          },
          stamps_enabled=1,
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
          'documentgenerator.document.add',
          [
              'templateId' => 53,
              'value' => 'SUPPLY_CONTRACT_2026_015',
              'values' => [
                  'DocumentNumber' => 'SC-2026-001',
                  'CurrentDate' => '2026-03-18T00:00:00+01:00',
                  'ClientName' => 'ABC Corp',
                  'ClientPhone' => '+49 30 12345678',
                  'Total' => '125000',
                  'Comment' => 'Payment within 5 business days after signing',
                  'UserName' => 'Klaus Weber',
              ],
              'fields' => [
                  'CurrentDate' => [
                      'TYPE' => 'DATE',
                      'FORMAT' => [
                          'format' => 'd.m.Y',
                      ],
                      'TITLE' => 'Contract Date',
                  ]
              ],
              'stampsEnabled' => 1,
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
      'documentgenerator.document.add',
      {
          templateId: 53,
          value: 'SUPPLY_CONTRACT_2026_015',
          values: {
              DocumentNumber: 'SC-2026-001',
              CurrentDate: '2026-03-18T00:00:00+01:00',
              ClientName: 'ABC Corp',
              ClientPhone: '+49 30 12345678',
              Total: '125000',
              Comment: 'Payment within 5 business days after signing',
              UserName: 'Klaus Weber'
          },
          fields: {
              CurrentDate: {
                  TYPE: 'DATE',
                  FORMAT: {
                      format: 'd.m.Y'
                  },
                  TITLE: 'Contract Date'
              }
          },
          stampsEnabled: 1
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
      'documentgenerator.document.add',
      [
          'templateId' => 53,
          'value' => 'SUPPLY_CONTRACT_2026_015',
          'values' => [
              'DocumentNumber' => 'SC-2026-001',
              'CurrentDate' => '2026-03-18T00:00:00+01:00',
              'ClientName' => 'ABC Corp',
              'ClientPhone' => '+49 30 12345678',
              'Total' => '125000',
              'Comment' => 'Payment within 5 business days after signing',
              'UserName' => 'Klaus Weber',
          ],
          'fields' => [
              'CurrentDate' => [
                  'TYPE' => 'DATE',
                  'FORMAT' => [
                      'format' => 'd.m.Y',
                  ],
                  'TITLE' => 'Contract Date',
              ]
          ],
          'stampsEnabled' => 1,
      ]
  );

  print_r($result);
  ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "documentgenerator.document.add", b24.Params{
    	"templateId": 53,
    	"value":      "SUPPLY_CONTRACT_2026_015",
    	"values": b24.Params{
    		"DocumentNumber": "SC-2026-001",
    		"CurrentDate":    "2026-03-18T00:00:00+03:00",
    		"ClientName":     "ABC Corp",
    		"ClientPhone":    "+49 30 12345678",
    		"Total":          "125000",
    		"Comment":        "Payment within 5 business days after signing",
    		"UserName":       "Klaus Weber",
    	},
    	"fields": b24.Params{
    		"CurrentDate": b24.Params{
    			"TYPE": "DATE",
    			"FORMAT": b24.Params{
    				"format": "d.m.Y",
    			},
    			"TITLE": "Contract Date",
    		},
    	},
    	"stampsEnabled": 1,
    })
    if err != nil {
    	return fmt.Errorf("documentgenerator.document.add: %w", err)
    }

    // The method wraps the response in an object with the "document" key.
    raw, ok := b24.Unwrap(res.Result, "document")
    if !ok {
    	return fmt.Errorf("no document key in the response")
    }

    var item struct {
    	DownloadUrl string `json:"downloadUrl"`
    	Title       string `json:"title"`
    	Number      string `json:"number"`
    	ID          b24.ID `json:"id"`
    	CreateTime  string `json:"createTime"`
    	CreatedBy   int    `json:"createdBy"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.DownloadUrl, item.Title)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "templateId": 53,
        "value": "SUPPLY_CONTRACT_2026_015",
        "values": {
            "DocumentNumber": "SC-2026-001",
            "CurrentDate": "2026-03-18T00:00:00+01:00",
            "ClientName": "ABC Corp",
            "ClientPhone": "+49 30 12345678",
            "Total": "125000",
            "Comment": "Payment within 5 business days after signing",
            "UserName": "Klaus Weber"
        },
        "fields": {
            "CurrentDate": {
                "TYPE": "DATE",
                "FORMAT": {"format": "d.m.Y"},
                "TITLE": "Contract Date"
            }
        },
        "stampsEnabled": 1
    });
    let result: Value = client.call_json("documentgenerator.document.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "document": {
            "downloadUrl": "/bitrix/services/main/ajax.php?action=documentgenerator.api.document.getfile&SITE_ID=s1&id=51&ts=1773844068",
            "publicUrl": null,
            "title": "SUPPLY_CONTRACT Template 1773843147554 SC-2026-001",
            "number": "SC-2026-001",
            "id": 51,
            "createTime": "2026-03-18T17:27:48+01:00",
            "createdBy": 503,
            "updateTime": "2026-03-18T17:27:48+01:00",
            "updatedBy": null,
            "stampsEnabled": true,
            "isTransformationError": false,
            "value": "SUPPLY_CONTRACT_2026_015",
            "values": {
                "productsTableVariant": "",
                "_creationMethod": "rest",
                "stampsEnabled": true,
                "DocumentNumber": "SC-2026-001",
                "CurrentDate": "2026-03-18T00:00:00+01:00",
                "ClientName": "ABC Corp",
                "ClientPhone": "+49 30 12345678",
                "Total": "125000",
                "Comment": "Payment within 5 business days after signing",
                "UserName": "Klaus Weber"
            },
            "templateId": "53",
            "provider": "Bitrix\\DocumentGenerator\\DataProvider\\Rest",
            "pullTag": "TRANSFORMDOCUMENT51",
            "emailDiskFile": 5569,
            "downloadUrlMachine": "https://**put_your_bitrix24_address**/rest/documentgenerator.api.document.getfile.json?auth=a1b2c3d4e5f6a7b8c9d0...&token=documentgenerator%7Ca1b2c3..."
        }
    },
    "time": {
        "start": 1773844068,
        "finish": 1773844068.572038,
        "duration": 0.572037935256958,
        "processing": 0,
        "date_start": "2026-03-18T17:27:48+01:00",
        "date_finish": "2026-03-18T17:27:48+01:00",
        "operating_reset_at": 1773844668,
        "operating": 0.9536302089691162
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

#### Object result {#result}

#|
|| **Name**
`type` | **Description** ||
|| **document**
[`object`](../data-types.md) | Data of the created document [(detailed description)](#document) ||
|#

#### Object document {#document}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`string`](../data-types.md) | Document identifier. In the [documentgenerator.document.add](./document-generator-document-add.md) response, it is returned as a number ||
|| **title**
[`string`](../data-types.md) | Document title ||
|| **number**
[`string`](../data-types.md) | Document number ||
|| **templateId**
[`string`](../data-types.md) | Template identifier ||
|| **provider**
[`string`](../data-types.md) | Data provider class ||
|| **value**
[`string`](../data-types.md) | External identifier of the object for which the document was created ||
|| **values**
[`object`](../data-types.md) | Field values of the document [(detailed description)](#document-values) ||
|| **stampsEnabled**
[`boolean`](../data-types.md) | Indicator of enabled seals and signatures ||
|| **downloadUrl**
[`string`](../data-types.md) | Link to download DOCX ||
|| **downloadUrlMachine**
[`string`](../data-types.md) | Link to download DOCX for the application ||
|| **pdfUrl**
[`string`](../data-types.md) | Link to download PDF.

The field is returned only when the PDF has already been generated. Conversion is asynchronous, so the field is usually absent immediately after the document is created or updated ||
|| **pdfUrlMachine**
[`string`](../data-types.md) | Link to download PDF for the application. Returned together with `pdfUrl` ||
|| **printUrl**
[`string`](../data-types.md) | Link to view or print the PDF. Returned together with `pdfUrl` ||
|| **printUrlMachine**
[`string`](../data-types.md) | Link to view or print the PDF for the application. Returned together with `pdfUrl` ||
|| **imageUrl**
[`string`](../data-types.md) | Link to download the document image.

The field is returned only when the image has already been generated ||
|| **imageUrlMachine**
[`string`](../data-types.md) | Link to download the image for the application. Returned together with `imageUrl` ||
|| **publicUrl**
[`string`](../data-types.md) | Public link to the document. If the link is not enabled, `null`.

You can enable the link using the [documentgenerator.document.enablepublicurl](./document-generator-document-enable-public-url.md) method ||
|| **publicUrlView**
[`object`](../data-types.md) | Data on viewing the public link [(detailed description)](#public-url-view).

The field is returned only if the public link is enabled ||
|| **isTransformationError**
[`boolean`](../data-types.md) | Indicator of an error when converting the document to PDF and image ||
|| **transformationErrorCode**
[`string`](../data-types.md) | Conversion error code. The field is returned only if `isTransformationError` = `true` ||
|| **transformationErrorMessage**
[`string`](../data-types.md) | Conversion error text. The field is returned only if `isTransformationError` = `true` ||
|| **transformationCancelReason**
[`string`](../data-types.md) | Reason the conversion was canceled. The field is returned only if the conversion was canceled ||
|| **pullTag**
[`string`](../data-types.md) | Tag for subscribing to conversion status updates ||
|| **emailDiskFile**
[`integer`](../data-types.md) | File identifier on Drive for sending by e-mail: the PDF file if it has been generated, otherwise the DOCX file. If the file is not stored on Drive, `0` ||
|| **createTime**
[`datetime`](../data-types.md) | Document creation time ||
|| **createdBy**
[`string`](../data-types.md) | Identifier of the document author. In the [documentgenerator.document.add](./document-generator-document-add.md) response, it is returned as a number.

In the [documentgenerator.document.update](./document-generator-document-update.md) response, it is `null`, and `createTime` contains the modification time. The [documentgenerator.document.get](./document-generator-document-get.md) method returns the actual values ||
|| **updateTime**
[`datetime`](../data-types.md) | Time of the last document modification ||
|| **updatedBy**
[`string`](../data-types.md) | Identifier of the user who last modified the document. If the document has not been modified, `null`. In the [documentgenerator.document.update](./document-generator-document-update.md) response, it is returned as a number ||
|#

#### Object values {#document-values}

#|
|| **Name**
`type` | **Description** ||
|| **_creationMethod**
[`string`](../data-types.md) | Method of document creation ||
|| **stampsEnabled**
[`boolean`](../data-types.md) | Indicator of enabled seals and signatures ||
|| **<field_code>**
[`string`](../data-types.md) | Field value from the template by its code ||
|#

#### Object publicUrlView {#public-url-view}

#|
|| **Name**
`type` | **Description** ||
|| **time**
[`datetime`](../data-types.md) | Time of the last view of the public link. If the link has not been opened yet, `null` ||
|#

{% note info "" %}

File conversion to PDF is performed asynchronously. The `pdfUrl` field is returned in the response only after the PDF has been generated, so it is usually absent immediately after the document is created. To check the conversion result, re-invoke [documentgenerator.document.get](./document-generator-document-get.md).

{% endnote %}

## Error Handling

HTTP Status: **400**

```json
{
    "error": "0",
    "error_description": "Cannot create document on deleted template"
}
```

{% include notitle [Error Handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Could not find value for parameter {templateId} | Required parameter `templateId` is not provided ||
|| `400` | `0` | Empty required parameter "value" | Required parameter `value` is not provided ||
|| `400` | `0` | Cannot create document on deleted template | Cannot create a document based on a deleted template ||
|| `400` | `0` | Template was not found | No template exists with the specified `templateId` ||
|| `400` | `0` | Cannot create document | Failed to create document ||
|| `400` | `0` | You do not have permissions to view documents | No permission to view documents ||
|| `400` | `0` | You do not have permissions to create document on this template | No permission to create documents from the template with the specified `templateId` ||
|| `400` | `0` | Maximum count of documents has been reached | Document limit reached on the plan ||
|| `400` | `DOCGEN_ACCESS_ERROR` | Access denied | Insufficient permissions to create document ||
|#

{% include [System Errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./document-generator-document-update.md)
- [{#T}](./document-generator-document-get.md)
- [{#T}](./document-generator-document-list.md)
- [{#T}](./document-generator-document-delete.md)
- [{#T}](./document-generator-document-enable-public-url.md)
- [{#T}](./document-generator-document-get-fields.md)