# Call the Registered Interface Command BX24.placement.call

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`placement`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `BX24.placement.call` invokes an interface command registered by the current placement.

```js
BX24.placement.call(command[, parameters][, callback]);
```

## When to Use

A command is needed when the widget changes what the user sees or takes data from an open Bitrix24 window:

- refresh a CRM item card after the application has changed the data — the `reloadData` command
- write a value into a custom field in the card — the `setValue` command
- retrieve the data of the current call — the `getStatus` command

Bitrix24 data still has to be read and written with REST methods. `BX24.placement.call` itself is a JS library method: it cannot be invoked with a request to `/rest/`.

## Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **command***
[`string`](../../data-types.md) | The name of the command to invoke ||
|| **parameters**
[`any`](../../data-types.md) | The command parameters. The value type depends on the command: object, string, number, array, or `null`.

If the command has no parameters, pass an empty object `{}` or omit this argument. In BX24.js, the callback function is then passed as the second argument ||
|| **callback**
[`callable`](../../data-types.md) | Callback function. It receives the result of the command ||
|#

For example, the command `setValue` of the `USERFIELD_TYPE` placement accepts the new field value as its second argument:

```js
BX24.placement.call('setValue', value, () => {});
```

## Available Commands {#commands}

The set of commands is defined by the placement where the widget is open. The commands of the main placements are listed in the table, and the exact list for the open placement is returned by the [BX24.placement.getInterface](bx24-placement-get-interface.md) method.

#|
|| **Placement** | **Commands** ||
|| [`CALL_CARD`](./call-card/index.md) | `getStatus`, `disableAutoClose`, `enableAutoClose` ||
|| [`PAGE_BACKGROUND_WORKER`](./page-background-worker/index.md) | `CallCardSetMute`, `CallCardSetHold`, `CallCardSetUiState`, `CallCardGetListUiStates`, `CallCardSetCardTitle`, `CallCardSetStatusText`, `CallCardStartTimer`, `CallCardStopTimer`, `CallCardClose` ||
|| [`CALENDAR_GRIDVIEW`](../../calendar/calendar-grid-view.md) | `getEvents`, `viewEvent`, `addEvent`, `editEvent`, `deleteEvent` ||
|| [`CRM_*_DETAIL_TAB`, `CRM_*_DETAIL_ACTIVITY`, `CRM_*_LIST_MENU`](./index.md#crm-card) | `reloadData` — refreshes the CRM item card or the item list. In `CRM_*_DETAIL_ACTIVITY`, it is available if the activity is open without the standard interface ||
|| [`CRM_*_DETAIL_ACTIVITY` with the standard activity interface](../crm/detail-activity-area.md) | `setLayout`, `setLayoutItemState`, `setPrimaryButtonState`, `setSecondaryButtonState`, `bindLayoutEventCallback`, `bindValueChangeCallback`, `bindPrimaryButtonClickCallback`, `bindSecondaryButtonClickCallback`, `bindEntityUpdateCallback`, `lock`, `unlock`, `finish` — rendering of the standard activity interface ||
|| [`CRM_DETAIL_SEARCH`](../crm/detail-search.md), [`CRM_REQUISITE_AUTOCOMPLETE`](../crm/requisites-autocomplete/requisite-autocomplete.md) | `crmShowFoundEntities`, `crmShowCreatedEntity` — pass the found options and the created CRM object ||
|| [`USERFIELD_TYPE`](../user-field/index.md) | `setValue`, `getValue`. For a usage example, see the tutorial [{#T}](../../../tutorials/crm/crm-widgets/widget-as-field-in-lead-page.md) ||
|| [`LANDING_BLOCK_*`](../../landing/embedding/block.md) | `refreshBlock` — redraws the block after the application makes changes ||
|| [Settings of a robot application](../../../tutorials/bizproc/setting-robot.md) | `setPropertyValue` — writes property values into the robot form ||
|#

Besides the commands of the placement, general methods are available to the widget — for example [BX24.resizeWindow](../../../sdk/bx24-js-sdk/additional-functions/bx24-resize-window.md). They are not returned in the list from [BX24.placement.getInterface](bx24-placement-get-interface.md).

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

The example retrieves the current call data from a widget opened in the `CALL_CARD` call card. To register a widget in this placement, the application also needs the `telephony` scope.

{% list tabs %}

- BX24.js

    ```js
    BX24.ready(function () {
        BX24.init(function () {
            BX24.placement.call('getStatus', {}, function (result) {
                console.log(result);
            });
        });
    });
    ```

- JS (TS)

    ```ts
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide)
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    const result = await $b24.placement.call('getStatus')

    console.log(result)
    ```

- JS (UMD)

    ```html
    <!-- Load the SDK (UMD build); it is exposed as the global B24Js -->
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      document.addEventListener('DOMContentLoaded', async () => {
        const $b24 = await B24Js.initializeB24Frame()

        const result = await $b24.placement.call('getStatus')

        console.log(result)
      })
    </script>
    ```

{% endlist %}

A background widget in `PAGE_BACKGROUND_WORKER` invokes its own `CallCard*` commands with the same method. This is how it changes the call card title. The command works while an external call card is open — after the [BackgroundCallCard::initialized](./page-background-worker/events/initialized.md) event:

```js
BX24.placement.call('CallCardSetCardTitle', {title: 'Call from CRM'}, function (result) {
    if (result.length && result[0].result === 'error') {
        console.error(result[0].errorCode);
    } else {
        console.log('Title changed');
    }
});
```

## Result

The result arrives in the callback function and depends on the command:

- data — for example, `getStatus` returns the call data, and `getValue` returns the field value
- an empty array `[]` — the action is complete, for example `CallCardSetCardTitle` has changed the title. In BX24.js, `reloadData` responds in the same way
- nothing — the function is not invoked. This is how `CallCardStartTimer` behaves in the browser when the timer has started

A shortened response of the `getStatus` command:

```json
{
    "CALL_ID": "externalCall.440f80efd51b08c719713286819ab5d7.1795683625",
    "PHONE_NUMBER": "+491701234567",
    "CRM_ENTITY_TYPE": "CONTACT",
    "CRM_ENTITY_ID": 4597,
    "CALL_DIRECTION": "incoming",
    "CALL_STATE": "connected"
}
```

The full response and field descriptions are on the page of the [getStatus](./call-card/get-status.md) command.

In b24jssdk, the result is returned by a promise. If there is no response, the promise resolves after 900 milliseconds with the value `{ isSafely: true }`.

What a particular command returns is described in the section of its placement — see the links in the table [above](#commands).

## Errors

A command error arrives in the same callback function. For example, this is how the `CallCard*` commands, except `CallCardGetListUiStates`, respond in the browser when there is no external call card:

```json
[
    {
        "result": "error",
        "errorCode": "Call card is undefined"
    }
]
```

A placement silently ignores an unknown command: the callback function is not invoked and no error arrives. A call made from a placement where the command does not exist behaves the same way.

If the function was not invoked, check three conditions:

- the command returns a result on success. In the browser, `CallCardStartTimer` and `CallCardStopTimer` invoke the function only on an error
- the widget is open in the placement where the command is registered. The current placement is returned by [BX24.placement.info](bx24-placement-info.md)
- the command name is passed without typos and with the correct capitalization. The list of available commands is returned by [BX24.placement.getInterface](bx24-placement-get-interface.md)

## Continue Learning

- [{#T}](bx24-placement-info.md)
- [{#T}](bx24-placement-get-interface.md)
- [{#T}](bx24-placement-bind-event.md)
- [{#T}](index.md)
