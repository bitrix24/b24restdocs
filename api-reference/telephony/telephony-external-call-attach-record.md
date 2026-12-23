# Attach a Record to a Completed Call telephony.externalCall.attachRecord

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`telephony`](../scopes/permissions.md)
>
> Who can execute the method: any user

The method `telephony.externalCall.attachRecord` attaches a record to a completed call and to the CRM activity of the call.

Call this method after [telephony.externalCall.finish](./telephony-external-call-finish.md) when the record is ready.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **CALL_ID***
[`string`](../data-types.md) | The identifier of the call from the method [telephony.externalCall.register](./telephony-external-call-register.md).

If the method is called again for the same call, the new record will replace the previously attached one. ||
|| **RECORD_URL**
[`string`](../data-types.md) | The URL of the record on an external server. Bitrix24 downloads the file from the link. If this parameter is provided, `FILE_CONTENT` is ignored.

It is recommended to use this only if the file is reliably and quickly accessible.

URL requirements:
- the scheme is `http` or `https`
- all IP addresses of the domain, both IPv4 and IPv6, are public. If at least one address is non-public, for example a local network address, `127.0.0.1`, or `100.64.0.0/10`, Bitrix24 does not download the file and the method returns an error
- the URL contains a domain name. An IPv6 address in place of a domain name is not supported
- no more than 5 redirects. The address of each redirect is checked against the same rules

To attach a record stored on an internal network, pass it in `FILE_CONTENT` or upload it via `uploadUrl`.

Supported file formats:
- `mp3`
- `wav`
- `flac`

The file size is limited to 512 MB ||
|| **FILENAME**
[`string`](../data-types.md) | The name of the record file. Required if `RECORD_URL` is not provided.

If `FILE_CONTENT` is provided, possible extensions:
- `wav`
- `mp3`

If `FILE_CONTENT` is not provided, the extension is checked when the file is uploaded via `uploadUrl`: only `wav` and `mp3` are allowed

If `RECORD_URL` is provided:
- if `FILENAME` is not provided, the name is taken from the URL
- if the extension is not `mp3`, `wav`, or `flac`, it is replaced based on the file content type ||
|| **FILE_CONTENT**
[`string`](../data-types.md) | The file in [Base64](../files/how-to-upload-files.md) encoding. ||
|#

{% note info "" %}

The method works in three modes:
- `RECORD_URL` is provided — Bitrix24 downloads the file from the link, and `FILE_ID` is returned in the response
- `FILENAME` and `FILE_CONTENT` are provided — the file is attached immediately, and `FILE_ID` is returned in the response
- `FILENAME` is provided without `FILE_CONTENT` — the method returns `uploadUrl` and `fieldName` for uploading the file in a separate request

If neither `RECORD_URL` nor `FILENAME` is provided, the method returns an error

{% endnote %}

{% note warning "" %}

The method runs synchronously. The response is returned after the file is saved and attached to the call and the CRM activity:
- if `RECORD_URL` is provided, the method first downloads the file from the link. The response time depends on the file size and the speed of the server hosting the record
- if the file is uploaded via `uploadUrl`, it is saved and attached during the upload request. The response to that request is also returned after the file is saved

There is no parameter for deferred attachment in the background. Set a request timeout with a generous margin on the integration side. If the request times out or fails, call the method again: the new record will replace the previously attached one

{% endnote %}

## Code Examples

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"CALL_ID":"externalCall.716f1cb73def9700a23842adf9c4c568.1773130779","FILENAME":"call-001.mp3","FILE_CONTENT":"SUQzAwAAAAAiVVRJVDI...AAAAAAAAAAAAP8="}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/telephony.externalCall.attachRecord
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"CALL_ID":"externalCall.716f1cb73def9700a23842adf9c4c568.1773130779","FILENAME":"call-001.mp3","FILE_CONTENT":"SUQzAwAAAAAiVVRJVDI...AAAAAAAAAAAAP8=","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/telephony.externalCall.attachRecord
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type AttachRecordResult = {
      FILE_ID?: number
      uploadUrl?: string
      fieldName?: string
    }

    try {
      const response = await $b24.actions.v2.call.make<AttachRecordResult>({
        method: 'telephony.externalCall.attachRecord',
        params: {
          CALL_ID: 'externalCall.716f1cb73def9700a23842adf9c4c568.1773130779',
          FILENAME: 'call-001.mp3',
          FILE_CONTENT: 'SUQzAwAAAAAiVVRJVDI...AAAAAAAAAAAAP8=',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('FILE_ID:', result.FILE_ID, 'uploadUrl:', result.uploadUrl, 'fieldName:', result.fieldName)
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
      async function attachRecord() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'telephony.externalCall.attachRecord',
            params: {
              CALL_ID: 'externalCall.716f1cb73def9700a23842adf9c4c568.1773130779',
              FILENAME: 'call-001.mp3',
              FILE_CONTENT: 'SUQzAwAAAAAiVVRJVDI...AAAAAAAAAAAAP8=',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('FILE_ID:', result.FILE_ID, 'uploadUrl:', result.uploadUrl, 'fieldName:', result.fieldName)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', attachRecord)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.telephony.external_call.attach_record(
            call_id="externalCall.716f1cb73def9700a23842adf9c4c568.1773130779",
            filename="call-001.mp3",
            file_content="SUQzAwAAAAAiVVRJVDI...AAAAAAAAAAAAP8=",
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
                'telephony.externalCall.attachRecord',
                [
                    'CALL_ID' => 'externalCall.716f1cb73def9700a23842adf9c4c568.1773130779',
                    'FILENAME' => 'call-001.mp3',
                    'FILE_CONTENT' => 'SUQzAwAAAAAiVVRJVDI...AAAAAAAAAAAAP8='
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error attaching record: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "telephony.externalCall.attachRecord",
        {
            CALL_ID: 'externalCall.716f1cb73def9700a23842adf9c4c568.1773130779',
            FILENAME: 'call-001.mp3',
            FILE_CONTENT: 'SUQzAwAAAAAiVVRJVDI...AAAAAAAAAAAAP8='
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error(), result.error_description());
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
        'telephony.externalCall.attachRecord',
        [
            'CALL_ID' => 'externalCall.716f1cb73def9700a23842adf9c4c568.1773130779',
            'FILENAME' => 'call-001.mp3',
            'FILE_CONTENT' => 'SUQzAwAAAAAiVVRJVDI...AAAAAAAAAAAAP8='
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "telephony.externalCall.attachRecord", b24.Params{
    	"CALL_ID":      "externalCall.716f1cb73def9700a23842adf9c4c568.1773130779",
    	"FILENAME":     "call-001.mp3",
    	"FILE_CONTENT": "SUQzAwAAAAAiVVRJVDI...AAAAAAAAAAAAP8=",
    })
    if err != nil {
    	return fmt.Errorf("telephony.externalCall.attachRecord: %w", err)
    }

    var item struct {
    	FileID b24.ID `json:"FILE_ID"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.FileID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "CALL_ID": "externalCall.716f1cb73def9700a23842adf9c4c568.1773130779",
        "FILENAME": "call-001.mp3",
        "FILE_CONTENT": std::env::var("B24_FILE_BASE64")?
    });
    let result: Value = client.call_json("telephony.externalCall.attachRecord", &params).await?;
    ```

{% endlist %}

## Response Handling

#### If RECORD_URL or both FILENAME and FILE_CONTENT are provided

HTTP status: **200**

```json
{
    "result": {
        "FILE_ID": 9079
    },
    "time": {
        "start": 1773134738,
        "finish": 1773134740.398239,
        "duration": 2.3982388973236084,
        "processing": 2,
        "date_start": "2026-03-10T12:25:38+01:00",
        "date_finish": "2026-03-10T12:25:40+01:00",
        "operating_reset_at": 1773135338,
        "operating": 1.9444890022277832
    }
}
```

#### If FILENAME is provided without FILE_CONTENT

```json
{
    "result": {
        "uploadUrl": "https://test.bitrix24.com/rest/upload.json?auth=a1b2c3d4e5f6a7b8c9d0...&token=telephony%7Ca1b2c3...",
        "fieldName": "file"
    },
    "time": {
        "start": 1773134240,
        "finish": 1773134240.377464,
        "duration": 0.37746405601501465,
        "processing": 0,
        "date_start": "2026-03-10T12:17:20+01:00",
        "date_finish": "2026-03-10T12:17:20+01:00",
        "operating_reset_at": 1773134840,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../data-types.md) | The root element of the response [(detailed description)](#result) ||
|| **time**
[`time`](../data-types.md#time) | Information about the request execution time ||
|#

#### Object result {#result}

#|
|| **Name**
`type` | **Description** ||
|| **FILE_ID**
[`integer`](../data-types.md) | The identifier of the attached file. Returned if `RECORD_URL` is provided or if `FILENAME` and `FILE_CONTENT` are provided ||
|| **uploadUrl**
[`string`](../data-types.md) | The URL for uploading the file in a separate request. Returned if `FILENAME` is provided without `FILE_CONTENT` ||
|| **fieldName**
[`string`](../data-types.md) | The name of the file field in the upload request to `uploadUrl`. Returned together with `uploadUrl` ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "",
    "error_description": "Required parameters are not set. Request should contain or URL or FILENAME parameter"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | Required parameters are not set. Request should contain or URL or FILENAME parameter | Neither `RECORD_URL` nor `FILENAME` was provided ||
|| `400` | Empty value | Call is not found in the statistic table. Looks like it is not finished yet. | The call was not found in the statistics. Ensure that the call is completed. Checked before the other parameters ||
|| `400` | Empty value | File name is empty | Empty `FILENAME` ||
|| `400` | Empty value | Wrong file extension. Only wav and mp3 are allowed | Invalid file extension in `FILENAME` when `FILE_CONTENT` is provided ||
|| `400` | Empty value | File content is empty. | Empty `FILE_CONTENT` ||
|| `400` | Empty value | File content is not properly encoded. Base64 encoding is expected. | `FILE_CONTENT` was not provided in Base64 format ||
|| `400` | Empty value | Record URL could not be parsed. | Invalid `RECORD_URL` ||
|| `400` | Empty value | Record URL scheme must be http or https. | `RECORD_URL` uses a scheme other than `http` or `https` ||
|| `400` | Empty value | Record URL host is empty. | `RECORD_URL` does not contain a domain name ||
|| `400` | Empty value | Record URL host could not be converted to punycode. | The domain in `RECORD_URL` could not be converted to punycode ||
|| `400` | Empty value | Record URL host could not be resolved to any address. | The domain in `RECORD_URL` could not be resolved to an IP address. Check the URL and retry the request later ||
|| `400` | Empty value | The record URL host did not resolve to a usable address. | No address suitable for connection could be obtained for the domain in `RECORD_URL` ||
|| `400` | Empty value | Record URL resolves to a non-public address and was blocked. | At least one IP address of the domain in `RECORD_URL` or in a redirect is non-public, for example a local network address. Check the domain's A and AAAA records and the redirect addresses. To attach a record stored on an internal network, pass it in `FILE_CONTENT` or upload it via `uploadUrl` ||
|| `400` | Empty value | The record URL uses an IPv6 literal host, which is not supported by this environment. | `RECORD_URL` contains an IPv6 address in place of a domain name ||
|| `400` | Empty value | The record URL host resolves only to IPv6 addresses; downloading from IPv6-only hosts is not supported by this environment. | The domain in `RECORD_URL` has only IPv6 addresses ||
|| `400` | Empty value | Maximum number of redirects has been reached. | The URL in `RECORD_URL` redirects more than 5 times ||
|| `400` | Empty value | {code}: {message} | The file at `RECORD_URL` could not be downloaded, for example, the server is unavailable or the request timed out. The code and message are passed by the HTTP client ||
|| `400` | Empty value | Server returns HTTP error code {N} | The server in `RECORD_URL` returned an HTTP status other than `200` ||
|| `400` | Empty value | Invalid file type | The file at `RECORD_URL` or in `FILE_CONTENT` is not an audio file. The error message depends on the account language ||
|| `400` | Empty value | Unknown error encountered while saving file. | The file from `FILE_CONTENT` could not be saved ||
|| `400` | Empty value | Could not create temporary directory | A temporary folder for the file from `RECORD_URL` could not be created ||
|| `400` | Empty value | Disk module is not installed | The Drive module is not installed on the account ||
|| `400` | Empty value | Could not create shared folder for call records | A folder for call recordings could not be created on Drive ||
|| `400` | Empty value | CRM is not installed | The CRM module is not installed on the account ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./telephony-external-call-register.md)
- [{#T}](./telephony-external-call-finish.md)
- [{#T}](./telephony-call-attach-transcription.md)
