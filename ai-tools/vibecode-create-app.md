---
title: 'How to Build Your First App in Alaio Vibecode'
description: 'Step by step: create an app in the Vibecode dashboard, give the prompt to an AI agent, describe the task, open the finished app, and check its security before using it in Bitrix24.'
---

To get an app for Bitrix24, create it in the Alaio Vibecode dashboard, give the ready-made prompt to an AI agent, and describe the task. The agent writes the code, deploys it to a server, and returns a link to the finished app.

## What You Need

- A Bitrix24 account with access to Vibecode: a paid plan and a [Bitrix24 Vibe+ subscription](vibecode.md#pricing)

- An AI tool that works with files and runs commands on its own: Codex, Claude Code, Cursor, or another one. A regular AI chat will not work: it cannot create files or deploy the app

## How to Create an App {#create}

1. Open [Vibecode](https://vibecode.bitrix24.com/), sign in through Bitrix24, and select your Bitrix24 from the list. The dashboard opens.

2. On the main page of the dashboard, click *Create application*. The new application form opens.

3. Enter a name and select who will work with the app:

   - *Only me* — the app shows the data available to you. This option suits a first app

   - *Me and my colleagues* — each employee sees data according to their own permissions. Select this option if the app is for a department or must open inside Bitrix24, for example, in the left menu

   Vibecode sets up the key and its permissions on its own. To keep only the permissions you need, [change them](#key-scopes) before the next step.

   {% note warning "" %}

   The app runs on a server. The server is paid for in [Vibe credits](vibecode.md#pricing), the platform's internal currency. Credits are charged as long as the server exists, even if no one uses the app. To stop the charges for a [separate server](#where-runs), delete it together with the app: in the application card, select *Delete* and specify that the server must be deleted as well.

   {% endnote %}

4. Click *Create*. A prompt for the AI agent appears. It already contains a link to the documentation and the key that gives the agent access to Bitrix24 data. The prompt may contain a one-time code instead of the key: the agent exchanges it for the key on its own.

5. Click *Copy prompt* and paste the prompt into the AI tool right away. The code is valid for 60 minutes, and the key is shown only once. If the code has expired or you did not save the key, reissue the key in the application card.

6. In the same message, add what the app must do and ask the agent to deploy it on Vibecode. For example: "Build a summary of the deals in progress and deploy it on Vibecode". For other tasks, see the [prompt examples](#prompts).

7. Send the message, and the agent starts working. Along the way, it may ask questions or request your consent, for example, to create a server.

8. Open the app using the link the agent returns. The app also appears in the dashboard, in the *Applications > All applications* section. Look for a chatbot in the Bitrix24 Messenger.

9. [Check the result](#check). If something does not work as expected, describe it to the agent in the same dialog.

10. If your colleagues need the app, give them access in the application card. By default, only the owner can open it. In an app created with the *Only me* option, colleagues see the same data as you do.

Only an app created with the *Me and my colleagues* option can open inside Bitrix24. For how to publish it, see [Publishing an App in the Bitrix24 Catalog](vibecode-tools.md#catalog).

### Which Permissions to Keep Enabled {#key-scopes}

The key permissions determine which Bitrix24 data the agent and the app can work with. To change them, expand *Configure it myself* in the new application form and click *Configure* next to the key. Clear the checkboxes you do not need and click *Done*.

Vibecode preselects almost all permissions. Keep the ones the task requires, for example, CRM for working with deals. Do not clear the permission for servers: without it, the agent cannot deploy the app. If you need other Bitrix24 permissions later, you will have to reissue the key.

### If There Is No "Create application" Button {#create-key}

Create a key separately and give it to the agent:

1. In the dashboard menu, open *API & keys > API Keys*. If your colleagues need the app or it must open inside Bitrix24, open *API & keys > Auth Keys*. Click *Create Key*.

2. Enter a name. In the block with the permissions, click *Show all scopes* and clear the checkboxes you do not need. For how to choose the right ones, see [Which Permissions to Keep Enabled](#key-scopes).

3. Click *Create*. The window shows a prompt with a one-time code or the key itself.

4. Copy the prompt, paste it into the AI tool, and continue from step 6 of the main instructions. If the window shows the key itself, copy it right away: it is shown only once. Insert the key into one of the [prompt examples](#prompts), paste the example into the AI tool, and go to step 7.

If an error appears instead of the key, key creation may be restricted. For what to do, see [Permissions for Creating Keys and Apps](#rights).

## Which Keys to Use

Alaio Vibecode has three key types. When you create an app, the type depends on who will work with it: for *Only me*, Vibecode creates a personal key, and for *Me and my colleagues* — an authorization key.

#|
|| **Key** | **When to use** | **How it works** ||
|| `vibe_api_...` — a personal key | Scripts, personal dashboards, server-side integrations, and bots on your own Bitrix24 | The app acts on behalf of a single user within the granted permissions. The key works like a webhook, and no session token is needed. The app cannot be embedded into the Bitrix24 interface ||
|| `vibe_app_...` — an authorization key | Apps for several employees and apps inside Bitrix24: an item in the left menu, a tab in a CRM item card, or a widget | The app works through OAuth: users sign in to it through Bitrix24 and work with their own permissions ||
|| `vibe_live_...` — a management key | Administration: managing API keys, viewing the list of connected Bitrix24 accounts, and working with platform support requests | The key is not tied to a single Bitrix24 and does not access data such as deals, tasks, and other objects ||
|#

### Key Access Mode {#access-mode}

Every key has an access mode. It does not depend on the permissions and determines whether the key can modify data.

- `READWRITE` — read and write, the default value for new keys

- `READONLY` — read only. Such a key cannot modify Bitrix24 data: the request returns the `403 WRITE_BLOCKED_READONLY_KEY` error. The agent cannot create a server with it either, but it can deploy code to an existing server. The platform operations that are not covered by the write restriction are listed in the `GET /v1/me` response, in the `writeRestriction.exceptions` field

The mode is selected when the key is created and changed in the key card. The effective mode comes in the `GET /v1/me` response, in the `data.accessMode` field.

An administrator can allow employees to create read-only keys only. This setting does not affect keys that have already been issued.

## Key Security {#security}

Keep only the [permissions the task requires](#key-scopes) enabled for the key. If the app works only with CRM, it does not need permissions for tasks, chats, and other sections of Bitrix24.

Give the key only to the AI tool and the project where the app is being built. Do not publish the key in repositories, code samples, screenshots, or open chats. If the key is exposed, disable it in the dashboard and create a new one.

An app can be installed only in a Bitrix24 the user has access to. The owner decides who can open the app: only the owner, selected employees, all employees, or anyone with the link. If users sign in to the app through Bitrix24, each of them works with their own permissions.

The app runs on a Black Hole server. The server is not directly accessible from the internet: the connection goes through a tunnel, and access to the server and the app is managed through Vibecode.

{% note tip "" %}

For how the platform protects data, how to protect your keys and app on your side, and where the responsibility boundary lies, see the [Security](https://vibecode.bitrix24.com/trust) page.

{% endnote %}

## Permissions for Creating Keys and Apps {#rights}

The Vibecode configurations determine who creates keys, apps, servers, bots, and agents. The Bitrix24 security configurations can additionally forbid installing an app and issuing an inbound webhook. A personal key works through such a webhook. If the *Permission source — Vibecode server* toggle is on in the security configurations, Bitrix24 does not check its own restrictions.

The error code shows who rejected the request and what to do:

#|
|| **Error code** | **Who rejected** | **What to do** ||
|| `KEY_CREATION_RESTRICTED`, `APP_CREATION_RESTRICTED` | Vibecode | Submit an access request to the administrator from the dashboard. The request is available if only employees from a list are allowed to create keys and apps. In other cases, ask the administrator to change the Vibecode configurations ||
|| `CONNECTOR_KEY_ISSUE_FORBIDDEN`, `CONNECTOR_APP_INSTALL_FORBIDDEN` | Bitrix24 | Ask the Bitrix24 administrator to give you permission to create webhooks or install apps ||
|#

{% note tip "" %}

For the configuration modes, the full list of rejection codes, and the order of checks, see the Vibecode documentation, [Permissions for creating keys and apps](https://vibecode.bitrix24.com/docs/access-rights).

{% endnote %}

## Prompt Examples for an AI Agent {#prompts}

If you copied the prompt in the Vibecode dashboard, take only the task description from the example: the prompt already contains the key and the documentation link. If you have the key itself, take the whole example and replace `vibe_api_xxx` or `vibe_app_xxx` with your key.

An app for yourself with a personal `vibe_api_...` key:

```plaintext
Build a script that collects Bitrix24 CRM data every morning and sends a digest to the manager's chat.

The digest includes: all deals in progress, overdue deals, deals with no activity for 3+ days. Summary: total pipeline amount, top 5 largest deals, list of "forgotten" deals, yesterday's conversion.

Deploy the script on Vibecode and set up a schedule so that the server wakes up by the time the script runs.

API key: vibe_api_xxx
Documentation: https://vibecode.bitrix24.com/v1/me
```

An app for several employees with a `vibe_app_...` authorization key:

```plaintext
Build an app for Bitrix24 with authorization.

The app must show the user their open tasks, overdue tasks, and tasks with no deadline. Add a status filter and a button to refresh the list.

Embed the app into Bitrix24 and deploy it on Vibecode.

App authorization key: vibe_app_xxx
Documentation: https://vibecode.bitrix24.com/v1/me
```

{% note info "" %}

You can find more scenarios in the [Solutions](https://vibecode.bitrix24.com/solutions) section — these are tasks you can hand to an AI agent together with a key and a link to the Vibecode documentation.

{% endnote %}

For common tasks — a dashboard, an AI bot, a calculator — the Vibecode dashboard has the *Applications > Blueprints* section with ready-made technical specifications. Select a blueprint and copy the prompt. The agent downloads the specification with your key and builds the app according to it. You can also select a blueprint in the new application form, in the *Start from a ready spec* block. Blueprints are being rolled out gradually, so they may not be available in your dashboard yet.

## What the AI Agent Does Automatically {#agent-auto}

Once it has the key and the task, the AI agent completes the main development steps on its own. You do not need to set up the integration manually.

1. Calls `GET /v1/me` to retrieve the available objects, the key permissions, and the instructions.

2. Selects the appropriate Alaio Vibecode API methods.

3. Writes the code for the app, the bot, the event handler, or the background job.

4. Prepares a server if there is none yet. According to the Vibecode instructions, the agent must ask for your consent before creating a separate server.

5. Deploys the app to the server and returns a link to check it.

If an error occurs while performing the task, the agent can identify the cause and retry the action with corrected parameters. If the key permissions, the task data, or the tool access is insufficient, the agent reports what must be added or clarified. The agent can report an error in Alaio Vibecode itself to the platform developers and attach the problem context.

## Where the App Runs {#where-runs}

Apps, chatbots, and scripts run on a [Black Hole server](vibecode-tools.md#black-hole). A static HTML/JS app needs a server as well.

There are two deployment options:

- a separate server — runs a single app

- a galaxy — a shared server for several apps. Its cost does not depend on the number of apps

An administrator selects the deployment option for the entire Bitrix24 in the Vibecode dashboard.

The app gets an address like `https://app-xxx.vibecode.bitrix24.com`.

## What to Check After Building an App {#check}

The app code is written by an AI agent. Before you use the app on your Bitrix24, check:

- how the app performs the main scenario on test data

- whether the data in the app matches what you see in Bitrix24. For example, open several deals and compare the amounts and stages

- which permissions the key has and whether any of them are unnecessary

- which data the app reads and modifies

- how the app handles API errors

- where the Vibecode key and the app's other secrets are stored

- which Black Hole server the app runs on and who can open the app

If you do not write code, ask the agent about the key, the data, the errors, and the server. Also ask it to briefly describe the architecture, the entry points, the API methods used, and the deployment method. With this description, a developer can verify the result and continue working with the app.

## What's Next

- [Vibecode Tools](vibecode-tools.md) — Black Hole servers, bots, AI models, AI search, storage, and other tools

- [Collaborating on an App](vibecode-collaboration.md) — the server development team, member roles, and handing an app over to another owner

- [Alaio Vibecode](vibecode.md) — platform overview, pricing, limits, and answers to questions

- [Alaio Vibecode: Create and set up an app](https://helpdesk.bitrix24.com/open/25983111/) — user documentation
