# CRM Analytics Menu Item CRM_ANALYTICS_MENU

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`placement, crm`](../../scopes/permissions.md)

The widget adds its own item to the left menu of the CRM Analytics section. Clicking the item opens the application report.

The placement code is specified in the `PLACEMENT` parameter of the [placement.bind](../placement-bind.md) method.

{% note info "" %}

The widget is not displayed in the interface until the application installation is complete. [Check the application installation](../../../settings/app-installation/installation-finish.md)

{% endnote %}

## Where the Widget is Embedded

#| 
|| **Placement Code** | **Location** ||
|| `CRM_ANALYTICS_MENU` | Item in the left menu of CRM Analytics ||
|#

### Where to Find It in the Interface

Open the *CRM Analytics* section and expand the *Applications* item in the section left menu. The application item appears there, next to the *Market* item.

![Left menu item in CRM Analytics](./_images/CRM_ANALYTICS_MENU.png "Left menu item in CRM Analytics")

## What the Handler Receives

Data is sent in a POST request: some parameters come in the handler URL query string, the rest in the request body {.b24-info}

```php

Array
(
    [DOMAIN] => xxx.bitrix24.com
    [PROTOCOL] => 1
    [LANG] => en
    [APP_SID] => 2a5e9d2644326ced11f4fc7fd4fa0c4b
    [AUTH_ID] => e5a27166007e9c94001e30ba00000001f0f107a03d2e51f6b84c97de6132a05
    [AUTH_EXPIRES] => 3600
    [REFRESH_ID] => d4919966007e9c94001e30ba00000001f0f1079ce6f37a418bd2c50fa374e16
    [SERVER_ENDPOINT] => https://oauth.bitrix.info/rest/
    [APPLICATION_TOKEN] => ec1b2074a9d3f5c81b6e40d27a95cf38
    [APPLICATION_SCOPE] => crm,placement
    [member_id] => d897063e1ce7c5eb9f04b9751eef5915
    [status] => L
    [PLACEMENT] => CRM_ANALYTICS_MENU
    [PLACEMENT_OPTIONS] => {"URI":"\/report\/analytics\/?IFRAME=Y&IFRAME_TYPE=SIDE_SLIDER"}
)

```

{% include [Note on required parameters](../../../_includes/required.md) %}

{% include notitle [description of standard data](../_includes/widget_data.md) %}

### PLACEMENT_OPTIONS

The `PLACEMENT_OPTIONS` value is passed as a JSON string with the call context.

The placement has no keys of its own — the context carries only the universal `URI` key.

## OPTIONS When Registering via placement.bind

This placement does not support the `OPTIONS` parameters. The values passed are not retained: the [placement.get](../placement-get.md) method returns an empty array for such a registration.

## Code Examples

{% include [Footnote on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "PLACEMENT": "CRM_ANALYTICS_MENU",
        "HANDLER": "https://your-domain.com/widgets/crm-analytics-menu-handler.php",
        "TITLE": "My CRM analytics report",
        "LANG_ALL": {
          "en": {
            "TITLE": "My CRM analytics report"
          },
          "de": {
            "TITLE": "Mein CRM-Analysebericht"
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
          PLACEMENT: 'CRM_ANALYTICS_MENU',
          HANDLER: 'https://your-domain.com/widgets/crm-analytics-menu-handler.php',
          TITLE: 'My CRM analytics report',
          LANG_ALL: {
            en: {
              TITLE: 'My CRM analytics report',
            },
            de: {
              TITLE: 'Mein CRM-Analysebericht',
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
      async function bindCrmAnalyticsMenu() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'placement.bind',
            params: {
              PLACEMENT: 'CRM_ANALYTICS_MENU',
              HANDLER: 'https://your-domain.com/widgets/crm-analytics-menu-handler.php',
              TITLE: 'My CRM analytics report',
              LANG_ALL: {
                en: {
                  TITLE: 'My CRM analytics report',
                },
                de: {
                  TITLE: 'Mein CRM-Analysebericht',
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

      document.addEventListener('DOMContentLoaded', bindCrmAnalyticsMenu)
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
                    'PLACEMENT' => 'CRM_ANALYTICS_MENU',
                    'HANDLER' => 'https://your-domain.com/widgets/crm-analytics-menu-handler.php',
                    'TITLE' => 'My CRM analytics report',
                    'LANG_ALL' => [
                        'en' => [
                            'TITLE' => 'My CRM analytics report',
                        ],
                        'de' => [
                            'TITLE' => 'Mein CRM-Analysebericht',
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
            PLACEMENT: 'CRM_ANALYTICS_MENU',
            HANDLER: 'https://your-domain.com/widgets/crm-analytics-menu-handler.php',
            TITLE: 'My CRM analytics report',
            LANG_ALL: {
                en: { TITLE: 'My CRM analytics report' },
                de: { TITLE: 'Mein CRM-Analysebericht' }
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
            'PLACEMENT' => 'CRM_ANALYTICS_MENU',
            'HANDLER' => 'https://your-domain.com/widgets/crm-analytics-menu-handler.php',
            'TITLE' => 'My CRM analytics report',
            'LANG_ALL' => [
                'en' => [
                    'TITLE' => 'My CRM analytics report',
                ],
                'de' => [
                    'TITLE' => 'Mein CRM-Analysebericht',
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
    	"PLACEMENT": "CRM_ANALYTICS_MENU",
    	"HANDLER":   "https://your-domain.com/widgets/crm-analytics-menu-handler.php",
    	"TITLE":     "My CRM analytics report",
    	"LANG_ALL": b24.Params{
    		"ru": b24.Params{
    			"TITLE": "My CRM analytics report",
    		},
    		"en": b24.Params{
    			"TITLE": "My CRM analytics report",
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
        "PLACEMENT": "CRM_ANALYTICS_MENU",
        "HANDLER": "https://app.example/widgets/crm-analytics-menu-handler.php",
        "TITLE": "My CRM analytics report",
        "LANG_ALL": {
            "en": {"TITLE": "My CRM analytics report"},
            "de": {"TITLE": "Mein CRM-Analysebericht"}
        }
    });
    let result: Value = client.call_json("placement.bind", &params).await?;
    ```

{% endlist %}

## Common Mistakes

#|
|| **Mistake** | **Solution** ||
|| `placement.bind` returns `WRONG_AUTH_TYPE` with the description `Application context required` | Register the placement on behalf of an application. A placement cannot be bound with a webhook ||
|| `placement.bind` returns `ERROR_PLACEMENT_NOT_FOUND` | The code is specified incorrectly or the application has not been granted the `crm` scope. The placement is registered only with the `CRM_ANALYTICS_MENU` code ||
|| The widget is registered but does not appear in the interface | Complete the [application installation](../../../settings/app-installation/installation-finish.md) and reload the page ||
|| The item is not visible in the left menu of CRM Analytics | Expand the *Applications* item: the widget is displayed there, next to the *Bitrix24 Market* item ||
|#

Other registration error codes are listed in the "Possible Error Codes" section of the [placement.bind](../placement-bind.md) page.

## Continue Your Exploration

- [{#T}](./index.md)
- [{#T}](./analytics-toolbar.md)
- [{#T}](../placement-bind.md)
- [{#T}](../ui-interaction/index.md)
- [{#T}](../../../settings/interactivity/index.md)
- [{#T}](../bx24-widget-methods.md)