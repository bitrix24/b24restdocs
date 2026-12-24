# WebRTC Embedding Scenario

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

A telephony application with its own WebRTC client registers a background handler in Bitrix24 once. Then, for each call, the handler registers the call, manages its card, and ends the call after the conversation. The commands and events of the card are listed in the section overview [{#T}](./index.md).

## Handler Registration

For a WebRTC client, use the `PAGE_BACKGROUND_WORKER` placement — an invisible frame that loads on every Bitrix24 page. The handler in it works even when there is no call card yet, so the client can receive a call and show the card itself.

The [CALL_CARD](../../telephony/call-card.md) placement serves a different purpose: the widget in it is a tab inside a card that is already open. It is suitable for showing data to the operator during the conversation.

The application registers the handler once with the [placement.bind](../../placement-bind.md) method from its own interface, for example during installation. The application needs the `placement` and `telephony` scopes. Who can call [placement.bind](../../placement-bind.md) is described on the method page. The handler starts loading once the application installation is complete.

The examples use [BX24.js](../../../../sdk/bx24-js-sdk/index.md) — the library is included on the application page. A registration example:

```js
BX24.callMethod(
    'placement.bind',
    {
        PLACEMENT: 'PAGE_BACKGROUND_WORKER',
        HANDLER: 'https://your-domain.com/widgets/call-worker.html',
        TITLE: 'WebRTC client',
        OPTIONS: {
            errorHandlerUrl: 'https://your-domain.com/widgets/call-worker-error.php'
        }
    },
    function (result) {
        if (result.error()) {
            console.error(result.error());
        } else {
            console.log(result.data()); // true
        }
    }
);
```

The same call in other languages is shown in the article [{#T}](../../universal/background-worker.md).

An important distinction from other placements is the mandatory `OPTIONS[errorHandlerUrl]` parameter. The widget loads on every page, so the handler has to respond quickly: if the handler frame takes longer than five seconds to load and this happens more than ten times a day on the same Bitrix24, the registration is deleted. Bitrix24 reports the deletion with a request to the address from `errorHandlerUrl`, after which the handler has to be registered again. Read more in the article [{#T}](../../universal/background-worker.md).

## Call Processing

The code of all steps runs in the background handler. The example shows an incoming call; the differences for an outgoing call are described [below](#outgoing).

### 1. Subscribe to the Card Events

Subscribe to the events with the [BX24.placement.bindEvent](../bx24-placement-bind-event.md) method when the handler loads: it does not receive an event that arrived before the subscription.

The card can be managed only after the [BackgroundCallCard::initialized](./events/initialized.md) event — it arrives when the card is created. The exception is the [CallCardGetListUiStates](./call-card-get-list-ui-states.md) command: it does not need a card.

```js
let callId = null;
let startedAt = 0;

BX24.ready(function () {
    BX24.init(function () {
        BX24.placement.bindEvent('BackgroundCallCard::initialized', function (eventData) {
            callId = eventData.CALL_ID;
            startedAt = 0; // the conversation has not started yet
            // incoming: the "Answer" and "Ignore" buttons, outgoing: "Call"
            setCardState(eventData.CALL_DIRECTION === 'outgoing' ? 'outgoing' : 'incoming');
        });

        BX24.placement.bindEvent('BackgroundCallCard::answerButtonClick', function () {
            // connect the call in your own WebRTC client here
            startedAt = Date.now();
            setCardState('connected');
        });

        BX24.placement.bindEvent('BackgroundCallCard::skipButtonClick', function () {
            // decline the call in your own WebRTC client here
            finishCall('603'); // declined
        });

        BX24.placement.bindEvent('BackgroundCallCard::hangupButtonClick', function () {
            // end the conversation in your own WebRTC client here
            finishCall(startedAt ? '200' : '603-S'); // successful call or cancellation before the conversation
        });
    });
});

function setCardState(uiState) {
    BX24.placement.call('CallCardSetUiState', {uiState: uiState}, function (result) {
        console.log(result); // [] — the state is changed
    });
}
```

The `finishCall` function closes the card and ends the call. Its code is in the [third step](#finish).

If the card loads CRM data, the [BackgroundCallCard::entityChanged](./events/entity-changed.md) event with the other party's number and the CRM link arrives before `initialized`.

### 2. Register the Call

When the WebRTC client starts processing the call, call the [telephony.externalCall.register](../../../telephony/telephony-external-call-register.md) method. It shows the card to the employee specified in the `USER_ID` parameter. Specify the employee in whose browser the handler is running. The identifier of this employee is returned by the [user.current](../../../user/user-current.md) method — for this method, the application needs an additional scope: `user`, `user_brief`, or `user_basic`.

```js
BX24.callMethod(
    'telephony.externalCall.register',
    {
        USER_ID: 1,                  // the operator to whom Bitrix24 shows the card
        PHONE_NUMBER: '+49301234567', // the other party's number
        TYPE: 2,                     // 2 — incoming call
        SHOW: 1                      // show the card immediately
    },
    function (result) {
        if (result.error()) {
            console.error(result.error());
        } else {
            console.log(result.data().CALL_ID); // the same identifier arrives in the initialized event
        }
    }
);
```

### 3. End the Call {#finish}

When the conversation is over, close the card with the [CallCardClose](./call-card-close.md) command and end the call with the [telephony.externalCall.finish](../../../telephony/telephony-external-call-finish.md) method. The method records the call in the statistics and, if the call is linked to a CRM object, creates an activity in the CRM. The result codes for `STATUS_CODE` are listed on the method page.

```js
function finishCall(statusCode) {
    const duration = startedAt ? Math.round((Date.now() - startedAt) / 1000) : 0;

    BX24.placement.call('CallCardClose', {}, function (result) {
        console.log(result); // [] — the card is closed
    });

    BX24.callMethod(
        'telephony.externalCall.finish',
        {
            CALL_ID: callId,
            USER_ID: 1,              // the same operator as during the call registration
            DURATION: duration,      // conversation duration in seconds
            STATUS_CODE: statusCode  // call result code
        },
        function (result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.log(result.data());
            }
        }
    );
}
```

If the other party ended the call, there is no card event. Call `finishCall` when your WebRTC client reports that the call has ended: with the `200` code after a conversation, or with `304` if an incoming call was not answered.

### How an Outgoing Call Differs {#outgoing}

1. Pass `TYPE: 1` during registration
2. In the `BackgroundCallCard::initialized` event, `CALL_DIRECTION` arrives with the value `outgoing`. Based on it, the code from the first step enables the `outgoing` state with the "Call" button
3. On the [BackgroundCallCard::makeCallButtonClick](./events/make-call-button-click.md) event, start the call in your own WebRTC client and enable the `connectingOutgoing` state
4. When the other party answers, record the time in `startedAt` and enable the `connected` state

An outgoing call is ended with the same `finishCall` function.

In the `outgoing` state, the operator can close the card with the Esc key. No event arrives in this case, and the call remains unfinished. Make sure that it is ended, for example by a timeout.

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./card.md)
- [{#T}](./events/index.md)
- [{#T}](../../universal/background-worker.md)