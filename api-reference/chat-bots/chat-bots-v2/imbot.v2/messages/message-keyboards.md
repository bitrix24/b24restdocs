# Working with Keyboards

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

The keyboard consists of buttons beneath a message. They can open links, perform actions, and trigger commands. Use a keyboard when an action should remain a separate button beneath the message; for an action within the text, use [BBCode](./message-formatting.md).

Methods that support keyboard functionality:

**Chatbots 2.0 (`imbot.v2`)**

- [imbot.v2.Chat.Message.send](./chat-message-send.md) — send a message on behalf of the chatbot
- [imbot.v2.Chat.Message.update](./chat-message-update.md) — modify a sent message from the chatbot
- [imbot.v2.Command.answer](../commands/command-answer.md) — send a response to a chatbot command

**Chats (`im`)**

- [im.message.add](../../../../chats/messages/im-message-add.md) — send a message in a chat
- [im.message.update](../../../../chats/messages/im-message-update.md) — modify a sent message

## How to Add a Keyboard

To add a keyboard when creating or updating a message, pass it in `fields.keyboard` for `imbot.v2` methods or as the top-level `KEYBOARD` parameter for `im.*` methods. `imbot.v2` calls require the `imbot` scope and access as the registered bot's owner. When authorizing with a webhook, pass `botToken` as a method parameter. Access requirements for `im.*` methods are described on their pages.

A `keyboard` or `KEYBOARD` value can be passed as:

- a JSON string
- an object with the root key `BUTTONS`
- an array of buttons without wrapping

If the keyboard value does not contain the `BUTTONS` key, the server treats it as a shortened format and wraps the array in `BUTTONS`. Button field names inside `BUTTONS` are uppercase in both API versions.

{% list tabs %}

- Full format with the `BUTTONS` key

  ```json
  {
      "KEYBOARD": {
          "BOT_ID": 456,
          "BUTTONS": [
              {"TEXT": "Button", "LINK": "https://example.com"}
          ]
      }
  }
  ```

- Shortened format

  ```json
  {
      "KEYBOARD": [
          {"TEXT": "Button", "LINK": "https://example.com"}
      ]
  }
  ```

{% endlist %}

In the examples above, `KEYBOARD` is shown as a parameter of `im.*` methods. For `imbot.v2` methods, pass its contents in `fields.keyboard`, as shown in the message sending examples below.

## How to Choose an Action

#|
|| **If You Need To** | **Use** | **What Happens** ||
|| Show a separate button that performs an action in the chat interface | `ACTION` with `ACTION_VALUE` in the button | The client inserts or sends text, copies it, starts a call, or opens a dialog. An `ACTION` button does not generate a separate click event ||
|| Receive a button click event and handle it in the bot | `COMMAND` in the button | The registered command triggers [ONIMBOTV2COMMANDADD](../events/events.md#onimbotv2commandadd) with `command.context: "keyboard"` ||
|| Send a command directly from the message text without a separate button | [`[send=]`](./message-formatting.md) BBCode | Clicking the link in the text sends the command immediately ||
|#

A button with `ACTION: "SEND"` sends the text from `ACTION_VALUE`. To make the bot react to a specific button, register a command and specify it in `COMMAND`.

## Button Fields

#|
|| **Name**
`type` | **Description** ||
|| **TEXT**
[`string`](../../../../data-types.md) | Button text.

For all buttons except `TYPE`, it is mandatory to specify `TEXT` and one action field: `LINK`, `COMMAND`, `ACTION + ACTION_VALUE`, or `APP_ID` ||
|| **TYPE**
[`string`](../../../../data-types.md) | Move the button to a new line. The only allowed value is `NEWLINE` ||
|| **LINK**
[`string`](../../../../data-types.md) | Button link. `http/https` and relative path `/...` are allowed ||
|| **APP_ID**
[`integer`](../../../../data-types.md) | Application identifier for the chat.

Deprecated scenario. To open an application from the chat, use widgets ||
|| **APP_PARAMS**
[`string`](../../../../data-types.md) | Parameters for launching the application in the chat. Pass together with `APP_ID`.

Deprecated scenario. To open an application from the chat, use widgets ||
|| **ACTION**
[`string`](../../../../data-types.md) | Action:

- `PUT` — insert text into the input field
- `SEND` — send text
- `COPY` — copy text to the clipboard
- `CALL` — make a call
- `DIALOG` — open a chat ||
|| **ACTION_VALUE**
[`string`](../../../../data-types.md) | Value for `ACTION`:

- `PUT` — text to insert into the input field
- `SEND` — text to send
- `COPY` — text to copy
- `CALL` — phone number in international format
- `DIALOG` — chat identifier (`chatXXX`) or `ID` of the user for a personal chat ||
|| **COMMAND**
[`string`](../../../../data-types.md) | Command for the bot. More about processing — [below](#command-processing) ||
|| **COMMAND_PARAMS**
[`string`](../../../../data-types.md) | Command parameters. Pass together with `COMMAND` ||
|| **BLOCK**
[`string`](../../../../data-types.md) | Button blocking:

- `Y` — block after pressing
- `N` — do not block

`BLOCK` works only for buttons with `COMMAND`:

- `COMMAND + BLOCK=Y` — the button is blocked after it is pressed
- `ACTION + BLOCK=Y` — the button performs the action but is not blocked

Buttons with `ACTION` are executed on the client side. The bot does not control them and cannot unblock them.

Default is `N` ||
|| **DISABLED**
[`string`](../../../../data-types.md) | Button activity:

- `Y` — button is inactive
- `N` — button is active

Default is `N` ||
|| **CONTEXT**
[`string`](../../../../data-types.md) | Display context:

- `MOBILE` — mobile device only
- `DESKTOP` — desktop only
- `ALL` — everywhere

Default is `ALL` ||
|| **DISPLAY**
[`string`](../../../../data-types.md) | Button display:

- `LINE` — button in line
- `BLOCK` — button as a separate block

Default is `BLOCK` ||
|| **WIDTH**
[`integer`](../../../../data-types.md) | Button width in pixels ||
|| **BG_COLOR**
[`string`](../../../../data-types.md) | Button color in HEX format ||
|| **BG_COLOR_TOKEN**
[`string`](../../../../data-types.md) | Button color token:

- `primary`
- `secondary`
- `alert`
- `base`

Default is `base` ||
|| **TEXT_COLOR**
[`string`](../../../../data-types.md) | Button text color in HEX format ||
|| **OFF_BG_COLOR**
[`string`](../../../../data-types.md) | Button color in inactive state ||
|| **OFF_TEXT_COLOR**
[`string`](../../../../data-types.md) | Button text color in inactive state ||
|#

{% note info "" %}

The option with `APP_ID` and `APP_PARAMS` parameters is used in chats of [Open Channels](../../../../imopenlines/openlines/index.md).

{% endnote %}

## Example of Sending a Message with a Keyboard

{% include [Example Note](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"botId":456,"botToken":"my_bot_token","dialogId":"chat2725","fields":{"message":"Select action","keyboard":{"BOT_ID":456,"BUTTONS":[{"TEXT":"Open website","LINK":"https://www.example.com/"},{"TYPE":"NEWLINE"},{"TEXT":"Insert command","ACTION":"PUT","ACTION_VALUE":"/help"}]}}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.Chat.Message.send
  ```

- cURL (OAuth)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"botId":456,"dialogId":"chat2725","fields":{"message":"Select an action","keyboard":{"BOT_ID":456,"BUTTONS":[{"TEXT":"Open website","LINK":"https://www.example.com/"},{"TYPE":"NEWLINE"},{"TEXT":"Insert command","ACTION":"PUT","ACTION_VALUE":"/help"}]}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/imbot.v2.Chat.Message.send
  ```

- JS

  ```js
  try {
      const response = await $b24.callMethod('imbot.v2.Chat.Message.send', {
          botId: 456,
          dialogId: 'chat2725',
          fields: {
              message: 'Select an action',
              keyboard: {
                  BOT_ID: 456,
                  BUTTONS: [
                      { TEXT: 'Open website', LINK: 'https://www.example.com/' },
                      { TYPE: 'NEWLINE' },
                      { TEXT: 'Insert command', ACTION: 'PUT', ACTION_VALUE: '/help' },
                  ],
              },
          },
      });

      const result = response.getData().result.id;
      console.log('Created message ID:', result);
  } catch (error) {
      console.error('Error:', error);
  }
  ```

- Python

  ```python
  from b24pysdk.errors import BitrixAPIError, BitrixSDKException

  try:
      bitrix_response = client.imbot.v2.chat.message.send(
          bot_id=456,
          dialog_id="chat2725",
          fields={
              "message": "Select an action",
              "keyboard": {
                  "BOT_ID": 456,
                  "BUTTONS": [
                      {
                          "TEXT": "Open the website",
                          "LINK": "https://www.example.com/",
                      },
                      {
                          "TYPE": "NEWLINE",
                      },
                      {
                          "TEXT": "Insert the command",
                          "ACTION": "PUT",
                          "ACTION_VALUE": "/help",
                      },
                  ],
              },
          },
      ).response
      result = bitrix_response.result["id"]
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
              'imbot.v2.Chat.Message.send',
              [
                  'botId' => 456,
                  'dialogId' => 'chat2725',
                  'fields' => [
                      'message' => 'Select an action',
                      'keyboard' => [
                          'BOT_ID' => 456,
                          'BUTTONS' => [
                              ['TEXT' => 'Open website', 'LINK' => 'https://www.example.com/'],
                              ['TYPE' => 'NEWLINE'],
                              ['TEXT' => 'Insert command', 'ACTION' => 'PUT', 'ACTION_VALUE' => '/help'],
                          ],
                      ],
                  ],
              ]
          );

      $result = $response
          ->getResponseData()
          ->getResult()['id'];

      echo 'Created message ID: ' . $result;
  } catch (Throwable $e) {
      error_log($e->getMessage());
      echo 'Error: ' . $e->getMessage();
  }
  ```

- BX24.js

  ```js
  BX24.callMethod(
      'imbot.v2.Chat.Message.send',
      {
          botId: 456,
          dialogId: 'chat2725',
          fields: {
              message: 'Select an action',
              keyboard: {
                  BOT_ID: 456,
                  BUTTONS: [
                      { TEXT: 'Open website', LINK: 'https://www.example.com/' },
                      { TYPE: 'NEWLINE' },
                      { TEXT: 'Insert command', ACTION: 'PUT', ACTION_VALUE: '/help' },
                  ],
              },
          },
      },
      function(result) {
          if (result.error()) {
              console.error(result.error().ex);
          } else {
              console.log('Message ID:', result.data().id);
          }
      }
  );
  ```

- PHP CRest

  ```php
  require_once('crest.php');

  $result = CRest::call(
      'imbot.v2.Chat.Message.send',
      [
          'botId' => 456,
          'dialogId' => 'chat2725',
          'fields' => [
              'message' => 'Select an action',
              'keyboard' => [
                  'BOT_ID' => 456,
                  'BUTTONS' => [
                      ['TEXT' => 'Open website', 'LINK' => 'https://www.example.com/'],
                      ['TYPE' => 'NEWLINE'],
                      ['TEXT' => 'Insert command', 'ACTION' => 'PUT', 'ACTION_VALUE' => '/help'],
                  ],
              ],
          ],
      ]
  );

  if (!empty($result['error'])) {
      echo 'Error: ' . $result['error_description'];
  } else {
      echo 'Message ID: ' . $result['result']['id'];
  }
  ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "botId": 456,
        "botToken": std::env::var("B24_BOT_TOKEN")?,
        "dialogId": "chat2725",
        "fields": {
            "message": "Select action",
            "keyboard": {
                "BOT_ID": 456,
                "BUTTONS": [
                    {
                        "TEXT": "Open website",
                        "LINK": "https://www.example.com/"
                    },
                    {"TYPE": "NEWLINE"},
                    {
                        "TEXT": "Insert command",
                        "ACTION": "PUT",
                        "ACTION_VALUE": "/help"
                    }
                ]
            }
        }
    });
    let result: Value = client.call_json("imbot.v2.Chat.Message.send", &params).await?;
    ```

{% endlist %}

## How to update or delete a keyboard

To update buttons, use the following methods:

- [imbot.v2.Chat.Message.update](./chat-message-update.md)
- [im.message.update](../../../../chats/messages/im-message-update.md)

When updating a keyboard, specify `BOT_ID` inside the `keyboard` object, at the same level as `BUTTONS`. If you pass only `BUTTONS`, the button command may not be routed to the correct bot.

To disable button display, pass:

- `KEYBOARD: 'N'`
- an empty value for `KEYBOARD`

## Command Processing by the Chatbot {#command-processing}

1. To ensure the command works with the keyboard, register it using the method [imbot.v2.Command.register](../commands/command-register.md).

2. Pressing a button will generate the event [ONIMBOTV2COMMANDADD](../events/events.md#onimbotv2commandadd).

3. In the event, the value of `command.context` indicates the context in which the command was invoked:
- `textarea` — entered manually
- `keyboard` — invoked by a button
- `menu` — invoked from the context menu

## Continue Learning

- [ONIMBOTV2COMMANDADD](../events/events.md#onimbotv2commandadd) — event format when a command is called from a button
- [imbot.v2.Command.register](../commands/command-register.md) — registering a button command
- [Text Formatting](./message-formatting.md) — BBCode for actions within a message
- [Message Attachments](./attachments/index.md) — cards with text, links, images, and files
