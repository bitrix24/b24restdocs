# Add a Storage Item entity.item.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`entity`](../../scopes/permissions.md)
>
> Who can execute the method: a user with access permission level `W` (write) or `X` (management) on the data storage

The method `entity.item.add` adds an item to the application's data storage and returns the identifier of the new item.

{% note info "" %}

The method works only in the context of the [application](../../../settings/app-installation/index.md).

{% endnote %}


## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ENTITY**^*^
[`string`](../../data-types.md) | Identifier of the application's data storage. For allowed characters and the length limit, see [Storage Identifier](../index.md#entity-id).

You can obtain the identifier using the [entity.get](../entities/entity-get.md) method. ||
|| **NAME**^*^
[`string`](../../data-types.md) | Name of the storage item. ||
|| **PREVIEW_TEXT**
[`string`](../../data-types.md) | Preview text ||
|| **DETAIL_TEXT**
[`string`](../../data-types.md) | Detailed text ||
|| **CODE**
[`string`](../../data-types.md) | Symbolic code of the item, for example `margherita` ||
|| **SORT**
[`integer`](../../data-types.md) | Sort index. Default is `500` ||
|| **ACTIVE**
[`string`](../../data-types.md) | Activity flag:
- `Y` — the item is active, default
- `N` — the item is inactive ||
|| **PROPERTY_VALUES**
[`object`](../../data-types.md) | Property values of the item in the format `{"PROPERTY_CODE": value}`. Write the code in the same case as when the property was created.

If the storage has no property with this code, the method skips the value without an error. The [entity.item.property.get](./properties/entity-item-property-get.md) method returns the property codes.

Pass a file for an `F` type property in the format described in the article [How to Upload Files](../../files/how-to-upload-files.md) ||
|| **SECTION**
[`integer`](../../data-types.md) | Identifier of the storage section. You can retrieve the identifier using the [entity.section.get](../sections/entity-section-get.md) method.

The method does not check that the section exists. If you pass an invalid identifier, the item is created, but the [entity.item.get](./entity-item-get.md) method does not return it ||
|| **DATE_ACTIVE_FROM**
[`datetime`](../../data-types.md) | Start date of the item's activity in ISO 8601 format, for example `2026-12-01T10:00:00+02:00`. If the date cannot be parsed, the method does not store it and does not return an error ||
|| **DATE_ACTIVE_TO**
[`datetime`](../../data-types.md) | End date of the item's activity in ISO 8601 format ||
|| **PREVIEW_PICTURE**
[`file`](../../data-types.md) | Preview image of the item. File format is described in the article [How to Upload Files](../../files/how-to-upload-files.md). ||
|| **DETAIL_PICTURE**
[`file`](../../data-types.md) | Detailed image of the item. File format is described in the article [How to Upload Files](../../files/how-to-upload-files.md). ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

Example of adding an item where:
- `ENTITY` — storage identifier `dish`
- `NAME` — name of the item
- `PROPERTY_VALUES` — property values
- `SECTION` — section identifier

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ENTITY":"dish","NAME":"Hello, world!","PROPERTY_VALUES":{"test":11,"test1":22},"SECTION":219,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/entity.item.add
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
        method: 'entity.item.add',
        params: {
          ENTITY: 'dish',
          NAME: 'Hello, world!',
          PROPERTY_VALUES: {
            test: 11,
            test1: 22,
          },
          SECTION: 219,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created item ID:', result)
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
      async function addEntityItem() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'entity.item.add',
            params: {
              ENTITY: 'dish',
              NAME: 'Hello, world!',
              PROPERTY_VALUES: {
                test: 11,
                test1: 22,
              },
              SECTION: 219,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Created item ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addEntityItem)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.entity.item.add(
            entity="dish",
            name="Hello, world!",
            property_values={
                "test": 11,
                "test1": 22,
            },
            section=219,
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
                'entity.item.add',
                [
                    'ENTITY' => 'dish',
                    'NAME' => 'Hello, world!',
                    'PROPERTY_VALUES' => [
                        'test' => 11,
                        'test1' => 22,
                    ],
                    'SECTION' => 219,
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
        echo 'Error adding entity item: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'entity.item.add',
        {
            ENTITY: 'dish',
            NAME: 'Hello, world!',
            PROPERTY_VALUES: {
                test: 11,
                test1: 22,
            },
            SECTION: 219,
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
        'entity.item.add',
        [
            'ENTITY' => 'dish',
            'NAME' => 'Hello, world!',
            'PROPERTY_VALUES' => [
                'test' => 11,
                'test1' => 22,
            ],
            'SECTION' => 219,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "entity.item.add", b24.Params{
    	"ENTITY": "dish",
    	"NAME":   "Hello, world!",
    	"PROPERTY_VALUES": b24.Params{
    		"test":  11,
    		"test1": 22,
    	},
    	"SECTION": 219,
    })
    if err != nil {
    	return fmt.Errorf("entity.item.add: %w", err)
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
        "NAME": "Hello, world!",
        "PROPERTY_VALUES": {"test": 11, "test1": 22},
        "SECTION": 219
    });
    let result: Value = client.call_json("entity.item.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": 2333,
    "time": {
        "start": 1774435185,
        "finish": 1774435185.636041,
        "duration": 0.6360409259796143,
        "processing": 0,
        "date_start": "2026-03-25T13:39:45+01:00",
        "date_finish": "2026-03-25T13:39:45+01:00",
        "operating_reset_at": 1774435785,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../../data-types.md) | Identifier of the new item ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time. ||
|#

## Error Handling

HTTP Status: **400**, **403**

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
|| `400` | `ERROR_ARGUMENT` | Entity code is too long. Max length is 16 characters. | The `ENTITY` value exceeds the allowed length. The limit depends on the application; the exact number is in the error text ||
|| `400` | `ERROR_ARGUMENT` | Wrong format of field `NAME`. | An array instead of a string or number is passed in the field named in the error text, for example `NAME` ||
|| `400` | `ERROR_ENTITY_NOT_FOUND` | Entity not found | A storage with the specified `ENTITY` is not found ||
|| `400` | `ERROR_CORE` | `Name is not specified.<br>` | The `NAME` parameter is not provided ||
|| `400` | `ERROR_CORE` | Internal error adding entity item. Try adding again. | Internal error, retry the request ||
|| `403` | `ACCESS_DENIED` | Access denied! | The user does not have the `W` or `X` level on the storage ||
|| `403` | `ACCESS_DENIED` | Access denied! Application context required | The method is called outside an application, for example via a webhook ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./entity-item-update.md)
- [{#T}](./entity-item-get.md)
- [{#T}](./entity-item-delete.md)
- [{#T}](./index.md)