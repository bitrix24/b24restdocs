# Add payer type sale.persontype.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

The method `sale.persontype.add` adds a new payer type.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Field values for creating a payer type [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **name***
[`string`](../../data-types.md) | Name of the payer type, such as `Wholesale customer`. An empty string or a string of spaces is not accepted ||
|| **code**
[`string`](../../data-types.md) | Character code of the payer type, such as `WHOLESALE`.

The code must be unique across all payer types, including the system types `CRM_CONTACT` and `CRM_COMPANY`. If no code is passed, `null` is saved ||
|| **sort**
[`string`](../../data-types.md) | Sorting — a number passed as a string, such as `"200"`. A value that is not a number is saved as `null`.

Default is `"150"` ||
|| **active**
[`string`](../../data-types.md) | Activity flag:
- `Y` — active
- `N` — inactive

Default is `Y` ||
|| **xmlId**
[`string`](../../data-types.md) | External identifier for synchronizing the payer type with an external system, such as `wholesale`. If not passed, `null` is saved ||
|#

The method does not specify whether the payer type refers to an individual or a legal entity. To specify this, call the [sale.businessValuePersonDomain.add](../business-value-person-domain/sale-business-value-person-domain-add.md) method after creating the type.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"Wholesale customer","sort":"200","active":"Y","code":"WHOLESALE","xmlId":"wholesale"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.persontype.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"name":"Wholesale customer","sort":"200","active":"Y","code":"WHOLESALE","xmlId":"wholesale"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.persontype.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type PersonTypeAddResult = {
      personType: {
        active: string
        code: string | null
        id: number
        name: string
        sort: string | null
        xmlId: string | null
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<PersonTypeAddResult>({
        method: 'sale.persontype.add',
        params: {
          fields: {
            name: 'Wholesale customer',
            sort: '200',
            active: 'Y',
            code: 'WHOLESALE',
            xmlId: 'wholesale',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.personType)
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
      async function addPersonType() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.persontype.add',
            params: {
              fields: {
                name: 'Wholesale customer',
                sort: '200',
                active: 'Y',
                code: 'WHOLESALE',
                xmlId: 'wholesale',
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
          console.info(result.personType)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addPersonType)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "name": "Wholesale customer",
        "sort": "200",
        "active": "Y",
        "code": "WHOLESALE",
        "xmlId": "wholesale",
    }

    try:
        bitrix_response = client.sale.persontype.add(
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
                'sale.persontype.add',
                [
                    'fields' => [
                        'name'   => 'Wholesale customer',
                        'sort'   => '200',
                        'active' => 'Y',
                        'code'   => 'WHOLESALE',
                        'xmlId'  => 'wholesale',
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();

        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.persontype.add', 
        {
            fields: {
                name: 'Wholesale customer',
                sort: '200',
                active: 'Y',
                code: 'WHOLESALE',
                xmlId: 'wholesale'
            }
        },
        function(result)
        {
            if(result.error())
                console.error(result.error());
            else
                console.log(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.persontype.add',
        [
            'fields' => [
                'name' => 'Wholesale customer',
                'sort' => '200',
                'active' => 'Y',
                'code' => 'WHOLESALE',
                'xmlId' => 'wholesale'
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
    res, err := client.Core().Call(ctx, "sale.persontype.add", b24.Params{
    	"fields": b24.Params{
    		"name":   "Wholesale customer",
    		"sort":   "200",
    		"active": "Y",
    		"code":   "WHOLESALE",
    		"xmlId":  "wholesale",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.persontype.add: %w", err)
    }

    // The method wraps the response in an object with the "personType" key.
    raw, ok := b24.Unwrap(res.Result, "personType")
    if !ok {
    	return fmt.Errorf("no personType key in the response")
    }

    var item struct {
    	Active string `json:"active"`
    	Code   string `json:"code"`
    	ID     b24.ID `json:"id"`
    	Name   string `json:"name"`
    	Sort   string `json:"sort"`
    	XmlID  string `json:"xmlId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Active, item.Code)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "name": "Wholesale customer",
            "sort": "200",
            "active": "Y",
            "code": "WHOLESALE",
            "xmlId": "wholesale"
        }
    });
    let result: Value = client.call_json("sale.persontype.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "personType": {
            "active": "Y",
            "code": "WHOLESALE",
            "id": 9,
            "name": "Wholesale customer",
            "sort": "200",
            "xmlId": "wholesale"
        }
    },
    "time": {
        "start": 1798537270.065141,
        "finish": 1798537270.0984,
        "duration": 0.03325915336608887,
        "processing": 0.006776094436645508,
        "date_start": "2026-12-29T10:41:10+01:00",
        "date_finish": "2026-12-29T10:41:10+01:00",
        "operating_reset_at": 1798537860,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response ||
|| **personType**
[`sale_person_type`](../data-types.md#sale_person_type) | Object with information about the added payer type. Nested in `result`. Fields that are not passed are returned with their default values ||
|| **time**
[`time`](../../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "200750000005",
    "error_description": "person type code exists"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `200750000005` | person type code exists | A payer type with this `code` already exists, including the system `CRM_CONTACT` or `CRM_COMPANY` ||
|| `400` | `200750000006` | The payer type name is not specified | An empty string or a string of spaces is passed in `name` ||
|| `400` | `200750000001` | add person type error | Failed to create the payer type for another reason ||
|| `400` | `200040300020` | Access Denied | No permission to modify data in the Online Store module ||
|| `400` | `100` | Could not find value for parameter {fields} | The `fields` parameter is not passed ||
|| `400` | `0` | Required fields: name | The `name` field is not passed ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-person-type-update.md)
- [{#T}](./sale-person-type-get.md)
- [{#T}](./sale-person-type-list.md)
- [{#T}](./sale-person-type-delete.md)
- [{#T}](./sale-person-type-get-fields.md)
