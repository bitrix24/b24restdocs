# Workgroup Menu Item SONET_GROUP_DETAIL_TAB

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`placement, sonet_group`](../../scopes/permissions.md)

The widget adds a separate application screen to the menu of a workgroup or project. You can use the placement to:

- display group metrics and reports
- open external service materials in the group context
- add application settings or actions for a specific group

`SONET_GROUP_DETAIL_TAB` works in the classic interface and Projects AI and passes the group identifier `GROUP_ID` to the handler. Select this placement if the handler needs the current group identifier as a separate parameter. [SONET_GROUP_TOOLBAR](./toolbar.md) does not have a separate `GROUP_ID` parameter—the identifier must be extracted from the path in `URI`.

The placement code is specified in the `PLACEMENT` parameter of the [placement.bind](../placement-bind.md) method. The method must be called from the application context—you cannot register the widget using an incoming webhook. The call is available to an administrator or a user who is allowed to install the corresponding application type and has access to the application.

{% note info "" %}

The widget is not displayed in the interface until the application installation is complete. [Check the application installation](../../../settings/app-installation/installation-finish.md)

{% endnote %}

## Where the Widget is Embedded

#|
|| **Placement Code** | **Location** ||
|| `SONET_GROUP_DETAIL_TAB` | Menu item of a workgroup or project ||
|#

### Where to Find It in the Interface

The location of the item depends on the interface version. The classic view currently runs in most Bitrix24 accounts, while the new Projects AI view is being rolled out gradually.

In the classic interface, open the workgroup and click *More* in the row of group tabs. The application item is displayed at the end of the list. The screenshot shows this view.

In the Projects AI interface, the item moves to the *•••* menu on the project card.

![Menu item of a workgroup or project](./_images/SONET_GROUP_DETAIL_TAB.png "Menu item of a workgroup or project")

## What the Handler Receives

Data is sent in a POST request: some parameters come in the handler URL query string, the rest in the request body {.b24-info}

```php
Array
(
    [DOMAIN] => xxx.bitrix24.com
    [PROTOCOL] => 1
    [LANG] => en
    [APP_SID] => 3c900e588b941b81eef07608e4253159
    [AUTH_ID] => 1a55ba6600705a0700005a4b00000001f0f107db29f044c6ff24e984d378967134de83
    [AUTH_EXPIRES] => 3600
    [REFRESH_ID] => 0ad4e16600705a0700005a4b00000001f0f10731fce9fa3219163d545a088b217cc2d4
    [SERVER_ENDPOINT] => https://oauth.bitrix.info/rest/
    [APPLICATION_TOKEN] => 5b2f8c1d7e3a9046b8c5d2f1a7e3b904
    [APPLICATION_SCOPE] => sonet_group,task,placement
    [member_id] => da45a03b265edd8787f8a258d793cc5d
    [status] => L
    [PLACEMENT] => SONET_GROUP_DETAIL_TAB
    [PLACEMENT_OPTIONS] => {"GROUP_ID":"10","URI":"\/workgroups\/group\/10\/"}
)
```

{% include [Note on required parameters](../../../_includes/required.md) %}

{% include notitle [Description of Standard Data](../_includes/widget_data.md) %}

### PLACEMENT_OPTIONS

The value of `PLACEMENT_OPTIONS` is passed as a JSON string with the context of the call.

For `SONET_GROUP_DETAIL_TAB`, the context includes the key:

- `GROUP_ID` — identifier of the workgroup or project from which the widget was opened. Use it to retrieve the workgroup data with the [sonet_group.get](../../sonet-group/sonet-group-get.md) method

## Code Examples

{% include [Footnote on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "PLACEMENT": "SONET_GROUP_DETAIL_TAB",
        "HANDLER": "https://your-domain.com/widgets/sonet-group-detail-tab-handler.php",
        "TITLE": "My group section",
        "LANG_ALL": {
          "en": {
            "TITLE": "My group section"
          },
          "de": {
            "TITLE": "Mein Gruppenbereich"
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
          PLACEMENT: 'SONET_GROUP_DETAIL_TAB',
          HANDLER: 'https://your-domain.com/widgets/sonet-group-detail-tab-handler.php',
          TITLE: 'My group section',
          LANG_ALL: {
            en: {
              TITLE: 'My group section',
            },
            de: {
              TITLE: 'Mein Gruppenbereich',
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
      async function bindSonetGroupDetailTab() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'placement.bind',
            params: {
              PLACEMENT: 'SONET_GROUP_DETAIL_TAB',
              HANDLER: 'https://your-domain.com/widgets/sonet-group-detail-tab-handler.php',
              TITLE: 'My group section',
              LANG_ALL: {
                en: {
                  TITLE: 'My group section',
                },
                de: {
                  TITLE: 'Mein Gruppenbereich',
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

      document.addEventListener('DOMContentLoaded', bindSonetGroupDetailTab)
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
                    'PLACEMENT' => 'SONET_GROUP_DETAIL_TAB',
                    'HANDLER' => 'https://your-domain.com/widgets/sonet-group-detail-tab-handler.php',
                    'TITLE' => 'My group section',
                    'LANG_ALL' => [
                        'en' => [
                            'TITLE' => 'My group section',
                        ],
                        'de' => [
                            'TITLE' => 'Mein Gruppenbereich',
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
            PLACEMENT: 'SONET_GROUP_DETAIL_TAB',
            HANDLER: 'https://your-domain.com/widgets/sonet-group-detail-tab-handler.php',
            TITLE: 'My group section',
            LANG_ALL: {
                en: { TITLE: 'My group section' },
                de: { TITLE: 'Mein Gruppenbereich' }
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
            'PLACEMENT' => 'SONET_GROUP_DETAIL_TAB',
            'HANDLER' => 'https://your-domain.com/widgets/sonet-group-detail-tab-handler.php',
            'TITLE' => 'My group section',
            'LANG_ALL' => [
                'en' => [
                    'TITLE' => 'My group section',
                ],
                'de' => [
                    'TITLE' => 'Mein Gruppenbereich',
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
    	"PLACEMENT": "SONET_GROUP_DETAIL_TAB",
    	"HANDLER":   "https://your-domain.com/widgets/sonet-group-detail-tab-handler.php",
    	"TITLE":     "My group section",
    	"LANG_ALL": b24.Params{
    		"ru": b24.Params{
    			"TITLE": "My group section",
    		},
    		"en": b24.Params{
    			"TITLE": "My group section",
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
        "PLACEMENT": "SONET_GROUP_DETAIL_TAB",
        "HANDLER": "https://app.example/widgets/sonet-group-detail-tab-handler.php",
        "TITLE": "My group section",
        "LANG_ALL": {
            "en": {"TITLE": "My group section"},
            "de": {"TITLE": "Mein Gruppenbereich"}
        }
    });
    let result: Value = client.call_json("placement.bind", &params).await?;
    ```

{% endlist %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./toolbar.md)
- [{#T}](./robot-designer-toolbar.md)
- [{#T}](../placement-bind.md)
- [{#T}](../ui-interaction/index.md)
- [{#T}](../bx24-widget-methods.md)
- [{#T}](../../../settings/interactivity/index.md)
