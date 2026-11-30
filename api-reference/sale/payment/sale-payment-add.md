# Add Payment sale.payment.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

The method `sale.payment.add` adds a new payment.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Fields for creating a payment [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **orderId***
[`sale_order.id`](../data-types.md#sale_order) | Order identifier ||
|| **paySystemId***
[`sale_paysystem.id`](../data-types.md#sale_paysystem) | Payment system identifier ||
|| **paid**
[`string`](../../data-types.md) | Paid flag:

- `Y` — yes
- `N` — no

Defaults to `N` ||
|| **datePaid**
[`datetime`](../../data-types.md) | Payment date ||
|| **empPaidId**
[`user.id`](../../data-types.md) | Identifier of the user who marked the payment as paid. If `paid` = `Y` is passed, the field is set to the current user's identifier ||
|| **psStatus**
[`string`](../../data-types.md) | Whether the payment succeeded according to the payment system. Options:

- `Y` — yes
- `N` — no ||
|| **psStatusCode**
[`string`](../../data-types.md) | Payment system status code ||
|| **psStatusDescription**
[`string`](../../data-types.md) | Description of the payment system's result ||
|| **psStatusMessage**
[`string`](../../data-types.md) | Message from the payment system ||
|| **psSum**
[`double`](../../data-types.md) | Payment system amount ||
|| **psCurrency**
[`string`](../../data-types.md) | Payment system currency ||
|| **psResponseDate**
[`datetime`](../../data-types.md) | Payment system response date ||
|| **payVoucherNum**
[`string`](../../data-types.md) | Payment document number ||
|| **payVoucherDate**
[`datetime`](../../data-types.md) | Payment document date ||
|| **datePayBefore**
[`datetime`](../../data-types.md) | Date by which the invoice must be paid ||
|| **dateBill**
[`datetime`](../../data-types.md) | Invoice date. Defaults to the current date and time ||
|| **xmlId**
[`string`](../../data-types.md) | External identifier. Generated automatically if not passed ||
|| **sum**
[`double`](../../data-types.md) | Payment amount in the order currency. Defaults to `0` ||
|| **companyId**
[`integer`](../../data-types.md) | Identifier of the company that will receive the payment. If not passed or equal to `0`, it is taken from the order ||
|| **payReturnNum**
[`string`](../../data-types.md) | Return document number ||
|| **priceCod**
[`double`](../../data-types.md) | Cost of payment upon delivery. Used for cash on delivery ||
|| **payReturnDate**
[`date`](../../data-types.md) | Return document date ||
|| **empReturnId**
[`user.id`](../../data-types.md) | Identifier of the user who processed the return ||
|| **payReturnComment**
[`string`](../../data-types.md) | Return comment ||
|| **responsibleId**
[`user.id`](../../data-types.md) | Identifier of the user responsible for the payment ||
|| **empResponsibleId**
[`user.id`](../../data-types.md) | Identifier of the user who assigned the responsible person ||
|| **isReturn**
[`string`](../../data-types.md) | Return type:

- `Y` — to the customer's internal account
- `P` — through the payment system
- `N` — no return

Defaults to `N` ||
|| **comments**
[`string`](../../data-types.md) | Payment comments ||
|| **updated1c**
[`string`](../../data-types.md) | Whether the payment was updated through an ERP system:

- `Y` — yes
- `N` — no ||
|| **id1c**
[`string`](../../data-types.md) | Identifier in the ERP system ||
|| **version1c**
[`string`](../../data-types.md) | Version of the payment document from the ERP system ||
|| **externalPayment**
[`string`](../../data-types.md) | External payment or not. Used for import from an ERP system via XML

- `Y` — yes
- `F` — yes, loaded with the order
- `N` — no ||
|| **psInvoiceId**
[`string`](../../data-types.md) | Payment identifier in the payment system ||
|| **marked**
[`string`](../../data-types.md) | Indicates whether the payment is marked as problematic:

- `Y` — yes
- `N` — no

Defaults to `N` ||
|| **reasonMarked**
[`string`](../../data-types.md) | Reason for marking ||
|| **empMarkedId**
[`user.id`](../../data-types.md) | Identifier of the user who marked the payment ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"orderId":200,"paySystemId":1,"paid":"Y","datePaid":"2024-04-10T10:00:00","empPaidId":1,"psStatus":"Y","psStatusCode":"","psStatusDescription":"","psStatusMessage":"","psSum":100,"psCurrency":"USD","psResponseDate":"2024-04-10T10:00:00","payVoucherNum":"","payVoucherDate":"2024-04-10T10:00:00","datePayBefore":"2024-04-10T10:00:00","dateBill":"2024-04-10T10:00:00","xmlId":"","sum":100,"companyId":1,"payReturnNum":"","priceCod":100,"payReturnDate":"2024-04-10","empReturnId":1,"payReturnComment":"","responsibleId":1,"empResponsibleId":1,"isReturn":"N","comments":"","updated1c":"N","id1c":"","version1c":"","externalPayment":"N","psInvoiceId":"1","marked":"N","reasonMarked":"","empMarkedId":1}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.payment.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"orderId":200,"paySystemId":1,"paid":"Y","datePaid":"2024-04-10T10:00:00","empPaidId":1,"psStatus":"Y","psStatusCode":"","psStatusDescription":"","psStatusMessage":"","psSum":100,"psCurrency":"USD","psResponseDate":"2024-04-10T10:00:00","payVoucherNum":"","payVoucherDate":"2024-04-10T10:00:00","datePayBefore":"2024-04-10T10:00:00","dateBill":"2024-04-10T10:00:00","xmlId":"","sum":100,"companyId":1,"payReturnNum":"","priceCod":100,"payReturnDate":"2024-04-10","empReturnId":1,"payReturnComment":"","responsibleId":1,"empResponsibleId":1,"isReturn":"N","comments":"","updated1c":"N","id1c":"","version1c":"","externalPayment":"N","psInvoiceId":"1","marked":"N","reasonMarked":"","empMarkedId":1},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.payment.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PaymentAddResult = {
      payment: {
        accountNumber: string
        comments: string
        companyId: number | null
        currency: string
        dateBill: ISODate | null
        dateMarked: ISODate | null
        datePaid: ISODate | null
        datePayBefore: ISODate | null
        dateResponsibleId: ISODate | null
        empMarkedId: number | null
        empPaidId: number | null
        empResponsibleId: number | null
        empReturnId: number | null
        externalPayment: string
        id: number
        id1c: string
        isReturn: string
        marked: string
        orderId: number
        paid: string
        payReturnComment: string
        payReturnDate: ISODate | null
        payReturnNum: string
        paySystemId: number
        paySystemIsCash: string
        paySystemName: string
        paySystemXmlId: string
        payVoucherDate: ISODate | null
        payVoucherNum: string
        priceCod: number
        psCurrency: string
        psInvoiceId: string
        psResponseDate: ISODate | null
        psStatus: string
        psStatusCode: string
        psStatusDescription: string
        psStatusMessage: string
        psSum: number | null
        reasonMarked: string
        responsibleId: number | null
        sum: number
        updated1c: string
        version1c: string
        xmlId: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<PaymentAddResult>({
        method: 'sale.payment.add',
        params: {
          fields: {
            orderId: 200,
            paySystemId: 1,
            paid: 'Y',
            datePaid: '2024-04-10T10:00:00',
            empPaidId: 1,
            psStatus: 'Y',
            psStatusCode: '',
            psStatusDescription: '',
            psStatusMessage: '',
            psSum: 100,
            psCurrency: 'USD',
            psResponseDate: '2024-04-10T10:00:00',
            payVoucherNum: '',
            payVoucherDate: '2024-04-10T10:00:00',
            datePayBefore: '2024-04-10T10:00:00',
            dateBill: '2024-04-10T10:00:00',
            xmlId: '',
            sum: 100,
            companyId: 1,
            payReturnNum: '',
            priceCod: 100,
            payReturnDate: '2024-04-10',
            empReturnId: 1,
            payReturnComment: '',
            responsibleId: 1,
            empResponsibleId: 1,
            isReturn: 'N',
            comments: '',
            updated1c: 'N',
            id1c: '',
            version1c: '',
            externalPayment: 'N',
            psInvoiceId: '1',
            marked: 'N',
            reasonMarked: '',
            empMarkedId: 1,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Added payment id:', result.payment.id, 'order:', result.payment.orderId)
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
                orderId: 200,
                paySystemId: 1,
                paid: 'Y',
                datePaid: '2024-04-10T10:00:00',
                empPaidId: 1,
                psStatus: 'Y',
                psStatusCode: '',
                psStatusDescription: '',
                psStatusMessage: '',
                psSum: 100,
                psCurrency: 'USD',
                psResponseDate: '2024-04-10T10:00:00',
                payVoucherNum: '',
                payVoucherDate: '2024-04-10T10:00:00',
                datePayBefore: '2024-04-10T10:00:00',
                dateBill: '2024-04-10T10:00:00',
                xmlId: '',
                sum: 100,
                companyId: 1,
                payReturnNum: '',
                priceCod: 100,
                payReturnDate: '2024-04-10',
                empReturnId: 1,
                payReturnComment: '',
                responsibleId: 1,
                empResponsibleId: 1,
                isReturn: 'N',
                comments: '',
                updated1c: 'N',
                id1c: '',
                version1c: '',
                externalPayment: 'N',
                psInvoiceId: '1',
                marked: 'N',
                reasonMarked: '',
                empMarkedId: 1,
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
          console.info('Added payment id:', result.payment.id, 'order:', result.payment.orderId)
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
        "orderId": 200,
        "paySystemId": 1,
        "paid": "Y",
        "datePaid": "2024-04-10T10:00:00",
        "empPaidId": 1,
        "psStatus": "Y",
        "psStatusCode": "",
        "psStatusDescription": "",
        "psStatusMessage": "",
        "psSum": 100,
        "psCurrency": "USD",
        "psResponseDate": "2024-04-10T10:00:00",
        "payVoucherNum": "",
        "payVoucherDate": "2024-04-10T10:00:00",
        "datePayBefore": "2024-04-10T10:00:00",
        "dateBill": "2024-04-10T10:00:00",
        "xmlId": "",
        "sum": 100,
        "companyId": 1,
        "payReturnNum": "",
        "priceCod": 100,
        "payReturnDate": "2024-04-10",
        "empReturnId": 1,
        "payReturnComment": "",
        "responsibleId": 1,
        "empResponsibleId": 1,
        "isReturn": "N",
        "comments": "",
        "updated1c": "N",
        "id1c": "",
        "version1c": "",
        "externalPayment": "N",
        "psInvoiceId": "1",
        "marked": "N",
        "reasonMarked": "",
        "empMarkedId": 1,
    }

    try:
        bitrix_response = client.sale.payment.add(
            fields=fields,
        ).response
        result = bitrix_response.result
        print(result)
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
                        'orderId'             => 200,
                        'paySystemId'         => 1,
                        'paid'               => 'Y',
                        'datePaid'           => '2024-04-10T10:00:00',
                        'empPaidId'          => 1,
                        'psStatus'           => 'Y',
                        'psStatusCode'       => '',
                        'psStatusDescription' => '',
                        'psStatusMessage'    => '',
                        'psSum'              => 100,
                        'psCurrency'         => 'USD',
                        'psResponseDate'     => '2024-04-10T10:00:00',
                        'payVoucherNum'      => '',
                        'payVoucherDate'     => '2024-04-10T10:00:00',
                        'datePayBefore'      => '2024-04-10T10:00:00',
                        'dateBill'           => '2024-04-10T10:00:00',
                        'xmlId'              => '',
                        'sum'                => 100,
                        'companyId'          => 1,
                        'payReturnNum'       => '',
                        'priceCod'           => 100,
                        'payReturnDate'      => '2024-04-10',
                        'empReturnId'        => 1,
                        'payReturnComment'   => '',
                        'responsibleId'      => 1,
                        'empResponsibleId'   => 1,
                        'isReturn'           => 'N',
                        'comments'           => '',
                        'updated1c'          => 'N',
                        'id1c'               => '',
                        'version1c'          => '',
                        'externalPayment'    => 'N',
                        'psInvoiceId'        => '1',
                        'marked'             => 'N',
                        'reasonMarked'       => '',
                        'empMarkedId'        => 1,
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
                orderId: 200,
                paySystemId: 1,
                paid: 'Y',
                datePaid: '2024-04-10T10:00:00',
                empPaidId: 1,
                psStatus: 'Y',
                psStatusCode: '',
                psStatusDescription: '',
                psStatusMessage: '',
                psSum: 100,
                psCurrency: 'USD',
                psResponseDate: '2024-04-10T10:00:00',
                payVoucherNum: '',
                payVoucherDate: '2024-04-10T10:00:00',
                datePayBefore: '2024-04-10T10:00:00',
                dateBill: '2024-04-10T10:00:00',
                xmlId: '',
                sum: 100,
                companyId: 1,
                payReturnNum: '',
                priceCod: 100,
                payReturnDate: '2024-04-10',
                empReturnId: 1,
                payReturnComment: '',
                responsibleId: 1,
                empResponsibleId: 1,
                isReturn: 'N',
                comments: '',
                updated1c: 'N',
                id1c: '',
                version1c: '',
                externalPayment: 'N',
                psInvoiceId: '1',
                marked: 'N',
                reasonMarked: '',
                empMarkedId: 1,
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
                'orderId' => 200,
                'paySystemId' => 1,
                'paid' => 'Y',
                'datePaid' => '2024-04-10T10:00:00',
                'empPaidId' => 1,
                'psStatus' => 'Y',
                'psStatusCode' => '',
                'psStatusDescription' => '',
                'psStatusMessage' => '',
                'psSum' => 100,
                'psCurrency' => 'USD',
                'psResponseDate' => '2024-04-10T10:00:00',
                'payVoucherNum' => '',
                'payVoucherDate' => '2024-04-10T10:00:00',
                'datePayBefore' => '2024-04-10T10:00:00',
                'dateBill' => '2024-04-10T10:00:00',
                'xmlId' => '',
                'sum' => 100,
                'companyId' => 1,
                'payReturnNum' => '',
                'priceCod' => 100,
                'payReturnDate' => '2024-04-10',
                'empReturnId' => 1,
                'payReturnComment' => '',
                'responsibleId' => 1,
                'empResponsibleId' => 1,
                'isReturn' => 'N',
                'comments' => '',
                'updated1c' => 'N',
                'id1c' => '',
                'version1c' => '',
                'externalPayment' => 'N',
                'psInvoiceId' => '1',
                'marked' => 'N',
                'reasonMarked' => '',
                'empMarkedId' => 1,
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
            "orderId":             200,
            "paySystemId":         1,
            "paid":                "Y",
            "datePaid":            "2024-04-10T10:00:00",
            "empPaidId":           1,
            "psStatus":            "Y",
            "psStatusCode":        "",
            "psStatusDescription": "",
            "psStatusMessage":     "",
            "psSum":               100,
            "psCurrency":          "EUR",
            "psResponseDate":      "2024-04-10T10:00:00",
            "payVoucherNum":       "",
            "payVoucherDate":      "2024-04-10T10:00:00",
            "datePayBefore":       "2024-04-10T10:00:00",
            "dateBill":            "2024-04-10T10:00:00",
            "xmlId":               "",
            "sum":                 100,
            "companyId":           1,
            "payReturnNum":        "",
            "priceCod":            100,
            "payReturnDate":       "2024-04-10",
            "empReturnId":         1,
            "payReturnComment":    "",
            "responsibleId":       1,
            "empResponsibleId":    1,
            "isReturn":            "N",
            "comments":            "",
            "updated1c":           "N",
            "id1c":                "",
            "version1c":           "",
            "externalPayment":     "N",
            "psInvoiceId":         "1",
            "marked":              "N",
            "reasonMarked":        "",
            "empMarkedId":         1,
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
        AccountNumber string `json:"accountNumber"`
        Comments      string `json:"comments"`
        CompanyID     b24.ID `json:"companyId"`
        Currency      string `json:"currency"`
        DateBill      string `json:"dateBill"`
        DateMarked    string `json:"dateMarked"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
        return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.AccountNumber, item.Comments)
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "payment": {
            "accountNumber": "356\/1",
            "comments": "",
            "companyId": 1,
            "currency": "USD",
            "dateBill": "2024-04-10T10:00:00+02:00",
            "dateMarked": "2024-04-16T16:32:49+02:00",
            "datePaid": "2024-04-10T10:00:00+02:00",
            "datePayBefore": "2024-04-10T10:00:00+02:00",
            "dateResponsibleId": "2024-04-16T16:32:49+02:00",
            "empMarkedId": 1,
            "empPaidId": 1,
            "empResponsibleId": 1,
            "empReturnId": 1,
            "externalPayment": "N",
            "id": 144,
            "id1c": "",
            "isReturn": "N",
            "marked": "N",
            "orderId": 200,
            "paid": "Y",
            "payReturnComment": "",
            "payReturnDate": "2024-04-10T02:00:00+02:00",
            "payReturnNum": "",
            "paySystemId": 1,
            "paySystemIsCash": "N",
            "paySystemName": "Bank Transfer (Company)",
            "paySystemXmlId": "",
            "payVoucherDate": "2024-04-10T10:00:00+02:00",
            "payVoucherNum": "",
            "priceCod": 100,
            "psCurrency": "USD",
            "psInvoiceId": "1",
            "psResponseDate": "2024-04-10T10:00:00+02:00",
            "psStatus": "Y",
            "psStatusCode": "",
            "psStatusDescription": "",
            "psStatusMessage": "",
            "psSum": 100,
            "reasonMarked": "",
            "responsibleId": 1,
            "sum": 100,
            "updated1c": "N",
            "version1c": "",
            "xmlId": ""
        }
    },
    "time": {
        "start": 1713277968.822151,
        "finish": 1713277972.577136,
        "duration": 3.7549850940704346,
        "processing": 3.3574018478393555,
        "date_start": "2024-04-16T17:32:48+02:00",
        "date_finish": "2024-04-16T17:32:52+02:00"
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response ||
|| **payment**
[`sale_order_payment`](../data-types.md#sale_order_payment) | Added payment in `result.payment`. The full field description is in the type reference; additional response fields are listed [below](#payment-response) ||
|| **time**
[`time`](../../data-types.md) | Information about the request execution time ||
|#

#### Additional Fields in payment {#payment-response}

The other fields match the [fields parameter](#fields). The fields below are read-only.

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Identifier of the created payment ||
|| **accountNumber**
[`string`](../../data-types.md) | System number of the payment ||
|| **currency**
[`string`](../../data-types.md) | Order currency ||
|| **paySystemName**
[`string`](../../data-types.md) | Name of the payment system ||
|| **paySystemXmlId**
[`string`](../../data-types.md) | External identifier of the payment system ||
|| **paySystemIsCash**
[`string`](../../data-types.md) | Payment type of the payment system, the `IS_CASH` field in [sale_paysystem](../data-types.md#sale_paysystem) ||
|| **dateMarked**
[`datetime`](../../data-types.md) | Date when the problem mark was changed ||
|| **dateResponsibleId**
[`datetime`](../../data-types.md) | Date when the responsible person was changed ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "200040300020",
    "error_description":"Access Denied"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** ||
|| `200040300020` | `Access Denied`

Insufficient rights to add payment ||
|| `100` | `Could not find value for parameter {fields}`

Parameter `fields` is not specified ||
|| `0` | `Required fields: orderId, paySystemId`

Required fields are not provided in `fields`. The message lists the missing fields ||
|| `0` | `Cannot load order`

Order with the specified `orderId` not found ||
|| `SALE_PAYMENT_WRONG_PAYMENT_SERVICE` | `Incorrect payment system specified`

A positive identifier of a nonexistent payment system is passed in `paySystemId` ||
|| `0` | Other errors (e.g., fatal errors) ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-payment-update.md)
- [{#T}](./sale-payment-get.md)
- [{#T}](./sale-payment-list.md)
- [{#T}](./sale-payment-delete.md)
- [{#T}](./sale-payment-get-fields.md)
