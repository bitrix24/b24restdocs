# Get Available User Field Types userfieldconfig.getTypes

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`userfieldconfig`](../../../scopes/permissions.md), module scope from `moduleId` (e.g., [`crm`](../../../scopes/permissions.md))
>
> Who can execute the method: any Bitrix24 user except extranet users

The method `userfieldconfig.getTypes` returns a set of available user field types for the module.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **moduleId***
[`string`](../../../data-types.md) | Identifier of the module for which to retrieve available field types ||
|| **entityId**
[`string`](../../../data-types.md) | Identifier of the object, for example `CRM_DEAL` or `CRM_19`. If passed, the method excludes types that cannot be created for this object. The formats are described in the [entityId Identifiers](./index.md#entity-id) section ||
|#

## Code Examples

{% include [Examples Note](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"moduleId":"crm"}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/userfieldconfig.getTypes
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"moduleId":"crm","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/userfieldconfig.getTypes
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type TypeItem = {
      userTypeId: string
      description: string
    }

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type GetTypesResult = {
      types: Record<string, TypeItem>
    }

    try {
      const response = await $b24.actions.v2.call.make<GetTypesResult>({
        method: 'userfieldconfig.getTypes',
        params: {
          moduleId: 'crm',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.types)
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
      async function getTypes() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'userfieldconfig.getTypes',
            params: {
              moduleId: 'crm',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.types)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getTypes)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.userfieldconfig.get_types(
            module_id="crm",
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
                'userfieldconfig.getTypes',
                [
                    'moduleId' => 'crm',
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Result: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'userfieldconfig.getTypes',
        {
            moduleId: 'crm',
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
        'userfieldconfig.getTypes',
        [
            'moduleId' => 'crm',
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "userfieldconfig.getTypes", b24.Params{
    	"moduleId": "crm",
    })
    if err != nil {
    	return fmt.Errorf("userfieldconfig.getTypes: %w", err)
    }

    // The method wraps the response in an object with the "types" key.
    raw, ok := b24.Unwrap(res.Result, "types")
    if !ok {
    	return fmt.Errorf("no types key in the response")
    }

    fmt.Printf("%s\n", raw)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"moduleId": "crm"});
    let result: Value = client.call_json("userfieldconfig.getTypes", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "types": {
            "crm": {
                "userTypeId": "crm",
                "description": "Linked to CRM entities"
            },
            "crm_status": {
                "userTypeId": "crm_status",
                "description": "Linked to CRM directories"
            },
            "money": {
                "userTypeId": "money",
                "description": "Money"
            },
            "employee": {
                "userTypeId": "employee",
                "description": "Linked to employee"
            },
            "rest_219_test": {
                "userTypeId": "rest_219_test",
                "description": "Test type"
            },
            "string": {
                "userTypeId": "string",
                "description": "String"
            },
            "integer": {
                "userTypeId": "integer",
                "description": "Integer"
            },
            "double": {
                "userTypeId": "double",
                "description": "Number"
            },
            "datetime": {
                "userTypeId": "datetime",
                "description": "Date with time"
            },
            "date": {
                "userTypeId": "date",
                "description": "Date"
            },
            "boolean": {
                "userTypeId": "boolean",
                "description": "Yes/No"
            },
            "address": {
                "userTypeId": "address",
                "description": "Address"
            },
            "url": {
                "userTypeId": "url",
                "description": "Link"
            },
            "file": {
                "userTypeId": "file",
                "description": "File"
            },
            "enumeration": {
                "userTypeId": "enumeration",
                "description": "List"
            },
            "iblock_section": {
                "userTypeId": "iblock_section",
                "description": "Linked to information block sections"
            },
            "iblock_element": {
                "userTypeId": "iblock_element",
                "description": "Linked to information block elements"
            }
        }
    },
    "time": {
        "start": 1774356634,
        "finish": 1774356634.880673,
        "duration": 0.8806729316711426,
        "processing": 0,
        "date_start": "2026-03-24T15:50:34+01:00",
        "date_finish": "2026-03-24T15:50:34+01:00",
        "operating_reset_at": 1774357234,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Root element of the response [(detailed description)](#result) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### Result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **types**
[`object`](../../../data-types.md) | Dictionary of available types, where the key is the type identifier and the value is an object with fields `userTypeId` and `description` ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "insufficient_scope",
    "error_description": "The current method required more scopes. (crm)"
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `insufficient_scope` | `The current method required more scopes. (crm)` | The application or webhook does not have the scope of the module from `moduleId`. The missing scope is shown in parentheses ||
|| `0` | `No settings for UserFieldAccess` | The module from `moduleId` does not support the `userfieldconfig.*` methods or is not installed ||
|| `100` | `Could not find value for parameter {moduleId}` | `moduleId` is not passed ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./userfieldconfig-add.md)
- [{#T}](./userfieldconfig-update.md)
- [{#T}](./userfieldconfig-get.md)
- [{#T}](./userfieldconfig-list.md)
- [{#T}](./userfieldconfig-delete.md)