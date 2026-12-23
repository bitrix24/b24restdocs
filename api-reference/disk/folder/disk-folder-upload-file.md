# Upload a New File to the Specified Folder disk.folder.uploadFile

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`disk`](../../scopes/permissions.md)
>
> Who can execute the method: a user with "Add" access permission for the required folder

The method `disk.folder.uploadFile` uploads a new file to the specified folder.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Identifier of the folder where the file needs to be uploaded.

The identifier can be obtained using the method [disk.storage.getChildren](../storage/disk-storage-get-children.md) if the folder is in the root of the storage, and using the method [disk.folder.getChildren](./disk-folder-get-children.md) if the folder is in another folder
||
|| **data**
[`object`](../../data-types.md) | New file parameters [(detailed description)](#data)

Optional if the file is uploaded via URL rather than directly. An example of uploading a file via URL is provided [below](#uploadurl) ||
|| **fileContent**
[`array`](../../data-types.md) | An array containing the file name and a string with [Base64](../../files/how-to-upload-files.md).

If the parameter is not provided, the method does not upload the file but returns the upload URL `uploadUrl` and the form field name `field` ||
|| **rights**
[`array`](../../data-types.md) | An array of access permissions for the uploaded file. Each item contains:

- `ACCESS_CODE` — a non-empty string of up to 50 characters containing the access recipient code, for example, `U35`
- `TASK_ID` — an integer identifier of an existing access level
- `NEGATIVE` — an optional boolean flag for a deny permission. String values `true`, `yes`, and `on` specify a deny permission

User categories:
- `U` — user
- `*` — all users
- `D` — all department employees
- `DR` — all department employees with subdivisions

The list of available `TASK_ID` identifiers for setting permissions can be obtained using the method [disk.rights.getTasks](../rights/disk-rights-get-tasks.md).

Additional fields, including `DOMAIN` and `OBJECT_ID`, are ignored ||
|| **generateUniqueName**
[`boolean`](../../data-types.md) | Generate a unique file name if a file with that name already exists. For example, file (1).docx.

Possible values:
- `true` — generate
- `false` — do not generate

Default is `false` ||
|#

### data Parameter {#data}

#|
|| **Name**
`type` | **Description** ||
|| **NAME**
[`string`](../../data-types.md) | File name. Required for direct upload. The maximum length is 255 characters. The name must not contain characters prohibited in file names ||
|#

## Code Examples

{% include [Footnote on examples](../../../_includes/examples.md) %}

### Direct File Upload

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":8930,"data":{"NAME":"test.png"},"fileContent":["test.png","iVBORw0KGgoAAAANSUhEUgAAAD4AAABDCAYAAADEfbZbAAAACXBIWXMAABJ0AAASdAHeZh94...rk5CYII="],"generateUniqueName":true,"rights":[{"TASK_ID":75,"ACCESS_CODE":"U1271"}]}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/disk.folder.uploadFile
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":8930,"data":{"NAME":"test.png"},"fileContent":["test.png","iVBORw0KGgoAAAANSUhEUgAAAD4AAABDCAYAAADEfbZbAAAACXBIWXMAABJ0AAASdAHeZh94...rk5CYII="],"generateUniqueName":true,"rights":[{"TASK_ID":75,"ACCESS_CODE":"U1271"}],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/disk.folder.uploadFile
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type UploadFileResult = {
      ID: number
      NAME: string
      CODE: string | null
      STORAGE_ID: string
      TYPE: string
      PARENT_ID: string
      DELETED_TYPE: number
      GLOBAL_CONTENT_VERSION: number
      FILE_ID: number
      SIZE: string
      CREATE_TIME: ISODate
      UPDATE_TIME: ISODate
      DELETE_TIME: ISODate | null
      CREATED_BY: string
      UPDATED_BY: string
      DELETED_BY: string | null
      DOWNLOAD_URL: string
      DETAIL_URL: string | null
    }

    try {
      const response = await $b24.actions.v2.call.make<UploadFileResult>({
        method: 'disk.folder.uploadFile',
        params: {
          id: 8930,
          data: {
            NAME: 'test.png',
          },
          fileContent: [
            'test.png',
            'iVBORw0KGgoAAAANSUhEUgAAAD4AAABDCAYAAADEfbZbAAAACXBIWXMAABJ0AAASdAHeZh94...rk5CYII=',
          ],
          generateUniqueName: true,
          rights: [
            {
              TASK_ID: 75,
              ACCESS_CODE: 'U1271',
            },
          ],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Uploaded file:', result.ID, result.NAME, result.DOWNLOAD_URL)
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
      async function uploadFile() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'disk.folder.uploadFile',
            params: {
              id: 8930,
              data: {
                NAME: 'test.png',
              },
              fileContent: [
                'test.png',
                'iVBORw0KGgoAAAANSUhEUgAAAD4AAABDCAYAAADEfbZbAAAACXBIWXMAABJ0AAASdAHeZh94...rk5CYII=',
              ],
              generateUniqueName: true,
              rights: [
                {
                  TASK_ID: 75,
                  ACCESS_CODE: 'U1271',
                },
              ],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Uploaded file:', result.ID, result.NAME, result.DOWNLOAD_URL)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', uploadFile)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.disk.folder.upload_file(
            bitrix_id=8930,
            data={
                "NAME": "test.png",
            },
            file_content=[
                "test.png",
                "iVBORw0KGgoAAAANSUhEUgAAAD4AAABDCAYAAADEfbZbAAAACXBIWXMAABJ0AAASdAHeZh94...rk5CYII=",
            ],
            generate_unique_name=True,
            rights=[
                {
                    "TASK_ID": 75,
                    "ACCESS_CODE": "U1271",
                },
            ],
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
                'disk.folder.uploadFile',
                [
                    'id' => 8930,
                    'data' => [
                        'NAME' => 'test.png'
                    ],
                    'fileContent' => [
                        'test.png',
                        'iVBORw0KGgoAAAANSUhEUgAAAD4AAABDCAYAAADEfbZbAAAACXBIWXMAABJ0AAASdAHeZh94...rk5CYII='
                    ],
                    'generateUniqueName' => true,
                    'rights' => [
                        [
                            'TASK_ID' => 75,
                            'ACCESS_CODE' => 'U1271'
                        ]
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
        echo 'Error uploading file: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "disk.folder.uploadFile",
        {
            id: 8930,
            data: {
                NAME: "test.png"
            },
            fileContent: [
            'test.png',
            'iVBORw0KGgoAAAANSUhEUgAAAD4AAABDCAYAAADEfbZbAAAACXBIWXMAABJ0AAASdAHeZh94...rk5CYII=',
            ],
            generateUniqueName: true,
            rights: [
                {
                    TASK_ID: 75,
                    ACCESS_CODE: 'U1271'
                }
            ]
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
        'disk.folder.uploadFile',
        [
            'id' => 8930,
            'data' => [
                'NAME' => 'test.png'
            ],
            'fileContent' => [
                'test.png',
                'iVBORw0KGgoAAAANSUhEUgAAAD4AAABDCAYAAADEfbZbAAAACXBIWXMAABJ0AAASdAHeZh94...rk5CYII='
            ],
            'generateUniqueName' => true,
            'rights' => [
                [
                    'TASK_ID' => 75,
                    'ACCESS_CODE' => 'U1271'
                ]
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
    res, err := client.Core().Call(ctx, "disk.folder.uploadFile", b24.Params{
    	"id": 8930,
    	"data": b24.Params{
    		"NAME": "test.png",
    	},
    	"fileContent":        []string{"test.png", "iVBORw0KGgoAAAANSUhEUgAAAD4AAABDCAYAAADEfbZbAAAACXBIWXMAABJ0AAASdAHeZh94...rk5CYII="},
    	"generateUniqueName": true,
    	"rights": []b24.Params{
    		{
    			"TASK_ID":     75,
    			"ACCESS_CODE": "U1271",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("disk.folder.uploadFile: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 8930,
        "data": {"NAME": "test.png"},
        "fileContent": ["test.png", std::env::var("B24_FILE_BASE64")?],
        "generateUniqueName": true,
        "rights": [{"TASK_ID": 75, "ACCESS_CODE": "U1271"}]
    });
    let result: Value = client.call_json("disk.folder.uploadFile", &params).await?;
    ```

{% endlist %}

### Uploading a File via URL {#uploadurl}

1. Call the method and pass only the `ID` of the folder.

    {% list tabs %}

    - cURL (Webhook)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"id":8930}' \
        https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/disk.folder.uploadFile
        ```

    - cURL (OAuth)

        ```bash
        curl -X POST \
        -H "Content-Type: application/json" \
        -H "Accept: application/json" \
        -d '{"id":8930,"auth":"**put_access_token_here**"}' \
        https://**put_your_bitrix24_address**/rest/disk.folder.uploadFile
        ```

    - JS (TS)

        ```ts
        // This snippet is an ES module: top-level await requires type="module" or a bundler.
        // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
        import { Text } from '@bitrix24/b24jssdk'
        import type { B24Frame } from '@bitrix24/b24jssdk'

        declare const $b24: B24Frame

        // Shape of the payload returned in result (match the "response handling" section of the page)
        type GetUploadUrlResult = {
          field: string
          uploadUrl: string
        }

        try {
          const response = await $b24.actions.v2.call.make<GetUploadUrlResult>({
            method: 'disk.folder.uploadFile',
            params: {
              id: 8930,
            },
            requestId: Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
          } else {
            const result = response.getData()!.result
            console.info('Upload URL:', result.uploadUrl, 'field:', result.field)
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
          async function getUploadUrl() {
            try {
              // Initialize the SDK inside a Bitrix24 frame
              const $b24 = await B24Js.initializeB24Frame()

              const response = await $b24.actions.v2.call.make({
                method: 'disk.folder.uploadFile',
                params: {
                  id: 8930,
                },
                requestId: B24Js.Text.getUuidRfc4122()
              })

              // The payload is available only on a successful response
              if (!response.isSuccess) {
                console.error(response.getErrorMessages().join('; '))
                return
              }

              const result = response.getData().result
              console.info('Upload URL:', result.uploadUrl, 'field:', result.field)
            } catch (error) {
              // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
              console.error(error)
            }
          }

          document.addEventListener('DOMContentLoaded', getUploadUrl)
        </script>
        ```

    - Python

        ```python
        from b24pysdk.errors import BitrixAPIError, BitrixSDKException

        try:
            bitrix_response = client.disk.folder.upload_file(
                bitrix_id=8930,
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
                    'disk.folder.uploadFile',
                    [
                        'id' => 8930
                    ]
                );

            $result = $response
                ->getResponseData()
                ->getResult();

            echo 'Success: ' . print_r($result, true);
            processData($result);

        } catch (Throwable $e) {
            error_log($e->getMessage());
            echo 'Error uploading file: ' . $e->getMessage();
        }
        ```

    - BX24.js

        ```js
        BX24.callMethod(
            "disk.folder.uploadFile",
            {
                id: 8930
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
            'disk.folder.uploadFile',
            [
                'id' => 8930
            ]
        );

        echo '<PRE>';
        print_r($result);
        echo '</PRE>';
        ```

    - Go

        ```go
        // client and ctx are already created — see the Go SDK section
        res, err := client.Core().Call(ctx, "disk.folder.uploadFile", b24.Params{
        	"id": 8930,
        })
        if err != nil {
        	return fmt.Errorf("disk.folder.uploadFile: %w", err)
        }

        // The response arrives as json.RawMessage — unmarshal it
        // into a struct matching the response shape shown below on this page.
        fmt.Printf("%s\n", res.Result)
        ```

    - Rust

        ```rust
        // REST v1
        let params = json!({"id": 8930});
        let result: Value = client.call_json("disk.folder.uploadFile", &params).await?;
        ```

    {% endlist %}

2. In response, you will receive an upload URL `uploadUrl` and the form field name `field`.

    ```json
    {
        "result": {
            "field": "file",
            "uploadUrl": "https://test.bitrix24.com/rest/upload.json?..."
        },
        "time": {
            "start": 1769511710,
            "finish": 1769511710.411701,
            "duration": 0.411700963973999,
            "processing": 0,
            "date_start": "2026-01-27T14:01:50+02:00",
            "date_finish": "2026-01-27T14:01:50+02:00",
            "operating_reset_at": 1769512310,
            "operating": 0
        }
    }
    ```

3. Send the file to the received `uploadUrl` using a POST request with the `multipart/form-data` type. The file field name in this request must match the `field` value from the response.

    ```bash
    http --form POST "https://test.bitrix24.com/rest/upload.json?..." file@/path/to/file.png
    ```

4. On success, the server returns an object containing data about the uploaded file.

### Uploading a File via URL in PHP

{% list tabs %}

- PHP CRest

    ```php
    <?php
    require_once (__DIR__.'/crest.php');

    $path = __DIR__ . '/pic.jpg';
    $folderId = 1;

    $result = [];
    if (file_exists($path))
    {
        $file = CRest::call(
            'disk.folder.uploadFile',
            [
                'id' => $folderId,
            ]
        );
        if (!empty($file['result']['uploadUrl']))
        {
            $info = pathinfo($path);
            if ($info['basename'])
            {
                $delimiter = '-------------' . uniqid('', true);
                $name = $info['basename'];
                $mime = mime_content_type($path);
                $content = file_get_contents($path);

                $body = '--' . $delimiter. "\r\n";
                $body .= 'Content-Disposition: form-data; name="file"';
                $body .= '; filename="' . $name . '"' . "\r\n";
                $body .= 'Content-Type: ' . $mime . "\r\n\r\n";
                $body .= $content . "\r\n";
                $body .= "--" . $delimiter . "--\r\n";

                $ch = curl_init();
                curl_setopt($ch, CURLOPT_URL, $file['result']['uploadUrl']);
                curl_setopt($ch, CURLOPT_POST, 1);
                curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
                curl_setopt($ch, CURLOPT_POSTFIELDS, $body);
                curl_setopt(
                    $ch,
                    CURLOPT_HTTPHEADER,
                    [
                        'Content-Type: multipart/form-data; boundary=' . $delimiter,
                        'Content-Length: ' . strlen($body),
                    ]
                );
                $out = curl_exec($ch);
                try
                {
                    $result = json_decode($out, true, 512, JSON_THROW_ON_ERROR);
                }
                catch (JsonException $e)
                {
                    $result = [
                        'error' => $e->getMessage(),
                    ];
                }
            }
        }
    }

    echo '<pre>';
        print_r($result);
    echo '</pre>';
    ?>
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "ID": 9011,
        "NAME": "test.png",
        "CODE": null,
        "STORAGE_ID": "1357",
        "TYPE": "file",
        "PARENT_ID": "8930",
        "DELETED_TYPE": 0,
        "GLOBAL_CONTENT_VERSION": 1,
        "FILE_ID": 32877,
        "SIZE": "1679",
        "CREATE_TIME": "2026-01-27T13:06:55+02:00",
        "UPDATE_TIME": "2026-01-27T13:06:55+02:00",
        "DELETE_TIME": null,
        "CREATED_BY": "1269",
        "UPDATED_BY": "1269",
        "DELETED_BY": null,
        "DOWNLOAD_URL": "https://test.bitrix24.com/rest/download.json?...",
        "DETAIL_URL": "https://test.bitrix24.com/company/personal/user/1269/disk/file/Folder/Folder in folder/test.png",
        "IS_PASSWORD_PROTECTED": false
    },
    "time": {
        "start": 1769508415,
        "finish": 1769508416.040339,
        "duration": 1.0403389930725098,
        "processing": 1,
        "date_start": "2026-01-27T13:06:55+02:00",
        "date_finish": "2026-01-27T13:06:56+02:00",
        "operating_reset_at": 1769509015,
        "operating": 0.7169051170349121
    }
}
```
   
### Returned Data for Direct Upload

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object containing file fields ||
|| **ID**
[`integer`](../../data-types.md) | Identifier of the file ||
|| **NAME**
[`string`](../../data-types.md) | Name of the file ||
|| **CODE**
[`string`](../../data-types.md) | Symbolic code of the file ||
|| **STORAGE_ID**
[`integer`](../../data-types.md) | Identifier of the storage where the file is located ||
|| **TYPE**
[`enum`](../../data-types.md) | Type of the object ||
|| **PARENT_ID**
[`integer`](../../data-types.md) | Identifier of the parent folder ||
|| **DELETED_TYPE**
[`enum`](../../data-types.md) | Deletion status of the object. Possible values:
- `0` — not deleted
- `3` — in the trash
- `4` — deleted along with the parent folder ||
|| **GLOBAL_CONTENT_VERSION**
[`integer`](../../data-types.md) | Incremental version counter of the file ||
|| **FILE_ID**
[`integer`](../../data-types.md) | Internal value of the file identifier ||
|| **SIZE**
[`integer`](../../data-types.md) | Size of the file in bytes ||
|| **CREATE_TIME**
[`datetime`](../../data-types.md) | Date and time of file creation ||
|| **UPDATE_TIME**
[`datetime`](../../data-types.md) | Date and time of the last file update ||
|| **DELETE_TIME**
[`datetime`](../../data-types.md) | Date and time of moving the file to the trash ||
|| **CREATED_BY**
[`integer`](../../data-types.md) | Identifier of the user who created the file ||
|| **UPDATED_BY**
[`integer`](../../data-types.md) | Identifier of the user who made the last change ||
|| **DELETED_BY**
[`integer`](../../data-types.md) | Identifier of the user who deleted the file ||
|| **DOWNLOAD_URL**
[`string`](../../data-types.md) | Link to download the file ||
|| **DETAIL_URL**
[`string`](../../data-types.md) \| `null` | Link to open the file in the interface. For files from app storages and storages of other modules, such as chats or CRM, it is `null` ||
|| **IS_PASSWORD_PROTECTED**
[`boolean`](../../data-types.md) | Indicates whether the file is password-protected. Bitrix24 checks only Word, Excel, and PowerPoint documents in DOCX, XLSX, PPTX, and similar formats. For other files and for documents that have not been checked yet, it is `false` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

### Returned Data for Upload via URL

If the `fileContent` parameter is not passed, the `result` object contains parameters for the next upload request.

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Parameters for uploading a file via URL ||
|| **result.field**
[`string`](../../data-types.md) | Name of the form field in which to pass the file ||
|| **result.uploadUrl**
[`string`](../../data-types.md) | URL for sending the file using POST in `multipart/form-data` format ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP Status: **400** or **403**

```json
{
    "error":"ERROR_NOT_FOUND",
    "error_description":"Could not find entity with id `X`"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_ARGUMENT` | Invalid value of parameter {Parameter #0} | The required parameter `id` is not specified ||
|| `400` | `ERROR_NOT_FOUND` | Could not find entity with id `X` | The folder with the specified `id` was not found ||
|| `400` | `DISK_BASE_SERVICE_22001` | Error: required parameter NAME (DISK_BASE_SERVICE_22001) | The required parameter `NAME` in the `data` array is not specified ||
|| `400` | `ERROR_COULD_NOT_SAVE_FILE` | Could not save file | Failed to save the file. Check free space on the Disk and the correctness of data encoding ||
|| `400` | `QUOTA_BAD` | `Disk quota exceeded.<br>` | The Bitrix24 disk space quota is exhausted. The error text comes in the Bitrix24 language and ends with the `<br>` tag ||
|| `400` | Empty value | Invalid format: Right `N` should be array | The `rights` item at index `N` is not an array ||
|| `400` | Empty value | Invalid format: Right `N` should contain ACCESS_CODE and TASK_ID | The `rights` item at index `N` does not contain `ACCESS_CODE` or `TASK_ID` ||
|| `400` | Empty value | Invalid format: Right `N` should contain ACCESS_CODE as not empty string | `ACCESS_CODE` is not a string or is an empty string ||
|| `400` | Empty value | Invalid format: Right `N` should contain ACCESS_CODE not longer than 50 characters | `ACCESS_CODE` exceeds 50 characters ||
|| `400` | Empty value | Invalid format: Right `N` should contain TASK_ID as integer | `TASK_ID` is not an integer ||
|| `400` | Empty value | Invalid format: Right `N` should contain known TASK_ID | The access level with the specified `TASK_ID` was not found ||
|| `400` | Empty value | Invalid format: Right `N` should contain NEGATIVE as 0 or 1 | `NEGATIVE` cannot be converted to a boolean value ||
|| `403` | `ACCESS_DENIED` | Access denied! | Insufficient permissions to add the file or change access permissions ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./disk-folder-add-subfolder.md)
- [{#T}](./disk-folder-copy-to.md)
- [{#T}](./disk-folder-delete-tree.md)
- [{#T}](./disk-folder-get-children.md)
- [{#T}](./disk-folder-get-external-link.md)
- [{#T}](./disk-folder-get-fields.md)
- [{#T}](./disk-folder-get.md)
- [{#T}](./disk-folder-move-to.md)
- [{#T}](./disk-folder-rename.md)
- [{#T}](./disk-folder-restore.md)
- [{#T}](./disk-folder-share-to-user.md)
- [{#T}](../../../tutorials/tasks/how-to-upload-file-to-task.md)
- [{#T}](../../../tutorials/tasks/how-to-create-task-with-file.md) 
- [{#T}](../../../tutorials/tasks/how-to-create-comment-with-file.md)
