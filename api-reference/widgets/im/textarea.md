# Widget Above the IM_TEXTAREA Input Field

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`placement, im`](../../scopes/permissions.md)

The widget adds its item to the panel above the message input field. When the item is clicked, the application opens in a window above the input field, and the conversation stays on the screen. You can use the placement to:

- insert a ready-made reply, template, or link from your own system into the input field — how to do this is described in [{#T}](../../../sdk/b24jssdk/iframe-messenger-textarea.md)
- find data for a reply: order status, product stock, a contact
- create a record from the current conversation, for example a request or a task in an external service

Choose this placement if the action is short and the user does not need to leave the conversation. For a separate screen with chat data or tools, use [{#T}](./sidebar.md), and for an action on a single message, use [{#T}](./context-menu.md).

The placement code is specified in the `PLACEMENT` parameter of the [placement.bind](../placement-bind.md) method. The method works only on behalf of an application: you cannot register the placement via a webhook. A widget can be registered by the Bitrix24 administrator and, in a local application, also by an employee with permission to create applications.

{% note info "" %}

The widget is not displayed in the interface until the application installation is complete. [Check the application installation](../../../settings/app-installation/installation-finish.md)

{% endnote %}

## Where the Widget is Embedded

#| 
|| **Placement Code** | **Location** ||
|| `IM_TEXTAREA` | Item in the panel above the input field ||
|#

### Where to Find It in the Interface

Open the chat and scroll to the bottom of the window where the message input field is located. In the bottom right corner of the input field, open the application panel. The application item with `PLACEMENT=IM_TEXTAREA` can be found in this panel.

![Item in the panel above the input field](./_images/IM_TEXTAREA.png "Item in the panel above the input field")

## What the Handler Receives

Data is sent in a POST request: some parameters come in the handler URL query string, the rest in the request body {.b24-info}

```php
Array
(
    [DOMAIN] => xxx.bitrix24.com
    [PROTOCOL] => 1
    [LANG] => de
    [APP_SID] => 99c80eff6378726287350416ee5fef0
    [AUTH_ID] => 6061e72600631fcd00005a4b00000001f0f1076700000000f69dd5fc643d9ce2fdbc1
    [AUTH_EXPIRES] => 3600
    [REFRESH_ID] => 50e00aa340631fcd00005a4b00000001f0f1071111116580a5b83c2de639ef28c12
    [SERVER_ENDPOINT] => https://oauth.bitrix.info/rest/
    [APPLICATION_TOKEN] => ec1b2074a9d3f5c81b6e40d27a95cf38
    [APPLICATION_SCOPE] => im,placement
    [member_id] => da45a03b265ed12127f8a258d793cc5d
    [status] => L
    [PLACEMENT] => IM_TEXTAREA
    [PLACEMENT_OPTIONS] => {"dialogId":"chat2","URI":"\/online\/"}
)
```

After parsing, the `PLACEMENT_OPTIONS` string from this example looks like this:

```json
{
    "dialogId": "chat2",
    "URI": "/online/"
}
```

{% include [Note on required parameters](../../../_includes/required.md) %}

{% include notitle [Description of Standard Data](../_includes/widget_data.md) %}

### PLACEMENT_OPTIONS

The value of `PLACEMENT_OPTIONS` is passed as a JSON string with the context of the call.

#|
|| **Parameter**
`type` | **Description** ||
|| **dialogId***
[`string`](../../data-types.md) | Identifier of the chat from whose input field the widget is opened: `chatNNN` for a group chat, the user identifier for a private conversation. The chat can be retrieved by this identifier with the [im.dialog.get](../../chats/im-dialog-get.md) method. For a private conversation, the data of the interlocutor, including a bot, is returned by the [im.user.get](../../chats/users/im-user-get.md) method ||
|| **URI**
[`string`](../../data-types.md) | Path of the page the widget is opened from, with the query string if there is one, for example `/online/` or `/online/?IM_DIALOG=chat1`. The key is absent if the browser did not send the `Referer` header ||
|#

## OPTIONS When Registering via placement.bind

For `IM_TEXTAREA`, the [placement.bind](../placement-bind.md) method supports `OPTIONS` parameters.

{% include [Note on required parameters](../../../_includes/required.md) %}

#| 
|| **Parameter** `type` | **Description** ||
|| **iconName*** [`string`](../../data-types.md) | Name of a Font Awesome 4 icon, for example `fa-paperclip`. Bitrix24 adds the `fa` set class itself. Up to 50 characters, the value must contain Latin letters, a space, or `-` ||
|| **extranet** [`string`](../../data-types.md) | Access in the extranet, default is `N`.

Possible values:
- `N` — application is not available for extranet users
- `Y` — application is available for extranet users
||
|| **context** [`string`](../../data-types.md) | Display context, default is `ALL`. Multiple values can be passed using `;`.

Possible values:
- `ALL` — all chats
- `USER` — personal chats, including chats with bots
- `CHAT` — group chats, channels, and other chats, excluding `LINES` and `CRM`
- `LINES` — open lines chats
- `CRM` — chats created within CRM

If `ALL` is passed along with other values, only `ALL` is used. An incorrect value will cause a registration error
||
|| **role** [`string`](../../data-types.md) | User role, default is `USER`.

Possible values:
- `USER` — application is available to all users
- `ADMIN` — application is available only to portal administrators
||
|| **color** [`string`](../../data-types.md) | Background color under the icon — a value from the IM palette. The icon itself is white. If the parameter is not passed, the color is chosen automatically.

Possible values:
- `RED` — red
- `GREEN` — green
- `MINT` — mint
- `LIGHT_BLUE` — light blue
- `DARK_BLUE` — dark blue
- `PURPLE` — purple
- `AQUA` — aqua
- `PINK` — pink
- `LIME` — lime
- `BROWN` — brown
- `AZURE` — azure
- `KHAKI` — khaki
- `SAND` — sand
- `ORANGE` — orange
- `MARENGO` — marengo
- `GRAY` — gray
- `GRAPHITE` — graphite
- `COPILOT` — violet
||
|| **width** [`integer`](../../data-types.md) | Width of the application window in pixels, default is `100`. The window opens above the input field when the user clicks the application item.

The value must be greater than or equal to `0`. A string is converted to a number: `"400px"` is saved as `400` ||
|| **height** [`integer`](../../data-types.md) | Height of the application window in pixels, default is `100`.

The value must be greater than or equal to `0`. A string is converted to a number: `"400px"` is saved as `400` ||
|#

## Code Examples

{% include [Note on Examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "PLACEMENT": "IM_TEXTAREA",
        "HANDLER": "https://your-domain.com/widgets/im-textarea-handler.php",
        "TITLE": "My toolbar item",
        "LANG_ALL": {
          "de": {
            "TITLE": "Mein Toolbar-Element"
          },
          "en": {
            "TITLE": "My toolbar item"
          }
        },
        "OPTIONS": {
          "iconName": "fa-paperclip",
          "context": "ALL",
          "role": "USER",
          "extranet": "N",
          "color": "LIGHT_BLUE",
          "width": 400,
          "height": 400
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
          PLACEMENT: 'IM_TEXTAREA',
          HANDLER: 'https://your-domain.com/widgets/im-textarea-handler.php',
          TITLE: 'My toolbar item',
          LANG_ALL: {
            ru: {
              TITLE: 'My panel item',
            },
            en: {
              TITLE: 'My toolbar item',
            },
          },
          OPTIONS: {
            iconName: 'fa-paperclip',
            context: 'ALL',
            role: 'USER',
            extranet: 'N',
            color: 'LIGHT_BLUE',
            width: 400,
            height: 400,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('placement.bind result:', result)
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
      async function bindPlacement() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'placement.bind',
            params: {
              PLACEMENT: 'IM_TEXTAREA',
              HANDLER: 'https://your-domain.com/widgets/im-textarea-handler.php',
              TITLE: 'My toolbar item',
              LANG_ALL: {
                ru: {
                  TITLE: 'My panel item',
                },
                en: {
                  TITLE: 'My toolbar item',
                },
              },
              OPTIONS: {
                iconName: 'fa-paperclip',
                context: 'ALL',
                role: 'USER',
                extranet: 'N',
                color: 'LIGHT_BLUE',
                width: 400,
                height: 400,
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
          console.info('placement.bind result:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', bindPlacement)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.placement.bind(
            placement='IM_TEXTAREA',
            handler='https://your-domain.com/widgets/im-textarea-handler.php',
            title='My panel item',
            lang_all={
                "ru": {
                    "TITLE": "My panel item",
                },
                "en": {
                    "TITLE": "My toolbar item",
                },
            },
            options={
                "iconName": "fa-paperclip",
                "context": "ALL",
                "role": "USER",
                "extranet": "N",
                "color": "LIGHT_BLUE",
                "width": 400,
                "height": 400,
            },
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
                'placement.bind',
                [
                    'PLACEMENT' => 'IM_TEXTAREA',
                    'HANDLER' => 'https://your-domain.com/widgets/im-textarea-handler.php',
                    'TITLE' => 'My toolbar item',
                    'LANG_ALL' => [
                        'de' => [
                            'TITLE' => 'Mein Toolbar-Element',
                        ],
                        'en' => [
                            'TITLE' => 'My toolbar item',
                        ],
                    ],
                    'OPTIONS' => [
                        'iconName' => 'fa-paperclip',
                        'context' => 'ALL',
                        'role' => 'USER',
                        'extranet' => 'N',
                        'color' => 'LIGHT_BLUE',
                        'width' => 400,
                        'height' => 400,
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
            PLACEMENT: 'IM_TEXTAREA',
            HANDLER: 'https://your-domain.com/widgets/im-textarea-handler.php',
            TITLE: 'My toolbar item',
            LANG_ALL: {
                de: { TITLE: 'Mein Toolbar-Element' },
                en: { TITLE: 'My toolbar item' }
            },
            OPTIONS: {
                iconName: 'fa-paperclip',
                context: 'ALL',
                role: 'USER',
                extranet: 'N',
                color: 'LIGHT_BLUE',
                width: 400,
                height: 400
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
            'PLACEMENT' => 'IM_TEXTAREA',
            'HANDLER' => 'https://your-domain.com/widgets/im-textarea-handler.php',
            'TITLE' => 'My toolbar item',
            'LANG_ALL' => [
                'de' => [
                    'TITLE' => 'Mein Toolbar-Element',
                ],
                'en' => [
                    'TITLE' => 'My toolbar item',
                ],
            ],
            'OPTIONS' => [
                'iconName' => 'fa-paperclip',
                'context' => 'ALL',
                'role' => 'USER',
                'extranet' => 'N',
                'color' => 'LIGHT_BLUE',
                'width' => 400,
                'height' => 400,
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
    	"PLACEMENT": "IM_TEXTAREA",
    	"HANDLER":   "https://your-domain.com/widgets/im-textarea-handler.php",
    	"TITLE":     "My toolbar item",
    	"LANG_ALL": b24.Params{
    		"ru": b24.Params{
    			"TITLE": "My toolbar item",
    		},
    		"en": b24.Params{
    			"TITLE": "My toolbar item",
    		},
    	},
    	"OPTIONS": b24.Params{
    		"iconName": "fa-paperclip",
    		"context":  "ALL",
    		"role":     "USER",
    		"extranet": "N",
    		"color":    "LIGHT_BLUE",
    		"width":    400,
    		"height":   400,
    	},
    })
    if err != nil {
    	return fmt.Errorf("placement.bind: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it into a struct
    // matching the response shape from the "Response Handling" section of the placement.bind page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "PLACEMENT": "IM_TEXTAREA",
        "HANDLER": "https://app.example/widgets/im-textarea-handler.php",
        "TITLE": "My toolbar item",
        "LANG_ALL": {
            "de": {"TITLE": "Mein Toolbar-Element"},
            "en": {"TITLE": "My toolbar item"}
        },
        "OPTIONS": {
            "iconName": "fa-paperclip",
            "context": "ALL",
            "role": "USER",
            "extranet": "N",
            "color": "LIGHT_BLUE",
            "width": 400,
            "height": 400
        }
    });
    let result: Value = client.call_json("placement.bind", &params).await?;
    ```

{% endlist %}

## Typical Errors

#|
|| **Error** | **How to Resolve** ||
|| [placement.bind](../placement-bind.md) returns `WRONG_AUTH_TYPE` with the description `Application context required` | Register the embedding point on behalf of an application. An embedding point cannot be bound with a webhook ||
|| [placement.bind](../placement-bind.md) returns `ERROR_ARGUMENT` | The required `OPTIONS[iconName]` parameter is missing or a parameter has the wrong type — for example, `LANG_ALL` was passed as a string. The parameter name arrives in `argument` ||
|| [placement.bind](../placement-bind.md) returns `INVALID_ERROR_WIDTH` or `INVALID_ERROR_HEIGHT` | A negative number was passed in `OPTIONS[width]` or `OPTIONS[height]`. Pass the window size in pixels, greater than or equal to `0` ||
|| The application window is too small | `width` and `height` were not passed, and the window opened with the default size of 100 × 100 pixels. Pass the required size in pixels, for example `"width": 400`, `"height": 400`. Percentages are not supported ||
|| The item did not appear in the panel above the input field | Complete the application installation and reopen the chat ||
|| [placement.bind](../placement-bind.md) returns `INVALID_ERROR_CONTEXT` | An invalid value was passed in `OPTIONS[context]`. Use only `ALL`, `USER`, `CHAT`, `LINES`, `CRM` ||
|| The item is visible in chats other than those set by `context` | `ALL` was passed along with the other values, and the other values are ignored. Pass either `ALL` or a list of specific contexts separated by `;` ||
|#

Other registration error codes are listed in the "Possible Error Codes" section of the [placement.bind](../placement-bind.md) page.

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sidebar.md)
- [{#T}](./context-menu.md)
- [{#T}](./navigation.md)
- [{#T}](../placement-bind.md)
- [{#T}](../ui-interaction/index.md)
- [{#T}](../bx24-widget-methods.md)
- [{#T}](../../../settings/interactivity/index.md)
- [{#T}](../../../sdk/b24jssdk/iframe-messenger-textarea.md)
