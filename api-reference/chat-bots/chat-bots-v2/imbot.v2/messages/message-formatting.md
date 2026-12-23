# Text Formatting (BB Codes)

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

You can format the text of a chatbot message with BB codes — tags in square brackets. For example, `[b]bold[/b]` makes a word bold. BB codes are also used for quotes, links, line breaks, and commands.

Methods that support formatting:

**[Chatbots 2.0](../../index.md)**

- [imbot.v2.Chat.Message.send](./chat-message-send.md) — send a message on behalf of the bot
- [imbot.v2.Chat.Message.update](./chat-message-update.md) — update the text of a sent message
- [imbot.v2.Command.answer](../commands/command-answer.md) — send a response to a command

**[Chats](../../../../chats/index.md)**

- [im.message.add](../../../../chats/messages/im-message-add.md) — send a message in a chat
- [im.message.update](../../../../chats/messages/im-message-update.md) — update a sent message

**[Notifications](../../../../chats/notifications/index.md)**

- [im.notify](../../../../chats/notifications/im-notify.md) — send a notification
- [im.notify.personal.add](../../../../chats/notifications/im-notify-personal-add.md) — send a personal notification
- [im.notify.system.add](../../../../chats/notifications/im-notify-system-add.md) — send a system notification

## Supported BB Codes

### Text Formatting

#| 
|| **Code** | **Purpose** | **Example** ||
|| `[b]...[/b]` | Bold text | `[b]bold[/b]` ||
|| `[i]...[/i]` | Italic | `[i]italic[/i]` ||
|| `[u]...[/u]` | Underline | `[u]underlined[/u]` ||
|| `[s]...[/s]` | Strikethrough | `[s]strikethrough[/s]` ||
|| `[size=N]...[/size]` | Font size | `[size=20]large[/size]` ||
|| `[color=#HEX]...[/color]` | Text color | `[color=#ff0000]red[/color]` ||
|#

{% note info "" %}

`size` is a number from 8 to 30, in pixels. If the number is outside this range, Bitrix24 uses the nearest limit. `color` is a HEX value of 3 or 6 characters. Color names, such as `red`, are not supported.

{% endnote %}

### Links and Navigation

#| 
|| **Code** | **Purpose** | **Example** ||
|| `[url]...[/url]` | Link where text equals URL | `[url]https://example.com[/url]` ||
|| `[url=URL]...[/url]` | Link with custom text | `[url=https://example.com]text[/url]` ||
|| `[user=userId]...[/user]` | User mention | `[user=123]John[/user]` ||
|| `[user=all]...[/user]` | Mention all chat participants | `[user=all]Everyone[/user]` ||
|| `[chat=chatId]...[/chat]` | Chat mention | `[chat=456]Group[/chat]` ||
|| ```[chat=imol|ID]...[/chat]``` | Mention open channel | ```[chat=imol|789]Line[/chat]``` ||
|| `[context=dialog/message]...[/context]` | Link to a message in a dialog. In the example, `chat123` is the `dialogId` of the chat, and `456` is the message ID | `[context=chat123/456]link[/context]` ||
|#

### Quotes and Code

#| 
|| **Code** | **Purpose** | **Example** ||
|| `>>text` | Quote line. Place `>>` at the beginning of the line | `>>this is a quote` ||
|| `------ ... ------` | Full quote of a message. The lines above and below the text consist of exactly 54 hyphens | [Quote example](#quotes) ||
|| `[code]...[/code]` | Code block | `[code]console.log("hi")[/code]` ||
|#

### Images and Icons

#| 
|| **Code** | **Purpose** | **Example** ||
|| `[img size=SIZE]URL [/img]` | Insert image | `[img size=medium]https://example.com/pic.jpg [/img]` ||
|| `[icon=URL ...]` | Icon in a line of text. After the URL, you can specify `size` and a `title` tooltip | `[icon=https://example.com/i.png size=20 title=smile]` ||
|#

{% note info "" %}

In the `img` tag, `size` is required: `small`, `medium`, or `large`. Put a space between the URL and `[/img]`.

{% endnote %}

### Actions and Calls

#| 
|| **Code** | **Purpose** | **Example** ||
|| `[put=command]text[/put]` | Text that inserts the command into the input field when clicked | `[put=/help]Help[/put]` ||
|| `[send=command]text[/send]` | Text that sends the command immediately when clicked | `[send=/start]Start[/send]` ||
|| `[call=number]text[/call]` | Link to call | `[call=+19991234567]Call[/call]` ||
|#

### Date/Time and Files

#| 
|| **Code** | **Purpose** | **Example** ||
|| `[timestamp=UNIX format=FORMAT]` | Date and time in the user's time zone | `[timestamp=1645844720 format=SHORT_TIME_FORMAT]` ||
|| `[disk=ID]` | Bitrix24 Drive file attached to the message. The tag itself does not appear in the text | `[disk=123]` ||
|#

{% note info "" %}

In the `timestamp` tag, the time is specified in seconds. The `format` value depends on what you need to show:

- time — `SHORT_TIME_FORMAT`, `LONG_TIME_FORMAT`
- date — `SHORT_DATE_FORMAT`, `MEDIUM_DATE_FORMAT`, `LONG_DATE_FORMAT`, `FULL_DATE_FORMAT`, `FORMAT_DATE`
- date and time — `FORMAT_DATETIME`

{% endnote %}

## Service Elements

#| 
|| **Element** | **Purpose** ||
|| `[br]` | Line break ||
|| `\n` | Line break ||
|| `4 spaces` | Tabulation ||
|#

## Markup Rules {#rules}

- Tags can be nested: `[b][i]text[/i][/b]`. Close them in reverse order
- An unclosed or unknown tag remains in the message as plain text
- Other tags do not work inside `[code]...[/code]`, except for `[disk=ID]`
- Tags are case-insensitive: `[b]` and `[B]` mean the same thing

### User Data in a Message {#user-data}

If the bot inserts user text into a message, for example, a name or a comment from a form, the tags in it will work: `[user=all]Everyone[/user]` mentions all chat participants.

Escaping cannot disable them. Before inserting the text, replace square brackets with other characters, for example, with parentheses: `(user=all)Everyone(/user)`.

## Examples

### Basic Formatting

```text
[b]bold[/b] text
[u]underlined[/u] text
[i]italic[/i] text
[s]strikethrough[/s] text
```

![Formatting Result](./_images/bbcode1.png)

### Line Breaks and Quotes {#quotes}

```text
First line[br]Second line
```

![Line Break Result](./_images/br1.png)

A line-by-line quote and a full quote of a message with the author's name and time:

```text
>>first quote line
>>second quote line

------------------------------------------------------
John Doe [08.04.2016 13:06:49]
Hello everyone!
------------------------------------------------------
```

![Quote Result](./_images/quote1.png)

### Links and Commands

```text
[url=https://bitrix24.com]Link to Bitrix24[/url]
[send=/help]Show help[/send]
[put=/search]Enter search string[/put]
```

![Link Result](./_images/link3.png)
![Commands Result](./_images/command1.png)

### Icons

```text
[icon=http://files.shelenkov.com/images/unicorn.png size=30 title=Unicorn]
```

## Example of Sending a Formatted Message

{% include [Example Notes](../../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"botId":456,"botToken":"my_bot_token","dialogId":"chat2725","fields":{"message":"[b]Important message[/b][br]Open [url=https://bitrix24.com]site[/url][br][send=/help]Help[/send]"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/imbot.v2.Chat.Message.send
  ```

- cURL (OAuth)

  ```bash
  curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"botId":456,"dialogId":"chat2725","fields":{"message":"[b]Important message[/b][br]Open [url=https://bitrix24.com]site[/url][br][send=/help]Help[/send]"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/imbot.v2.Chat.Message.send
  ```

- JS (TS)

  ```ts
  // This snippet is an ES module: top-level await requires type="module" or a bundler.
  // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
  import { Text } from '@bitrix24/b24jssdk'
  import type { B24Frame } from '@bitrix24/b24jssdk'

  declare const $b24: B24Frame

  // Minimal shape of the payload returned in result
  type MessageSendResult = {
    id: number | null
  }

  try {
    const response = await $b24.actions.v2.call.make<MessageSendResult>({
      method: 'imbot.v2.Chat.Message.send',
      params: {
        botId: 456,
        botToken: 'my_bot_token',
        dialogId: 'chat2725',
        fields: {
          message: '[b]Important message[/b][br]Open the [url=https://bitrix24.com]website[/url][br][send=/help]Help[/send]',
        },
      },
      requestId: Text.getUuidRfc4122()
    })

    // The payload is available only on a successful response
    if (!response.isSuccess) {
      console.error(response.getErrorMessages().join('; '))
    } else {
      const result = response.getData()!.result
      console.info('Created message ID:', result.id)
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
    async function sendFormattedMessage() {
      try {
        // Initialize the SDK inside a Bitrix24 frame
        const $b24 = await B24Js.initializeB24Frame()

        const response = await $b24.actions.v2.call.make({
          method: 'imbot.v2.Chat.Message.send',
          params: {
            botId: 456,
            botToken: 'my_bot_token',
            dialogId: 'chat2725',
            fields: {
              message: '[b]Important message[/b][br]Open [url=https://bitrix24.com]site[/url][br][send=/help]Help[/send]',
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
        console.info('Created message ID:', result.id)
      } catch (error) {
        // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
        console.error(error)
      }
    }

    document.addEventListener('DOMContentLoaded', sendFormattedMessage)
  </script>
  ```

- Python

  ```python
  from b24pysdk.errors import BitrixAPIError, BitrixSDKException

  try:
      bitrix_response = client.imbot.v2.chat.message.send(
          bot_id=456,
          bot_token="my_bot_token",
          dialog_id="chat2725",
          fields={
              "message": "[b]Important message[/b][br]Open the [url=https://bitrix24.com]website[/url][br][send=/help]Help[/send]",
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
                  'botToken' => 'my_bot_token',
                  'dialogId' => 'chat2725',
                  'fields' => [
                      'message' => '[b]Important message[/b][br]Open [url=https://bitrix24.com]site[/url][br][send=/help]Help[/send]',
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
          botToken: 'my_bot_token',
          dialogId: 'chat2725',
          fields: {
              message: '[b]Important message[/b][br]Open [url=https://bitrix24.com]site[/url][br][send=/help]Help[/send]',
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
          'botToken' => 'my_bot_token',
          'dialogId' => 'chat2725',
          'fields' => [
              'message' => '[b]Important message[/b][br]Open [url=https://bitrix24.com]site[/url][br][send=/help]Help[/send]',
          ],
      ]
  );

  if (!empty($result['error'])) {
      echo 'Error: ' . $result['error_description'];
  } else {
      echo 'Message ID: ' . $result['result']['id'];
  }
  ```

- Go

  ```go
  // client and ctx are already created — see the Go SDK section
  res, err := client.Core().Call(ctx, "imbot.v2.Chat.Message.send", b24.Params{
  	"botId":    456,
  	"botToken": "my_bot_token",
  	"dialogId": "chat2725",
  	"fields": b24.Params{
  		"message": "[b]Important message[/b][br]Open the [url=https://bitrix24.com]website[/url][br][send=/help]Help[/send]",
  	},
  })
  if err != nil {
  	return fmt.Errorf("imbot.v2.Chat.Message.send: %w", err)
  }

  var item struct {
  	ID b24.ID `json:"id"`
  }
  if err := json.Unmarshal(res.Result, &item); err != nil {
  	return fmt.Errorf("parse response: %w", err)
  }
  fmt.Println(item.ID)
  ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "botId": 456,
        "botToken": std::env::var("B24_BOT_TOKEN")?,
        "dialogId": "chat2725",
        "fields": {
            "message": "[b]Important message[/b][br]Open [url=https://bitrix24.com]site[/url][br][send=/help]Help[/send]"
        }
    });
    let result: Value = client.call_json("imbot.v2.Chat.Message.send", &params).await?;
    ```

{% endlist %}

## Continue Learning

- [API imbot.v2 Change Log](../../change-log.md)
- [{#T}](./message-keyboards.md)
- [{#T}](./attachments/index.md)
- [{#T}](./chat-message-send.md)
- [{#T}](./chat-message-update.md)