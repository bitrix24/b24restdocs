# Dropdown Menu Item above the Task List TASK_USER_LIST_TOOLBAR, TASK_GROUP_LIST_TOOLBAR

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`placement, task`](../../scopes/permissions.md)

The widget adds its own item to the dropdown menu above the task list. The handler receives the identifier of the list owner — a user, a workgroup, or a project.

This placement is chosen when an action has to be performed on the list as a whole: export the tasks of a project, build a report, or send a set of tasks to an external system.

There are two placements — one per list. Register both placements if the application works with both lists.

The placement code is specified in the `PLACEMENT` parameter of the [placement.bind](../placement-bind.md) method.

{% note info "" %}

The widget is not displayed in the interface until the application installation is complete. [Check the application installation](../../../settings/app-installation/installation-finish.md)

{% endnote %}

## Where the Widget is Embedded

#|
|| **Placement Code** | **Location** ||
|| `TASK_USER_LIST_TOOLBAR` | Dropdown menu item above the task list of a user ||
|| `TASK_GROUP_LIST_TOOLBAR` | Dropdown menu item above the task list of a workgroup or project ||
|#

### Where to Find It in the Interface

Open your own list in the *Tasks* section. The list of a group or a project is on the *Tasks* tab inside the group. In the right part of the panel above the list there is a button with the *•••* icon or with the name of one of the menu items. Click the arrow next to it: the application item appears in this menu next to the knowledge base and Bitrix24 Market items.

{% list tabs %}

- TASK_USER_LIST_TOOLBAR

    ![Dropdown menu item above the task list of a user](./_images/TASK_USER_LIST_TOOLBAR.png "Dropdown menu item above the task list of a user")

- TASK_GROUP_LIST_TOOLBAR

    ![Dropdown menu item above the task list of a group](./_images/TASK_GROUP_LIST_TOOLBAR.png "Dropdown menu item above the task list of a group")

{% endlist %}

{% note info "" %}

Do not confuse it with the [SONET_GROUP_TOOLBAR](../workgroups/toolbar.md) placement: it requires the `sonet_group` scope and is rendered in the menu of the group itself, not above the list of its tasks.

{% endnote %}

## What the Handler Receives

Data is sent in a POST request: some parameters come in the handler URL query string, the rest in the request body {.b24-info}

{% list tabs %}

- TASK_USER_LIST_TOOLBAR

    ```php

    Array
    (
        [DOMAIN] => xxx.bitrix24.com
        [PROTOCOL] => 1
        [LANG] => en
        [APP_SID] => 4617fa96af5d1f523fc2e2b72bd54f11
        [AUTH_ID] => 5253ba6600705a0700005a4b00000001f0f1076fef51e6d3d3c1616a9fd92a71
        [AUTH_EXPIRES] => 3600
        [REFRESH_ID] => 42d2e16600705a0700005a4b00000001f0f107cf69d8060249da353587f8ec86
        [SERVER_ENDPOINT] => https://oauth.bitrix.info/rest/
        [APPLICATION_TOKEN] => 3f0a7c19e5b84d2196c8ad470e5f2b31
        [APPLICATION_SCOPE] => task,placement
        [member_id] => da45a03b265edd8787f8a258d793cc5d
        [status] => L
        [PLACEMENT] => TASK_USER_LIST_TOOLBAR
        [PLACEMENT_OPTIONS] => {"USER_ID":"1","URI":"\/company\/personal\/user\/1\/tasks\/"}
    )

    ```

    After parsing, the `PLACEMENT_OPTIONS` string from this example looks like this:

    ```json
    {
        "USER_ID": "1",
        "URI": "/company/personal/user/1/tasks/"
    }
    ```

- TASK_GROUP_LIST_TOOLBAR

    ```php

    Array
    (
        [DOMAIN] => xxx.bitrix24.com
        [PROTOCOL] => 1
        [LANG] => en
        [APP_SID] => 9f3b397a4bc09ad1ee9b7a5db991a603
        [AUTH_ID] => cc53ba6600705a0700005a4b00000001f0f107e316cd1ed3be4be6856b7077e1
        [AUTH_EXPIRES] => 3600
        [REFRESH_ID] => bcd2e16600705a0700005a4b00000001f0f1075b826a128425efbda11902d7f5
        [SERVER_ENDPOINT] => https://oauth.bitrix.info/rest/
        [APPLICATION_TOKEN] => 3f0a7c19e5b84d2196c8ad470e5f2b31
        [APPLICATION_SCOPE] => task,placement
        [member_id] => da45a03b265edd8787f8a258d793cc5d
        [status] => L
        [PLACEMENT] => TASK_GROUP_LIST_TOOLBAR
        [PLACEMENT_OPTIONS] => {"GROUP_ID":"11","URI":"\/workgroups\/group\/11\/tasks\/"}
    )

    ```

    After parsing, the `PLACEMENT_OPTIONS` string from this example looks like this:

    ```json
    {
        "GROUP_ID": "11",
        "URI": "/workgroups/group/11/tasks/"
    }
    ```

{% endlist %}

{% include [Note on required parameters](../../../_includes/required.md) %}

{% include notitle [Description of Standard Data](../_includes/widget_data.md) %}

### PLACEMENT_OPTIONS

The `PLACEMENT_OPTIONS` value is passed as a JSON string with the call context. In addition to the universal `URI` key, the context carries the key of the placement itself.

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Parameter** | **Description** ||
|| **URI**
[`string`](../../data-types.md) | Address of the Bitrix24 page the widget is opened from ||
|| **USER_ID**
[`string`](../../data-types.md) | Identifier of the user whose task list the widget is opened above. Arrives only for the `TASK_USER_LIST_TOOLBAR` placement.

User data is returned by the [user.get](../../user/user-get.md) method

||
|| **GROUP_ID**
[`string`](../../data-types.md) | Identifier of the workgroup or project whose task list the widget is opened above. Arrives only for the `TASK_GROUP_LIST_TOOLBAR` placement.

Group data is returned by the [sonet_group.get](../../sonet-group/sonet-group-get.md) method

||
|#

The tasks of a group or project are returned by the [tasks.task.list](../../tasks/tasks-task-list.md) method with the `GROUP_ID` filter. In the interface, the task list of a user takes into account all the roles the user has in tasks, so such a list cannot be reproduced by filtering on `RESPONSIBLE_ID` alone.

## OPTIONS at Registration via placement.bind {#options}

This placement does not support connection parameters. The list the item is rendered above is determined by the choice of the placement code, not by registration parameters.

## Code Examples

{% include [Footnote on examples](../../../_includes/examples.md) %}

The examples are shown for `TASK_USER_LIST_TOOLBAR`. To make the item appear above the task list of a group or project as well, repeat the same call with the `TASK_GROUP_LIST_TOOLBAR` code.

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "PLACEMENT": "TASK_USER_LIST_TOOLBAR",
        "HANDLER": "https://your-domain.com/widgets/task-list-toolbar-handler.php",
        "TITLE": "My task list item",
        "LANG_ALL": {
          "en": {
            "TITLE": "My task list item"
          },
          "de": {
            "TITLE": "Mein Aufgabenlisten-Element"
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
          PLACEMENT: 'TASK_USER_LIST_TOOLBAR',
          HANDLER: 'https://your-domain.com/widgets/task-list-toolbar-handler.php',
          TITLE: 'My task list item',
          LANG_ALL: {
            en: {
              TITLE: 'My task list item',
            },
            de: {
              TITLE: 'Mein Aufgabenlisten-Element',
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
      async function bindTaskUserListToolbar() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'placement.bind',
            params: {
              PLACEMENT: 'TASK_USER_LIST_TOOLBAR',
              HANDLER: 'https://your-domain.com/widgets/task-list-toolbar-handler.php',
              TITLE: 'My task list item',
              LANG_ALL: {
                en: {
                  TITLE: 'My task list item',
                },
                de: {
                  TITLE: 'Mein Aufgabenlisten-Element',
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

      document.addEventListener('DOMContentLoaded', bindTaskUserListToolbar)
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
                    'PLACEMENT' => 'TASK_USER_LIST_TOOLBAR',
                    'HANDLER' => 'https://your-domain.com/widgets/task-list-toolbar-handler.php',
                    'TITLE' => 'My task list item',
                    'LANG_ALL' => [
                        'en' => [
                            'TITLE' => 'My task list item',
                        ],
                        'de' => [
                            'TITLE' => 'Mein Aufgabenlisten-Element',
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
            PLACEMENT: 'TASK_USER_LIST_TOOLBAR',
            HANDLER: 'https://your-domain.com/widgets/task-list-toolbar-handler.php',
            TITLE: 'My task list item',
            LANG_ALL: {
                en: { TITLE: 'My task list item' },
                de: { TITLE: 'Mein Aufgabenlisten-Element' }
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
            'PLACEMENT' => 'TASK_USER_LIST_TOOLBAR',
            'HANDLER' => 'https://your-domain.com/widgets/task-list-toolbar-handler.php',
            'TITLE' => 'My task list item',
            'LANG_ALL' => [
                'en' => [
                    'TITLE' => 'My task list item',
                ],
                'de' => [
                    'TITLE' => 'Mein Aufgabenlisten-Element',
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
    	"PLACEMENT": "TASK_USER_LIST_TOOLBAR",
    	"HANDLER":   "https://your-domain.com/widgets/task-list-toolbar-handler.php",
    	"TITLE":     "My task list item",
    	"LANG_ALL": b24.Params{
    		"ru": b24.Params{
    			"TITLE": "My task list item",
    		},
    		"en": b24.Params{
    			"TITLE": "My task list item",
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
        "PLACEMENT": "TASK_USER_LIST_TOOLBAR",
        "HANDLER": "https://app.example/widgets/task-list-toolbar-handler.php",
        "TITLE": "My task list item",
        "LANG_ALL": {
            "en": {"TITLE": "My task list item"},
            "de": {"TITLE": "Mein Aufgabenlisten-Element"}
        }
    });
    let result: Value = client.call_json("placement.bind", &params).await?;
    ```

{% endlist %}

## Common Mistakes

#|
|| **Mistake** | **Solution** ||
|| `placement.bind` returns `WRONG_AUTH_TYPE` with the description `Application context required` | Register the placement on behalf of an application. A placement cannot be bound with a webhook ||
|| The item is present above one list and missing above the other | Register both placements: `TASK_USER_LIST_TOOLBAR` and `TASK_GROUP_LIST_TOOLBAR` ||
|| The handler expects both context keys and fails with an error | The keys are mutually exclusive. Check which one has arrived: `USER_ID` for the list of a user, `GROUP_ID` for the list of a group or project ||
|#

Other registration error codes are listed in the "Possible Error Codes" section of the [placement.bind](../placement-bind.md) page.

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./list-context-menu.md)
- [{#T}](./robot-designer-toolbar.md)
- [{#T}](../placement-bind.md)
- [{#T}](../placement-get.md)
- [{#T}](../placement-unbind.md)
- [{#T}](../ui-interaction/index.md)
- [{#T}](../../../settings/interactivity/index.md)
- [{#T}](../bx24-widget-methods.md)
