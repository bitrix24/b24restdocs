# Retrieve a Set of Contacts Associated with a Specified Company crm.company.contact.items.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with "Read" access permission for companies

{% note warning "DEPRECATED" %}

The development of this method has been halted. Please use the REST 3.0 method [crm.company.get](../../rest-v3/items/crm-entity-get-rest-v3.md): the company contacts are returned in the `contactsId` field. The method does not return the contact primary company flag, which is returned in the `companyId` field of the [crm.contact.get](../../rest-v3/items/crm-entity-get-rest-v3.md) method.

{% endnote %}

The method `crm.company.contact.items.get` returns a set of contacts associated with the specified company.

The method returns all the bindings of a company at once: it has no parameters for filtering, field selection, or pagination. To change the set, use [crm.company.contact.items.set](./crm-company-contact-items-set.md), and to add or remove a single contact, use [crm.company.contact.add](./crm-company-contact-add.md) and [crm.company.contact.delete](./crm-company-contact-delete.md). The structure of the binding object is described in the [section overview](./index.md).

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../data-types.md) | Identifier of the company. Must be greater than `0`.

The identifier can be obtained using the method [crm.item.list](../../universal/crm-item-list.md) with `entityTypeId = 4` ||
|#

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":32}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.company.contact.items.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":32,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.company.contact.items.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each company-contact binding returned in result[]
    type CrmCompanyContactBinding = {
      CONTACT_ID: number
      SORT: number
      ROLE_ID: number
      IS_PRIMARY: string
    }

    try {
      const response = await $b24.actions.v2.call.make<CrmCompanyContactBinding[]>({
        method: 'crm.company.contact.items.get',
        params: {
          id: 32,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Company contacts:', result.length, result)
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
      async function getCompanyContactItems() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.company.contact.items.get',
            params: {
              id: 32,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Company contacts:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getCompanyContactItems)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.company.contact.items.get(
            bitrix_id=32,
        ).response
        result = bitrix_response.result
        print(result)
    except BitrixAPIError as error:
        print(
            "Bitrix API Error",
            f"error: {error.error}",
            f"error_description: {error.error_description}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK Error: {error.message}")
    except Exception as error:
        print(f"Unexpected error: {error}")
    ```

- PHP

    ```php
    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.company.contact.items.get',
                [
                    'id' => 32,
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
        'crm.company.contact.items.get',
        {
            id: 32,
        },
        (result) => {
            result.error()
                ? console.error(result.error())
                : console.info(result.data())
            ;
        },
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.company.contact.items.get',
        [
            'id' => 32
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.company.contact.items.get", b24.Params{
    	"id": 32,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.company.contact.items.get: %w", err)
    }

    var items []struct {
    	ContactID b24.ID `json:"CONTACT_ID"`
    	Sort      int    `json:"SORT"`
    	RoleID    b24.ID `json:"ROLE_ID"`
    	IsPrimary string `json:"IS_PRIMARY"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ContactID, it.Sort)
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 32});
    let result: Value = client.call_json("crm.company.contact.items.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": [
        {
            "CONTACT_ID": 7,
            "SORT": 100,
            "ROLE_ID": 0,
            "IS_PRIMARY": "Y"
        },
        {
            "CONTACT_ID": 8,
            "SORT": 110,
            "ROLE_ID": 0,
            "IS_PRIMARY": "Y"
        },
        {
            "CONTACT_ID": 9,
            "SORT": 120,
            "ROLE_ID": 0,
            "IS_PRIMARY": "N"
        }
    ],
    "time": {
        "start": 1724078791.470108,
        "finish": 1724078791.969407,
        "duration": 0.4992990493774414,
        "processing": 0.19150400161743164,
        "date_start": "2024-08-19T16:46:31+02:00",
        "date_finish": "2024-08-19T16:46:31+02:00"
    }
}
```

Response when the company has no linked contacts:

```json
{
    "result": [],
    "time": {
        "start": 1724078812.104471,
        "finish": 1724078812.487903,
        "duration": 0.3834319114685059,
        "processing": 0.1382269859313965,
        "date_start": "2024-08-19T16:46:52+02:00",
        "date_finish": "2024-08-19T16:46:52+02:00"
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`company_contact_binding[]`](#company_contact_binding) | Root element of the response. Contains an array with information about the contacts associated with the company, sorted by `SORT` in ascending order.

If the company with the provided `id` does not exist, the method also returns an empty array rather than an error ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### Company_Contact_Binding Object {#company_contact_binding}

#|
|| **Name**
`type` | **Description** ||
|| **CONTACT_ID**
[`integer`](../../../data-types.md) | Identifier of the linked contact.

The contact data can be obtained using the method [crm.item.get](../../universal/crm-item-get.md) with `entityTypeId = 3` ||
|| **SORT**
[`integer`](../../../data-types.md) | Sorting index ||
|| **ROLE_ID**
[`integer`](../../../data-types.md) | Role identifier. The field is reserved, read-only, and always equals `0` ||
|| **IS_PRIMARY**
[`char`](../../../data-types.md#standart-types) | Indicates whether the binding is primary. Possible values:
- `Y` — yes
- `N` — no

The flag belongs to the contact and means that this company is the primary one for it. Therefore, the method can return several bindings with `IS_PRIMARY = Y` — one for each such contact ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "",
    "error_description": "The parameter ownerEntityID is invalid or not defined."
}
```

{% include notitle [Error handling](../../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| Empty value | `The parameter ownerEntityID is invalid or not defined.` | The provided `id` is less than or equal to 0 or not provided at all ||
|| `ACCESS_DENIED` | `Access denied!` | The user does not have permission to read companies ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-company-contact-add.md)
- [{#T}](./crm-company-contact-delete.md)
- [{#T}](./crm-company-contact-items-set.md)
- [{#T}](./crm-company-contact-items-delete.md)
- [{#T}](./crm-company-contact-fields.md)