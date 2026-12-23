# Register Requisite Link with Object crm.requisite.link.register

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with "edit" access permission for the CRM object the link is registered for

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 methods [crm.&lt;type&gt;.clientrequisite.set](../../rest-v3/requisites/crm-entity-client-requisite-set-rest-v3.md) and [crm.&lt;type&gt;.mycompanyrequisite.set](../../rest-v3/requisites/crm-entity-my-company-requisite-set-rest-v3.md). The REST 3.0 methods select my company requisites only in deals and invoices, so use this method for estimates and SPAs.

{% endnote %}

The method `crm.requisite.link.register` registers a link between requisites and a CRM object. Calling it again for the same object overwrites the link with the passed values.

For successful registration, the requisite IDs must belong to the client and seller selected in the linked object. If a requisite is not available, its ID is passed as `0`. You can even specify all requisite IDs as zero. In this case, it is considered that the requisites are not linked to the object. A bank requisite must belong to the selected requisite; you cannot specify a bank requisite without the corresponding client or my company requisite.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../../data-types.md) | A set of fields for the requisite link — an object of the form `{"field": "value"[, ...]}` [(detailed description)](#fields) ||
|#

### Parameter fields {#fields}

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **ENTITY_TYPE_ID***
[`integer`](../../../data-types.md) | Identifier of the object type to which the link belongs.

The following types can be used:
- deal (value `2`)
- old invoice (value `5`)
- estimate (value `7`)
- new invoice (value `31`)
- other dynamic objects (to get possible values, see the method [crm.type.list](../../universal/user-defined-object-types/crm-type-list.md))

Object type identifiers can be obtained using the method [crm.enum.ownertype](../../auxiliary/enum/crm-enum-owner-type.md) 
||
|| **ENTITY_ID***
[`integer`](../../../data-types.md) | Identifier of the object to which the link belongs. 

Object identifiers can be obtained using the following methods: [crm.deal.list](../../deals/crm-deal-list.md), [crm.quote.list](../../quote/crm-quote-list.md), [crm.item.list](../../universal/crm-item-list.md) ||
|| **REQUISITE_ID***
[`integer`](../../../data-types.md) | Identifier of the client's requisite selected for the object. 

Requisite identifiers can be obtained using the method [crm.requisite.list](../universal/crm-requisite-list.md) ||
|| **BANK_DETAIL_ID***
[`integer`](../../../data-types.md) | Identifier of the client's bank requisite selected for the object.

Bank requisite identifiers can be obtained using the method [crm.requisite.bankdetail.list](../bank-detail/crm-requisite-bank-detail-list.md) ||
|| **MC_REQUISITE_ID***
[`integer`](../../../data-types.md) | Identifier of my company's requisite selected for the object. 

Requisite identifiers can be obtained using the method [crm.requisite.list](../universal/crm-requisite-list.md) ||
|| **MC_BANK_DETAIL_ID***
[`integer`](../../../data-types.md) | Identifier of my company's bank requisite selected for the object. 

Bank requisite identifiers can be obtained using the method [crm.requisite.bankdetail.list](../bank-detail/crm-requisite-bank-detail-list.md) ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"ENTITY_TYPE_ID":31,"ENTITY_ID":315,"REQUISITE_ID":60,"BANK_DETAIL_ID":24,"MC_REQUISITE_ID":2,"MC_BANK_DETAIL_ID":2}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.requisite.link.register
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"ENTITY_TYPE_ID":31,"ENTITY_ID":315,"REQUISITE_ID":60,"BANK_DETAIL_ID":24,"MC_REQUISITE_ID":2,"MC_BANK_DETAIL_ID":2},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.requisite.link.register
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<boolean>({
        method: 'crm.requisite.link.register',
        params: {
          fields: {
            ENTITY_TYPE_ID: 31,
            ENTITY_ID: 315,
            REQUISITE_ID: 60,
            BANK_DETAIL_ID: 24,
            MC_REQUISITE_ID: 2,
            MC_BANK_DETAIL_ID: 2,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Link registered:', result)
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
      async function registerRequisiteLink() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.requisite.link.register',
            params: {
              fields: {
                ENTITY_TYPE_ID: 31,
                ENTITY_ID: 315,
                REQUISITE_ID: 60,
                BANK_DETAIL_ID: 24,
                MC_REQUISITE_ID: 2,
                MC_BANK_DETAIL_ID: 2,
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
          console.info('Link registered:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', registerRequisiteLink)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.requisite.link.register(
            fields={
                "ENTITY_TYPE_ID": 31,
                "ENTITY_ID": 315,
                "REQUISITE_ID": 60,
                "BANK_DETAIL_ID": 24,
                "MC_REQUISITE_ID": 2,
                "MC_BANK_DETAIL_ID": 2,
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

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.requisite.link.register',
                [
                    'fields' => [
                        'ENTITY_TYPE_ID'  => 31,
                        'ENTITY_ID'       => 315,
                        'REQUISITE_ID'    => 60,
                        'BANK_DETAIL_ID'  => 24,
                        'MC_REQUISITE_ID' => 2,
                        'MC_BANK_DETAIL_ID' => 2,
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error registering requisite link: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        "crm.requisite.link.register", {
            fields: {
                ENTITY_TYPE_ID: 31,
                ENTITY_ID: 315,
                REQUISITE_ID: 60,       // Buyer's payment detail identifier
                BANK_DETAIL_ID: 24,     // Buyer's bank detail identifier
                MC_REQUISITE_ID: 2,     // Seller company's payment detail identifier
                MC_BANK_DETAIL_ID: 2    // Seller company's bank detail identifier
            }
        },
        function (result)
        {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.requisite.link.register',
        [
            'fields' =>
            [
                'ENTITY_TYPE_ID' => 31,
                'ENTITY_ID' => 315,
                'REQUISITE_ID' => 60,
                'BANK_DETAIL_ID' => 24,
                'MC_REQUISITE_ID' => 2,
                'MC_BANK_DETAIL_ID' => 2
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
    res, err := client.Core().Call(ctx, "crm.requisite.link.register", b24.Params{
    	"fields": b24.Params{
    		"ENTITY_TYPE_ID":    31,
    		"ENTITY_ID":         315,
    		"REQUISITE_ID":      60,
    		"BANK_DETAIL_ID":    24,
    		"MC_REQUISITE_ID":   2,
    		"MC_BANK_DETAIL_ID": 2,
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.requisite.link.register: %w", err)
    }

    var ok bool
    if err := json.Unmarshal(res.Result, &ok); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("done:", ok)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "ENTITY_TYPE_ID": 31,
            "ENTITY_ID": 315,
            "REQUISITE_ID": 60,
            "BANK_DETAIL_ID": 24,
            "MC_REQUISITE_ID": 2,
            "MC_BANK_DETAIL_ID": 2
        }
    });
    let result: Value = client.call_json("crm.requisite.link.register", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": true,
    "time": {
        "start": 1718729280.575321,
        "finish": 1718729281.296214,
        "duration": 0.720893144607544,
        "processing": 0.1967611312866211,
        "date_start": "2024-06-18T18:48:00+02:00",
        "date_finish": "2024-06-18T18:48:01+02:00",
        "operating": 0.1967298984527588
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`boolean`](../../../data-types.md) | `true` — the link registration request succeeded ||
|| **time**
[`time`](../../../data-types.md) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "",
    "error_description": "REQUISITE_ID is not defined or invalid."
}
```

{% include notitle [Error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `ENTITY_TYPE_ID is not defined or invalid.` | The object type identifier is not set or has an invalid value ||
|| `400` | Empty value | `ENTITY_ID is not defined or invalid.` | The object identifier is not set or has an invalid value ||
|| `400` | Empty value | `REQUISITE_ID is not defined or invalid.` | Client requisite identifier is not set or has an invalid value ||
|| `400` | Empty value | `BANK_DETAIL_ID is not defined or invalid.` | Client bank requisite identifier is not set or has an invalid value ||
|| `400` | Empty value | `MC_REQUISITE_ID is not defined or invalid.` | My company requisite identifier is not set or has an invalid value ||
|| `400` | Empty value | `MC_BANK_DETAIL_ID is not defined or invalid.` | My company bank requisite identifier is not set or has an invalid value ||
|| `400` | Empty value | `The Requisite with ID '60' is not found.` | Client requisite with the specified identifier not found ||
|| `400` | Empty value | `The Requisite with ID '60' is not assigned to Company with ID '5'.` | Client requisite with the specified identifier does not belong to the client specified in the object ||
|| `400` | Empty value | `The BankDetail with ID '24' is not found.` | Client bank requisite with the specified identifier not found ||
|| `400` | Empty value | `The BankDetail with ID '24' is not assigned to Requisite with ID '60'.` | Client bank requisite with the specified identifier does not belong to the specified requisite ||
|| `400` | Empty value | `The Requisite of your company with ID '2' is not found.` | My company requisite with the specified identifier not found ||
|| `400` | Empty value | `The Requisite with ID '2' is not assigned to your company with ID '3010'.` | My company requisite with the specified identifier does not belong to my company specified in the object ||
|| `400` | Empty value | `The BankDetail of your company with ID '2' is not found.` | My company bank requisite with the specified identifier not found ||
|| `400` | Empty value | `The BankDetail of your company with ID '2' is not assigned to Requisite of your company with ID '2'.` | My company bank requisite with the specified identifier does not belong to the specified requisite ||
|| `400` | Empty value | `Entity type is not defined or invalid.` | The CRM object type does not support requisite links ||
|| `400` | Empty value | `Requisite with ID '60' can not be tied to the Deal in which the client is not selected.` | No client who owns the requisite is selected in the object ||
|| `400` | Empty value | `Requisite of your company with ID '60' can not be tied to the Deal in which your company is not selected.` | My company is not selected in the object. The error text contains the `REQUISITE_ID` value, not `MC_REQUISITE_ID` ||
|| `400` | Empty value | `The BankDetail can not be assigned without Requisite.` | A client bank requisite is specified without a client requisite ||
|| `400` | Empty value | `The BankDetail of your company can not be assigned without Requisite of your company.` | A bank requisite of my company is specified without a requisite of my company ||
|| `400` | Empty value | `Access denied.` | The user has no permission to edit the CRM object ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-requisite-link-get.md)
- [{#T}](./crm-requisite-link-list.md)
- [{#T}](./crm-requisite-link-unregister.md)
- [{#T}](./crm-requisite-link-fields.md)
- [{#T}](./index.md)
