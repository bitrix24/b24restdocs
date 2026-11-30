# Cancel Delivery Order CANCEL_DELIVERY_REQUEST_URL

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Bitrix24 sends an HTTP `POST` request to the address from the `CANCEL_DELIVERY_REQUEST_URL` parameter passed when creating a delivery handler using [sale.delivery.handler.add](../handler/sale-delivery-handler-add.md). The external system must cancel the delivery order and return the result in JSON format.

## Request Parameters

#|
|| **Name**
`type` | **Description** ||
|| **DELIVERY_ID**
[`sale_delivery_service.ID`](../../data-types.md#sale_delivery_service) | Identifier of the delivery service.

You can obtain the identifiers of delivery services using the method [sale.delivery.getlist](../delivery/sale-delivery-get-list.md)
 ||
|| **REQUEST_ID**
[`string`](../../../data-types.md) | Identifier of the transport request.

The identifier is assigned by the external system in response to [creating a delivery order](./create-delivery-request.md)
 ||
|#

## Example Request

```json
{
    "DELIVERY_ID": 694,
    "REQUEST_ID": "4757aca4931a4f029f49c0db4374d13d"
}
```

## Response Parameters

The handler must return HTTP status `200` and a JSON object.

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **SUCCESS***
[`string`](../../../data-types.md) | Indicator of the success of the delivery order cancellation. Possible values:

- `Y` — order successfully canceled
- `N` — an error occurred while attempting to cancel the order
 ||
|| **REASON**
[`object`](../../../data-types.md) | Reason for the error. Provided in case of an unsuccessful attempt to cancel the delivery order (detailed description is provided [below](#reason)) ||
|#

### REASON Object {#reason}

#|
|| **Name**
`type` | **Description** ||
|| **TEXT***
[`string`](../../../data-types.md) | Description of the error ||
|#

## Example Response with Successful Delivery Order Cancellation

```json
{
    "SUCCESS": "Y"
}
```

## Example Response with Delivery Order Cancellation Error

```json
{
    "SUCCESS": "N",
    "REASON": {
        "TEXT": "The order has been already delivered"
    }
}
```

## Error Handling

If `SUCCESS` is absent or differs from `Y`, Bitrix24 considers the order cancellation unsuccessful. Provide an explanation in `REASON.TEXT`. If `REASON.TEXT` is absent or empty, Bitrix24 uses the standard error message.

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./calculate.md)
- [{#T}](./create-delivery-request.md)
