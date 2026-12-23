# Delete a Universal List lists.delete

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`lists`](../../scopes/permissions.md)
>
> Who can execute the method: a Bitrix24 administrator, a user with permission to manage lists of this type, or a user with "Full access" permission to the list

The method `lists.delete` deletes a universal list together with its elements, sections, and fields.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **IBLOCK_TYPE_ID***
[`string`](../../data-types.md) | Identifier of the information block type the list belongs to.

Standard types:
- `lists` — universal lists
- `bitrix_processes` — processes
- `lists_socnet` — workgroup and project lists

The type must match the type of the list. In the on-premise version, you can specify any existing information block type; in that case, access is determined by the user's permissions for the information block.

You can retrieve the list type using the method [lists.get.iblock.type.id](./lists-get-iblock-type-id.md) ||
|| **IBLOCK_ID**
[`integer`](../../data-types.md) | Identifier of the list. Required if `IBLOCK_CODE` is not passed.

The identifier can be obtained from the result of the method [lists.add](./lists-add.md) or using the method [lists.get](./lists-get.md) ||
|| **IBLOCK_CODE**
[`string`](../../data-types.md) | Symbolic code of the list. Required if `IBLOCK_ID` is not passed.

The code can be obtained using the method [lists.get](./lists-get.md).

If both parameters are passed, they must refer to the same list ||
|| **SOCNET_GROUP_ID**
[`integer`](../../data-types.md) | Identifier of the workgroup or project that a list of the `lists_socnet` type belongs to. If you pass a different group, the method returns an access error.

Do not pass this parameter for the `lists` and `bitrix_processes` types.

The identifier can be obtained using the methods [socialnetwork.api.workgroup.list](../../sonet-group/socialnetwork-api-workgroup-list.md), [sonet_group.get](../../sonet-group/sonet-group-get.md), and [sonet_group.user.groups](../../sonet-group/sonet-group-user-groups.md) ||
|#

{% note warning "" %}

Deletion is irreversible. The method performs the deletion in a transaction, but deleting a list drops the internal tables of its data, which commits the changes to the database. Therefore, if an error occurs during deletion, part of the list data may already be deleted.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":253}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/lists.delete
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"IBLOCK_TYPE_ID":"lists","IBLOCK_ID":253,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/lists.delete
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
        method: 'lists.delete',
        params: {
          IBLOCK_TYPE_ID: 'lists',
          IBLOCK_ID: 253,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('List deleted successfully:', result)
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
      async function deleteList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'lists.delete',
            params: {
              IBLOCK_TYPE_ID: 'lists',
              IBLOCK_ID: 253,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('List deleted successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', deleteList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.lists.delete(
            iblock_type_id="lists",
            iblock_id=253,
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
                'lists.delete',
                [
                    'IBLOCK_TYPE_ID' => 'lists',
                    'IBLOCK_ID' => 253
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error deleting list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
      'lists.delete',
      {
         IBLOCK_TYPE_ID: 'lists',
         IBLOCK_ID: 253
      },
         function(result) {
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
        'lists.delete',
        [
            'IBLOCK_TYPE_ID' => 'lists',
            'IBLOCK_ID' => 253
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "lists.delete", b24.Params{
    	"IBLOCK_TYPE_ID": "lists",
    	"IBLOCK_ID":      253,
    })
    if err != nil {
    	return fmt.Errorf("lists.delete: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("done:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"IBLOCK_TYPE_ID": "lists", "IBLOCK_ID": 253});
    let result: Value = client.call_json("lists.delete", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1796745511,
        "finish": 1796745512.059698,
        "duration": 1.0596981048583984,
        "processing": 1,
        "date_start": "2026-12-08T16:58:31+01:00",
        "date_finish": "2026-12-08T16:58:32+01:00",
        "operating_reset_at": 1796746111,
        "operating": 0.12390303611755371
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../data-types.md) | Returns `true` if the list is deleted. After deletion, [lists.get.iblock.type.id](./lists-get-iblock-type-id.md) returns `null` for this `IBLOCK_ID` ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "ERROR_IBLOCK_NOT_FOUND",
    "error_description": "Iblock not found"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_CODE" is missing | Neither `IBLOCK_ID` nor `IBLOCK_CODE` is passed ||
|| `400` | `ERROR_REQUIRED_PARAMETERS_MISSING` | Required parameter "IBLOCK_TYPE_ID" is missing | `IBLOCK_TYPE_ID` is not passed ||
|| `400` | `ERROR_IBLOCK_NOT_FOUND` | Iblock not found | A list with this `IBLOCK_ID` or `IBLOCK_CODE` is not found or is already deleted, or `IBLOCK_ID` and `IBLOCK_CODE` refer to different lists ||
|| `400` | `0` | Incorrect information block type. | The type from `IBLOCK_TYPE_ID` does not exist or does not match the list type, or `SOCNET_GROUP_ID` is passed for a list that is not of the `lists_socnet` type ||
|| `400` | `ACCESS_DENIED` | Insufficient permission to view and edit the list. | The user does not have permission to delete the list, or `SOCNET_GROUP_ID` contains a group other than the one the list belongs to ||
|| `400` | `ACCESS_DENIED` | Lists are disabled for this workgroup. | The Lists tool is disabled in the group from `SOCNET_GROUP_ID` ||
|| `400` | `ACCESS_DENIED` | Access denied | The user does not have permission to view lists of the group the list belongs to ||
|| `403` | `ACCESS_DENIED` | Access denied! Available only on extended plans | Universal lists or processes are not available on the Bitrix24 plan ||
|| `400` | `ERROR_NOT_FOUND` | Unknown error | The deletion was not performed, for example, it was canceled by an event handler of the Information Blocks module ||
|| `400` | `0` | Internal error deleting list. Try deleting again. | A database error occurred while deleting the list. Repeat the request ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./lists-add.md)
- [{#T}](./lists-update.md)
- [{#T}](./lists-get.md)
- [{#T}](./lists-get-iblock-type-id.md)
