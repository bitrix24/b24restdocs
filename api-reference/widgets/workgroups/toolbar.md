# Workgroup Extensions Menu Item SONET_GROUP_TOOLBAR

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`placement, sonet_group`](../../scopes/permissions.md)

The widget adds its own item to the extensions menu of a workgroup or project. You can use the placement to:

- open an application report or summary for the current group
- run an action on the group: export data to an external system, synchronize members, create a set of tasks from a template
- show the application settings for a specific group

Choose this placement if the action only needs to know the group it was called from. If the application needs a separate screen in the group menu, an item in Projects AI, or the group identifier as a separate parameter, use [{#T}](./detail-tab.md).

The placement code is specified in the `PLACEMENT` parameter of the [placement.bind](../placement-bind.md) method. The method must be called from the application context — you cannot register the widget through an inbound webhook. The call is available to an administrator or to a user who is allowed to install applications of the corresponding type and has access to the application itself.

{% note info "" %}

The widget is not displayed in the interface until the application installation is complete. [Check the application installation](../../../settings/app-installation/installation-finish.md)

{% endnote %}

## Where the Widget is Embedded

#|
|| **Placement Code** | **Location** ||
|| `SONET_GROUP_TOOLBAR` | Extensions menu item of a workgroup or project ||
|#

### Where to Find It in the Interface

Open the workgroup, click *•••* to the right of the group name and select *Extensions*. The application item is displayed in this submenu next to the knowledge base items and Bitrix24 Market.

How the item is built:

- the name is taken from `TITLE` or `LANG_ALL` of the `placement.bind` method; if the name is not set, the application name is used
- items with the same `GROUP_NAME` are combined into a nested submenu with this name
- on click, Bitrix24 opens the application and passes the placement data to the handler

{% note warning "" %}

The group menu with the *Extensions* item exists only in the classic interface. In the new Projects AI view, the placement is registered by the `placement.bind` method, but it has no rendering location — the item will not appear

{% endnote %}

![Extensions menu item of a workgroup or project](./_images/SONET_GROUP_TOOLBAR.png "Extensions menu item of a workgroup or project")

### How to Check

1. Call `placement.bind` with the `SONET_GROUP_TOOLBAR` code. The method returns `true`
2. Call [placement.get](../placement-get.md). The response must contain an element with `placement` = `SONET_GROUP_TOOLBAR` and your `handler`
3. Open the workgroup in the classic interface, click *•••* → *Extensions*, and select the application item. Check that the handler received `PLACEMENT` with the value `SONET_GROUP_TOOLBAR` and the group path in `PLACEMENT_OPTIONS.URI`
4. To remove the item, call [placement.unbind](../placement-unbind.md) with the same `PLACEMENT` and `HANDLER`. The method returns the number of removed handlers in `count`

## What the Handler Receives

Data is sent in a POST request: some parameters come in the handler URL query string, the rest in the request body {.b24-info}

```php
Array
(
    [DOMAIN] => xxx.bitrix24.com
    [PROTOCOL] => 1
    [LANG] => en
    [APP_SID] => 25e596577c2a1ddf98c7863421330527
    [AUTH_ID] => 5d56ba6600705a0700005a4b00000001f0f107d21c0babb82529a32836e165141a2010
    [AUTH_EXPIRES] => 3600
    [REFRESH_ID] => 4dd5e16600705a0700005a4b00000001f0f107a934a327935855b75f8c3686204e3bd5
    [SERVER_ENDPOINT] => https://oauth.bitrix.info/rest/
    [APPLICATION_TOKEN] => 5b2f8c1d7e3a9046b8c5d2f1a7e3b904
    [APPLICATION_SCOPE] => sonet_group,task,placement
    [member_id] => da45a03b265edd8787f8a258d793cc5d
    [status] => L
    [PLACEMENT] => SONET_GROUP_TOOLBAR
    [PLACEMENT_OPTIONS] => {"URI":"\/workgroups\/group\/10\/tasks\/"}
)
```

{% include [Note on required parameters](../../../_includes/required.md) %}

{% include notitle [Description of Standard Data](../_includes/widget_data.md) %}

### PLACEMENT_OPTIONS

The value of `PLACEMENT_OPTIONS` is passed as a JSON string with the context of the call.

`SONET_GROUP_TOOLBAR` has no keys of its own — the context contains only the universal `URI` key. The workgroup identifier does not arrive as a separate parameter, so take it from the path in `URI`. For the value `/workgroups/group/10/tasks/`, the workgroup identifier is `10`. Use it to retrieve the workgroup data with the [sonet_group.get](../../sonet-group/sonet-group-get.md) method.

If your handler needs the workgroup identifier explicitly, use [{#T}](./detail-tab.md) or [{#T}](./robot-designer-toolbar.md) — these placements pass it in the `GROUP_ID` key.

## OPTIONS When Registering via placement.bind

This placement has no `OPTIONS` parameters of its own. The `placement.bind` method does not save the passed values.

## Code Examples

{% include [Footnote on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "PLACEMENT": "SONET_GROUP_TOOLBAR",
        "HANDLER": "https://your-domain.com/widgets/sonet-group-toolbar-handler.php",
        "TITLE": "My group extension",
        "LANG_ALL": {
          "en": {
            "TITLE": "My group extension"
          },
          "de": {
            "TITLE": "Meine Gruppenerweiterung"
          }
        },
        "auth": "**put_access_token_here**"
      }' \
      https://**put_your_bitrix24_address**/rest/placement.bind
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
        method: 'placement.bind',
        params: {
          PLACEMENT: 'SONET_GROUP_TOOLBAR',
          HANDLER: 'https://your-domain.com/widgets/sonet-group-toolbar-handler.php',
          TITLE: 'My group extension',
          LANG_ALL: {
            en: {
              TITLE: 'My group extension',
            },
            de: {
              TITLE: 'Meine Gruppenerweiterung',
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Placement bound successfully:', result)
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
      async function bindSonetGroupToolbar() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'placement.bind',
            params: {
              PLACEMENT: 'SONET_GROUP_TOOLBAR',
              HANDLER: 'https://your-domain.com/widgets/sonet-group-toolbar-handler.php',
              TITLE: 'My group extension',
              LANG_ALL: {
                en: {
                  TITLE: 'My group extension',
                },
                de: {
                  TITLE: 'Meine Gruppenerweiterung',
                },
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Placement bound successfully:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', bindSonetGroupToolbar)
    </script>
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'placement.bind',
                [
                    'PLACEMENT' => 'SONET_GROUP_TOOLBAR',
                    'HANDLER' => 'https://your-domain.com/widgets/sonet-group-toolbar-handler.php',
                    'TITLE' => 'My group extension',
                    'LANG_ALL' => [
                        'en' => [
                            'TITLE' => 'My group extension',
                        ],
                        'de' => [
                            'TITLE' => 'Meine Gruppenerweiterung',
                        ],
                    ],
                ]
            );

        $result = $response->getResponseData()->getResult();

        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'placement.bind',
        {
            PLACEMENT: 'SONET_GROUP_TOOLBAR',
            HANDLER: 'https://your-domain.com/widgets/sonet-group-toolbar-handler.php',
            TITLE: 'My group extension',
            LANG_ALL: {
                en: { TITLE: 'My group extension' },
                de: { TITLE: 'Meine Gruppenerweiterung' }
            }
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
        'placement.bind',
        [
            'PLACEMENT' => 'SONET_GROUP_TOOLBAR',
            'HANDLER' => 'https://your-domain.com/widgets/sonet-group-toolbar-handler.php',
            'TITLE' => 'My group extension',
            'LANG_ALL' => [
                'en' => [
                    'TITLE' => 'My group extension',
                ],
                'de' => [
                    'TITLE' => 'Meine Gruppenerweiterung',
                ],
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "placement.bind", b24.Params{
    	"PLACEMENT": "SONET_GROUP_TOOLBAR",
    	"HANDLER":   "https://your-domain.com/widgets/sonet-group-toolbar-handler.php",
    	"TITLE":     "My group extension",
    	"LANG_ALL": b24.Params{
    		"ru": b24.Params{
    			"TITLE": "My group extension",
    		},
    		"en": b24.Params{
    			"TITLE": "My group extension",
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("placement.bind: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it into the response
    // shape of the placement.bind method, see "Response Handling" on its page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "PLACEMENT": "SONET_GROUP_TOOLBAR",
        "HANDLER": "https://app.example/widgets/sonet-group-toolbar-handler.php",
        "TITLE": "My group extension",
        "LANG_ALL": {
            "en": {"TITLE": "My group extension"},
            "de": {"TITLE": "Meine Gruppenerweiterung"}
        }
    });
    let result: Value = client.call_json("placement.bind", &params).await?;
    ```

{% endlist %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./detail-tab.md)
- [{#T}](./robot-designer-toolbar.md)
- [{#T}](../placement-bind.md)
- [{#T}](../ui-interaction/index.md)
- [{#T}](../bx24-widget-methods.md)
- [{#T}](../../../settings/interactivity/index.md)
