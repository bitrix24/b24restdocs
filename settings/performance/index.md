# Performance Recommendations

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

The load that an integration puts on Bitrix24 consists of two values: how many HTTP requests it sends and how many resources each called method consumes. The recommendations below help you keep both values within the limits and avoid losing events under peak load. The threshold values themselves and the error codes are described on the [REST API Limits](./limits.md) page.

In cloud Bitrix24, the limits depend on the plan. In the [self-hosted version](../cloud-and-on-premise/on-premise/index.md), the load is configured on the server side, and the resource intensity limit is turned off by default.

## How to Reduce the Number of Requests {#requests}

The rate limit restricts how often HTTP requests are sent to Bitrix24 and counts requests, not records in the response. Reduce the number of calls to Bitrix24.

**Cache data on your side.** Field lists, dictionaries, and settings change rarely: store them on your side and do not request them again.

**Combine calls into a batch.** The [batch](../how-to-call-rest-api/batch.md) method passes up to 50 method calls in a single HTTP request, so it consumes the rate limit as one request.

**Request only the fields you need.** Pass the list of fields in the `select` parameter for those methods that support it.

**Turn off counting the total.** When retrieving large volumes with methods that use standard REST navigation, pass `start = -1` and move to the next page by filtering on the last received identifier. The procedure is described in the article [How to Retrieve Large Volumes of Data](./huge-data.md). REST 3.0 methods use a different navigation mechanism.

## How to Reduce the Resource Intensity of Calls {#resources}

In addition to the rate of requests, Bitrix24 counts their execution time. In the cloud version, a request that runs longer than 60 seconds is interrupted by a timeout. The accumulated execution time of a method is also limited, separately for each application and webhook.

**Split mass operations.** Several small requests are safer than one heavy call that can be interrupted by a timeout.

**Simplify filters and selections.** The execution time of a method depends on the volume of data and the complexity of the filter.

**Watch the time in the response.** In the [`time`](../../api-reference/data-types.md#time) object, the `duration` field shows the time of the current request, and `operating` shows the accumulated time of calls to this method over the last 10 minutes.

**Keep nested calls in mind.** The `batch` method reduces the number of HTTP requests but does not reduce the resource intensity of the methods inside the batch.

If requests are blocked by the rate limit with the `QUERY_LIMIT_EXCEEDED` error, repeat them with an increasing delay. A method blocked by the resource intensity limit with the `OPERATION_TIME_LIMIT` error becomes available again after 5 minutes. For the breakdown of the `QUERY_LIMIT_EXCEEDED` and `OPERATION_TIME_LIMIT` errors, see the article [REST API Limits](./limits.md#how-to-respond-to-limit-errors).

## How to Handle Events and Outbound Webhooks {#events}

[Events](../../api-reference/events/index.md) are delivered by a separate service — the event queue. It calls the handler that your integration has registered. The rate of these calls is driven by user actions, and you cannot regulate it.

For example, an application has registered a handler for the [OnCRMDealUpdate](../../api-reference/crm/deals/events/on-crm-deal-update.md) event, and users have massively updated 10,000 deals — with a [workflow](../../api-reference/bizproc/index.md) or automation based on the REST API. The event queue will immediately generate 10,000 tasks to call your handler.

This leads to two requirements for the handler.

**Respond quickly.** If the event queue receives no response or the handler responds slowly, subsequent calls are executed with lower priority and longer delays. How the event queue delivers calls is described in the [Features of Operation](../../api-reference/events/index.md#features-of-operation) section of the events overview.

**Withstand peak load.** If the handler did not respond or returned an error status from the web server, Bitrix24 does not resend the event, and the event is lost. If you cannot afford to miss changes, use [offline events](../../api-reference/events/offline-events.md): Bitrix24 accumulates changes in a queue, and the application retrieves them itself.

To meet both requirements, accept events into an [incoming queue](./queue.md). The handler stores the request data in your queue and immediately responds to Bitrix24 that the request has been accepted. Workers — one or several separate processes of your application — process the queue. This way, the handler responds quickly, and you distribute the processing load yourself.

## Continue Learning

- [{#T}](./limits.md)
- [{#T}](./huge-data.md)
- [{#T}](./queue.md)
- [{#T}](../how-to-call-rest-api/batch.md)
- [{#T}](../../api-reference/events/index.md)