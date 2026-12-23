# List of File Versions for disk.file.getVersions

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`disk`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "Read" access permission for the specified file

The method `disk.file.getVersions` returns a list of file versions.

Versions are returned in descending order of creation date.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Identifier of the file.

The identifier can be obtained using the method [disk.storage.getChildren](../storage/disk-storage-get-children.md) if the file is located at the root of the storage, and using the method [disk.folder.getChildren](../folder/disk-folder-get-children.md) if the file is located in a folder ||
|| **filter**
[`array`](../../data-types.md) | An array in the following format:

```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```

where:
- `field_n` — the name of the field to filter by
- `value_n` — the filter value

You can add a prefix to the keys `field_n` to specify the filter operation.
Possible prefix values:
- `>=` — greater than or equal to
- `>` — greater than
- `<=` — less than or equal to
- `<` — less than
- `><` — between, an array of two values is passed as the value
- `!><` — not between, an array of two values is passed as the value
- `%` — LIKE, substring search. The `%` symbol should not be included in the filter value. The search looks for the substring at any position in the string
- `!%` — NOT LIKE, the value does not contain the substring
- `=` — equal, exact match (used by default)
- `!=` — not equal
- `!` — not equal

To filter records by a list of values, pass an array without a prefix: `"ID": [5, 27]`. With the `!` prefix, the array excludes the listed values: `"!ID": [5, 27]`.

The method does not support the `@`, `!@`, `=%`, and `%=` prefixes. It silently drops a condition with such a prefix and returns records without applying that condition.

Available fields for filtering:

- `ID` — version identifier
- `SIZE` — size of the version in bytes
- `NAME` — name of the file at the time the version was created
- `CREATE_TIME` — time of version creation
- `CREATED_BY` — identifier of the user who created the version
||
|| **start**
[`integer`](../../data-types.md) | This parameter is used for managing pagination.

The page size for results is always static — 50 records.

To select the second page of results, you need to pass the value `50`. To select the third page of results — the value `100`, and so on.

The formula for calculating the `start` parameter value:

`start = (N - 1) * 50`, where `N` — the desired page number ||
|#

## Code Examples

{% include [Footnote on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":9043,"filter":{"NAME":"%test%"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/disk.file.getVersions
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":9043,"filter":{"NAME":"%test%"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/disk.file.getVersions
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each FileVersion returned in result[]
    type FileVersion = {
      ID: string
      OBJECT_ID: string
      SIZE: string
      NAME: string
      GLOBAL_CONTENT_VERSION: string
      CREATE_TIME: ISODate | null
      CREATED_BY: string
      DOWNLOAD_URL: string
    }

    try {
      // disk.file.getVersions returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<FileVersion[]>({
        method: 'disk.file.getVersions',
        params: {
          id: 9043,
          filter: {
            NAME: '%test%',
          },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('File versions:', result.length, result)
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
      async function getFileVersions() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // disk.file.getVersions returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'disk.file.getVersions',
            params: {
              id: 9043,
              filter: {
                NAME: '%test%',
              },
              start: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('File versions:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getFileVersions)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.disk.file.get_versions(
            bitrix_id=9043,
            filter={
                "NAME": "%test%",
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
        $response = $b24Service
            ->core
            ->call(
                'disk.file.getVersions',
                [
                    'id' => 9043,
                    'filter' => [
                        'NAME' => '%test%'
                    ]
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
        processData($result);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching file versions: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "disk.file.getVersions",
        {
            id: 9043,
            filter: {
                NAME: '%test%'
            },
        },
        function (result)
        {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'disk.file.getVersions',
        [
            'id' => 9043,
            'filter' => [
                'NAME' => '%test%'
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "disk.file.getVersions", b24.Params{
    	"id": 9043,
    	"filter": b24.Params{
    		"NAME": "%test%",
    	},
    })
    if err != nil {
    	return fmt.Errorf("disk.file.getVersions: %w", err)
    }

    var items []struct {
    	ID                   b24.ID `json:"ID"`
    	ObjectID             b24.ID `json:"OBJECT_ID"`
    	Size                 string `json:"SIZE"`
    	Name                 string `json:"NAME"`
    	GlobalContentVersion string `json:"GLOBAL_CONTENT_VERSION"`
    	CreateTime           string `json:"CREATE_TIME"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.ObjectID)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 9043, "filter": {"NAME": "%test%"}});
    let result: Value = client.call_json("disk.file.getVersions", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": [
        {
            "ID": "7201",
            "OBJECT_ID": "9043",
            "SIZE": "21796",
            "NAME": "Test №2.docx",
            "GLOBAL_CONTENT_VERSION": "5",
            "CREATE_TIME": "2026-02-17T12:21:22+02:00",
            "CREATED_BY": "1271",
            "IS_PASSWORD_PROTECTED": false,
            "DOWNLOAD_URL": "https://test.bitrix24.com/rest/download.json?..."
        },
        {
            "ID": "7199",
            "OBJECT_ID": "9043",
            "SIZE": "21756",
            "NAME": "test.docx",
            "GLOBAL_CONTENT_VERSION": "3",
            "CREATE_TIME": "2026-02-17T12:15:06+02:00",
            "CREATED_BY": "1269",
            "IS_PASSWORD_PROTECTED": false,
            "DOWNLOAD_URL": "https://test.bitrix24.com/rest/download.json?..."
        }
    ],
    "total": 2,
    "time": {
        "start": 1771320110,
        "finish": 1771320110.716905,
        "duration": 0.7169051170349121,
        "processing": 0,
        "date_start": "2026-02-17T12:21:50+02:00",
        "date_finish": "2026-02-17T12:21:50+02:00",
        "operating_reset_at": 1771320710,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`array`](../../data-types.md) | List of file versions.

An empty array means there are no versions that meet the filter criteria ||
|| **ID**
[`integer`](../../data-types.md) | Version identifier ||
|| **OBJECT_ID**
[`integer`](../../data-types.md) | Identifier of the file to which the version belongs ||
|| **SIZE**
[`integer`](../../data-types.md) | Size of the version in bytes ||
|| **NAME**
[`string`](../../data-types.md) | Name of the file at the time the version was created ||
|| **GLOBAL_CONTENT_VERSION**
[`integer`](../../data-types.md) | Incremental version counter for the file ||
|| **CREATE_TIME**
[`datetime`](../../data-types.md) | Date and time the version was created ||
|| **CREATED_BY**
[`integer`](../../data-types.md) | Identifier of the user who created the version ||
|| **IS_PASSWORD_PROTECTED**
[`boolean`](../../data-types.md) | Indicates whether the file version is password-protected. Bitrix24 checks only Word, Excel, and PowerPoint documents in DOCX, XLSX, PPTX, and similar formats. For other files and for documents that have not been checked yet, it is `false` ||
|| **DOWNLOAD_URL**
[`string`](../../data-types.md) | Link to download the version ||
|| **total**
[`integer`](../../data-types.md) | Total number of file versions ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error":"ERROR_ARGUMENT",
    "error_description":"Invalid value of parameter {Parameter #0}"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `ERROR_ARGUMENT` | Invalid value of parameter {Parameter #0} | The required parameter `id` is missing ||
|| `ERROR_NOT_FOUND` | Could not find entity with id `X` | The file with the specified `id` was not found ||
|| `ACCESS_DENIED` | Access denied | Insufficient permissions to retrieve file versions ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./disk-file-copy-to.md)
- [{#T}](./disk-file-delete.md)
- [{#T}](./disk-file-get-external-link.md)
- [{#T}](./disk-file-get-fields.md)
- [{#T}](./disk-file-get.md)
- [{#T}](./disk-file-mark-deleted.md)
- [{#T}](./disk-file-move-to.md)
- [{#T}](./disk-file-rename.md)
- [{#T}](./disk-file-restore-from-version.md)
- [{#T}](./disk-file-restore.md)
- [{#T}](./disk-file-search.md)
- [{#T}](./disk-file-upload-version.md)
