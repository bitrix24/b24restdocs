# Background Handler on Every Page PAGE_BACKGROUND_WORKER

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`placement`](../../scopes/permissions.md)

Bitrix24 loads the handler of this placement on every page in a hidden frame, without a visible interface element. The user neither opens nor sees the widget: the application code runs in the background on any page the employee has open.

The placement is needed where the application has to react not to a click but to an external event: receive a signal from its own backend through [interactive interaction](../../../settings/interactivity/index.md), show an incoming call in a telephony integration, open the application slider with the [openApplication](../bx24-widget-methods.md) method.

The placement code is specified in the `PLACEMENT` parameter of the [placement.bind](../placement-bind.md) method. Registration requires the `OPTIONS[errorHandlerUrl]` parameter. It carries the address where Bitrix24 reports that the handler has been deactivated. The method works only on behalf of an application: you cannot register the placement via a webhook. A widget can be registered by the Bitrix24 administrator and, in a local application, also by an employee with permission to create applications.

{% note info "" %}

The widget is not displayed in the interface until the application installation is complete. [Check the application installation](../../../settings/app-installation/installation-finish.md)

{% endnote %}

## Where the Widget is Embedded

#|
|| **Placement Code** | **Location** ||
|| `PAGE_BACKGROUND_WORKER` | A hidden frame on every Bitrix24 page ||
|#

### When the Handler is Called

The handler loads on every Bitrix24 page load. A page opened in a slider is a separate document, so the handler loads there once more, already with its own address in the `URI` key.

This leads to the main requirement for the handler: it has to load quickly. Bitrix24 measures the time until the frame is fully loaded — including the server response and the page scripts and styles. If loading takes longer than five seconds more than ten times in roughly a day, the handler registration is deleted.

Bitrix24 informs the application about the deletion: a request with the error `ERROR_PLACEMENT_LOADING_OVERTIME` and a description of the exceeded loading time arrives at the address from `OPTIONS[errorHandlerUrl]`. The request is sent without authorization tokens. To bring the widget back, the application registers the handler again with the [placement.bind](../placement-bind.md) method.

## What the Handler Receives

Data is sent in a POST request: some parameters come in the handler URL query string, the rest in the request body {.b24-info}

```php
Array
(
    [DOMAIN] => xxx.bitrix24.com
    [PROTOCOL] => 1
    [LANG] => en
    [APP_SID] => 588b8a98e848778a4ffb38fbcf70f2b9
    [AUTH_ID] => 4172bb660070f28d001e30ba00000001f0f107c42ca5bd5f61030c5d9c3e4d60
    [AUTH_EXPIRES] => 3600
    [REFRESH_ID] => 31f1e2660070f28d001e30ba00000001f0f107b1918506d8a2ed9ecf76e8fdac
    [SERVER_ENDPOINT] => https://oauth.bitrix.info/rest/
    [APPLICATION_TOKEN] => ec1b2074a9d3f5c81b6e40d27a95cf38
    [APPLICATION_SCOPE] => placement
    [member_id] => da45a03b265edd8787f8a258d793cc5d
    [status] => L
    [PLACEMENT] => PAGE_BACKGROUND_WORKER
    [PLACEMENT_OPTIONS] => {"ID":"PAGE_BACKGROUND_WORKER","URI":"\/company\/personal\/user\/1\/blog\/"}
)
```

{% include [Note on required parameters](../../../_includes/required.md) %}

{% include notitle [Description of Standard Data](../_includes/widget_data.md) %}

### PLACEMENT_OPTIONS

The value of `PLACEMENT_OPTIONS` is passed as a JSON string with the call context.

#|
|| **Parameter** | **Description** ||
|| **ID***
[`string`](../../data-types.md) | The placement code, always equal to `PAGE_BACKGROUND_WORKER` ||
|| **URI***
[`string`](../../data-types.md) | The path with the query string of the page where the handler loaded. It tells the application where the user currently is ||
|#

## OPTIONS when registering via placement.bind

For `PAGE_BACKGROUND_WORKER`, the [placement.bind](../placement-bind.md) method supports one `OPTIONS` parameter.

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Parameter**
`type` | **Description** ||
|| **errorHandlerUrl***
[`string`](../../data-types.md) | The address where Bitrix24 reports that the handler registration has been deleted.

The parameter is mandatory: without it [placement.bind](../placement-bind.md) returns the error `EMPTY_ERROR_HANDLER_URL`. Other `OPTIONS` keys are not retained. The [placement.get](../placement-get.md) method returns the `errorHandlerUrl` address in `options`. If the handler took longer than five seconds to load, `options` also contains the `maxTimeCount` counter — how many such loads have occurred since the last reset. Bitrix24 resets the counter roughly once a day. When it exceeds ten, the registration is deleted
||
|#

An application registers one general handler for this placement and one personal handler per user — see [A Handler for a Single User](#single-user) for details. A repeated general [placement.bind](../placement-bind.md) call returns the error `ERROR_PLACEMENT_MAX_COUNT`. To change the handler address, first remove the registration with the [placement.unbind](../placement-unbind.md) method.

## A Handler for a Single User {#single-user}

`PAGE_BACKGROUND_WORKER` is the only placement that supports the `USER_ID` parameter of the [placement.bind](../placement-bind.md) method. A handler registered with `USER_ID` loads only on the pages of that user. This is how background code is connected only for those who need it, for example for telephony operators.

A personal handler and a handler for all employees can work at the same time if you register the personal one first and then the general one. If a general handler already exists, registering a personal one returns the error `ERROR_PLACEMENT_MAX_COUNT`. Each registration needs its own address in `HANDLER`: if the address is already taken, the method returns the error `ERROR_CORE` with the description `Handler already binded`.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "PLACEMENT": "PAGE_BACKGROUND_WORKER",
        "HANDLER": "https://your-domain.com/widgets/background-handler.php",
        "OPTIONS": {
          "errorHandlerUrl": "https://your-domain.com/widgets/background-error.php"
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
          PLACEMENT: 'PAGE_BACKGROUND_WORKER',
          HANDLER: 'https://your-domain.com/widgets/background-handler.php',
          OPTIONS: {
            errorHandlerUrl: 'https://your-domain.com/widgets/background-error.php',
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
      async function bindBackgroundWorker() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'placement.bind',
            params: {
              PLACEMENT: 'PAGE_BACKGROUND_WORKER',
              HANDLER: 'https://your-domain.com/widgets/background-handler.php',
              OPTIONS: {
                errorHandlerUrl: 'https://your-domain.com/widgets/background-error.php',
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

      document.addEventListener('DOMContentLoaded', bindBackgroundWorker)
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
                    'PLACEMENT' => 'PAGE_BACKGROUND_WORKER',
                    'HANDLER' => 'https://your-domain.com/widgets/background-handler.php',
                    'OPTIONS' => [
                        'errorHandlerUrl' => 'https://your-domain.com/widgets/background-error.php',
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
            PLACEMENT: 'PAGE_BACKGROUND_WORKER',
            HANDLER: 'https://your-domain.com/widgets/background-handler.php',
            OPTIONS: {
                errorHandlerUrl: 'https://your-domain.com/widgets/background-error.php'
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
            'PLACEMENT' => 'PAGE_BACKGROUND_WORKER',
            'HANDLER' => 'https://your-domain.com/widgets/background-handler.php',
            'OPTIONS' => [
                'errorHandlerUrl' => 'https://your-domain.com/widgets/background-error.php',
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
    	"PLACEMENT": "PAGE_BACKGROUND_WORKER",
    	"HANDLER":   "https://your-domain.com/widgets/background-handler.php",
    	"OPTIONS": b24.Params{
    		"errorHandlerUrl": "https://your-domain.com/widgets/background-error.php",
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
        "PLACEMENT": "PAGE_BACKGROUND_WORKER",
        "HANDLER": "https://app.example/widgets/background-handler.php",
        "OPTIONS": {
            "errorHandlerUrl": "https://app.example/widgets/background-error.php"
        }
    });
    let result: Value = client.call_json("placement.bind", &params).await?;
    ```

{% endlist %}

## Relationship With Other Objects

**Call card.** From the background handler, the application controls the call card: it changes the card state, buttons, and title, and subscribes to the operator actions. The methods and events are collected in the [{#T}](../ui-interaction/page-background-worker/index.md) section, and the whole scenario is described in the [{#T}](../ui-interaction/page-background-worker/webrtc-scenario.md) article.

**Signals from the backend.** The handler receives messages from the server side of the application through the [interactive interaction](../../../settings/interactivity/index.md) mechanism and opens the application interface based on them with the [JavaScript methods for widgets](../bx24-widget-methods.md).

**User.** The identifier for the `USER_ID` parameter used when registering a personal handler is returned by the methods of the [{#T}](../../user/index.md) section.

## Common Mistakes

#|
|| **Mistake** | **Solution** ||
|| [placement.bind](../placement-bind.md) returns `EMPTY_ERROR_HANDLER_URL` | Pass `OPTIONS[errorHandlerUrl]`: without an address for deactivation messages the placement is not registered ||
|| [placement.bind](../placement-bind.md) returns `ERROR_PLACEMENT_MAX_COUNT` | The handler is already registered, or a personal handler is registered after the general one. Remove the old registration with the [placement.unbind](../placement-unbind.md) method or register the personal handler first ||
|| The handler stopped being called and is missing from [placement.get](../placement-get.md) | Check the requests to the address from `OPTIONS[errorHandlerUrl]`: if the registration was deleted because of slow loading, the `ERROR_PLACEMENT_LOADING_OVERTIME` error arrived there. Speed up the handler loading and register it again ||
|| The handler is called several times on one screen | Pages in sliders are separate documents, and the handler loads again in each of them. Check `URI` if the scenario has to run only once ||
|#

{% note tip "Typical Use-Cases and Scenarios" %}

- [{#T}](../ui-interaction/page-background-worker/webrtc-scenario.md)

{% endnote %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./app-url.md)
- [{#T}](../placement-bind.md)
- [{#T}](../placement-unbind.md)
- [{#T}](../ui-interaction/page-background-worker/index.md)
- [{#T}](../bx24-widget-methods.md)
- [{#T}](../../../settings/interactivity/index.md)
