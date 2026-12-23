# REST API Specifics in the Bitrix24 Self-Hosted Version

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

A REST application works identically in both Bitrix24 Cloud and Bitrix24 Self-Hosted. However, the Self-Hosted version has specific characteristics that must be considered during implementation: the REST version may lag behind the Cloud version, the set of installed modules and updates depends on the owner, and part of the traffic goes through Bitrix24 Cloud and requires open network access.

The recommendations apply to applications with OAuth 2.0 authorization. Inbound webhooks do not need the authorization server: they call methods directly in self-hosted Bitrix24 using a URL with a secret code. Checking the available methods from the first recommendation is useful for a webhook too.

Below are three recommendations to help your application work stably in the Self-Hosted version:

1. Check the availability of required methods and events during application installation
2. Refresh tokens only directly via the authorization server
3. Open network access to Bitrix24 servers in advance

## Check the Availability of Methods and Events {#check-methods}

In Bitrix24 Cloud, all published methods and events are available. In the Self-Hosted version, a method appears after the update of the module it belongs to. Updates for the Self-Hosted version are released later than cloud updates because they require a separate compatibility check.

Furthermore, for a specific Self-Hosted installation, there is no guarantee that the owner has installed the latest updates and all modules required by the application. For example, the Telephony module can be completely disabled in Bitrix24 Self-Hosted. Therefore, there is no certainty regarding the availability of specific REST methods during application installation.

**Recommendation number 1** — in your solution's installation script, verify the list of available methods and events using the [methods](../../../api-reference/common/system/methods.md) and [events](../../../api-reference/events/events.md) methods. To check a single method, use [method.get](../../../api-reference/common/system/method-get.md). If the required methods or events are missing, inform the user that they need to install updates on their Bitrix24.

What you need for the check:

- **Module versions.** There is no single minimum version of the `rest` module for all methods: a method or an event appears in the Self-Hosted version together with the update of the module it belongs to, such as `crm` or `tasks`. Therefore, check for specific methods rather than the Self-Hosted version. How to find out the module version and what to send to the administrator is described in the [Module Versioning in Self-Hosted Bitrix24](versions.md) article
- **User permissions.** Any user on whose behalf the application works can call the `methods`, `method.get`, and `events` methods. When called without parameters, they return methods and events within the application [scopes](../../../api-reference/scopes/permissions.md): a method from a scope the application does not have does not appear in the list. With the `full` parameter for `methods` and `FULL` for `events`, the methods return all Bitrix24 methods and events
- **Installation permissions.** An administrator can install an application in self-hosted Bitrix24. Other employees can install an application only if the administrator has allowed them to install applications and the application itself allows installation by a user

## Refresh Tokens via the Authorization Server {#oauth-server}

If your application renews tokens using [`refresh_token`](../../oauth/auto-renewal.md), you can send the request to two addresses:

- to Bitrix24 itself — `https://{Bitrix24 address}/oauth/token/`
- directly to the authorization server — `https://oauth.bitrix.info/oauth/token/`

The `grant_type`, `client_id`, `client_secret`, and `refresh_token` request parameters are the same for both addresses. They are described in the [Automatic OAuth 2.0 Token Renewal](../../oauth/auto-renewal.md) article.

Bitrix24 does not issue tokens itself: it forwards the request to the authorization server from its own server. In the cloud, this always works. In self-hosted Bitrix24, the request fails if outbound access to `oauth.bitrix.info` is closed on the self-hosted server.

**Recommendation number 2** — always contact the `oauth.bitrix.info` authorization server directly to refresh tokens. This will work for both Cloud and Self-Hosted versions.

## Open Network Access in Advance {#network}

When calling methods, the application makes a request directly to a specific Bitrix24 instance. Events reach the application differently: self-hosted Bitrix24 sends an event to the `oauth.bitrix.info` authorization server, and from there the Bitrix24 queue server delivers it to the application handler via a POST request. The queue is located in the cloud, even when dealing with a self-hosted Bitrix24 instance.

Therefore, self-hosted Bitrix24 needs outbound access to `oauth.bitrix.info`. If it is closed:

- application REST calls do not work: Bitrix24 cannot validate the token used by the application to access it
- events do not reach the handlers

The application server, in turn, must accept inbound requests from the Bitrix24 queue servers, otherwise events do not reach it.

**Recommendation number 3** — if you are implementing a solution with a client, ensure that the required Bitrix24 servers are whitelisted. Current server addresses and firewall configuration rules are collected in the article [Required Network Access](../network-access.md).

There is an alternative option — specifically for a particular client, you can connect a custom authorization and event mechanism on the side of their self-hosted Bitrix24 instance. For more details, see the article [Application Authorization in an Isolated Bitrix24 Self-Hosted Instance](custom-auth-provider.md).

## What's Next

- [Module Versioning in Self-Hosted Bitrix24](versions.md) — why a method or event might be unavailable and how to check the module version
- [Application Authorization in an Isolated Bitrix24 Self-Hosted Instance](custom-auth-provider.md) — using your own authorization and event mechanism for a client with a closed network
- [Adding Your Own Methods to the Bitrix24 Self-Hosted REST API](custom-methods.md) — how to extend REST with your own methods and scopes