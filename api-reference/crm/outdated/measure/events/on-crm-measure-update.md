# Event onCrmMeasureUpdate

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../../scopes/permissions.md)
>
> Who can subscribe: `any user`

{% note warning "DEPRECATED" %}

The development of this event has been halted. Use [CATALOG.MEASURE.ON.UPDATE](../../../../catalog/measure/events/catalog-measure-on-update.md).

{% endnote %}

The event `onCrmMeasureUpdate` is triggered after the unit of measurement is changed on the account.

## Response Handling

HTTP status: **200**

Returns an array:

```php
array('FIELDS' => array('ID' => $id))
```

where `$id` is the identifier of the modified unit of measurement.

## Error Handling

HTTP status: **40x**, **50x**

In case of errors, the exception `\Bitrix\Rest\RestException` is thrown.