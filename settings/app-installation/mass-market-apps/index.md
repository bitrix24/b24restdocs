# Mass-Market Application Installation Overview

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Before it can function, a mass-market application must be installed on a specific Bitrix24 instance. There are four installation options for this. They differ in what happens right after installation: the application is available right away, an installation wizard or a built-in setup form opens, or Bitrix24 calls a handler on the application server.

## Mass-Market Application Workflow

What installation is and why it is required is described in the [{#T}](../index.md) overview. Below is a summary of what is specific to mass-market applications.

Typically, a developer creates an application in the developer console, writes the code, and tests it by installing the application from the console onto a Bitrix24 where the developer has administrative access. Only after the application has been tested does the developer submit it for moderation. Once published, users install the solution from the Bitrix24 Market. For more details on preparing for publication, see the [{#T}](../../../market/preparing-to-publish/how-to-add-app.md) article.

## Installation Process Options

In all options, an administrator or an employee with permission to install applications clicks *Install* in the application card in the Bitrix24 Market, and Bitrix24 registers the application and issues OAuth 2.0 tokens to it. The options differ in what happens right after registration and are set by the version card fields in the developer console. Choose an option before you start development: it determines which pages and handlers you need to write.

#|
|| **Option** | **What Happens During Installation** | **What to Fill In the Version Card** | **When It Fits** ||
|| [Without an installation scenario](#no-install-scenario) | The application is considered installed right away. The main menu item opens the main application URL | The *App URL* field or a static application archive | The application does not need one-time configurations during installation ||
|| [Installation wizard](./installation-master.md) | Bitrix24 opens a slider with the wizard page. On this page, the application registers widgets, subscribes to events, and retains settings. The installation is completed by calling [BX24.installFinish()](../../../sdk/bx24-js-sdk/system-functions/bx24-install-finish.md) | The *Add your page and item to the main menu* option, the *Application installer URL* and *App URL* fields | An application with an interface needs initial configuration ||
|| [Installation callback](./installation-callback.md) | Bitrix24 sends a POST request of the `ONAPPINSTALL` event with OAuth 2.0 authorization data in the `auth` object to the application handler. No interface is shown to the user | The *Installation event handler URL* field, the *Add your page and item to the main menu* option is disabled | The application has no interface, and its logic runs in event handlers ||
|| [Setup wizard for REST-only applications](./rest-only-installation-master.md) | Bitrix24 requests a JSON description of the fields from the application, shows the user a form in a slider, and sends the submitted data to the application handler | The *Application settings* field in the REST-only section | The application has no interface, but simple settings are needed during installation: text or a selection from a list ||
|#

Mass-market applications most often need an installation wizard: it is where widget integration points are registered and event subscriptions are created. How Bitrix24 determines whether an application has a wizard is described in the [{#T}](../installation-finish.md) article.

## Adding Without an Installation Scenario {#no-install-scenario}

For the application to work right away, without an installation procedure, fill in the *App URL* field in the version card. Enter the main application URL here: this is the address used to embed the application interface into the Bitrix24 main menu.

For a static application—an archive containing HTML and JS files—simply include an `index.html` file in the archive.

With either a URL or a static archive, the application is available to users right after installation.

This option fits an application with its own interface. For an application without an interface, the *Add your page and item to the main menu* option is disabled, and then it is already the [Installation callback](./installation-callback.md) option: the application receives REST API tokens in a handler that Bitrix24 calls right after installation.

## Continue Learning

- [{#T}](../../app-update.md)
- [{#T}](../../system-user.md)
- [{#T}](../../oauth/index.md)
- [{#T}](../../../market/preparing-to-publish/how-to-add-app.md)
