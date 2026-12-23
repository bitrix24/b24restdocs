# Update a Storage Item Property entity.item.property.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`entity`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with access permission level `X` (management) on the data storage

The method `entity.item.property.update` changes the code, name, type, and sort index of a property of the application's data storage items.

{% note info "" %}

The method works only in the context of the [application](../../../../settings/app-installation/index.md).

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ENTITY**^*^
[`string`](../../../data-types.md) | Identifier of the application's data storage. For allowed characters and the length limit, see [Storage Identifier](../../index.md#entity-id).

You can obtain the identifier using the [entity.get](../../entities/entity-get.md) method. ||
|| **PROPERTY**^*^
[`string`](../../../data-types.md) | Code of the existing property to be modified. Case does not matter.

You can obtain the property code using the [entity.item.property.get](./entity-item-property-get.md) method. ||
|| **PROPERTY_NEW**
[`string`](../../../data-types.md) | New property code.

Allowed characters are `a-z`, `A-Z`, `0-9`, `_`; the method removes other characters. The code cannot start with a digit.

The property values of items are retained. After renaming, pass the new code in `PROPERTY_VALUES` of the [entity.item.*](../index.md) methods ||
|| **NAME**
[`string`](../../../data-types.md) | New property name. You cannot pass an empty string: the method returns an error ||
|| **TYPE**
[`string`](../../../data-types.md) | New property type:
- `S` — string
- `N` — number

You cannot change the type to `F` (file): the method returns an error.

The property values of items are retained. If you change the `F` type to `S` or `N`, the values contain file identifiers instead of file URLs ||
|| **SORT**
[`integer`](../../../data-types.md) | Property sort index. ||
|#

Parameters that are not passed remain unchanged.

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

Example of updating a property where:
- `ENTITY` — storage identifier `dish`
- `PROPERTY` — original property code `new_prop`
- `PROPERTY_NEW` — new property code `updated_prop`
- `NAME`, `SORT` — new values

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ENTITY":"dish","PROPERTY":"new_prop","PROPERTY_NEW":"updated_prop","NAME":"Updated Property","SORT":200,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/entity.item.property.update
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
        method: 'entity.item.property.update',
        params: {
          ENTITY: 'dish',
          PROPERTY: 'new_prop',
          PROPERTY_NEW: 'updated_prop',
          NAME: 'Updated property',
          SORT: 200,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Property updated:', result)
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
      async function updateEntityItemProperty() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'entity.item.property.update',
            params: {
              ENTITY: 'dish',
              PROPERTY: 'new_prop',
              PROPERTY_NEW: 'updated_prop',
              NAME: 'Updated property',
              SORT: 200,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Property updated:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateEntityItemProperty)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.entity.item.property.update(
            entity="dish",
            property="new_prop",
            property_new="updated_prop",
            name="Updated property",
            sort=200,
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
                'entity.item.property.update',
                [
                    'ENTITY' => 'dish',
                    'PROPERTY' => 'new_prop',
                    'PROPERTY_NEW' => 'updated_prop',
                    'NAME' => 'Updated Property',
                    'SORT' => 200,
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
        echo 'Error updating entity item property: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'entity.item.property.update',
        {
            ENTITY: 'dish',
            PROPERTY: 'new_prop',
            PROPERTY_NEW: 'updated_prop',
            NAME: 'Updated Property',
            SORT: 200,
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
        'entity.item.property.update',
        [
            'ENTITY' => 'dish',
            'PROPERTY' => 'new_prop',
            'PROPERTY_NEW' => 'updated_prop',
            'NAME' => 'Updated Property',
            'SORT' => 200,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "entity.item.property.update", b24.Params{
    	"ENTITY":       "dish",
    	"PROPERTY":     "new_prop",
    	"PROPERTY_NEW": "updated_prop",
    	"NAME":         "Updated Property",
    	"SORT":         200,
    })
    if err != nil {
    	return fmt.Errorf("entity.item.property.update: %w", err)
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
        "PROPERTY": "new_prop",
        "PROPERTY_NEW": "updated_prop",
        "NAME": "Updated Property",
        "SORT": 200
    });
    let result: Value = client.call_json("entity.item.property.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1774442553,
        "finish": 1774442553.149827,
        "duration": 0.1498270034790039,
        "processing": 0,
        "date_start": "2026-03-25T15:42:33+02:00",
        "date_finish": "2026-03-25T15:42:33+02:00",
        "operating_reset_at": 1774443153,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../../data-types.md) | `true` if the property is updated ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time. ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error": "ERROR_PROPERTY_NOT_FOUND",
    "error_description": "Property not found"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_ARGUMENT` | Argument 'ENTITY' is null or empty | The `ENTITY` parameter is not provided ||
|| `400` | `ERROR_ARGUMENT` | Entity code is too long. Max length is 16 characters. | The `ENTITY` value exceeds the allowed length. The limit depends on the application; the exact number is in the error text ||
|| `400` | `ERROR_ARGUMENT` | Wrong entity item property type | A type that is not in the list is passed in `TYPE` ||
|| `400` | `ERROR_ARGUMENT` | Cannot change property type to File | The type of an existing property cannot be changed to `F` ||
|| `400` | `ERROR_ENTITY_NOT_FOUND` | Entity not found | A storage with the specified `ENTITY` is not found ||
|| `400` | `ERROR_PROPERTY_NOT_FOUND` | Property not found | A property with the specified `PROPERTY` is not found or `PROPERTY` is not provided ||
|| `400` | `ERROR_PROPERTY_ALREADY_EXISTS` | Property color already exists | A property with the code from `PROPERTY_NEW` already exists ||
|| `400` | `ERROR_CORE` | `Name is not specified.<br>` | An empty string is passed in `NAME` ||
|| `400` | `ERROR_CORE` | `Property code cannot start with digit.: 2x<br>` | The code in `PROPERTY_NEW` starts with a digit ||
|| `400` | `ERROR_CORE` | Internal error updating entity property. Try updating again. | Internal error, retry the request ||
|| `403` | `ACCESS_DENIED` | Access denied! | The user does not have the `X` level on the storage ||
|| `403` | `ACCESS_DENIED` | Access denied! Application context required | The method is called outside an application, for example via a webhook ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./entity-item-property-get.md)
- [{#T}](./entity-item-property-add.md)
- [{#T}](./entity-item-property-delete.md)
- [{#T}](./index.md)