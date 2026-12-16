# About Chat Applications

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% note warning "DEPRECATED" %}

The development of chat applications has been halted. They only work in the old version of the messenger. Integrate applications through [Chat Widgets](../../widgets/im/index.md).

{% endnote %}

{% note warning %}

The embedding format for chat applications described in this chapter currently works correctly; however, for the New chat, applications need to be embedded in the [Rest Placement](../../widgets/im/index.md) format.

{% endnote %}

## Types of Applications

Developers can integrate into the Messenger by adding their icon to the text input panel:

![Chat Applications](./_images/im_apps1.png)

If the application fails to load the image, a default icon labeled **Chat Applications** will be displayed. Clicking on the icon will show its text version.

Chat applications come in two types — **JS command** or **IFRAME application**.

### JS Command {#js-command}

When the icon is clicked, a command for the chatbot is inserted into the input field, which can either send a command to the chat, initiate a phone call, or open an Open Channel for support.

Using this format, developers can create a button in their chatbots for users to contact them.

An example of such a command for the chatbot Marta is an icon for playing tic-tac-toe:

![JS Command](./_images/im_apps2.png)

### IFRAME Application {#iframe-app}

This is an enhanced format. When the icon is clicked, an IFRAME application will open, allowing the developer to implement any functions. The application can interact with the chat using JS commands:

- to insert a message into the input field
- to send a message on behalf of the user
- to close the dialog
- to open the technical support chat (consultant OL)
- to make a call

You can see an example of this implementation in the Giphy chatbot:

![IFRAME Application](./_images/im_apps3.png)

Feel the difference — previously, you would type a command as a message, and Giphy would return a random image on the topic. Now you see what you are sending.

{% note warning %}

Please note that icons can understand context, meaning that the application can only be displayed in the chats where it is needed.

For example, for contacting technical support, it is more appropriate to place the application within the context of your chatbot, as it would be unnecessary in other chats. Alternatively, you can create a special application for Open Channels — it should only be shown in the context of Open Channels.

Available contexts: `all`, `chat`, `bot`, `lines`, `user`, `call`.

You can add the postfix `-admin` to each context — then the icon will be shown in the required context only to administrators.

{% endnote %}

## Contextual Applications {#context-apps}

Contextual applications are designed to assist users in interacting with the chatbot within a specific dialogue (message).

For example, when a client writes in an Open Channel, the Open Channel chatbot analyzes the message and prepares response options. To avoid disrupting operators and not to show them the entire flow of information, we carefully create a button that, when clicked, will open an IFRAME application.

![Contextual Applications](./_images/im_apps4.png)