# Get Menu Bindings with landing.site.getMenuBindings

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`landing`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with the "View" permission in the "Sites" area

The method `landing.site.getMenuBindings` returns Knowledge Base bindings to the menu. Use it to check the result of [landing.site.bindingToMenu](./landing-site-binding-to-menu.md) and to retrieve the Knowledge Base `id` and the menu code for [landing.site.unbindingFromMenu](./landing-site-unbinding-from-menu.md).

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **menuCode**
[`string`](../../../data-types.md) \| [`null`](../../../data-types.md) | Menu code for filtering.

If not provided, bindings to all menus are returned, and the menu codes are returned in the `BINDING_ID` field.

`menuCode` can be obtained in the interface through the "Select Knowledge Base" option: in the URL of the opened frame, the `menuId` parameter contains the menu code, for example `menuId=crm_switcher:deal` ||
|#

## Code Examples

{% include [Footnote on examples](../../../../_includes/examples.md) %}

Example of obtaining menu bindings, where:
- `menuCode` — menu code for filtering

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "menuCode": "crm_switcher:deal"
      }' \
      "https://**put.your-domain-here**/rest/**user_id**/**webhook_code**/landing.site.getMenuBindings.json"
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -d '{
        "menuCode": "crm_switcher:deal",
        "auth": "**put_access_token_here**"
      }' \
      "https://**put.your-domain-here**/rest/landing.site.getMenuBindings.json"
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each MenuBinding returned in result[]
    type MenuBinding = {
      ENTITY_ID: string
      ENTITY_TYPE: string
      BINDING_ID: string
      TITLE: string
      PUBLIC_URL: string
    }

    try {
      const response = await $b24.actions.v2.call.make<MenuBinding[]>({
        method: 'landing.site.getMenuBindings',
        params: {
          menuCode: 'crm_switcher:deal',
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Menu bindings count:', result.length, 'First binding:', result[0])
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
      async function getMenuBindings() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'landing.site.getMenuBindings',
            params: {
              menuCode: 'crm_switcher:deal',
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Menu bindings count:', result.length, 'First binding:', result[0])
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getMenuBindings)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.landing.site.get_menu_bindings(
            menu_code="crm_switcher:deal",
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
                'landing.site.getMenuBindings',
                [
                    'menuCode' => 'crm_switcher:deal',
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting menu bindings: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'landing.site.getMenuBindings',
        {
            menuCode: 'crm_switcher:deal'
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
        'landing.site.getMenuBindings',
        [
            'menuCode' => 'crm_switcher:deal',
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
    res, err := client.Core().Call(ctx, "landing.site.getMenuBindings", b24.Params{
    	"menuCode": "crm_switcher:deal",
    })
    if err != nil {
    	return fmt.Errorf("landing.site.getMenuBindings: %w", err)
    }

    var items []struct {
    	EntityID   b24.ID `json:"ENTITY_ID"`
    	EntityType string `json:"ENTITY_TYPE"`
    	BindingID  string `json:"BINDING_ID"`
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
    let params = json!({"menuCode": "crm_switcher:deal"});
    let result: Value = client.call_json("landing.site.getMenuBindings", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": [
        {
            "ENTITY_ID": "31",
            "ENTITY_TYPE": "S",
            "BINDING_ID": "crm_switcher:deal",
            "TITLE": "Knowledge Base",
            "PUBLIC_URL": "https://bitrix24.com/knowledge/knowledge_base/"
        }
    ],
    "time": {
        "start": 1774956995,
        "finish": 1774956995.125436,
        "duration": 0.12543606758117676,
        "processing": 0,
        "date_start": "2026-03-31T14:36:35+02:00",
        "date_finish": "2026-03-31T14:36:35+02:00",
        "operating_reset_at": 1774957595,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object[]`](../../../data-types.md) | List of menu bindings [(detailed description)](#menu-binding-item). The newest bindings come first, and there is no pagination. If there are no bindings, an empty array is returned.

The list includes only Knowledge Bases of the `KNOWLEDGE` type: if a Knowledge Base is bound to a group, its menu bindings disappear from the list. Bindings of Knowledge Bases in the Recycle Bin are not returned ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### result Object {#menu-binding-item}

#|
|| **Name**
`type` | **Description** ||
|| **ENTITY_ID**
[`string`](../../../data-types.md) | Identifier of the bound object: the Knowledge Base site when `ENTITY_TYPE` = `S`, or the page when `ENTITY_TYPE` = `L` ||
|| **ENTITY_TYPE**
[`string`](../../../data-types.md) | Type of the bound object:

- `S` — site. The [landing.site.bindingToMenu](./landing-site-binding-to-menu.md) method binds only sites
- `L` — page ||
|| **BINDING_ID**
[`string`](../../../data-types.md) | Menu code ||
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
|| `400` | `TYPE_ERROR` | Invalid type of the call argument: menuCode | The `menuCode` parameter is passed as an array ||
|| `400` | `ACCESS_DENIED` | Insufficient permission. | The method is called by an extranet user, or the user does not have the "View" permission in the "Sites" area ||
|#

{% include [system errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./landing-site-binding-to-menu.md)
- [{#T}](./landing-site-unbinding-from-menu.md)
- [{#T}](./landing-site-get-group-bindings.md)
- [{#T}](./landing-site-binding-to-group.md)
- [{#T}](./index.md)