# Get a list of files and folders in the root of the storage disk.storage.getChildren

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`disk`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `disk.storage.getChildren` returns a list of files and folders located in the root of the storage.

{% note info "" %}

Only those files and folders for which the user has "Read" access permission are returned.

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Identifier of the storage.

The identifier can be obtained using the method [disk.storage.getList](./disk-storage-get-list.md).

If you pass a non-numeric value, the method returns `"result": null` without an error ||
|| **filter**
[`array`](../../data-types.md) | Array format:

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
- `%` — LIKE, substring search. The `%` symbol in the filter value does not need to be passed. The search looks for the substring in any position of the string
- `!%` — NOT LIKE, the value does not contain the substring
- `=` — equal, exact match (used by default)
- `!=` — not equal
- `!` — not equal

To filter records by a list of values, pass an array without a prefix: `"ID": [5, 27]`. With the `!` prefix, the array excludes the listed values: `"!ID": [5, 27]`.

The method does not support the `@`, `!@`, `=%`, and `%=` prefixes. It silently drops a condition with such a prefix and returns records without applying that condition.

The list of fields available for filtering can be obtained using the method [disk.folder.getFields](../folder/disk-folder-get-fields.md) ||
|| **order**
[`array`](../../data-types.md) | Array format:

```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n,
}
```

where:
- `field_n` — the name of the field to sort by
- `value_n` — a `string` value equal to:
    - `ASC` — ascending sort
    - `DESC` — descending sort

The list of fields available for sorting can be obtained using the method [disk.folder.getFields](../folder/disk-folder-get-fields.md) ||
|| **start**
[`integer`](../../data-types.md) | This parameter is used to manage pagination.

The page size of results is always static — 50 records.

To select the second page of results, you need to pass the value `50`. To select the third page of results — the value `100`, and so on.

The formula for calculating the `start` parameter value:

`start = (N - 1) * 50`, where `N` — the number of the desired page ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1357,"filter":{"NAME":"%Folder%"},"order":{"NAME":"DESC"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/disk.storage.getChildren
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1357,"filter":{"NAME":"%Folder%"},"order":{"NAME":"DESC"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/disk.storage.getChildren
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each StorageChildItem returned in result[]
    type StorageChildItem = {
      ID: string
      NAME: string
      CODE: string | null
      STORAGE_ID: string
      TYPE: string
      REAL_OBJECT_ID: string
      PARENT_ID: string
      DELETED_TYPE: string
      CREATE_TIME: ISODate | null
      UPDATE_TIME: ISODate | null
      DELETE_TIME: ISODate | null
      CREATED_BY: string
      UPDATED_BY: string
      DELETED_BY: string | null
      DETAIL_URL: string | null
    }

    try {
      // disk.storage.getChildren returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<StorageChildItem[]>({
        method: 'disk.storage.getChildren',
        params: {
          id: 1357,
          filter: {
            NAME: '%Folder%',
          },
          order: {
            NAME: 'DESC',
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
        console.info('Items found:', result.length, result[0]?.NAME)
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
      async function getStorageChildren() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // disk.storage.getChildren returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'disk.storage.getChildren',
            params: {
              id: 1357,
              filter: {
                NAME: '%Folder%',
              },
              order: {
                NAME: 'DESC',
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
          console.info('Items found:', result.length, result[0]?.NAME)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getStorageChildren)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.disk.storage.get_children(
            bitrix_id=1357,
            filter={
                "NAME": "%Folder%",
            },
            order={
                "NAME": "DESC",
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
                'disk.storage.getChildren',
                [
                    'id' => 1357,
                    'filter' => [
                        'NAME' => '%Folder%'
                    ],
                    'order' => [
                        'NAME' => 'DESC'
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
        echo 'Error retrieving children: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "disk.storage.getChildren",
        {
            id: 1357,
            filter: {
                NAME: '%Folder%'
            },
            order: {
                NAME: 'DESC'
            }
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
        'disk.storage.getChildren',
        [
            'id' => 1357,
            'filter' => [
                'NAME' => '%Folder%'
            ],
            'order' => [
                'NAME' => 'DESC'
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
    res, err := client.Core().Call(ctx, "disk.storage.getChildren", b24.Params{
    	"id": 1357,
    	"filter": b24.Params{
    		"NAME": "%Folder%",
    	},
    	"order": b24.Params{
    		"NAME": "DESC",
    	},
    })
    if err != nil {
    	return fmt.Errorf("disk.storage.getChildren: %w", err)
    }

    var items []struct {
    	ID           b24.ID `json:"ID"`
    	Name         string `json:"NAME"`
    	StorageID    b24.ID `json:"STORAGE_ID"`
    	Type         string `json:"TYPE"`
    	RealObjectID b24.ID `json:"REAL_OBJECT_ID"`
    	ParentID     b24.ID `json:"PARENT_ID"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Name)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 1357,
        "filter": {"NAME": "%Folder%"},
        "order": {"NAME": "DESC"}
    });
    let result: Value = client.call_json("disk.storage.getChildren", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": [
        {
            "ID": "8960",
            "NAME": "Folder in folder",
            "CODE": null,
            "STORAGE_ID": "1357",
            "TYPE": "folder",
            "REAL_OBJECT_ID": "8960",
            "PARENT_ID": "8875",
            "DELETED_TYPE": "0",
            "CREATE_TIME": "2026-01-14T15:01:14+02:00",
            "UPDATE_TIME": "2026-01-14T15:01:14+02:00",
            "DELETE_TIME": null,
            "CREATED_BY": "1269",
            "UPDATED_BY": "1269",
            "DELETED_BY": "0",
            "DETAIL_URL": "https://test.bitrix24.com/company/personal/user/1269/disk/path/Folder in folder"
        },
        {
            "ID": "8907",
            "NAME": "Folder",
            "CODE": null,
            "STORAGE_ID": "1357",
            "TYPE": "folder",
            "REAL_OBJECT_ID": "8907",
            "PARENT_ID": "8875",
            "DELETED_TYPE": "0",
            "CREATE_TIME": "2025-12-30T14:16:49+02:00",
            "UPDATE_TIME": "2026-01-21T13:53:51+02:00",
            "DELETE_TIME": null,
            "CREATED_BY": "1269",
            "UPDATED_BY": "1269",
            "DELETED_BY": "0",
            "DETAIL_URL": "https://test.bitrix24.com/company/personal/user/1269/disk/path/Folder"
        },
        {
            "ID": "9035",
            "NAME": "picture.png",
            "CODE": null,
            "STORAGE_ID": "1357",
            "TYPE": "file",
            "PARENT_ID": "8875",
            "DELETED_TYPE": "0",
            "GLOBAL_CONTENT_VERSION": "1",
            "FILE_ID": "32895",
            "SIZE": "1679",
            "CREATE_TIME": "2026-02-02T16:01:59+02:00",
            "UPDATE_TIME": "2026-02-02T16:01:59+02:00",
            "DELETE_TIME": null,
            "CREATED_BY": "1269",
            "UPDATED_BY": "1269",
            "DELETED_BY": null,
            "DOWNLOAD_URL": "https://test.bitrix24.com/rest/download.json?...",
            "DETAIL_URL": "https://test.bitrix24.com/company/personal/user/1269/disk/file/picture.png",
            "IS_PASSWORD_PROTECTED": false
        }
    ],
    "total": 3,
    "time": {
        "start": 1769539624,
        "finish": 1769539624.498846,
        "duration": 0.49884605407714844,
        "processing": 0,
        "date_start": "2026-01-26T14:47:04+02:00",
        "date_finish": "2026-01-26T14:47:04+02:00",
        "operating_reset_at": 1769540224,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`array`](../../data-types.md) | List of files and folders with field descriptions.

An empty array means that the user does not have permission to view the files and folders located in the root of the storage ||
|| **ID**
[`integer`](../../data-types.md) | Identifier of the file/folder ||
|| **NAME**
[`string`](../../data-types.md) | Name of the file/folder ||
|| **CODE**
[`string`](../../data-types.md) | Symbolic code of the file/folder ||
|| **STORAGE_ID**
[`integer`](../../data-types.md) | Identifier of the storage where the file/folder is located ||
|| **TYPE**
[`enum`](../../data-types.md) | Type of the object. Possible values:
- `folder` — folder
- `file` — file ||
|| **REAL_OBJECT_ID**
[`integer`](../../data-types.md) | Object identifier. The field is returned only for a folder when `TYPE = folder` ||
|| **PARENT_ID**
[`integer`](../../data-types.md) | Identifier of the parent folder ||
|| **DELETED_TYPE**
[`enum`](../../data-types.md) | Deletion status of the object. Possible values:
- `0` — not deleted
- `3` — in the trash
- `4` — deleted along with the parent folder ||
|| **GLOBAL_CONTENT_VERSION**
[`integer`](../../data-types.md) | Incremental version counter of the file. The field is returned only for a file when `TYPE = file` ||
|| **FILE_ID**
[`integer`](../../data-types.md) | Internal file identifier. The field is returned only for a file when `TYPE = file` ||
|| **SIZE**
[`integer`](../../data-types.md) | Size of the file in bytes. The field is returned only for a file when `TYPE = file` ||
|| **CREATE_TIME**
[`datetime`](../../data-types.md) | Date and time of file/folder creation ||
|| **UPDATE_TIME**
[`datetime`](../../data-types.md) | Date and time of the last update of the file/folder ||
|| **DELETE_TIME**
[`datetime`](../../data-types.md) | Date and time the file/folder was moved to the trash ||
|| **CREATED_BY**
[`integer`](../../data-types.md) | Identifier of the user who created the file/folder ||
|| **UPDATED_BY**
[`integer`](../../data-types.md) | Identifier of the user who made the last change ||
|| **DELETED_BY**
[`integer`](../../data-types.md) | Identifier of the user who deleted the file/folder ||
|| **DOWNLOAD_URL**
[`string`](../../data-types.md) | Link to download the file. The field is returned only for a file when `TYPE = file` ||
|| **DETAIL_URL**
[`string`](../../data-types.md) \| `null` | Link to open the file or folder in the interface. For objects from app storages and storages of other modules, such as chats or CRM, it is `null` ||
|| **IS_PASSWORD_PROTECTED**
[`boolean`](../../data-types.md) | Indicates whether the file is password-protected. Bitrix24 checks only Word, Excel, and PowerPoint documents in DOCX, XLSX, PPTX, and similar formats. For other files and for documents that have not been checked yet, it is `false`. The field is returned only for a file, when `TYPE = file` ||
|| **total**
[`integer`](../../data-types.md) | Total number of files and folders ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP status: **400**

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
|| `ERROR_ARGUMENT` | Invalid value of parameter {Parameter #0} | The required parameter `id` is not specified ||
|| `ERROR_NOT_FOUND` | Could not find entity with id `X` | The storage with the specified `id` was not found ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./disk-storage-add-folder.md)
- [{#T}](./disk-storage-get-fields.md)
- [{#T}](./disk-storage-get-for-app.md)
- [{#T}](./disk-storage-get-list.md)
- [{#T}](./disk-storage-get-types.md)
- [{#T}](./disk-storage-get.md)
- [{#T}](./disk-storage-rename.md)
- [{#T}](./disk-storage-upload-file.md)
