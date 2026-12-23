# Add a Storage Section entity.section.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`entity`](../../scopes/permissions.md)
>
> Who can execute the method: a user with `W` (write) or `X` (manage) access permission on the data storage.

The `entity.section.add` method adds a section to the application's data storage.

{% note info "" %}

The method works only in the context of the [application](../../../settings/app-installation/index.md).

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ENTITY**^*^
[`string`](../../data-types.md) | Identifier of the application's data storage.

You can obtain the identifier using the [entity.get](../entities/entity-get.md) method. ||
|| **NAME**^*^
[`string`](../../data-types.md) | Name of the section. ||
|| **SECTION**
[`integer`](../../data-types.md) | Identifier of the parent section in the same storage. Without this parameter, the section is created at the top level.

You can obtain the identifier using the [entity.section.get](./entity-section-get.md) method ||
|| **ACTIVE**
[`string`](../../data-types.md) | Section activity flag:
- `Y` — section is active
- `N` — section is inactive

`Y` by default ||
|| **SORT**
[`integer`](../../data-types.md) | Section sorting index. `500` by default ||
|| **CODE**
[`string`](../../data-types.md) | Symbolic code of the section. ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Description of the section. ||
|| **PICTURE**
[`file`](../../data-types.md) | Section image. File format — as described in [How to upload files](../../files/how-to-upload-files.md). ||
|| **DETAIL_PICTURE**
[`file`](../../data-types.md) | Detailed image of the section. File format — as described in [How to upload files](../../files/how-to-upload-files.md). ||
|| **UF_**
[`any`](../../data-types.md) | Custom fields of the section `UF_*`. Each field is passed as a separate parameter in the format `"UF_CODE": value`, for example `"UF_COLOR": "#ff6600"`.

The field must already exist. If it does not, the method ignores its value without returning an error ||
|#

## Code Examples

{% include [Footnote on examples](../../../_includes/examples.md) %}

Example of adding a section, where:
- `ENTITY` — storage identifier `dish`. Retrieve the identifier of your storage using the [entity.get](../entities/entity-get.md) method
- `SECTION` — parent section `671`. The [entity.section.get](./entity-section-get.md) method returns the identifiers of your sections
- `NAME`, `ACTIVE`, `SORT`, `CODE`, `DESCRIPTION` — section fields
- `PICTURE`, `DETAIL_PICTURE` — files in the format described in [How to upload files](../../files/how-to-upload-files.md)

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ENTITY":"dish","NAME":"Test Section","SECTION":671,"ACTIVE":"Y","SORT":500,"CODE":"test-section","DESCRIPTION":"Description of the test section","PICTURE":["section.jpg","**base64_section_image**"],"DETAIL_PICTURE":["section-detail.jpg","**base64_section_detail_image**"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/entity.section.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<number>({
        method: 'entity.section.add',
        params: {
          ENTITY: 'dish',
          NAME: 'Test section',
          SECTION: 671,
          ACTIVE: 'Y',
          SORT: 500,
          CODE: 'testovyy-razdel',
          DESCRIPTION: 'Test section description',
          PICTURE: ['section.jpg', '**base64_section_image**'],
          DETAIL_PICTURE: ['section-detail.jpg', '**base64_section_detail_image**'],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created section ID:', result)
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
      async function addEntitySection() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'entity.section.add',
            params: {
              ENTITY: 'dish',
              NAME: 'Test section',
              SECTION: 671,
              ACTIVE: 'Y',
              SORT: 500,
              CODE: 'testovyy-razdel',
              DESCRIPTION: 'Test section description',
              PICTURE: ['section.jpg', '**base64_section_image**'],
              DETAIL_PICTURE: ['section-detail.jpg', '**base64_section_detail_image**'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Created section ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addEntitySection)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.entity.section.add(
            entity="dish",
            name="Test section",
            section=671,
            active=True,
            sort=500,
            code="testovyy-razdel",
            description="Test section description",
            picture=(
                "section.jpg",
                "**base64_section_image**",
            ),
            detail_picture=(
                "section-detail.jpg",
                "**base64_section_detail_image**",
            ),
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
                'entity.section.add',
                [
                    'ENTITY' => 'dish',
                    'NAME' => 'Test Section',
                    'SECTION' => 671,
                    'ACTIVE' => 'Y',
                    'SORT' => 500,
                    'CODE' => 'test-section',
                    'DESCRIPTION' => 'Description of the test section',
                    'PICTURE' => ['section.jpg', '**base64_section_image**'],
                    'DETAIL_PICTURE' => ['section-detail.jpg', '**base64_section_detail_image**'],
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
        echo 'Error adding entity section: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'entity.section.add',
        {
            ENTITY: 'dish',
            NAME: 'Test Section',
            SECTION: 671,
            ACTIVE: 'Y',
            SORT: 500,
            CODE: 'test-section',
            DESCRIPTION: 'Description of the test section',
            PICTURE: ['section.jpg', '**base64_section_image**'],
            DETAIL_PICTURE: ['section-detail.jpg', '**base64_section_detail_image**'],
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
        'entity.section.add',
        [
            'ENTITY' => 'dish',
            'NAME' => 'Test Section',
            'SECTION' => 671,
            'ACTIVE' => 'Y',
            'SORT' => 500,
            'CODE' => 'test-section',
            'DESCRIPTION' => 'Description of the test section',
            'PICTURE' => ['section.jpg', '**base64_section_image**'],
            'DETAIL_PICTURE' => ['section-detail.jpg', '**base64_section_detail_image**'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "entity.section.add", b24.Params{
    	"ENTITY":         "dish",
    	"NAME":           "Test Section",
    	"SECTION":        671,
    	"ACTIVE":         "Y",
    	"SORT":           500,
    	"CODE":           "testovyy-razdel",
    	"DESCRIPTION":    "Description of the test section",
    	"PICTURE":        []string{"section.jpg", "**base64_section_image**"},
    	"DETAIL_PICTURE": []string{"section-detail.jpg", "**base64_section_detail_image**"},
    })
    if err != nil {
    	return fmt.Errorf("entity.section.add: %w", err)
    }

    var newID b24.ID
    if err := json.Unmarshal(res.Result, &newID); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("id:", newID)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "ENTITY": "dish",
        "NAME": "Test Section",
        "SECTION": 671,
        "ACTIVE": "Y",
        "SORT": 500,
        "CODE": "test-section",
        "DESCRIPTION": "Description of the test section",
        "PICTURE": ["section.jpg", std::env::var("B24_BASE64_SECTION_IMAGE")?],
        "DETAIL_PICTURE": [
            "section-detail.jpg",
            std::env::var("B24_BASE64_SECTION_DETAIL_IMAGE")?
        ]
    });
    let result: Value = client.call_json("entity.section.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": 673,
    "time": {
        "start": 1774275397,
        "finish": 1774275397.576672,
        "duration": 0.5766720771789551,
        "processing": 0,
        "date_start": "2026-03-23T17:16:37+01:00",
        "date_finish": "2026-03-23T17:16:37+01:00",
        "operating_reset_at": 1774275997,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../../data-types.md) | Identifier of the created section. ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time. ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error": "ERROR_CORE",
    "error_description": "Section name is not specified.<br>"
}
```

```json
{
    "error": "ERROR_ENTITY_NOT_FOUND",
    "error_description": "Entity not found"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_ARGUMENT` | Argument 'ENTITY' is null or empty | The `ENTITY` parameter is not provided ||
|| `400` | `ERROR_ARGUMENT` | Entity code is too long. Max length is 16 characters. | The `ENTITY` value exceeds the allowed length ||
|| `400` | `ERROR_ENTITY_NOT_FOUND` | Entity not found | A storage with the specified `ENTITY` is not found ||
|| `400` | `ERROR_CORE` | `Section name is not specified.<br>` | The `NAME` parameter is not provided ||
|| `400` | `ERROR_CORE` | `Incorrect parent section!<br>` | The section specified in `SECTION` is not found ||
|| `400` | `ERROR_CORE` | `Section block code does not match that of the parent section!<br>` | The section specified in `SECTION` belongs to another storage ||
|| `400` | `ERROR_CORE` | `Invalid file type<br>` | A non-image file is passed in `PICTURE` or `DETAIL_PICTURE` ||
|| `400` | `ERROR_CORE` | Internal error adding entity section. Try adding again. | Internal error, retry the request ||
|| `403` | `ACCESS_DENIED` | Access denied! | The user does not have the `W` or `X` level on the storage ||
|| `403` | `ACCESS_DENIED` | Access denied! Application context required | The method is called outside an application, for example via a webhook ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./entity-section-update.md)
- [{#T}](./entity-section-get.md)
- [{#T}](./entity-section-delete.md)
- [{#T}](./index.md)