# Update a Storage Section entity.section.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`entity`](../../scopes/permissions.md)
>
> Who can execute the method: a user with access permission level `W` (write) or `X` (manage) on the data storage

The `entity.section.update` method updates a section of the application's data storage.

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
|| **ID**^*^
[`integer`](../../data-types.md) | Identifier of the section.

You can obtain the identifier using the [entity.section.get](./entity-section-get.md) method ||
|| **NAME**
[`string`](../../data-types.md) | Name of the section. An empty string causes an error ||
|| **SECTION**
[`integer`](../../data-types.md) | Identifier of the new parent section in the same storage. The value `0` moves the section to the top level.

A section cannot be moved inside itself or its subsection.

You can obtain the identifier using the [entity.section.get](./entity-section-get.md) method ||
|| **ACTIVE**
[`string`](../../data-types.md) | Active flag for the section:
- `Y` — section is active
- `N` — section is inactive. ||
|| **SORT**
[`integer`](../../data-types.md) | Sorting index of the section. ||
|| **CODE**
[`string`](../../data-types.md) | Symbolic code of the section. ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Description of the section. ||
|| **PICTURE**
[`file`](../../data-types.md) | Image of the section. File format — see the article [How to upload files](../../files/how-to-upload-files.md). ||
|| **DETAIL_PICTURE**
[`file`](../../data-types.md) | Detailed image of the section. File format — see the article [How to upload files](../../files/how-to-upload-files.md). ||
|| **UF_**
[`any`](../../data-types.md) | Custom fields of the section `UF_*`. Each field is passed as a separate parameter in the format `"UF_CODE": value`, for example `"UF_COLOR": "#ff6600"`.

The field must already exist. If it does not, the method ignores its value without returning an error ||
|#

Fields that are not passed remain unchanged. To clear a text field, for example `DESCRIPTION`, pass an empty string.

## Code Examples

{% include [Footnote about examples](../../../_includes/examples.md) %}

Example of updating a section where:
- `ENTITY` — identifier of the storage `dish`. Retrieve the identifier of your storage using the [entity.get](../entities/entity-get.md) method
- `ID` — identifier of the section `673`. The [entity.section.get](./entity-section-get.md) method returns the identifiers of your sections
- `NAME`, `SECTION`, `ACTIVE`, `SORT`, `CODE`, `DESCRIPTION`, `PICTURE`, `DETAIL_PICTURE`, `UF_*` — new field values

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ENTITY":"dish","ID":673,"NAME":"Test Section (updated)","SECTION":671,"ACTIVE":"Y","SORT":550,"CODE":"test-section-updated","DESCRIPTION":"Updated description","PICTURE":["section.jpg","**base64_section_image**"],"DETAIL_PICTURE":["section-detail.jpg","**base64_section_detail_image**"],"UF_COLOR":"#ff6600","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/entity.section.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'entity.section.update',
        params: {
          ENTITY: 'dish',
          ID: 673,
          NAME: 'Test section (updated)',
          SECTION: 671,
          ACTIVE: 'Y',
          DESCRIPTION: 'Updated description',
          CODE: 'testovyy-razdel-updated',
          SORT: 550,
          PICTURE: ['section.jpg', '**base64_section_image**'],
          DETAIL_PICTURE: ['section-detail.jpg', '**base64_section_detail_image**'],
          UF_COLOR: '#ff6600',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Section updated:', result)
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
      async function updateEntitySection() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'entity.section.update',
            params: {
              ENTITY: 'dish',
              ID: 673,
              NAME: 'Test section (updated)',
              SECTION: 671,
              ACTIVE: 'Y',
              DESCRIPTION: 'Updated description',
              CODE: 'testovyy-razdel-updated',
              SORT: 550,
              PICTURE: ['section.jpg', '**base64_section_image**'],
              DETAIL_PICTURE: ['section-detail.jpg', '**base64_section_detail_image**'],
              UF_COLOR: '#ff6600',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Section updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateEntitySection)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.entity.section.update(
            entity="dish",
            bitrix_id=673,
            name="Test section (updated)",
            section=671,
            active=True,
            description="Updated description",
            code="testovyy-razdel-updated",
            sort=550,
            picture=(
                "section.jpg",
                "**base64_section_image**",
            ),
            detail_picture=(
                "section-detail.jpg",
                "**base64_section_detail_image**",
            ),
            UF_COLOR="#ff6600",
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
                'entity.section.update',
                [
                    'ENTITY' => 'dish',
                    'ID' => 673,
                    'NAME' => 'Test Section (updated)',
                    'SECTION' => 671,
                    'ACTIVE' => 'Y',
                    'DESCRIPTION' => 'Updated description',
                    'CODE' => 'test-section-updated',
                    'SORT' => 550,
                    'PICTURE' => ['section.jpg', '**base64_section_image**'],
                    'DETAIL_PICTURE' => ['section-detail.jpg', '**base64_section_detail_image**'],
                    'UF_COLOR' => '#ff6600',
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
        echo 'Error updating entity section: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'entity.section.update',
        {
            ENTITY: 'dish',
            ID: 673,
            NAME: 'Test Section (updated)',
            SECTION: 671,
            ACTIVE: 'Y',
            DESCRIPTION: 'Updated description',
            CODE: 'test-section-updated',
            SORT: 550,
            PICTURE: ['section.jpg', '**base64_section_image**'],
            DETAIL_PICTURE: ['section-detail.jpg', '**base64_section_detail_image**'],
            UF_COLOR: '#ff6600',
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
        'entity.section.update',
        [
            'ENTITY' => 'dish',
            'ID' => 673,
            'NAME' => 'Test Section (updated)',
            'SECTION' => 671,
            'ACTIVE' => 'Y',
            'DESCRIPTION' => 'Updated description',
            'CODE' => 'test-section-updated',
            'SORT' => 550,
            'PICTURE' => ['section.jpg', '**base64_section_image**'],
            'DETAIL_PICTURE' => ['section-detail.jpg', '**base64_section_detail_image**'],
            'UF_COLOR' => '#ff6600',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "entity.section.update", b24.Params{
    	"ENTITY":         "dish",
    	"ID":             673,
    	"NAME":           "Test Section (updated)",
    	"SECTION":        671,
    	"ACTIVE":         "Y",
    	"SORT":           550,
    	"CODE":           "test-section-updated",
    	"DESCRIPTION":    "Updated description",
    	"PICTURE":        []string{"section.jpg", "**base64_section_image**"},
    	"DETAIL_PICTURE": []string{"section-detail.jpg", "**base64_section_detail_image**"},
    	"UF_COLOR":       "#ff6600",
    })
    if err != nil {
    	return fmt.Errorf("entity.section.update: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("done:", ok)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "ENTITY": "dish",
        "ID": 673,
        "NAME": "Test Section (updated)",
        "SECTION": 671,
        "ACTIVE": "Y",
        "SORT": 550,
        "CODE": "test-section-updated",
        "DESCRIPTION": "Updated description",
        "PICTURE": ["section.jpg", std::env::var("B24_BASE64_SECTION_IMAGE")?],
        "DETAIL_PICTURE": [
            "section-detail.jpg",
            std::env::var("B24_BASE64_SECTION_DETAIL_IMAGE")?
        ],
        "UF_COLOR": "#ff6600"
    });
    let result: Value = client.call_json("entity.section.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1774341623,
        "finish": 1774341623.380336,
        "duration": 0.38033604621887207,
        "processing": 0,
        "date_start": "2026-03-24T11:40:23+01:00",
        "date_finish": "2026-03-24T11:40:23+01:00",
        "operating_reset_at": 1774342223,
        "operating": 0.1318378448486328
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../data-types.md) | `true` if the section is updated ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time. ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error": "ERROR_SECTION_NOT_FOUND",
    "error_description": "Section not found"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_ARGUMENT` | Argument 'ENTITY' is null or empty | The `ENTITY` parameter is not provided ||
|| `400` | `ERROR_ARGUMENT` | Entity code is too long. Max length is 16 characters. | The `ENTITY` value exceeds the allowed length ||
|| `400` | `ERROR_ARGUMENT` | Argument 'ID' is null or empty | The `ID` parameter is not provided ||
|| `400` | `ERROR_ENTITY_NOT_FOUND` | Entity not found | A storage with the specified `ENTITY` is not found ||
|| `400` | `ERROR_SECTION_NOT_FOUND` | Section not found | A section with the specified `ID` is not found ||
|| `400` | `ERROR_CORE` | `Section name is not specified.<br>` | An empty string is passed in `NAME` ||
|| `400` | `ERROR_CORE` | `Incorrect parent section!<br>` | The section specified in `SECTION` is not found ||
|| `400` | `ERROR_CORE` | `Section block code does not match that of the parent section!<br>` | The section specified in `SECTION` belongs to another storage ||
|| `400` | `ERROR_CORE` | `Cannot move the section inside itself.<br>` | The section itself or its subsection is passed in `SECTION` ||
|| `400` | `ERROR_CORE` | `Invalid file type<br>` | A non-image file is passed in `PICTURE` or `DETAIL_PICTURE` ||
|| `400` | `ERROR_CORE` | Internal error updating entity section. Try updating again. | Internal error, retry the request ||
|| `403` | `ACCESS_DENIED` | Access denied! | The user does not have the `W` or `X` level on the storage ||
|| `403` | `ACCESS_DENIED` | Access denied! Application context required | The method is called outside an application, for example via a webhook ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./entity-section-add.md)
- [{#T}](./entity-section-get.md)
- [{#T}](./entity-section-delete.md)
- [{#T}](./index.md)