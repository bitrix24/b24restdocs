# Get a Requisite v 3.0 crm.[type].requisite.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to view the contact or company that owns the requisite

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.<type>.requisite.get` method returns a requisite of a contact or company by ID, optionally with its addresses and bank details. The owner type is set by the `<type>` segment of the method name.

## Method Name for the Object Type

#|
|| **Object type** | **Method** ||
|| Company | `crm.company.requisite.get` ||
|| Vendor contact | `crm.contractorcontact.requisite.get` ||
|| Signing contact | `crm.documentcontact.requisite.get` ||
|| Vendor | `crm.contractorcompany.requisite.get` ||
|| Contact | `crm.contact.requisite.get` ||
|#

Only contacts and companies have requisites. The owner type is set by the `company` or `contact` segment of the method name; the method does not find a requisite of a different owner type. My company requisites are available through the `crm.company.*` methods.

The method name is written in lowercase: `crm.company.requisite.get`, not `crm.Company.Requisite.Get`. If the name is written in a different case, the method returns the ["Method Not Found"](#method-not-found) error.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../data-types.md) | Requisite ID.

The ID can be retrieved with the [crm.&lt;type&gt;.requisite.list](./crm-entity-requisite-list-rest-v3.md) method ||
|| **select**
[`array`](../../../data-types.md) | List of requisite fields to return, for example, `["id","name","inn"]`. The available fields are described in the [requisite methods overview](./index.md#fields).

Addresses and bank details are returned only if requested:

- `addresses` — all fields of the requisite addresses
- `bankRequisites` — all bank details fields
- `addresses.city`, `bankRequisites.name` — individual fields of nested objects

Default: `id` only ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.company.requisite.get`

{% endnote %}

The examples retrieve the fields, address cities, and bank details names of requisite `549`. For a contact, replace the method name with `crm.contact.requisite.get` and `companyId` with `contactId`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":549,"select":["id","companyId","presetId","name","inn","vatNumber","addresses.typeId","addresses.city","bankRequisites.name"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.company.requisite.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":549,"select":["id","companyId","presetId","name","inn","vatNumber","addresses.typeId","addresses.city","bankRequisites.name"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.company.requisite.get
    ```

- JS (TS)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`: such a call returns the SDK error `JSSDK_CORE_METHOD_NOT_SUPPORT_IN_API_V3`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(ApiVersion.v3).call`.

    ```ts
    import { ApiVersion, Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type RequisiteGetResult = {
      item: {
        id: number
        companyId: number
        presetId: number
        name: string
        inn: string | null
        vatNumber: string | null
        addresses: Array<{ typeId: number; city: string }>
        bankRequisites: Array<{ name: string }>
      }
    }

    try {
      const response = await $b24.getHttpClient(ApiVersion.v3).call<RequisiteGetResult>(
        'crm.company.requisite.get',
        {
          id: 549,
          select: ['id', 'companyId', 'presetId', 'name', 'inn', 'vatNumber', 'addresses.typeId', 'addresses.city', 'bankRequisites.name'],
        },
        Text.getUuidRfc4122()
      )

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Requisite:', result.item)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    CRM methods are not yet included in the list of REST 3.0 methods known to `$b24.actions.v3.call.make`. Call the method through the REST 3.0 HTTP client — `$b24.getHttpClient(B24Js.ApiVersion.v3).call`.

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function getRequisite() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.getHttpClient(B24Js.ApiVersion.v3).call(
            'crm.company.requisite.get',
            {
              id: 549,
              select: ['id', 'companyId', 'presetId', 'name', 'inn', 'vatNumber', 'addresses.typeId', 'addresses.city', 'bankRequisites.name'],
            },
            B24Js.Text.getUuidRfc4122()
          )

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Requisite:', result.item)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getRequisite)
    </script>
    ```

- Python

    `b24pysdk` has no ready-made wrappers for CRM methods, and the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.company.requisite.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 549,
                "select": ["id", "companyId", "presetId", "name", "inn", "vatNumber", "addresses.typeId", "addresses.city", "bankRequisites.name"],
            },
            prefer_version=3,
        )
        result = response["result"]
        print(result)
    except BitrixAPIError as error:
        print(
            "Bitrix API error",
            f"code: {error.code}",
            f"message: {error.error.message}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK error: {error.message}")
    except Exception as error:
        print(f"Unexpected error: {error}")
    ```

- PHP

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.company.requisite.get',
                [
                    'id' => 549,
                    'select' => ['id', 'companyId', 'presetId', 'name', 'inn', 'vatNumber', 'addresses.typeId', 'addresses.city', 'bankRequisites.name'],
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'crm.company.requisite.get',
        {
            id: 549,
            select: ['id', 'companyId', 'presetId', 'name', 'inn', 'vatNumber', 'addresses.typeId', 'addresses.city', 'bankRequisites.name'],
        },
        result => {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.company.requisite.get',
        [
            'id' => 549,
            'select' => ['id', 'companyId', 'presetId', 'name', 'inn', 'vatNumber', 'addresses.typeId', 'addresses.city', 'bankRequisites.name'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.company.requisite.get", b24.Params{
    	"id":     549,
    	"select": []string{"id", "companyId", "presetId", "name", "inn", "vatNumber", "addresses.typeId", "addresses.city", "bankRequisites.name"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.company.requisite.get: %w", err)
    }

    var result struct {
    	Item struct {
    		ID        int     `json:"id"`
    		CompanyID int     `json:"companyId"`
    		PresetID  int     `json:"presetId"`
    		Name      string  `json:"name"`
    		Inn       *string `json:"inn"`
    		VatNumber *string `json:"vatNumber"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(result.Item.ID, result.Item.Name)
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "id": 549,
            "companyId": 3167,
            "presetId": 1,
            "name": "Main requisite",
            "inn": "21/815/08150",
            "vatNumber": "DE987654321",
            "addresses": [
                {
                    "typeId": 1,
                    "city": "Berlin"
                },
                {
                    "typeId": 6,
                    "city": "Berlin"
                }
            ],
            "bankRequisites": [
                {
                    "name": "Main account"
                },
                {
                    "name": "Reserve account"
                }
            ]
        }
    },
    "time": {
        "start": 1793711900,
        "finish": 1793711900.089311,
        "duration": 0.08931088447570801,
        "processing": 0,
        "date_start": "2026-11-03T16:18:20+03:00",
        "date_finish": "2026-11-03T16:18:20+03:00",
        "operating_reset_at": 1793712480,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Object with response data ||
|| **result.item**
[`object`](../../../data-types.md) | Requisite with the fields from `select`. Without `select`, the object contains only `id`. Empty fields are returned as `null`. [Requisite field description](./index.md#fields) ||
|| **result.item.addresses**
[`object[]`](../../../data-types.md) | Requisite addresses. Present if `addresses` is requested in `select`. [Address field description](./index.md#address-fields) ||
|| **result.item.bankRequisites**
[`object[]`](../../../data-types.md) | Bank details. Present if `bankRequisites` is requested in `select`. The field names here differ from those in the bank details methods: `accountNumber` instead of `bankAccountNumber`, `accountCurrency` instead of `bankAccountCurrency`. [Field description](./index.md#nested-bank-fields) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Entity with ID 999999 was not found."
    }
}
```

{% include notitle [Error handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `id` | Required field `id` is missing | Pass the requisite `id` ||
|| `id` | This request requires data type `int` in field `id` | Pass the ID as a number ||
|#

#### Requisite Not Found

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Entity with ID #ID# was not found | The requisite does not exist, belongs to an owner of a different type, or you have no permission to view the owner. Check `id` and the method name ||
|#

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown field `#FIELD#` found in entity `OwnerRequisiteCompanyDto` | Check the field names in `select`. The owner is `companyId` or `contactId`, not `ownerId` ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `#METHOD#` was not found | Check the method name: it is written in lowercase, for example, `crm.company.requisite.get`. Requisite methods exist only for contacts and companies: the `company` or `contact` segment ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-entity-requisite-list-rest-v3.md)
- [{#T}](./crm-entity-requisite-update-rest-v3.md)
- [{#T}](./crm-entity-requisite-address-list-rest-v3.md)
- [{#T}](./crm-entity-requisite-bank-requisite-list-rest-v3.md)
