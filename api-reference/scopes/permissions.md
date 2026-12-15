# Available Scopes in Bitrix24

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

A scope is a code for a group of methods. It defines which Bitrix24 tools an application or a webhook can access through the REST API. To find out how to select scopes for an application scenario and how a scope differs from user permissions, see [Access Permissions for Methods and Scopes](./index.md).

> Quick navigation: [Scope Codes](#codes)

## Where to Specify a Scope

For an application, scopes are selected when it is added, and the place depends on the solution type.

- A mass-market solution is added in the Developer's Area. Scopes are specified in the technical specifications as the system sections the application interacts with. The procedure is described in the article [How to Add a Solution in the Developer's Area](../../market/preparing-to-publish/how-to-add-app.md).
- A local application is added in Bitrix24, in *Developer resources*. The procedure is described in the article [Local Applications](../../local-integrations/local-apps.md).

For a webhook, scopes are selected when it is created, in the *Assign permissions* section. Requests run within the selected scopes and with the permissions of the employee who created the webhook. For details, see [Inbound and Outbound Webhooks](../../local-integrations/local-webhooks.md).

## What Happens if a Method Is Called Outside the Granted Scope

If an application or a webhook calls a method whose scope has not been granted, Bitrix24 returns the `insufficient_scope` error and does not execute the request. Response to a call from an application:

```json
{
    "error": "insufficient_scope",
    "error_description": "The request requires higher privileges than provided by the access token"
}
```

For a webhook, only `error_description` differs — it contains `provided by the webhook token`.

To make the call succeed, add the required scope to the application or webhook settings. Other system errors are collected in the article [Error Codes](../../error-codes.md).

## When a Scope Alone Is Not Enough

Some methods work only in the application context. When a webhook calls such a method, Bitrix24 returns the `WRONG_AUTH_TYPE` error with the `Application context required` description. The [placement.bind](../widgets/placement-bind.md) method behaves this way, for example.

## Methods Without a Scope {#base}

A method page may list the `basic` scope instead of a code. Such a method does not require any scope to be granted: you can call it with any set of scopes, as long as the authorization context and the user's permissions allow it. The basic methods include [common methods and events](../common/index.md) and the [event methods](../events/index.md) `event.*`. However, the event an application subscribes to must be within its scopes: `ONCRMDEALADD` requires `crm`.

The [scope](../common/system/scope.md) method returns the scopes granted to an application or a webhook.

## Scope Codes {#codes}

#|
|| **Scope Code** | **Scope Name**| **Bitrix24 Tool**||
|| **ai_admin** | [Channel for registering a user service to process requests](../ai/index.md)| Copilot ||
|| **biconnector** | [BI Analytics Connector](../biconnector/index.md) | BIconnector ||
|| **bizproc** | [Business Processes](../bizproc/index.md) | Business processes, RPA, CRM robots ||
|| **booking** | [Online Booking](../booking/index.md) | Online Booking ||
|| **calendar** | [Calendar](../calendar/index.md) | Calendar ||
|| **call** | Telephony (making calls). The scope includes methods: [voximplant.callback.start](../telephony/voximplant/voximplant-callback-start.md), [voximplant.infocall.startwithsound](../telephony/voximplant/voximplant-infocall-start-with-sound.md), [voximplant.infocall.startwithtext](../telephony/voximplant/voximplant-infocall-start-with-text.md), and the [Call Follow-up](../telephony/follow-up/index.md) methods | Telephony ||
|| **cashbox** | [Cash Registers](../sale/cashbox/index.md) | Cash Registers ||
|| **catalog** | [Product Catalog](../catalog/index.md) | Product catalog, inventory management ||
|| **contact_center** | [Contact Center Widget](../widgets/contact-center.md) | Contact Center ||
|| **crm** | [CRM](../crm/index.md) | CRM ||
|| **documentgenerator** | [Document Generator](../document-generator/index.md), [CRM Document Generator](../crm/document-generator/index.md) | Document Generator ||
|| **delivery** | [Delivery](../sale/delivery/index.md) | Online store, CRM ||
|| **department** | [Company Structure](../departments/index.md) | Company Structure ||
|| **disk** | [Drive](../disk/index.md) | Bitrix24.Drive ||
|| **entity** | [Data store](../entity/index.md) | Data store ||
|| **forum** | [Forum](../forum/index.md) | Forum, comments ||
|| **humanresources** | [Company Structure REST 3.0](../departments/index.md) | Company Structure ||
|| **humanresources.hcmlink** | [e-Signature Integration with HR Systems](../sign/hcm-link/index.md) | e-Signature ||
|| **iblock** | [Information Blocks](../iblock/index.md) | Information blocks ||
|| **im** | [Chat and Notifications](../chats/index.md) | Chat and Notifications ||
|| **imbot** | [Creating and managing Chatbots](../chat-bots/index.md) | Chat bots ||
|| **imopenlines** | [Open Channels](../imopenlines/index.md), [Connectors for external messengers](../imopenlines/imconnector/index.md) | Open Channels ||
|| **intranet** | Intranet. The scope contains no REST API methods, and no embedding point requires it. Registering widgets requires the `placement` scope | Intranet ||
|| **landing** | [Websites](../landing/index.md) | Websites ||
|| **lists** | [Lists](../lists/index.md) | Universal lists ||
|| **log** | [Live Feed](../log/index.md) | News feed ||
|| **mail** | [E-mail in REST 3.0](../mail/index.md) | E-mail ||
|| **mailservice** | [Email Services](../mailservice/index.md) | Email services ||
|| **main** | [Event Log](../event-log/index.md) | Event Log ||
|| **messageservice** | [Messaging Service](../messageservice/index.md) | Messaging Service ||
|| **mobile** | [Mobile App](../widgets/mobile-app.md) | Mobile App ||
|| **note** | [Knowledge Base 2.0 in REST 3.0](../note/index.md) | Knowledge Base ||
|| **pay_system** | [Payment Systems](../pay-system/index.md) | Payment Systems ||
|| **placement** | [Widgets](../widgets/index.md): the `placement.*` methods for registering handlers and the `userfieldtype.*` methods for custom field types. Required for any embedding point except `SETTING_CONNECTOR` | App Embedding ||
|| **pull** | [Push&Pull](../../settings/interactivity/index.md) | Push&Pull ||
|| **rpa** | [Business Automation](../outdated/rpa/index.md). Development of the `rpa.*` methods has been halted. For new integrations, use CRM SPAs | Business Automation ||
|| **sale** | [Online store](../sale/index.md) | Online store ||
|| **salescenter** | [CRM. Payment](../crm/universal/payment/index.md) | Chat sales ||
|| **sign.b2e** | [e-Signature](../sign/index.md) | e-Signature ||
|| **socialnetwork** | Social Network Working Groups. The scope includes the [socialnetwork.api.workgroup.get](../sonet-group/socialnetwork-api-workgroup-get.md) and [socialnetwork.api.workgroup.list](../sonet-group/socialnetwork-api-workgroup-list.md) methods | Social Network Working Groups ||
|| **sonet_group** | [Social Network Working Groups](../sonet-group/sonet-group-create.md): the `sonet_group.*` and `sonet_group_subject.*` methods and the `onSonetGroup*` events | Social Network Working Groups ||
|| **stafftrack** | [Check-in](../stafftrack/index.md) | Check-in ||
|| **syncconnector** | [Bitrix24 Sync Call Follow-ups](../telephony/follow-up/index.md#sync) | Bitrix24 Sync ||
|| **task** | [Tasks](../tasks/index.md), including the REST 3.0 methods | Tasks ||
|| **tasks** | [Tasks](../tasks/index.md), the REST 3.0 methods. The `task` scope also works for them | Tasks ||
|| **telephony** | [Telephony](../telephony/index.md) | Telephony ||
|| **timeman** | [Time Tracking](../timeman/index.md) | Time Tracking ||
|| **user** | [Users](../user/index.md): access to all profile fields, inviting new employees, and changing the data of existing ones | Users ||
|| **user_basic** | [Users](../user/index.md), basic level: profile data together with employees' contact details | Users ||
|| **user_brief** | [Users](../user/index.md), minimal level: names, positions, photos, and other data without e-mail addresses, phone numbers, and postal addresses | Users ||
|| **user.userfield** | [User custom fields](../user/userfields/index.md) | Custom fields ||
|| **userfieldconfig** | [Custom field settings](../crm/universal/userfieldconfig/index.md) | Custom field settings ||
|| **userconsent** | [Working with agreements](../user-consent/index.md) | Working with agreements ||
|| **vote** | [Surveys](../vote/index.md) | Working with surveys, voting ||
|#

## Service Scopes

`rest.developer` — a service scope of Alaio Vibecode. It is granted to the system webhooks that Vibecode creates to synchronize apps and AI agents with the Bitrix24 catalog.
