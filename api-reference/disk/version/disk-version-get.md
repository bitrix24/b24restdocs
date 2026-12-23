# Get File Version disk.version.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`disk`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "Read" access permission for the required file

The method `disk.version.get` returns the version of a file.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id*** 
[`integer`](../../data-types.md) | Identifier of the file version.

The identifier can be obtained using the method [disk.file.getVersions](../file/disk-file-get-versions.md) ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":7169}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/disk.version.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":7169,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/disk.version.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type DiskVersionGetResult = {
      ID: string
      OBJECT_ID: string
      SIZE: string
      NAME: string
      GLOBAL_CONTENT_VERSION: string
      CREATE_TIME: ISODate
      CREATED_BY: string
      DOWNLOAD_URL: string
    }

    try {
      const response = await $b24.actions.v2.call.make<DiskVersionGetResult>({
        method: 'disk.version.get',
        params: {
          id: 7169,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Version:', result.ID, 'File:', result.NAME, 'Size:', result.SIZE, 'Created:', result.CREATE_TIME)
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
      async function getVersion() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'disk.version.get',
            params: {
              id: 7169,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Version:', result.ID, 'File:', result.NAME, 'Size:', result.SIZE, 'Created:', result.CREATE_TIME)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getVersion)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.disk.version.get(
            bitrix_id=7169,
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
                'disk.version.get',
                [
                    'id' => 7169
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching disk version: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'disk.version.get',
        {
            id: 7169
        },
        function (result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'disk.version.get',
        [
            'id' => 7169
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "disk.version.get", b24.Params{
    	"id": 7169,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("disk.version.get: %w", err)
    }

    var item struct {
    	ID                   b24.ID `json:"ID"`
    	ObjectID             b24.ID `json:"OBJECT_ID"`
    	Size                 string `json:"SIZE"`
    	Name                 string `json:"NAME"`
    	GlobalContentVersion string `json:"GLOBAL_CONTENT_VERSION"`
    	CreateTime           string `json:"CREATE_TIME"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.ObjectID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 7169});
    let result: Value = client.call_json("disk.version.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "ID": "7169",
        "OBJECT_ID": "8903",
        "SIZE": "52486",
        "NAME": "Picture.png",
        "GLOBAL_CONTENT_VERSION": "1",
        "CREATE_TIME": "2025-12-23T10:30:01+01:00",
        "CREATED_BY": "1269",
        "IS_PASSWORD_PROTECTED": false,
        "DOWNLOAD_URL": "https://test.bitrix24.com/rest/download.json?auth=a1b2c3d4e5f6a7b8c9d0...&token=disk%7Ca1b2c3..."
    },
    "time": {
        "start": 1766496433,
        "finish": 1766496433.618999,
        "duration": 0.6189990043640137,
        "processing": 0,
        "date_start": "2025-12-23T14:27:13+01:00",
        "date_finish": "2025-12-23T14:27:13+01:00",
        "operating_reset_at": 1766497033,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object containing version data [(detailed description)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../../data-types.md) | Identifier of the version ||
|| **OBJECT_ID**
[`integer`](../../data-types.md) | Identifier of the file to which the version belongs ||
|| **SIZE**
[`integer`](../../data-types.md) | Size of the version in bytes ||
|| **NAME**
[`string`](../../data-types.md) | Name of the file at the time the version was created ||
|| **GLOBAL_CONTENT_VERSION**
[`integer`](../../data-types.md) | Incremental version counter of the file ||
|| **CREATE_TIME**
[`string`](../../data-types.md) | Creation time of the version ||
|| **CREATED_BY**
[`integer`](../../data-types.md) | Identifier of the user who created the version ||
|| **IS_PASSWORD_PROTECTED**
[`boolean`](../../data-types.md) | Indicates whether the file version is password-protected. Bitrix24 checks only Word, Excel, and PowerPoint documents in DOCX, XLSX, PPTX, and similar formats. For other files and for documents that have not been checked yet, it is `false` ||
|| **DOWNLOAD_URL**
[`string`](../../data-types.md) | Link to download the version ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error":"ERROR_ARGUMENT",
    "error_description":"Invalid value of parameter { Parameter #0 [ <required> $id ] }."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_ARGUMENT` | Invalid value of parameter { Parameter #0 [ <required> $id ] }. | The `id` parameter is missing ||
|| `400` | `ERROR_NOT_FOUND` | Could not find entity with id 'X'. | A version with the specified `id` was not found, or the `id` value cannot be matched to an existing version ||
|| `403` | `ACCESS_DENIED` | Access denied! | Insufficient permission to read the file ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](../file/disk-file-get-versions.md)
- [{#T}](../file/disk-file-get.md)
- [{#T}](../index.md)
