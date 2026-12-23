# Calendar View CALENDAR_GRIDVIEW

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`placement, calendar`](../scopes/permissions.md)

The widget adds its own view to the calendar. The call context carries the date range the calendar was showing at the moment of switching.

The placement code is specified in the `PLACEMENT` parameter of the [placement.bind](./placement-bind.md) method.

{% note info "" %}

The widget is not displayed in the interface until the application installation is complete. [Check the application installation](../../settings/app-installation/installation-finish.md)

{% endnote %}

## How the Placement Works

1. The application registers a handler with the [placement.bind](./placement-bind.md) method using the `CALENDAR_GRIDVIEW` code. The method works only on behalf of an application: you cannot register the placement via a webhook. The method documentation explains which users can register widgets
2. An application item appears in the row of calendar views
3. When a user switches to it, Bitrix24 opens the handler instead of the calendar grid. The handler receives a POST request with the date range described in the [What the Handler Receives](#handler-data) section
4. The handler retrieves events for this range with the [calendar.event.get](../calendar/calendar-event/calendar-event-get.md) method on behalf of the current user with the token from `AUTH_ID` and draws its own grid

## When to Use

A custom view is needed when the standard calendar views do not show what matters to the team. For example:

- employee workload by day
- availability of meeting rooms and equipment
- events from an external calendar next to Bitrix24 events

If the application only needs to create, change, or read events, a custom view is not needed: the [Calendar Methods](../calendar/index.md) are enough, for example [calendar.event.get](../calendar/calendar-event/calendar-event-get.md).

## Where the Widget is Embedded

#|
|| **Placement Code** | **Location** ||
|| `CALENDAR_GRIDVIEW` | View in the row of calendar views ||
|#

### Where to Find It in the Interface

Open the company calendar at `/calendar/` or an employee's personal calendar at `/company/personal/user/<user ID>/calendar/`. The application item is displayed in the row of views, after the built-in views *Day*, *Week*, *Month*, and *Schedule*.

![View in the row of calendar views](./_images/CALENDAR_GRIDVIEW.png "View in the row of calendar views")

The item name is set by the `TITLE` parameter during registration. If `LANG_ALL` is passed, Bitrix24 takes the name from it in the user's language and ignores `TITLE`. If neither is passed, the application name is displayed.

## What the Handler Receives {#handler-data}

Data is sent in a POST request: some parameters come in the handler URL query string, the rest in the request body {.b24-info}

```php
Array
(
    [DOMAIN] => xxx.bitrix24.com
    [PROTOCOL] => 1
    [LANG] => en
    [APP_SID] => b4f4b92b5178b5a5276e181ca09d25a7
    [AUTH_ID] => be56ba6600705a0700005a4b00000001f0f107e5806d5fe9a98e02021a72e57645f86a
    [AUTH_EXPIRES] => 3600
    [REFRESH_ID] => aed5e16600705a0700005a4b00000001f0f107a80816604b24a8719792ac2a21d629b5
    [SERVER_ENDPOINT] => https://oauth.bitrix.info/rest/
    [APPLICATION_TOKEN] => 5b2f8c1d7e3a9046b8c5d2f1a7e3b904
    [APPLICATION_SCOPE] => calendar,placement
    [member_id] => da45a03b265edd8787f8a258d793cc5d
    [status] => L
    [PLACEMENT] => CALENDAR_GRIDVIEW
    [PLACEMENT_OPTIONS] => {"viewRangeFrom":"2026-07-26","viewRangeTo":"2026-09-06","URI":"\/calendar\/"}
)
```

{% include [Note on required parameters](../../_includes/required.md) %}

{% include notitle [Description of Standard Data](./_includes/widget_data.md) %}

### PLACEMENT_OPTIONS

#|
|| **Key** | **Description** ||
|| **viewRangeFrom**
[`date`](../data-types.md) | The start of the date range the calendar was showing at the moment of switching to the widget. Format `YYYY-MM-DD`.

These are the boundaries of the grid, not of the period: in the *Month* view, the range also includes the days of adjacent months shown in the first and last rows of the grid ||
|| **viewRangeTo**
[`date`](../data-types.md) | The end of the date range, by the same rule ||
|| **URI**
[`string`](../data-types.md) | The address of the calendar page the widget is opened from ||
|#

Using the range from `viewRangeFrom` and `viewRangeTo`, the application retrieves events with the [calendar.event.get](../calendar/calendar-event/calendar-event-get.md) method and draws its own grid.

This placement does not support the `OPTIONS` parameter of the [placement.bind](./placement-bind.md) method: the values passed are not retained, and in the [placement.get](./placement-get.md) response, the `options` field of this handler comes as an empty array.

## Relationship with Other Objects

**Calendar events.** The date range from the call context is passed to the `from` and `to` parameters of the [calendar.event.get](../calendar/calendar-event/calendar-event-get.md) method. The application itself specifies which calendar to read, for example a user's calendar, with the `type` and `ownerId` parameters.

**Bitrix24 calendar.** Calendar commands are available from the open widget — [BX24.placement.call](./ui-interaction/bx24-placement-call.md) opens an event card, a creation form, and an edit form. In the other direction, the calendar notifies the widget about period changes and view refreshes — subscribe to these events with the [BX24.placement.bindEvent](./ui-interaction/bx24-placement-bind-event.md) method. The full list of commands and events with examples is in the article [{#T}](../calendar/calendar-grid-view.md).

## Code Examples

{% include [Note on Examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "PLACEMENT": "CALENDAR_GRIDVIEW",
        "HANDLER": "https://your-domain.com/widgets/calendar-gridview-handler.php",
        "TITLE": "Team workload",
        "LANG_ALL": {
          "en": {
            "TITLE": "Team workload"
          },
          "de": {
            "TITLE": "Auslastung des Teams"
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
          PLACEMENT: 'CALENDAR_GRIDVIEW',
          HANDLER: 'https://your-domain.com/widgets/calendar-gridview-handler.php',
          TITLE: 'Team workload',
          LANG_ALL: {
            en: {
              TITLE: 'Team workload',
            },
            de: {
              TITLE: 'Auslastung des Teams',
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
      async function bindCalendarGridView() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'placement.bind',
            params: {
              PLACEMENT: 'CALENDAR_GRIDVIEW',
              HANDLER: 'https://your-domain.com/widgets/calendar-gridview-handler.php',
              TITLE: 'Team workload',
              LANG_ALL: {
                en: {
                  TITLE: 'Team workload',
                },
                de: {
                  TITLE: 'Auslastung des Teams',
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

      document.addEventListener('DOMContentLoaded', bindCalendarGridView)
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
                    'PLACEMENT' => 'CALENDAR_GRIDVIEW',
                    'HANDLER' => 'https://your-domain.com/widgets/calendar-gridview-handler.php',
                    'TITLE' => 'Team workload',
                    'LANG_ALL' => [
                        'en' => [
                            'TITLE' => 'Team workload',
                        ],
                        'de' => [
                            'TITLE' => 'Auslastung des Teams',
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
            PLACEMENT: 'CALENDAR_GRIDVIEW',
            HANDLER: 'https://your-domain.com/widgets/calendar-gridview-handler.php',
            TITLE: 'Team workload',
            LANG_ALL: {
                en: {
                    TITLE: 'Team workload'
                },
                de: {
                    TITLE: 'Auslastung des Teams'
                }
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
            'PLACEMENT' => 'CALENDAR_GRIDVIEW',
            'HANDLER' => 'https://your-domain.com/widgets/calendar-gridview-handler.php',
            'TITLE' => 'Team workload',
            'LANG_ALL' => [
                'en' => [
                    'TITLE' => 'Team workload',
                ],
                'de' => [
                    'TITLE' => 'Auslastung des Teams',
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
    	"PLACEMENT": "CALENDAR_GRIDVIEW",
    	"HANDLER":   "https://your-domain.com/widgets/calendar-gridview-handler.php",
    	"TITLE":     "Team workload",
    	"LANG_ALL": b24.Params{
    		"ru": b24.Params{
    			"TITLE": "Team workload",
    		},
    		"en": b24.Params{
    			"TITLE": "Team workload",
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
        "PLACEMENT": "CALENDAR_GRIDVIEW",
        "HANDLER": "https://app.example/widgets/calendar-gridview-handler.php",
        "TITLE": "Team workload",
        "LANG_ALL": {
            "en": {"TITLE": "Team workload"},
            "de": {"TITLE": "Auslastung des Teams"}
        }
    });
    let result: Value = client.call_json("placement.bind", &params).await?;
    ```

{% endlist %}

## Continue Learning

- [{#T}](../calendar/calendar-grid-view.md)
- [{#T}](./placement-bind.md)
- [{#T}](./placement-list.md)
- [{#T}](./placement-unbind.md)
- [{#T}](./ui-interaction/index.md)
- [{#T}](./bx24-widget-methods.md)
- [{#T}](../calendar/index.md)
- [{#T}](../../settings/interactivity/index.md)
