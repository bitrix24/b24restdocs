# Update Department humanresources.node.edit

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`humanresources`](../../scopes/permissions.md)
>
> Who can execute the method: a user with the "Edit Departments" or "Edit Teams" access permission.

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../rest-v3.md).

{% endnote %}

The `humanresources.node.edit` method updates the name, description, and color of a department or team. To move a department or team to a new place in the company structure, use the [humanresources.node.move](./humanresources-node-move.md) method.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#| 
|| **Name**
`type` | **Description** ||
|| **id*** 
[`integer`](../../data-types.md) | Identifier of the department or team.

The identifier can be obtained using the [humanresources.node.list](./humanresources-node-list.md) method. ||
|| **name**
[`string`](../../data-types.md) | New name of the department or team. An empty string does not change the name ||
|| **description**
[`string`](../../data-types.md) | New description of the department or team. An empty string removes the description ||
|| **colorName**
[`string`](../../data-types.md) | New color of the team.

Possible values:

- `blue` — blue
- `green` — green
- `cyan` — cyan
- `orange` — orange
- `purple` — purple
- `pink` — pink

The method does not validate the value: it stores any other string without an error. An empty string removes the color ||
|#

{% note info "" %}

Please provide at least one field to change: `name`, `description`, or `colorName`.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/humanresources.node.edit`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":44,"name":"B2B Sales Department","description":"Works with corporate clients"}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/humanresources.node.edit
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":44,"name":"B2B Sales Department","description":"Works with corporate clients","auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/humanresources.node.edit
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type NodeEditResult = {
      id: number
      name: string
      type: string
      structureId: number
      parentId: number
      description: string
      accessCode: string
      userCount: number
      colorName: string | null
      xmlId: string | null
      createdAt: ISODate | null
      updatedAt: ISODate | null
    }

    try {
      const response = await $b24.actions.v3.call.make<NodeEditResult>({
        method: 'humanresources.node.edit',
        params: {
          id: 44,
          name: 'B2B Sales Department',
          description: 'Works with corporate clients',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Updated node:', result.id, result.name, result.type)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function editNode() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'humanresources.node.edit',
            params: {
              id: 44,
              name: 'B2B Sales Department',
              description: 'Works with corporate clients',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Updated node:', result.id, result.name, result.type)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', editNode)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.humanresources.node.edit(
            bitrix_id=44,
            name='B2B sales department',
            description='Works with corporate clients',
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
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'humanresources.node.edit',
                [
                    'id' => 44,
                    'name' => 'B2B Sales Department',
                    'description' => 'Works with corporate clients',
                ],
                ApiVersion::v3
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating department: ' . $e->getMessage();
    }
    ```

- BX24.js

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'humanresources.node.edit',
        {
            id: 44,
            name: 'B2B Sales Department',
            description: 'Works with corporate clients'
        },
        function(result){
            console.info(result.data());
            console.log(result);
        }
    );
    ```

- PHP CRest

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'humanresources.node.edit',
        [
            'id' => 44,
            'name' => 'B2B Sales Department',
            'description' => 'Works with corporate clients'
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "humanresources.node.edit", b24.Params{
    	"id":          44,
    	"name":        "B2B Sales Department",
    	"description": "Works with corporate clients",
    })
    if err != nil {
    	return fmt.Errorf("humanresources.node.edit: %w", err)
    }

    var item struct {
    	ID          b24.ID `json:"id"`
    	Name        string `json:"name"`
    	Type        string `json:"type"`
    	StructureID b24.ID `json:"structureId"`
    	ParentID    b24.ID `json:"parentId"`
    	Description string `json:"description"`
    }
    if err := json.Unmarshal(res.Result, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.Name)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 44,
        "name": "B2B Sales Department",
        "description": "Works with corporate clients"
    });
    let result: Value = client.call_json("humanresources.node.edit", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": {
        "id": 44,
        "name": "B2B Sales Department",
        "type": "DEPARTMENT",
        "structureId": 1,
        "parentId": 1,
        "description": "Works with corporate clients",
        "accessCode": "SN44",
        "userCount": 18,
        "colorName": null,
        "xmlId": null,
        "createdAt": "2026-05-30T09:20:15+02:00",
        "updatedAt": "2026-06-02T12:40:18+02:00"
    },
    "time": {
        "start": 1780393218,
        "finish": 1780393218.504217,
        "duration": 0.5042169094085693,
        "processing": 0.47100210189819336,
        "date_start": "2026-06-02T12:40:18+02:00",
        "date_finish": "2026-06-02T12:40:18+02:00",
        "operating_reset_at": 1780393818,
        "operating": 0
    }
}
```

### Returned Data

#| 
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Object with data of the updated department or team. ||
|| **id**
[`integer`](../../data-types.md) | Identifier of the department or team. ||
|| **name**
[`string`](../../data-types.md) | Name of the department or team. ||
|| **type**
[`string`](../../data-types.md) | Type of the structure element: `DEPARTMENT` — department, `TEAM` — team ||
|| **structureId**
[`integer`](../../data-types.md) | Identifier of the company structure. ||
|| **parentId**
[`integer`](../../data-types.md) | Identifier of the parent department or team. For the root department, the value is `0` ||
|| **description**
[`string`](../../data-types.md) | Description of the department or team. If not specified, the value is an empty string ||
|| **accessCode**
[`string`](../../data-types.md) | Code that identifies the department or team when access permissions are assigned, for example, `D1` or `SN44` ||
|| **userCount**
[`integer`](../../data-types.md) | Number of users in the department or team, excluding users in child departments and teams ||
|| **colorName**
[`string`](../../data-types.md) | Team color. If not specified, the value is `null` ||
|| **xmlId**
[`string`](../../data-types.md) | External identifier of the department or team. If not specified, the value is `null` ||
|| **createdAt**
[`datetime`](../../data-types.md) | Date and time when the department or team was created. The method may return `null` instead of a date ||
|| **updatedAt**
[`datetime`](../../data-types.md) | Date and time when the department or team was last updated. The method may return `null` instead of a date ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request. ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating the request object",
        "validation": [
            {
                "message": "At least one of \"name\", \"description\", \"colorName\" must be provided.",
                "field": "MISSING_FIELDS"
            }
        ]
    }
}
```

{% include notitle [error handling](../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

The `field` key of the `validation` object contains a reason code, not the parameter name.

#| 
|| **Field** | **Error Description** | **How to Fix** ||
|| `MISSING_ID` | Parameter "id" is required. | Pass the identifier of the department or team ||
|| `MISSING_FIELDS` | At least one of "name", "description", "colorName" must be provided. | Pass `name`, `description`, or `colorName` ||
|#

#### Access Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP Status: **403**

#| 
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Access denied | Check that the user has permission to edit the specified department or team ||
|#

Error Code: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`, HTTP Status: **403**

#| 
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Insufficient access rights: required scope is missing. | Check the `humanresources` scope. ||
|#

#### Data Not Found Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Entity with ID `#ID#` was not found | There is no department or team with this `id`. Check the identifier using the [humanresources.node.list](./humanresources-node-list.md) method. If the ID in the error text is `0`, zero or a non-numeric value was passed in `id` ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./humanresources-node-get.md)
- [{#T}](./humanresources-node-move.md)
- [{#T}](./humanresources-node-add.md)
- [{#T}](./index.md)
