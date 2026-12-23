# Bind Knowledge Base to Social Network Group landing.site.bindingToGroup

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`landing`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with the "View" permission in the "Sites" area, the "Add to Extensions menu" permission in the "Knowledge Base" section, and permission to edit the Knowledge Base in the specified group

The method `landing.site.bindingToGroup` binds the Knowledge Base to a Social Network group. After binding, the Knowledge Base gets the `GROUP` type, and [landing.site.getList](../../site/landing-site-get-list.md#type-scope) with `scope: "KNOWLEDGE"` no longer returns it.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id**^*^
[`integer`](../../../data-types.md) | Identifier of the Knowledge Base site.

`id` can be retrieved from the `ID` field of the [landing.site.getList](../../site/landing-site-get-list.md#type-scope) method with the `scope: "KNOWLEDGE"` parameter. Without this parameter, `landing.site.getList` does not return Knowledge Bases ||
|| **groupId**^*^
[`integer`](../../../data-types.md) | Identifier of the Social Network group.

`groupId` can be obtained from:
- the group interface
- the [socialnetwork.api.workgroup.list](../../../sonet-group/socialnetwork-api-workgroup-list.md) method
- the [sonet_group.get](../../../sonet-group/sonet-group-get.md) method ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

Example of binding the Knowledge Base to a group, where:
- `id` — identifier of the Knowledge Base site
- `groupId` — identifier of the group

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "id": 32,
        "groupId": 174
      }' \
      "https://**put.your-domain-here**/rest/**user_id**/**webhook_code**/landing.site.bindingToGroup.json"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "id": 32,
        "groupId": 174,
        "auth": "**put_access_token_here**"
      }' \
      "https://**put.your-domain-here**/rest/landing.site.bindingToGroup.json"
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
        method: 'landing.site.bindingToGroup',
        params: {
          id: 32,
          groupId: 174,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Binding result:', result)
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
      async function bindKnowledgeBaseToGroup() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.site.bindingToGroup',
            params: {
              id: 32,
              groupId: 174,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Binding result:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', bindKnowledgeBaseToGroup)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.binding_to_group(
            bitrix_id=32,
            group_id=174,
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
                'landing.site.bindingToGroup',
                [
                    'id' => 32,
                    'groupId' => 174,
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . var_export($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error binding site to group: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.site.bindingToGroup',
        {
            id: 32,
            groupId: 174
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error());
            }
            else
            {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'landing.site.bindingToGroup',
        [
            'id' => 32,
            'groupId' => 174,
        ]
    );

    if (isset($result['error']))
    {
        echo 'Error: ' . $result['error_description'];
    }
    else
    {
        echo '<pre>';
        print_r($result['result']);
        echo '</pre>';
    }
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "landing.site.bindingToGroup", b24.Params{
    	"id":      32,
    	"groupId": 174,
    })
    if err != nil {
    	return fmt.Errorf("landing.site.bindingToGroup: %w", err)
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
    let params = json!({"id": 32, "groupId": 174});
    let result: Value = client.call_json("landing.site.bindingToGroup", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1774952664,
        "finish": 1774952665.017161,
        "duration": 1.0171608924865723,
        "processing": 0,
        "date_start": "2026-03-31T13:24:24+02:00",
        "date_finish": "2026-03-31T13:24:25+02:00",
        "operating_reset_at": 1774953265,
        "operating": 0
    }
}
```

If the binding is not completed:

```json
{
    "result": false,
    "time": {
        "start": 1774952712,
        "finish": 1774952712.384215,
        "duration": 0.38421511650085449,
        "processing": 0,
        "date_start": "2026-03-31T13:25:12+03:00",
        "date_finish": "2026-03-31T13:25:12+03:00",
        "operating_reset_at": 1774953312,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../../data-types.md) | Result of the binding:

- `true` — binding completed
- `false` — binding not completed

The method returns `false` without an error if:
- no Knowledge Base site with the specified `id` is found, or the user does not have permission to view it
- the user does not have the "Add to Extensions menu" permission in the "Knowledge Base" section
- the user is not a member of the group or cannot edit the Knowledge Base in it
- a Knowledge Base is already bound to the group

To move a Knowledge Base to another group, first unbind it with the [landing.site.unbindingFromGroup](./landing-site-unbinding-from-group.md) method. A `false` response does not distinguish between the cases listed above. To check whether a binding already exists, call [landing.site.getGroupBindings](./landing-site-get-group-bindings.md) with the same `groupId` ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "Insufficient permission."
}
```

{% include notitle [error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `MISSING_PARAMS` | Some of the call parameters were missing: groupId | Method call without `groupId` ||
|| `400` | `MISSING_PARAMS` | Some of the call parameters were missing: id | Method call without `id` ||
|| `400` | `TYPE_ERROR` | — | A non-numeric value, such as `abc`, is passed in `id` or `groupId` ||
|| `400` | `TYPE_ERROR` | Invalid type of the call argument: id | The `id` parameter is passed as an array ||
|| `400` | `TYPE_ERROR` | Invalid type of the call argument: groupId | The `groupId` parameter is passed as an array ||
|| `400` | `ACCESS_DENIED` | Insufficient permission. | The method is called by an extranet user, or the user does not have the "View" permission in the "Sites" area ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./landing-site-unbinding-from-group.md)
- [{#T}](./landing-site-get-group-bindings.md)
- [{#T}](./landing-site-binding-to-menu.md)
- [{#T}](./landing-site-get-menu-bindings.md)
- [{#T}](./index.md)