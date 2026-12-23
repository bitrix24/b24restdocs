# Get Group Bindings - landing.site.getGroupBindings

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`landing`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with the "View" permission in the "Sites" area

The method `landing.site.getGroupBindings` returns the bindings of Knowledge Bases to groups. Use it to check the result of [landing.site.bindingToGroup](./landing-site-binding-to-group.md) and to retrieve the Knowledge Base `id` and the group ID for [landing.site.unbindingFromGroup](./landing-site-unbinding-from-group.md).

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **groupId**
[`integer`](../../../data-types.md) \| [`null`](../../../data-types.md) | The identifier of the group for filtering.

If not provided, bindings to all groups are returned, and the group IDs are returned in the `BINDING_ID` field.

`groupId` can be obtained from:
- the group interface
- the [socialnetwork.api.workgroup.list](../../../sonet-group/socialnetwork-api-workgroup-list.md) method
- the [sonet_group.get](../../../sonet-group/sonet-group-get.md) method ||
|#

## Code Examples

{% include [Examples Note](../../../../_includes/examples.md) %}

Example of retrieving group bindings, where:
- `groupId` — the identifier of the group for filtering

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "groupId": 174
      }' \
      "https://**put.your-domain-here**/rest/**user_id**/**webhook_code**/landing.site.getGroupBindings.json"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "groupId": 174,
        "auth": "**put_access_token_here**"
      }' \
      "https://**put.your-domain-here**/rest/landing.site.getGroupBindings.json"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each GroupBindingItem returned in result[]
    type GroupBindingItem = {
      ENTITY_ID: string
      ENTITY_TYPE: string
      BINDING_ID: string
      TITLE: string
      PUBLIC_URL: string
    }

    try {
      const response = await $b24.actions.v2.call.make<GroupBindingItem[]>({
        method: 'landing.site.getGroupBindings',
        params: {
          groupId: 174,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Group bindings count:', result.length, result)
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
      async function getGroupBindings() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.site.getGroupBindings',
            params: {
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
          console.info('Group bindings count:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getGroupBindings)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.get_group_bindings(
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
                'landing.site.getGroupBindings',
                [
                    'groupId' => 174,
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting group bindings: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.site.getGroupBindings',
        {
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
        'landing.site.getGroupBindings',
        [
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
    res, err := client.Core().Call(ctx, "landing.site.getGroupBindings", b24.Params{
    	"groupId": 174,
    })
    if err != nil {
    	return fmt.Errorf("landing.site.getGroupBindings: %w", err)
    }

    var items []struct {
    	EntityID   b24.ID `json:"ENTITY_ID"`
    	EntityType string `json:"ENTITY_TYPE"`
    	BindingID  b24.ID `json:"BINDING_ID"`
    	Title      string `json:"TITLE"`
    	PublicURL  string `json:"PUBLIC_URL"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.EntityID, it.EntityType)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"groupId": 174});
    let result: Value = client.call_json("landing.site.getGroupBindings", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": [
        {
            "ENTITY_ID": "32",
            "ENTITY_TYPE": "S",
            "BINDING_ID": "174",
            "TITLE": "Knowledge Base in Dark Theme",
            "PUBLIC_URL": "https://bitrix24.com/knowledge/group/knowledge_base_in_dark_theme/"
        }
    ],
    "time": {
        "start": 1774956574,
        "finish": 1774956574.718824,
        "duration": 0.7188239097595215,
        "processing": 0,
        "date_start": "2026-03-31T14:29:34+01:00",
        "date_finish": "2026-03-31T14:29:34+01:00",
        "operating_reset_at": 1774957174,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object[]`](../../../data-types.md) | List of group bindings [(detailed description)](#group-binding-item). The newest bindings come first, and there is no pagination.

Only one Knowledge Base can be bound to a group, so with the `groupId` filter the list contains no more than one item. If there are no bindings, an empty array is returned.

The list includes only bindings to groups the user can view. Bindings to deleted groups are not returned either. An administrator receives all bindings.

The list includes only Knowledge Bases of the `GROUP` type. Bindings of Knowledge Bases in the Recycle Bin are not returned. If Knowledge Bases in groups are not available on the Bitrix24 plan, the method returns an empty array ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### result Object {#group-binding-item}

#|
|| **Name**
`type` | **Description** ||
|| **ENTITY_ID**
[`string`](../../../data-types.md) | Identifier of the bound object: the Knowledge Base site when `ENTITY_TYPE` = `S`, or the page when `ENTITY_TYPE` = `L` ||
|| **ENTITY_TYPE**
[`string`](../../../data-types.md) | Type of the bound object:

- `S` — site. The [landing.site.bindingToGroup](./landing-site-binding-to-group.md) method binds only sites
- `L` — page ||
|| **BINDING_ID**
[`string`](../../../data-types.md) | Identifier of the group ||
|| **TITLE**
[`string`](../../../data-types.md) | Name of the bound site or page ||
|| **PUBLIC_URL**
[`string`](../../../data-types.md) | Public URL of the bound site or page ||
|#

## Error Handling

HTTP Status: **400**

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
|| `400` | `TYPE_ERROR` | — | A non-numeric value, such as `abc`, is passed in `groupId` ||
|| `400` | `TYPE_ERROR` | Invalid type of the call argument: groupId | The `groupId` parameter is passed as an array ||
|| `400` | `ACCESS_DENIED` | Insufficient permission. | The method is called by an extranet user, or the user does not have the "View" permission in the "Sites" area ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./landing-site-binding-to-group.md)
- [{#T}](./landing-site-unbinding-from-group.md)
- [{#T}](./landing-site-get-menu-bindings.md)
- [{#T}](./landing-site-binding-to-menu.md)
- [{#T}](./index.md)