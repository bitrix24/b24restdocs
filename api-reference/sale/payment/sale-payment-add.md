# Add Payment sale.payment.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: user with permission to modify Online Store data

The method `sale.payment.add` adds a payment to an order.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Field values for creating a payment [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **orderId***
[`sale_order.id`](../data-types.md#sale_order) | Order identifier. You can get order identifiers using the method [sale.order.list](../order/sale-order-list.md) ||
|| **paySystemId***
[`sale_paysystem.id`](../data-types.md#sale_paysystem) | Payment system identifier. You can get payment system identifiers using the method [sale.paysystem.list](../../pay-system/sale-pay-system-list.md).

Pass the identifier of an existing payment system. The method accepts `0` without an error but does not create the payment, see [Response Handling](#response-zero-paysystem) ||
|| **sum**
[`double`](../../data-types.md) | Payment amount in the order currency.

Defaults to `0` ||
|| **paid**
[`string`](../../data-types.md) | Paid flag. Possible values:

- `Y` — paid
- `N` — not paid

With `Y`, Bitrix24 writes the current user's identifier to `empPaidId` and the current date and time to `datePaid` if `datePaid` is not passed.

Defaults to `N` ||
|| **datePaid**
[`datetime`](../../data-types.md) | Payment date in ISO 8601 format, for example `2026-12-10T13:30:00+01:00` ||
|| **empPaidId**
[`user`](../../data-types.md#standart-objects) | Identifier of the user who marked the payment as paid. With `paid` = `Y`, the value is replaced with the current user's identifier ||
|| **datePayBefore**
[`datetime`](../../data-types.md) | Date by which the invoice must be paid, in ISO 8601 format. Only the date is saved, the time is reset: `2026-12-20T16:00:00+01:00` is saved as `2026-12-20T00:00:00+01:00` ||
|| **dateBill**
[`datetime`](../../data-types.md) | Invoice date in ISO 8601 format.

Defaults to the current date and time ||
|| **companyId**
[`integer`](../../data-types.md) | Identifier of the Online Store company that receives the payment. There is no separate REST method for listing such companies: the order's company is returned in the `companyId` field of the [sale.order.get](../order/sale-order-get.md) response.

Defaults to the order's company; if the order has no company, `null` ||
|| **responsibleId**
[`user`](../../data-types.md#standart-objects) | Identifier of the user responsible for the payment. You can get user identifiers using the method [user.get](../../user/user-get.md).

Defaults to the person responsible for the order ||
|| **empResponsibleId**
[`user`](../../data-types.md#standart-objects) | Identifier of the user who assigned the responsible person.

Defaults to the current user ||
|| **comments**
[`string`](../../data-types.md) | Payment comment ||
|| **xmlId**
[`string`](../../data-types.md) | External payment identifier for synchronization with an external system.

By default, Bitrix24 generates a value like `bx_6b1af74034b0c` ||
|| **psStatus**
[`string`](../../data-types.md) | Whether the payment succeeded according to the payment system. Possible values:

- `Y` — the payment succeeded
- `N` — the payment failed

Defaults to an empty string ||
|| **psStatusCode**
[`string`](../../data-types.md) | Payment system status code ||
|| **psStatusDescription**
[`string`](../../data-types.md) | Description of the payment system's result ||
|| **psStatusMessage**
[`string`](../../data-types.md) | Message from the payment system ||
|| **psSum**
[`double`](../../data-types.md) | Amount returned by the payment system. Defaults to `null` ||
|| **psCurrency**
[`string`](../../data-types.md) | Currency returned by the payment system, for example `EUR` ||
|| **psResponseDate**
[`datetime`](../../data-types.md) | Payment system response date in ISO 8601 format ||
|| **psInvoiceId**
[`string`](../../data-types.md) | Payment identifier in the payment system ||
|| **payVoucherNum**
[`string`](../../data-types.md) | Payment document number ||
|| **payVoucherDate**
[`datetime`](../../data-types.md) | Payment document date in ISO 8601 format ||
|| **priceCod**
[`double`](../../data-types.md) | Cost of payment upon delivery. Used for cash on delivery. Defaults to `0` ||
|| **isReturn**
[`string`](../../data-types.md) | Return type. Possible values:

- `Y` — to the customer's internal account
- `P` — through the payment system
- `N` — no return

Defaults to `N` ||
|| **payReturnNum**
[`string`](../../data-types.md) | Return document number ||
|| **payReturnDate**
[`date`](../../data-types.md) | Return document date, for example `2026-12-15` ||
|| **payReturnComment**
[`string`](../../data-types.md) | Return comment ||
|| **empReturnId**
[`user`](../../data-types.md#standart-objects) | Identifier of the user who processed the return ||
|| **marked**
[`string`](../../data-types.md) | Problem payment flag. Possible values:

- `Y` — the payment is marked as problematic
- `N` — the payment is not marked

Defaults to `N` ||
|| **reasonMarked**
[`string`](../../data-types.md) | Reason why the payment is marked as problematic ||
|| **empMarkedId**
[`user`](../../data-types.md#standart-objects) | Identifier of the user who marked the payment as problematic ||
|| **updated1c**
[`string`](../../data-types.md) | Whether the payment was updated through an ERP system. Possible values:

- `Y` — updated
- `N` — not updated

Defaults to `N` ||
|| **id1c**
[`string`](../../data-types.md) | Payment identifier in the ERP system ||
|| **version1c**
[`string`](../../data-types.md) | Version of the payment document from the ERP system ||
|| **externalPayment**
[`string`](../../data-types.md) | External payment flag. Used when importing from an ERP system via XML. Possible values:

- `Y` — external payment
- `F` — external payment, loaded with the order
- `N` — not an external payment

Defaults to `N` ||
|#

If an optional field is not passed and has no default value, the payment is saved with an empty value: the string fields `psStatusCode`, `psStatusDescription`, `psStatusMessage`, `psCurrency`, `psInvoiceId`, `payVoucherNum`, `payReturnNum`, `payReturnComment`, `reasonMarked`, `id1c`, `version1c` are an empty string, while the dates `psResponseDate`, `payVoucherDate`, `payReturnDate`, `datePaid` and the users `empPaidId`, `empReturnId`, `empMarkedId` are `null`. This is how [sale.payment.get](./sale-payment-get.md) returns them.

{% note info "" %}

If the new payment has no links of its own, the method links it to all existing non-system shipments of the order. You can check the links using the method [sale.paymentitemshipment.list](../payment-item-shipment/sale-payment-item-shipment-list.md). Link a shipment added after the payment using the method [sale.paymentitemshipment.add](../payment-item-shipment/sale-payment-item-shipment-add.md).

{% endnote %}

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"orderId":1161,"paySystemId":11,"sum":1500,"datePayBefore":"2026-12-20T00:00:00+01:00","comments":"Invoice prepayment"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.payment.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"orderId":1161,"paySystemId":11,"sum":1500,"datePayBefore":"2026-12-20T00:00:00+01:00","comments":"Invoice prepayment"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.payment.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page).
    // The response contains only the fields that got a value on creation.
    type PaymentAddResult = {
      payment: {
        id: number
        orderId: number
        accountNumber: string
        paySystemId: number
        paySystemName: string
        paySystemXmlId: string
        paySystemIsCash: string
        sum: number
        currency: string
        paid: string
        isReturn: string
        dateBill: ISODate
        datePayBefore?: ISODate
        datePaid?: ISODate
        empPaidId?: number
        responsibleId: number
        empResponsibleId: number
        dateResponsibleId: ISODate
        comments?: string
        xmlId: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<PaymentAddResult>({
        method: 'sale.payment.add',
        params: {
          fields: {
            orderId: 1161,
            paySystemId: 11,
            sum: 1500,
            datePayBefore: '2026-12-20T00:00:00+01:00',
            comments: 'Invoice prepayment',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Added payment id:', result.payment.id, 'number:', result.payment.accountNumber)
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
      async function addPayment() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.payment.add',
            params: {
              fields: {
                orderId: 1161,
                paySystemId: 11,
                sum: 1500,
                datePayBefore: '2026-12-20T00:00:00+01:00',
                comments: 'Invoice prepayment',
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
          console.info('Added payment id:', result.payment.id, 'number:', result.payment.accountNumber)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addPayment)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "orderId": 1161,
        "paySystemId": 11,
        "sum": 1500,
        "datePayBefore": "2026-12-20T00:00:00+01:00",
        "comments": "Invoice prepayment",
    }

    try:
        bitrix_response = client.sale.payment.add(
            fields=fields,
        ).response
        result = bitrix_response.result
        print(result["payment"]["id"])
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
                'sale.payment.add',
                [
                    'fields' => [
                        'orderId'       => 1161,
                        'paySystemId'   => 11,
                        'sum'           => 1500,
                        'datePayBefore' => '2026-12-20T00:00:00+01:00',
                        'comments'      => 'Invoice prepayment',
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding payment: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.payment.add',
        {
            fields: {
                orderId: 1161,
                paySystemId: 11,
                sum: 1500,
                datePayBefore: '2026-12-20T00:00:00+01:00',
                comments: 'Invoice prepayment',
            }
        },
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.payment.add',
        [
            'fields' => [
                'orderId' => 1161,
                'paySystemId' => 11,
                'sum' => 1500,
                'datePayBefore' => '2026-12-20T00:00:00+01:00',
                'comments' => 'Invoice prepayment',
            ]
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "sale.payment.add", b24.Params{
        "fields": b24.Params{
            "orderId":       1161,
            "paySystemId":   11,
            "sum":           1500,
            "datePayBefore": "2026-12-20T00:00:00+01:00",
            "comments":      "Invoice prepayment",
        },
    })
    if err != nil {
        return fmt.Errorf("sale.payment.add: %w", err)
    }

    // The method wraps the response in an object with the "payment" key.
    raw, ok := b24.Unwrap(res.Result, "payment")
    if !ok {
        return fmt.Errorf("no payment key in the response")
    }

    var item struct {
        ID            b24.ID  `json:"id"`
        OrderID       b24.ID  `json:"orderId"`
        AccountNumber string  `json:"accountNumber"`
        PaySystemID   b24.ID  `json:"paySystemId"`
        Sum           float64 `json:"sum"`
        Currency      string  `json:"currency"`
        Paid          string  `json:"paid"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
        return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.AccountNumber, item.Sum, item.Currency)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "orderId": 1161,
            "paySystemId": 11,
            "sum": 1500,
            "datePayBefore": "2026-12-20T00:00:00+01:00",
            "comments": "Invoice prepayment"
        }
    });
    let result: Value = client.call_json("sale.payment.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "payment": {
            "accountNumber": "1161\/1",
            "comments": "Invoice prepayment",
            "currency": "EUR",
            "dateBill": "2026-12-10T20:02:24+01:00",
            "datePayBefore": "2026-12-20T00:00:00+01:00",
            "dateResponsibleId": "2026-12-10T20:02:24+01:00",
            "empResponsibleId": 1269,
            "id": 655,
            "isReturn": "N",
            "orderId": 1161,
            "paid": "N",
            "paySystemId": 11,
            "paySystemIsCash": "Y",
            "paySystemName": "Cash",
            "paySystemXmlId": "bx_61372545d32ae",
            "responsibleId": 29,
            "sum": 1500,
            "xmlId": "bx_6b1af74034b0c"
        }
    },
    "time": {
        "start": 1796929344,
        "finish": 1796929344.412372,
        "duration": 0.4123721122741699,
        "processing": 0,
        "date_start": "2026-12-10T20:02:24+01:00",
        "date_finish": "2026-12-10T20:02:24+01:00",
        "operating_reset_at": 1796929920,
        "operating": 0.21367788314819336
    }
}
```

### Response When paySystemId = 0 {#response-zero-paysystem}

If `0` is passed in `paySystemId`, the method returns HTTP status 200 and a `payment` object but does not save the payment. The object has no `id` or `accountNumber`, `paySystemId` is `0`, and `paySystemIsCash` and `paySystemXmlId` are empty strings. Check that `id` is present in the response to make sure the payment is created.

```json
{
    "result": {
        "payment": {
            "currency": "EUR",
            "dateBill": "2026-12-10T20:29:42+01:00",
            "dateResponsibleId": "2026-12-10T20:29:42+01:00",
            "empResponsibleId": 1269,
            "isReturn": "N",
            "orderId": 1167,
            "paid": "N",
            "paySystemId": 0,
            "paySystemIsCash": "",
            "paySystemXmlId": "",
            "responsibleId": 29,
            "sum": 0,
            "xmlId": "bx_6b1afda68a613"
        }
    },
    "time": {
        "start": 1796930982,
        "finish": 1796930982.719134,
        "duration": 0.7191340923309326,
        "processing": 0,
        "date_start": "2026-12-10T20:29:42+01:00",
        "date_finish": "2026-12-10T20:29:42+01:00",
        "operating_reset_at": 1796931540,
        "operating": 0.34458184242248535
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response. Contains the `payment` key — the created payment [(detailed description)](#payment) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Payment Object {#payment}

The object contains only fields that received a value on creation. Fields without a value, such as `companyId`, `psStatus`, or `marked`, are not included in the response. The method [sale.payment.get](./sale-payment-get.md) returns the full set of fields; all fields are described in the [sale_order_payment](../data-types.md#sale_order_payment) type.

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`sale_order_payment.id`](../data-types.md#sale_order_payment) | Identifier of the created payment ||
|| **orderId**
[`sale_order.id`](../data-types.md#sale_order) | Order identifier ||
|| **accountNumber**
[`string`](../../data-types.md) | Payment number in the format `<order number>/<sequence number>`, for example `1161/1` ||
|| **paySystemId**
[`sale_paysystem.id`](../data-types.md#sale_paysystem) | Payment system identifier ||
|| **paySystemName**
[`string`](../../data-types.md) | Name of the payment system ||
|| **paySystemXmlId**
[`string`](../../data-types.md) | External identifier of the payment system. Always returned; if there is no value, an empty string ||
|| **paySystemIsCash**
[`string`](../../data-types.md) | Payment type of the payment system, the `IS_CASH` field in [sale_paysystem](../data-types.md#sale_paysystem). For example, `Y` — cash payment ||
|| **sum**
[`double`](../../data-types.md) | Payment amount ||
|| **currency**
[`string`](../../data-types.md) | Payment currency, the same as the order currency ||
|| **paid**
[`string`](../../data-types.md) | Paid flag: `Y` or `N` ||
|| **datePaid**
[`datetime`](../../data-types.md) | Payment date. Present in the response if `paid` = `Y` or the date is passed ||
|| **empPaidId**
[`user`](../../data-types.md#standart-objects) | Identifier of the user who marked the payment as paid. Present in the response if `paid` = `Y` ||
|| **dateBill**
[`datetime`](../../data-types.md) | Invoice date ||
|| **datePayBefore**
[`datetime`](../../data-types.md) | Date by which the invoice must be paid. Present in the response if passed ||
|| **isReturn**
[`string`](../../data-types.md) | Return type, `N` for a new payment ||
|| **responsibleId**
[`user`](../../data-types.md#standart-objects) | Identifier of the person responsible for the payment ||
|| **empResponsibleId**
[`user`](../../data-types.md#standart-objects) | Identifier of the user who assigned the responsible person ||
|| **dateResponsibleId**
[`datetime`](../../data-types.md) | Date when the responsible person was assigned ||
|| **comments**
[`string`](../../data-types.md) | Payment comment. Present in the response if passed ||
|| **xmlId**
[`string`](../../data-types.md) | External payment identifier ||
|#

Other fields from the [fields parameter](#fields), such as `psStatus`, `payVoucherNum`, or `marked`, are present in the response if they were passed.

## Error Handling

HTTP status: **400**

```json
{
    "error": "0",
    "error_description": "Required fields: orderId, paySystemId"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Could not find value for parameter {fields} | The `fields` parameter is not passed ||
|| `400` | `100` | Invalid value {abc} to match with parameter {fields}. Should be value of type array. | A non-object value is passed in `fields`. The message shows the passed value ||
|| `400` | `0` | Required fields: orderId, paySystemId | Required fields are not passed. The message lists the missing fields, for example `Required fields: paySystemId` ||
|| `400` | `0` | Cannot load order | The order with the specified `orderId` is not found ||
|| `400` | `0` | SITE_ID is not specified | A non-numeric value is passed in `orderId` ||
|| `400` | `SALE_PAYMENT_WRONG_PAYMENT_SERVICE` | Incorrect payment system specified | The payment system with the specified `paySystemId` is not found ||
|| `400` | `200040300020` | Access Denied | No permission to modify Online Store data ||
|#

Three errors have the code `0`. Distinguish them by the text in `error_description`.

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-payment-update.md)
- [{#T}](./sale-payment-get.md)
- [{#T}](./sale-payment-list.md)
- [{#T}](./sale-payment-delete.md)
- [{#T}](./sale-payment-get-fields.md)
- [{#T}](../payment-item-shipment/sale-payment-item-shipment-add.md)
