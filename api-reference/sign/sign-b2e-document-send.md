# Send Document for Signing sign.b2e.document.send

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sign.b2e`](../scopes/permissions.md), [`crm`](../scopes/permissions.md)
>
> Who can execute the method: a user with permission to create documents in e-Signature for HR

The method `sign.b2e.document.send` sends a document for signing on behalf of the company.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields*** 
[`object`](../data-types.md) | Parameters for sending the document for signing [(detailed description)](#fields) ||
|| **language**
[`string`](../data-types.md) | Language of status names in the response. A Bitrix24 interface language code, for example `ru` or `en`.

If the language is not supported, names are returned in English. Defaults to `en` ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **company*** 
[`object`](../data-types.md) | The company on behalf of which the document is sent [(detailed description)](#company) ||
|| **members*** 
[`array`](../data-types.md) | List of signing participants. Must contain at least one participant with the role `signer` and one with the role `assignee` [(detailed description)](#members) ||
|| **responsible*** 
[`object`](../data-types.md) | Responsible person for the document [(detailed description)](#responsible) ||
|| **companyProviderUid*** 
[`string`](../data-types.md) | Identifier of the signing provider. You can get a list of available signing providers using the [sign.b2e.company.provider.list](./sign-b2e-company-provider-list.md) method ||
|| **files*** 
[`array`](../data-types.md) | File of the document being signed [(detailed description)](#files) ||
|| **regionDocumentType*** 
[`string`](../data-types.md) | Document type for the region [(detailed description)](#region-document-type) ||
|| **externalSettings*** 
[`object`](../data-types.md) | External parameters of the document [(detailed description)](#external-settings) ||
|| **language**
[`string`](../data-types.md) | Language of the document. The method accepts the parameter, but it currently has no effect on the document.

The language of status names in the response is set by the top-level `language` parameter, not by this one ||
|| **message**
[`string`](../data-types.md) | Message text for the employee. The employee will see the message in the chat together with the invitation to sign the document.

Maximum length: 2000 characters ||
|#

### Parameter company {#company}

#|
|| **Name**
`type` | **Description** ||
|| **uuid*** 
[`string`](../data-types.md) | UUID of the company in HCM Link.

Requires additional scope [`humanresources.hcmlink`](../scopes/permissions.md) ||
|| **crmId*** 
[`integer`](../data-types.md) | Identifier of the company in CRM, connected in the integration as "my company" ||
|#

Pass either the `uuid` or `crmId` parameter.

### Array Element members {#members}

#|
|| **Name**
`type` | **Description** ||
|| **employeeCode*** 
[`string`](../data-types.md) | Employee code in HCM Link.

Requires additional scope [`humanresources.hcmlink`](../scopes/permissions.md) ||
|| **employeeId*** 
[`integer`](../data-types.md) | Employee identifier in HCM Link.

Requires additional scope [`humanresources.hcmlink`](../scopes/permissions.md) ||
|| **userId*** 
[`integer`](../data-types.md) | User identifier in Bitrix24 ||
|| **role*** 
[`string`](../data-types.md) | Role of the participant. Possible values: 
- `signer` — signer, 
- `assignee` — company representative, 
- `reviewer` — approver, 
- `editor` — editor ||
|#

Pass either the `employeeId`, `employeeCode`, or `userId` parameter.

The `employeeCode` and `employeeId` fields are available only for companies linked to HCM Link. For companies passed through `company.crmId` without a connection to HCM Link, use `userId`.

### Parameter responsible {#responsible}

#|
|| **Name**
`type` | **Description** ||
|| **employeeCode*** 
[`string`](../data-types.md) | Employee code in HCM Link.

Requires additional scope [`humanresources.hcmlink`](../scopes/permissions.md) ||
|| **employeeId*** 
[`integer`](../data-types.md) | Employee identifier in HCM Link.

Requires additional scope [`humanresources.hcmlink`](../scopes/permissions.md) ||
|| **userId*** 
[`integer`](../data-types.md) | User identifier in Bitrix24 ||
|| **role**
[`string`](../data-types.md) | Role of the participant. Possible values:
- `signer` — signer, 
- `assignee` — company representative, default value
- `reviewer` — approver, 
- `editor` — editor ||
|#

Pass either the `employeeId`, `employeeCode`, or `userId` parameter.

The `employeeCode` and `employeeId` fields are available only for companies linked to HCM Link. For companies passed through `company.crmId` without a connection to HCM Link, use `userId`.

### Array Element files {#files}

#|
|| **Name**
`type` | **Description** ||
|| **fileName*** 
[`string`](../data-types.md) | File name with an extension. The method accepts the following extensions (case-insensitive): `pdf`, `docx`, `doc`, `rtf`, `odt`, `jpg`, `jpeg`, and `png` ||
|| **fileType*** 
[`string`](../data-types.md) | MIME type of the file. Must match the extension in `fileName`:
- `pdf` — `application/pdf`
- `docx` — `application/vnd.openxmlformats-officedocument.wordprocessingml.document`
- `doc` — `application/msword`
- `rtf` — `application/rtf` or `text/rtf`
- `odt` — `application/vnd.oasis.opendocument.text`
- `jpg`, `jpeg` — `image/jpeg`
- `png` — `image/png` ||
|| **fileContent*** 
[`string`](../data-types.md) | Content of the file, encoded in Base64 ||
|#

### Parameter regionDocumentType {#region-document-type}

The document type code depends on the license region. The list of available codes is formed on the Bitrix24 side, and validation is performed based on the license region.

If you do not know the code, use the value `12.999` as a safe default. This value passes validation by default when the list of codes for the region is empty or unknown.

### Parameter externalSettings {#external-settings}

#|
|| **Name**
`type` | **Description** ||
|| **externalId*** 
[`string`](../data-types.md) | External identifier. Maximum length — 255 characters ||
|| **externalDateCreate*** 
[`string`](../data-types.md) | Creation date of the external document in ISO 8601 format ||
|#

## Code Examples

{% include [Note on Examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"company":{"crmId":12},"members":[{"userId":25,"role":"signer"},{"userId":42,"role":"assignee"}],"responsible":{"userId":7},"companyProviderUid":"d4f6b8a1-4c6d-4d8c-9c7c-2d1b1f6d0f2b","files":[{"fileName":"contract.pdf","fileType":"application/pdf","fileContent":"JVBERi0xLjQKJ..."}],"regionDocumentType":"12.999","externalSettings":{"externalId":"EXT-123","externalDateCreate":"2025-02-18T09:19:34+01:00"},"message":"Please sign the document"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sign.b2e.document.send
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"company":{"crmId":12},"members":[{"userId":25,"role":"signer"},{"userId":42,"role":"assignee"}],"responsible":{"userId":7},"companyProviderUid":"d4f6b8a1-4c6d-4d8c-9c7c-2d1b1f6d0f2b","files":[{"fileName":"contract.pdf","fileType":"application/pdf","fileContent":"JVBERi0xLjQKJ..."}],"regionDocumentType":"12.999","externalSettings":{"externalId":"EXT-123","externalDateCreate":"2025-02-18T09:19:34+01:00"},"message":"Please sign the document"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sign.b2e.document.send
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type SendDocumentResult = {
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
      const response = await $b24.actions.v2.call.make<SendDocumentResult>({
        method: 'sign.b2e.document.send',
        params: {
          fields: {
            company: { crmId: 12 },
            members: [
              { userId: 25, role: 'signer' },
              { userId: 42, role: 'assignee' },
            ],
            responsible: { userId: 7 },
            companyProviderUid: 'd4f6b8a1-4c6d-4d8c-9c7c-2d1b1f6d0f2b',
            files: [
              {
                fileName: 'contract.pdf',
                fileType: 'application/pdf',
                fileContent: 'JVBERi0xLjQKJ...',
              },
            ],
            regionDocumentType: '12.999',
            externalSettings: {
              externalId: 'EXT-123',
              externalDateCreate: '2025-02-18T09:19:34+03:00',
            },
            message: 'Please sign the document',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Document uid:', result.uid, 'state:', result.state.code, 'members:', result.members.length)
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
      async function sendDocument() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sign.b2e.document.send',
            params: {
              fields: {
                company: { crmId: 12 },
                members: [
                  { userId: 25, role: 'signer' },
                  { userId: 42, role: 'assignee' },
                ],
                responsible: { userId: 7 },
                companyProviderUid: 'd4f6b8a1-4c6d-4d8c-9c7c-2d1b1f6d0f2b',
                files: [
                  {
                    fileName: 'contract.pdf',
                    fileType: 'application/pdf',
                    fileContent: 'JVBERi0xLjQKJ...',
                  },
                ],
                regionDocumentType: '12.999',
                externalSettings: {
                  externalId: 'EXT-123',
                  externalDateCreate: '2025-02-18T09:19:34+03:00',
                },
                message: 'Please sign the document',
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
          console.info('Document uid:', result.uid, 'state:', result.state.code, 'members:', result.members.length)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', sendDocument)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "company": {
            "crmId": 12,
        },
        "members": [
            {
                "userId": 25,
                "role": "signer",
            },
            {
                "userId": 42,
                "role": "assignee",
            },
        ],
        "responsible": {
            "userId": 7,
        },
        "companyProviderUid": "d4f6b8a1-4c6d-4d8c-9c7c-2d1b1f6d0f2b",
        "files": [
            {
                "fileName": "contract.pdf",
                "fileType": "application/pdf",
                "fileContent": "JVBERi0xLjQKJ...",
            },
        ],
        "regionDocumentType": "12.999",
        "externalSettings": {
            "externalId": "EXT-123",
            "externalDateCreate": "2025-02-18T09:19:34+03:00",
        },
        "message": "Please sign the document",
    }

    try:
        bitrix_response = client.sign.b2e.document.send(
            fields=fields,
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
                'sign.b2e.document.send',
                [
                    'fields' => [
                        'company' => [
                            'crmId' => 12
                        ],
                        'members' => [
                            [ 'userId' => 25, 'role' => 'signer' ],
                            [ 'userId' => 42, 'role' => 'assignee' ]
                        ],
                        'responsible' => [ 'userId' => 7 ],
                        'companyProviderUid' => 'd4f6b8a1-4c6d-4d8c-9c7c-2d1b1f6d0f2b',
                        'files' => [
                            [
                                'fileName' => 'contract.pdf',
                                'fileType' => 'application/pdf',
                                'fileContent' => 'JVBERi0xLjQKJ...'
                            ]
                        ],
                        'regionDocumentType' => '12.999',
                        'externalSettings' => [
                            'externalId' => 'EXT-123',
                            'externalDateCreate' => '2025-02-18T09:19:34+01:00'
                        ],
                        'message' => 'Please sign the document'
                    ]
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
        'sign.b2e.document.send',
        {
            fields: {
                company: { crmId: 12 },
                members: [
                    { userId: 25, role: 'signer' },
                    { userId: 42, role: 'assignee' }
                ],
                responsible: { userId: 7 },
                companyProviderUid: 'd4f6b8a1-4c6d-4d8c-9c7c-2d1b1f6d0f2b',
                files: [
                    {
                        fileName: 'contract.pdf',
                        fileType: 'application/pdf',
                        fileContent: 'JVBERi0xLjQKJ...'
                    }
                ],
                regionDocumentType: '12.999',
                externalSettings: {
                    externalId: 'EXT-123',
                    externalDateCreate: '2025-02-18T09:19:34+01:00'
                },
                message: 'Please sign the document'
            }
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
        'sign.b2e.document.send',
        [
            'fields' => [
                'company' => [ 'crmId' => 12 ],
                'members' => [
                    [ 'userId' => 25, 'role' => 'signer' ],
                    [ 'userId' => 42, 'role' => 'assignee' ]
                ],
                'responsible' => [ 'userId' => 7 ],
                'companyProviderUid' => 'd4f6b8a1-4c6d-4d8c-9c7c-2d1b1f6d0f2b',
                'files' => [
                    [
                        'fileName' => 'contract.pdf',
                        'fileType' => 'application/pdf',
                        'fileContent' => 'JVBERi0xLjQKJ...'
                    ]
                ],
                'regionDocumentType' => '12.999',
                'externalSettings' => [
                    'externalId' => 'EXT-123',
                    'externalDateCreate' => '2025-02-18T09:19:34+01:00'
                ],
                'message' => 'Please sign the document'
            ]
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
    res, err := client.Core().Call(ctx, "sign.b2e.document.send", b24.Params{
    	"fields": b24.Params{
    		"company": b24.Params{
    			"crmId": 12,
    		},
    		"members": []b24.Params{
    			{
    				"userId": 25,
    				"role":   "signer",
    			},
    			{
    				"userId": 42,
    				"role":   "assignee",
    			},
    		},
    		"responsible": b24.Params{
    			"userId": 7,
    		},
    		"companyProviderUid": "d4f6b8a1-4c6d-4d8c-9c7c-2d1b1f6d0f2b",
    		"files": []b24.Params{
    			{
    				"fileName":    "contract.pdf",
    				"fileType":    "application/pdf",
    				"fileContent": "JVBERi0xLjQKJ...",
    			},
    		},
    		"regionDocumentType": "12.999",
    		"externalSettings": b24.Params{
    			"externalId":         "EXT-123",
    			"externalDateCreate": "2025-02-18T09:19:34+03:00",
    		},
		"message": "Please sign the document",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sign.b2e.document.send: %w", err)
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
    let params = json!({
        "fields": {
            "company": {"crmId": 12},
            "members": [
                {"userId": 25, "role": "signer"},
                {"userId": 42, "role": "assignee"}
            ],
            "responsible": {"userId": 7},
            "companyProviderUid": "d4f6b8a1-4c6d-4d8c-9c7c-2d1b1f6d0f2b",
            "files": [
                {
                    "fileName": "contract.pdf",
                    "fileType": "application/pdf",
                    "fileContent": std::env::var("B24_FILE_BASE64")?
                }
            ],
            "regionDocumentType": "12.999",
            "externalSettings": {
                "externalId": "EXT-123",
                "externalDateCreate": "2025-02-18T09:19:34+01:00"
            },
            "message": "Please sign the document"
        }
    });
    let result: Value = client.call_json("sign.b2e.document.send", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "uid": "b6f5f1f1-9d20-4b6b-ae0f-2f0a8a0c2b3c",
        "state": {
            "code": "sent",
            "name": "Sent"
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
                    "code": "waiting",
                    "name": "Waiting"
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

Returned only for companies linked to HCM Link ||
|| **employeeId**
[`integer`](../data-types.md) | Employee identifier in HCM Link.

Returned only for companies linked to HCM Link ||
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
[`string`](../data-types.md) | Name of the participant's status ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "BAD_REQUEST",
    "error_description": "[companyProviderUid] field is required"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `403` | `ACCESS_DENIED` | Access denied! User authorization required | The request was made without user authorization ||
|| `403` | `ACCESS_DENIED` | Access denied! | e-Signature for HR is not available on Bitrix24, the application lacks the `sign.b2e` or `crm` scope, or the user does not have permission to create documents in e-Signature for HR. Also occurs if HCM Link data is passed but the `humanresources.hcmlink` scope is not connected ||
|| `400` | `BAD_REQUEST` | [fields] Empty request fields. | `fields` object not provided ||
|| `400` | `BAD_REQUEST` | [companyProviderUid] field is required | `companyProviderUid` not provided, including when `fields` is empty ||
|| `400` | `BAD_REQUEST` | The responsible field is required | `responsible` not provided ||
|| `400` | `BAD_REQUEST` | At least one signing party with role signer is required | No participant with role `signer` in `members` ||
|| `400` | `BAD_REQUEST` | At least one signing party with role assignee is required | No participant with role `assignee` in `members` ||
|| `400` | `BAD_REQUEST` | Invalid role ... | Role provided outside of allowed values ||
|| `400` | `BAD_REQUEST` | Employee ID is required | `employeeId`/`employeeCode` not provided and `userId` not provided ||
|| `400` | `BAD_REQUEST` | Employee with code ... was not found | Employee with specified `employeeCode` not found ||
|| `400` | `BAD_REQUEST` | Employee with ID ... was not found | Employee with specified `employeeId` not found ||
|| `400` | `BAD_REQUEST` | Could not find employee for specified User ID | User by `userId` not found ||
|| `400` | `BAD_REQUEST` | Could not find user for specified employee | User not found for employee ||
|| `400` | `BAD_REQUEST` | At least one file is required to sign the document | `files` array not provided ||
|| `400` | `BAD_REQUEST` | Signing multiple files is currently not supported | More than one file provided in `files` ||
|| `400` | `BAD_REQUEST` | The specified file type is not supported | Unsupported `fileType` specified ||
|| `400` | `BAD_REQUEST` | Invalid file name | Invalid file name ||
|| `400` | `BAD_REQUEST` | Invalid file name. File extension is not specified | File extension not specified ||
|| `400` | `BAD_REQUEST` | The specified file extension is not supported | File extension not supported ||
|| `400` | `BAD_REQUEST` | The specified file type does not match the file extension | `fileType` does not match the extension in `fileName`. For example, `contract.docx` is passed with the MIME type `application/pdf` ||
|| `400` | `BAD_REQUEST` | Region document type is required. Use value '12.999' as a default value | `regionDocumentType` not provided when codes list is available ||
|| `400` | `BAD_REQUEST` | Region document type is not valid. Use value '12.999' as a default value | Unsupported `regionDocumentType` provided ||
|| `400` | `BAD_REQUEST` | Signing provider is not available | Provider not available for the company ||
|| `400` | `BAD_REQUEST` | Signing provider has expired | Signing provider has expired ||
|| `400` | `BAD_REQUEST` | External date create field is required | `externalSettings.externalDateCreate` not provided ||
|| `400` | `BAD_REQUEST` | External ID field is required | `externalSettings.externalId` not provided ||
|| `400` | `BAD_REQUEST` | External date create invalid field value | Invalid date format in `externalSettings.externalDateCreate` ||
|| `400` | `BAD_REQUEST` | External ID maximum length of 255 is exceeded | `externalSettings.externalId` length exceeded ||
|| `400` | `INTERNAL_ERROR` | Internal error | Error sending document or generating response ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./sign-b2e-document-get.md)
- [{#T}](./sign-b2e-hcmlink-document-get.md)
- [{#T}](./sign-b2e-company-provider-list.md)
- [{#T}](./events/on-sign-hcm-link-b2e-document-signed.md)
- [{#T}](./index.md)
