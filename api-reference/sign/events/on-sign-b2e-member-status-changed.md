# Event on Participant Status Change OnSignB2eMemberStatusChanged

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sign.b2e`](../../scopes/permissions.md)
>
> Who can subscribe: a user with access to e-Signature for HR

The event `ONSIGNB2EMEMBERSTATUSCHANGED` is triggered when the status of a signing participant changes.

{% note info "" %}

Events will not be sent to the application until the installation is complete. [Check the application installation](../../../settings/app-installation/installation-finish.md)

{% endnote %}

## What the Handler Receives

Data is transmitted as a POST request {.b24-info}

```json
{
    "event": "ONSIGNB2EMEMBERSTATUSCHANGED",
    "event_handler_id": "1211",
    "data": {
        "memberUid": "2ditmm6vjoolzbygaeua2jltkjb9hgks",
        "documentUid": "R-LK-50JI-3AAK-WS1A",
        "statusCode": "done",
        "statusName": "Signed"
    },
    "ts": "1770374945",
    "auth": {
        "access_token": "s6p6eclrvim6da22ft9ch94ekreb52lv",
        "expires_in": "3600",
        "scope": "sign.b2e",
        "domain": "some-domain.bitrix24.com",
        "server_endpoint": "https://oauth.bitrix.info/rest/",
        "status": "L",
        "client_endpoint": "https://some-domain.bitrix24.com/rest/",
        "member_id": "60133c09d1f5d0fd6d7884a11fad4585",
        "refresh_token": "4s386p3q0tr8dy89xvmt96234v3dljg8",
        "application_token": "81905784dd6e05280c9a2015e0e61e68"
    }
}
```

#|
|| **parameter**
`type` | **Description** ||
|| **event**
[`string`](../../data-types.md) | Symbolic code of the event.

In this case — `ONSIGNB2EMEMBERSTATUSCHANGED` ||
|| **event_handler_id**
[`integer`](../../data-types.md) | Identifier of the event handler ||
|| **data**
[`object`](../../data-types.md) | Object containing information about the participant ||
|| **data.memberUid**
[`string`](../../data-types.md) | Unique identifier of the participant ||
|| **data.documentUid**
[`string`](../../data-types.md) | Unique document identifier ||
|| **data.companyUid**
[`string`](../../data-types.md) | Unique company identifier. Returned in the event if the document is signed with the company for which the integration was created ||
|| **data.statusCode**
[`string`](../../data-types.md) | Status code of the participant ||
|| **data.statusName**
[`string`](../../data-types.md) | Name of the participant's status ||
|| **ts**
[`timestamp`](../../data-types.md) | Date and time of the event sent from the [event queue](../../events/index.md) ||
|| **auth**
[`object`](../../data-types.md) | Object with authorization parameters and Bitrix24 data.

The structure is described [below](#auth) ||
|#

### Parameter auth {#auth}

{% include notitle [Auth parameters in events](../../../_includes/auth-params-in-events.md) %}

## Continue Learning

- [{#T}](../../events/index.md)
- [{#T}](../../events/event-bind.md)
- [{#T}](./on-sign-b2e-document-status-changed.md)
- [{#T}](./on-sign-hcm-link-b2e-document-signed.md)
