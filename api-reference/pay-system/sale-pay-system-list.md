# Get a List of Payment Systems sale.paysystem.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`pay_system`](../scopes/permissions.md)
>
> Who can execute the method: CRM administrator (permission "Allow to modify settings")

The method `sale.paysystem.list` returns a list of payment systems: both system ones and those created through REST handlers.

## Method Parameters

#|
|| **Name**
`type` | **Description** ||
|| **SELECT**
[`array`](../data-types.md) | List of [`sale_paysystem`](../sale/data-types.md#sale_paysystem) object fields to retrieve. Allowed fields: `ID`, `PERSON_TYPE_ID`, `NAME`, `PSA_NAME`, `SORT`, `DESCRIPTION`, `ACTION_FILE`, `RESULT_FILE`, `NEW_WINDOW`, `TARIF`, `PS_MODE`, `HAVE_PAYMENT`, `HAVE_ACTION`, `HAVE_RESULT`, `HAVE_PREPAY`, `HAVE_PRICE`, `HAVE_RESULT_RECEIVE`, `ENCODING`, `ACTIVE`, `ALLOW_EDIT_PAYMENT`, `IS_CASH`, `AUTO_CHANGE_1C`, `CAN_PRINT_CHECK`, `ENTITY_REGISTRY_TYPE`, `XML_ID`. The `TARIF` field can also be specified as `TARIFF`; in the response, it comes in the `TARIFF` key.

Any other field causes the `ERROR_CHECK_FAILURE` error. For example, the logo cannot be retrieved: the method renames the `LOGOTYPE` field to the internal `LOGOTIP` and returns the `LOGOTIP not allowed for select` error.

If the parameter is not passed or an empty array is passed, the method returns all allowed fields ||
|| **FILTER**
[`object`](../data-types.md) | Filter in the format `{"field": "value"}`, for example `{"ACTION_FILE": "resthandlerform", "ACTIVE": "Y"}`. You can filter by the fields allowed in `SELECT`.

Each condition works as an exact match. To select several values, pass an array: `{"ID": [45, 47]}`. Conditions on different fields are combined with AND.

The method accepts operation prefixes in the key, such as `>`, `!`, `%`, `@`, but does not apply them: `{">ID": 40}` works as `{"ID": 40}`.

Any other field causes the `ERROR_CHECK_FAILURE` error. No filter is set by default ||
|| **ORDER**
[`object`](../data-types.md) | Sorting in the format `{"field": "direction"}`, for example `{"SORT": "ASC", "ID": "DESC"}`. You can sort by the fields allowed in `SELECT`.

Possible directions:
- `ASC` — ascending
- `DESC` — descending

Any other field causes the `ERROR_CHECK_FAILURE` error, and any other direction causes the `ERROR_ARGUMENT` error. No sort order is set by default ||
|#

The method returns all matching records in a single response without pagination: the `start` parameter is ignored, and the response contains no `next` or `total` keys.

Parameter keys and field names can be passed in any case: the method converts them to uppercase.

## Code Examples

{% include [Note on Examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"SELECT":["ID","PERSON_TYPE_ID","NAME","PSA_NAME","SORT","DESCRIPTION","ACTION_FILE","RESULT_FILE","NEW_WINDOW","TARIF","PS_MODE","HAVE_PAYMENT","HAVE_ACTION","HAVE_RESULT","HAVE_PREPAY","HAVE_PRICE","HAVE_RESULT_RECEIVE","ENCODING","ACTIVE","ALLOW_EDIT_PAYMENT","IS_CASH","AUTO_CHANGE_1C","CAN_PRINT_CHECK","ENTITY_REGISTRY_TYPE","XML_ID"],"FILTER":{"ID":[45,47]},"ORDER":{"SORT":"ASC","ID":"DESC"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.paysystem.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"SELECT":["ID","PERSON_TYPE_ID","NAME","PSA_NAME","SORT","DESCRIPTION","ACTION_FILE","RESULT_FILE","NEW_WINDOW","TARIF","PS_MODE","HAVE_PAYMENT","HAVE_ACTION","HAVE_RESULT","HAVE_PREPAY","HAVE_PRICE","HAVE_RESULT_RECEIVE","ENCODING","ACTIVE","ALLOW_EDIT_PAYMENT","IS_CASH","AUTO_CHANGE_1C","CAN_PRINT_CHECK","ENTITY_REGISTRY_TYPE","XML_ID"],"FILTER":{"ID":[45,47]},"ORDER":{"SORT":"ASC","ID":"DESC"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.paysystem.list
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each PaySystemItem returned in result[]
    type PaySystemItem = {
      ID: number
      PERSON_TYPE_ID: number
      NAME: string
      PSA_NAME: string
      SORT: number
      DESCRIPTION: string
      ACTION_FILE: string
      RESULT_FILE: string | null
      NEW_WINDOW: string
      TARIFF: string | null
      PS_MODE: string | null
      HAVE_PAYMENT: string
      HAVE_ACTION: string
      HAVE_RESULT: string
      HAVE_PREPAY: string
      HAVE_PRICE: string
      HAVE_RESULT_RECEIVE: string
      ENCODING: string | null
      ACTIVE: string
      ALLOW_EDIT_PAYMENT: string
      IS_CASH: string
      AUTO_CHANGE_1C: string
      CAN_PRINT_CHECK: string
      ENTITY_REGISTRY_TYPE: string
      XML_ID: string
    }

    try {
      // sale.paysystem.list returns all matching records in one response, without pagination
      const response = await $b24.actions.v2.call.make<PaySystemItem[]>({
        method: 'sale.paysystem.list',
        params: {
          SELECT: [
            'ID',
            'PERSON_TYPE_ID',
            'NAME',
            'PSA_NAME',
            'SORT',
            'DESCRIPTION',
            'ACTION_FILE',
            'RESULT_FILE',
            'NEW_WINDOW',
            'TARIF',
            'PS_MODE',
            'HAVE_PAYMENT',
            'HAVE_ACTION',
            'HAVE_RESULT',
            'HAVE_PREPAY',
            'HAVE_PRICE',
            'HAVE_RESULT_RECEIVE',
            'ENCODING',
            'ACTIVE',
            'ALLOW_EDIT_PAYMENT',
            'IS_CASH',
            'AUTO_CHANGE_1C',
            'CAN_PRINT_CHECK',
            'ENTITY_REGISTRY_TYPE',
            'XML_ID',
          ],
          FILTER: {
            ID: [45, 47],
          },
          ORDER: {
            SORT: 'ASC',
            ID: 'DESC',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Pay systems fetched:', result.length, result[0]?.NAME)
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
      async function fetchPaySystemList() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // sale.paysystem.list returns all matching records in one response, without pagination
          const response = await $b24.actions.v2.call.make({
            method: 'sale.paysystem.list',
            params: {
              SELECT: [
                'ID',
                'PERSON_TYPE_ID',
                'NAME',
                'PSA_NAME',
                'SORT',
                'DESCRIPTION',
                'ACTION_FILE',
                'RESULT_FILE',
                'NEW_WINDOW',
                'TARIF',
                'PS_MODE',
                'HAVE_PAYMENT',
                'HAVE_ACTION',
                'HAVE_RESULT',
                'HAVE_PREPAY',
                'HAVE_PRICE',
                'HAVE_RESULT_RECEIVE',
                'ENCODING',
                'ACTIVE',
                'ALLOW_EDIT_PAYMENT',
                'IS_CASH',
                'AUTO_CHANGE_1C',
                'CAN_PRINT_CHECK',
                'ENTITY_REGISTRY_TYPE',
                'XML_ID',
              ],
              FILTER: {
                ID: [45, 47],
              },
              ORDER: {
                SORT: 'ASC',
                ID: 'DESC',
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
          console.info('Pay systems fetched:', result.length, result[0]?.NAME)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchPaySystemList)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.paysystem.list(
            select=[
                "ID",
                "PERSON_TYPE_ID",
                "NAME",
                "PSA_NAME",
                "SORT",
                "DESCRIPTION",
                "ACTION_FILE",
                "RESULT_FILE",
                "NEW_WINDOW",
                "TARIF",
                "PS_MODE",
                "HAVE_PAYMENT",
                "HAVE_ACTION",
                "HAVE_RESULT",
                "HAVE_PREPAY",
                "HAVE_PRICE",
                "HAVE_RESULT_RECEIVE",
                "ENCODING",
                "ACTIVE",
                "ALLOW_EDIT_PAYMENT",
                "IS_CASH",
                "AUTO_CHANGE_1C",
                "CAN_PRINT_CHECK",
                "ENTITY_REGISTRY_TYPE",
                "XML_ID",
            ],
            filter={
                "ID": [
                    45,
                    47,
                ],
            },
            order={
                "SORT": "ASC",
                "ID": "DESC",
            },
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

    Example `as_list`

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.sale.paysystem.list(
            select=[
                "ID",
                "PERSON_TYPE_ID",
                "NAME",
                "PSA_NAME",
                "SORT",
                "DESCRIPTION",
                "ACTION_FILE",
                "RESULT_FILE",
                "NEW_WINDOW",
                "TARIF",
                "PS_MODE",
                "HAVE_PAYMENT",
                "HAVE_ACTION",
                "HAVE_RESULT",
                "HAVE_PREPAY",
                "HAVE_PRICE",
                "HAVE_RESULT_RECEIVE",
                "ENCODING",
                "ACTIVE",
                "ALLOW_EDIT_PAYMENT",
                "IS_CASH",
                "AUTO_CHANGE_1C",
                "CAN_PRINT_CHECK",
                "ENTITY_REGISTRY_TYPE",
                "XML_ID",
            ],
            filter={
                "ID": [
                    45,
                    47,
                ],
            },
            order={
                "SORT": "ASC",
                "ID": "DESC",
            },
        ).as_list().response
        result = bitrix_response.result
        for item in result:
            print(item)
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
                'sale.paysystem.list',
                [
                    'SELECT' => [
                        "ID",
                        "PERSON_TYPE_ID",
                        "NAME",
                        "PSA_NAME",
                        "SORT",
                        "DESCRIPTION",
                        "ACTION_FILE",
                        "RESULT_FILE",
                        "NEW_WINDOW",
                        "TARIF",
                        "PS_MODE",
                        "HAVE_PAYMENT",
                        "HAVE_ACTION",
                        "HAVE_RESULT",
                        "HAVE_PREPAY",
                        "HAVE_PRICE",
                        "HAVE_RESULT_RECEIVE",
                        "ENCODING",
                        "ACTIVE",
                        "ALLOW_EDIT_PAYMENT",
                        "IS_CASH",
                        "AUTO_CHANGE_1C",
                        "CAN_PRINT_CHECK",
                        "ENTITY_REGISTRY_TYPE",
                        "XML_ID",
                    ],
                    'FILTER' => [
                        "ID" => [45, 47],
                    ],
                    'ORDER' => [
                        'SORT' => "ASC",
                        'ID'   => "DESC",
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error fetching payment system list: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.paysystem.list', {
            SELECT: [
                "ID",
                "PERSON_TYPE_ID",
                "NAME",
                "PSA_NAME",
                "SORT",
                "DESCRIPTION",
                "ACTION_FILE",
                "RESULT_FILE",
                "NEW_WINDOW",
                "TARIF",
                "PS_MODE",
                "HAVE_PAYMENT",
                "HAVE_ACTION",
                "HAVE_RESULT",
                "HAVE_PREPAY",
                "HAVE_PRICE",
                "HAVE_RESULT_RECEIVE",
                "ENCODING",
                "ACTIVE",
                "ALLOW_EDIT_PAYMENT",
                "IS_CASH",
                "AUTO_CHANGE_1C",
                "CAN_PRINT_CHECK",
                "ENTITY_REGISTRY_TYPE",
                "XML_ID",
            ],
            FILTER: {
                "ID": [45, 47],
            },
            ORDER: {
                SORT: "ASC",
                ID: "DESC",
            },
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
        'sale.paysystem.list',
        [
            'SELECT' => [
                "ID",
                "PERSON_TYPE_ID",
                "NAME",
                "PSA_NAME",
                "SORT",
                "DESCRIPTION",
                "ACTION_FILE",
                "RESULT_FILE",
                "NEW_WINDOW",
                "TARIF",
                "PS_MODE",
                "HAVE_PAYMENT",
                "HAVE_ACTION",
                "HAVE_RESULT",
                "HAVE_PREPAY",
                "HAVE_PRICE",
                "HAVE_RESULT_RECEIVE",
                "ENCODING",
                "ACTIVE",
                "ALLOW_EDIT_PAYMENT",
                "IS_CASH",
                "AUTO_CHANGE_1C",
                "CAN_PRINT_CHECK",
                "ENTITY_REGISTRY_TYPE",
                "XML_ID",
            ],
            'FILTER' => [
                "ID" => [45, 47],
            ],
            'ORDER' => [
                "SORT" => "ASC",
                "ID" => "DESC",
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
    res, err := client.Core().Call(ctx, "sale.paysystem.list", b24.Params{
    	"SELECT": []string{"ID", "PERSON_TYPE_ID", "NAME", "PSA_NAME", "SORT", "DESCRIPTION", "ACTION_FILE", "RESULT_FILE", "NEW_WINDOW", "TARIF", "PS_MODE", "HAVE_PAYMENT", "HAVE_ACTION", "HAVE_RESULT", "HAVE_PREPAY", "HAVE_PRICE", "HAVE_RESULT_RECEIVE", "ENCODING", "ACTIVE", "ALLOW_EDIT_PAYMENT", "IS_CASH", "AUTO_CHANGE_1C", "CAN_PRINT_CHECK", "ENTITY_REGISTRY_TYPE", "XML_ID"},
    	"FILTER": b24.Params{
    		"ID": []int{45, 47},
    	},
    	"ORDER": b24.Params{
    		"SORT": "ASC",
    		"ID":   "DESC",
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("sale.paysystem.list: %w", err)
    }

    var items []struct {
    	Name        string `json:"NAME"`
    	PsaName     string `json:"PSA_NAME"`
    	Description string `json:"DESCRIPTION"`
    	ActionFile  string `json:"ACTION_FILE"`
    	NewWindow   string `json:"NEW_WINDOW"`
    	HavePayment string `json:"HAVE_PAYMENT"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.Name, it.PsaName)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "SELECT": [
            "ID",
            "PERSON_TYPE_ID",
            "NAME",
            "PSA_NAME",
            "SORT",
            "DESCRIPTION",
            "ACTION_FILE",
            "RESULT_FILE",
            "NEW_WINDOW",
            "TARIF",
            "PS_MODE",
            "HAVE_PAYMENT",
            "HAVE_ACTION",
            "HAVE_RESULT",
            "HAVE_PREPAY",
            "HAVE_PRICE",
            "HAVE_RESULT_RECEIVE",
            "ENCODING",
            "ACTIVE",
            "ALLOW_EDIT_PAYMENT",
            "IS_CASH",
            "AUTO_CHANGE_1C",
            "CAN_PRINT_CHECK",
            "ENTITY_REGISTRY_TYPE",
            "XML_ID"
        ],
        "FILTER": {"ID": [45, 47]},
        "ORDER": {"SORT": "ASC", "ID": "DESC"}
    });
    let result: Value = client.call_json("sale.paysystem.list", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result":[
        {
            "NAME":"New Card Payment",
            "PSA_NAME":"New Card Payment",
            "DESCRIPTION":"Bank card payment on the website",
            "ACTION_FILE":"resthandlerform",
            "RESULT_FILE":null,
            "NEW_WINDOW":"N",
            "PS_MODE":null,
            "HAVE_PAYMENT":"N",
            "HAVE_ACTION":"N",
            "HAVE_RESULT":"N",
            "HAVE_PREPAY":"N",
            "HAVE_PRICE":"N",
            "HAVE_RESULT_RECEIVE":"Y",
            "ENCODING":null,
            "ACTIVE":"Y",
            "ALLOW_EDIT_PAYMENT":"Y",
            "IS_CASH":"N",
            "AUTO_CHANGE_1C":"N",
            "CAN_PRINT_CHECK":"N",
            "ENTITY_REGISTRY_TYPE":"ORDER",
            "XML_ID":"my_ps_id_2",
            "ID":47,
            "PERSON_TYPE_ID":1,
            "SORT":100,
            "TARIFF":null
        },
        {
            "NAME":"Online card payment",
            "PSA_NAME":"Card Payment",
            "DESCRIPTION":"Bank card payment on the website",
            "ACTION_FILE":"resthandlerform",
            "RESULT_FILE":null,
            "NEW_WINDOW":"N",
            "PS_MODE":"",
            "HAVE_PAYMENT":"N",
            "HAVE_ACTION":"N",
            "HAVE_RESULT":"N",
            "HAVE_PREPAY":"N",
            "HAVE_PRICE":"N",
            "HAVE_RESULT_RECEIVE":"Y",
            "ENCODING":"windows-1251",
            "ACTIVE":"Y",
            "ALLOW_EDIT_PAYMENT":"Y",
            "IS_CASH":"N",
            "AUTO_CHANGE_1C":"N",
            "CAN_PRINT_CHECK":"N",
            "ENTITY_REGISTRY_TYPE":"ORDER",
            "XML_ID":"my_ps_id",
            "ID":45,
            "PERSON_TYPE_ID":1,
            "SORT":100,
            "TARIFF":null
        }
    ],
    "time":{
        "start":1714993577.419989,
        "finish":1714993577.621777,
        "duration":0.20178794860839844,
        "processing":0.027898073196411133,
        "date_start":"2024-05-06T13:06:17+01:00",
        "date_finish":"2024-05-06T13:06:17+01:00",
        "operating_reset_at":1714994177,
        "operating":0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`sale_paysystem[]`](../sale/data-types.md#sale_paysystem) | An array of payment systems with the fields from `SELECT`. If no payment systems match, an empty array `[]` is returned.

For payment systems with a REST handler, the `ACTION_FILE` field contains the handler code; for system ones, it contains the code or path of the system handler, for example `bill` ||
|| **time**
[`time`](../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error": "ERROR_CHECK_FAILURE",
    "error_description": "LOGOTIP not allowed for select"
}
```

{% include notitle [error handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_CHECK_FAILURE` | LOGOTIP not allowed for select | An unsupported field is passed in `SELECT`. The error text lists such fields ||
|| `400` | `ERROR_CHECK_FAILURE` | LOGOTIP not allowed for filter | An unsupported field is passed in `FILTER` ||
|| `400` | `ERROR_CHECK_FAILURE` | FOO not allowed for order | An unsupported field is passed in `ORDER` ||
|| `400` | `ERROR_ARGUMENT` | Invalid order "WRONG" | A direction other than `ASC` and `DESC` is passed in `ORDER` ||
|| `403` | `ACCESS_DENIED` | Access denied! | The user does not have CRM administrator permissions ||
|#

{% include [system errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./sale-pay-system-handler-add.md)
- [{#T}](./sale-pay-system-handler-update.md)
- [{#T}](./sale-pay-system-handler-list.md)
- [{#T}](./sale-pay-system-handler-delete.md)
- [{#T}](./sale-pay-system-add.md)
- [{#T}](./sale-pay-system-update.md)
- [{#T}](./sale-pay-system-settings-get.md)
- [{#T}](./sale-pay-system-settings-update.md)
- [{#T}](./sale-pay-system-delete.md)
- [{#T}](./sale-pay-system-pay-payment.md)
- [{#T}](./sale-pay-system-settings-payment-get.md)
