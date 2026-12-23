# Context Menu Item of a Task in the List TASK_LIST_CONTEXT_MENU

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`placement, task`](../../scopes/permissions.md)

The widget adds its own item to the context menu of an individual task in the list. The handler receives the task identifier.

This placement is chosen when an action has to be performed on a single task without opening its card: approve it, export it, or send it to an external system.

The placement code is specified in the `PLACEMENT` parameter of the [placement.bind](../placement-bind.md) method.

{% note info "" %}

The widget is not displayed in the interface until the application installation is complete. [Check the application installation](../../../settings/app-installation/installation-finish.md)

{% endnote %}

## Where the Widget is Embedded

#|
|| **Placement Code** | **Location** ||
|| `TASK_LIST_CONTEXT_MENU` | Context menu item of a task in the list ||
|#

### Where to Find It in the Interface

Open the task list, click the menu button to the left of a task, and hover over *Bitrix24 Market*. The application appears in this submenu, not directly in the task context menu.

![Context menu item of a task in the list](./_images/TASK_LIST_CONTEXT_MENU.png "Context menu item of a task in the list")

## What the Handler Receives

Data is sent in a POST request: some parameters come in the handler URL query string, the rest in the request body {.b24-info}

```php

Array
(
    [DOMAIN] => xxx.bitrix24.com
    [PROTOCOL] => 1
    [LANG] => en
    [APP_SID] => d7092a1d8c53d8be01cbb43a856e21ac
    [AUTH_ID] => cb50ba6600631fcd00005a4b00000001f0f107523405e8ed8e45f3a87951e631
    [AUTH_EXPIRES] => 3600
    [REFRESH_ID] => bbcfe16600631fcd00005a4b00000001f0f1078b3cbb2ae3909b492b397f73c3
    [SERVER_ENDPOINT] => https://oauth.bitrix.info/rest/
    [APPLICATION_TOKEN] => 3f0a7c19e5b84d2196c8ad470e5f2b31
    [APPLICATION_SCOPE] => task,placement
    [member_id] => da45a03b265edd8787f8a258d793cc5d
    [status] => L
    [PLACEMENT] => TASK_LIST_CONTEXT_MENU
    [PLACEMENT_OPTIONS] => {"ID":"31","URI":"\/company\/personal\/user\/1\/tasks\/"}
)

```

After parsing, the `PLACEMENT_OPTIONS` string from this example looks like this:

```json
{
    "ID": "31",
    "URI": "/company/personal/user/1/tasks/"
}
```

{% include [Note on required parameters](../../../_includes/required.md) %}

{% include notitle [Description of Standard Data](../_includes/widget_data.md) %}

### PLACEMENT_OPTIONS

The `PLACEMENT_OPTIONS` value is passed as a JSON string with the call context. In addition to the universal `URI` key, the context carries the key of the placement itself.

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Parameter** | **Description** ||
|| **ID***
[`string`](../../data-types.md) | Identifier of the task whose context menu the widget is opened from.

Task data is returned by the [tasks.task.get](../../tasks/tasks-task-get.md) method

||
|| **URI**
[`string`](../../data-types.md) | Address of the Bitrix24 page the widget is opened from ||
|#

## OPTIONS at Registration via placement.bind {#options}

This placement does not support connection parameters: the item output cannot be limited at registration.

## Code Examples

{% include [Footnote on examples](../../../_includes/examples.md) %}

The item name in the menu is set by the `TITLE` parameter, and its translations by `LANG_ALL`.

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "PLACEMENT": "TASK_LIST_CONTEXT_MENU",
        "HANDLER": "https://your-domain.com/widgets/task-list-context-menu-handler.php",
        "TITLE": "My task menu item",
        "LANG_ALL": {
          "en": {
            "TITLE": "My task menu item"
          },
          "de": {
            "TITLE": "Mein Aufgabenmenüpunkt"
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
          PLACEMENT: 'TASK_LIST_CONTEXT_MENU',
          HANDLER: 'https://your-domain.com/widgets/task-list-context-menu-handler.php',
          TITLE: 'My task menu item',
          LANG_ALL: {
            en: {
              TITLE: 'My task menu item',
            },
            de: {
              TITLE: 'Mein Aufgabenmenüpunkt',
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
      async function bindTaskListContextMenu() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'placement.bind',
            params: {
              PLACEMENT: 'TASK_LIST_CONTEXT_MENU',
              HANDLER: 'https://your-domain.com/widgets/task-list-context-menu-handler.php',
              TITLE: 'My task menu item',
              LANG_ALL: {
                en: {
                  TITLE: 'My task menu item',
                },
                de: {
                  TITLE: 'Mein Aufgabenmenüpunkt',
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

      document.addEventListener('DOMContentLoaded', bindTaskListContextMenu)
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
                    'PLACEMENT' => 'TASK_LIST_CONTEXT_MENU',
                    'HANDLER' => 'https://your-domain.com/widgets/task-list-context-menu-handler.php',
                    'TITLE' => 'My task menu item',
                    'LANG_ALL' => [
                        'en' => [
                            'TITLE' => 'My task menu item',
                        ],
                        'de' => [
                            'TITLE' => 'Mein Aufgabenmenüpunkt',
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
            PLACEMENT: 'TASK_LIST_CONTEXT_MENU',
            HANDLER: 'https://your-domain.com/widgets/task-list-context-menu-handler.php',
            TITLE: 'My task menu item',
            LANG_ALL: {
                en: { TITLE: 'My task menu item' },
                de: { TITLE: 'Mein Aufgabenmenüpunkt' }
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
            'PLACEMENT' => 'TASK_LIST_CONTEXT_MENU',
            'HANDLER' => 'https://your-domain.com/widgets/task-list-context-menu-handler.php',
            'TITLE' => 'My task menu item',
            'LANG_ALL' => [
                'en' => [
                    'TITLE' => 'My task menu item',
                ],
                'de' => [
                    'TITLE' => 'Mein Aufgabenmenüpunkt',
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
    	"PLACEMENT": "TASK_LIST_CONTEXT_MENU",
    	"HANDLER":   "https://your-domain.com/widgets/task-list-context-menu-handler.php",
    	"TITLE":     "My task menu item",
    	"LANG_ALL": b24.Params{
    		"ru": b24.Params{
    			"TITLE": "My task menu item",
    		},
    		"en": b24.Params{
    			"TITLE": "My task menu item",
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
        "PLACEMENT": "TASK_LIST_CONTEXT_MENU",
        "HANDLER": "https://app.example/widgets/task-list-context-menu-handler.php",
        "TITLE": "My task menu item",
        "LANG_ALL": {
            "en": {"TITLE": "My task menu item"},
            "de": {"TITLE": "Mein Aufgabenmenüpunkt"}
        }
    });
    let result: Value = client.call_json("placement.bind", &params).await?;
    ```

{% endlist %}

## Common Mistakes

#|
|| **Mistake** | **Solution** ||
|| `placement.bind` returns `WRONG_AUTH_TYPE` with the description `Application context required` | Register the placement on behalf of an application. A placement cannot be bound with a webhook ||
|| The handler does not find the task identifier | Read the identifier from the `ID` key. In the task card placements, the identifier comes in the `taskId` key ||
|#

Other registration error codes are listed in the "Possible Error Codes" section of the [placement.bind](../placement-bind.md) page.

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./list-toolbar.md)
- [{#T}](./view-tab.md)
- [{#T}](../placement-bind.md)
- [{#T}](../placement-get.md)
- [{#T}](../placement-unbind.md)
- [{#T}](../ui-interaction/index.md)
- [{#T}](../../../settings/interactivity/index.md)
- [{#T}](../bx24-widget-methods.md)
