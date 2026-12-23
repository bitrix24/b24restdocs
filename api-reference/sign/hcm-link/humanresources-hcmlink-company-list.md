# Get HCM Link Company List humanresources.hcmlink.company.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`humanresources.hcmlink`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

The `humanresources.hcmlink.company.list` method retrieves a list of companies connected to the HCM Link integration.

The method can only be executed in the context of authorization of the [application](../../../settings/app-installation/index.md).

## Method Parameters

#|
|| **Name**
`type` | **Description** ||
|| **limit**
[`integer`](../../data-types.md) | Number of records per page.

Allowed values: 1 to 1000. Default value: 100. If the value is out of range or is not a number, the method does not return an error and applies 100 ||
|| **offset**
[`integer`](../../data-types.md) | Offset for page navigation.

Default value: 0. The method replaces a negative value or a non-numeric value with 0.

The method does not return `total` or `next`. If the response contains fewer records than `limit`, this is the last page ||
|| **userId**
[`integer`](../../data-types.md) | Bitrix24 user ID. If passed, the method returns companies linked to this user ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"limit":50,"offset":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/humanresources.hcmlink.company.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make({
        method: 'humanresources.hcmlink.company.list',
        params: {
          limit: 50,
          offset: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result)
      }
    } catch (error) {
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function getHcmLinkCompanies() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'humanresources.hcmlink.company.list',
            params: {
              limit: 50,
              offset: 0
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          console.info(response.getData().result)
        } catch (error) {
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getHcmLinkCompanies)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.humanresources.hcmlink.company.list(
            limit=50,
            offset=0,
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
                'humanresources.hcmlink.company.list',
                [
                    'limit' => 50,
                    'offset' => 0,
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting companies: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'humanresources.hcmlink.company.list',
        {
            limit: 50,
            offset: 0
        },
        function(result)
        {
            if (result.error())
            {
                console.error(result.error(), result.error_description());
            }
            else
            {
                console.dir(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'humanresources.hcmlink.company.list',
        [
            'limit' => 50,
            'offset' => 0,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see section "SDK for Go"
    res, err := client.Core().Call(ctx, "humanresources.hcmlink.company.list", b24.Params{
    	"limit":  50,
    	"offset": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("humanresources.hcmlink.company.list: %w", err)
    }

    var items []struct {
    	ID           int              `json:"id"`
    	Company      string           `json:"company"`
    	CrmCompanyID int              `json:"crmCompanyId"`
    	Title        string           `json:"title"`
    	Data         map[string]any   `json:"data"`
    	CreatedAt    string           `json:"createdAt"`
    	Fields       []map[string]any `json:"fields"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("response breakdown: %w", err)
    }
    for _, item := range items {
    	fmt.Println(item.ID, item.Company, item.Title)
    }
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({"limit": 50, "offset": 0});
    let page = client.call("humanresources.hcmlink.company.list", &params).await?;
    let result: Value = page.decode()?;
    let next = page.next;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": [
        {
            "id": 15,
            "company": "hr-company-001",
            "crmCompanyId": 12,
            "title": "Muller GmbH",
            "data": {
                "taxId": "1234567890"
            },
            "createdAt": "2026-08-06T17:51:02+01:00",
            "fields": [
                {
                    "field": "personal_number",
                    "title": "Personnel Number",
                    "type": "STRING",
                    "ttl": 86400
                }
            ]
        }
    ],
    "time": {
        "start": 1739860000.123,
        "finish": 1739860000.456,
        "duration": 0.333,
        "processing": 0.111,
        "date_start": "2026-08-06T17:51:02+01:00",
        "date_finish": "2026-08-06T17:51:02+01:00"
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`array`](../../data-types.md) | List of HCM Link companies [(detailed description)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Request execution time information ||
|#

#### result Array Element {#result}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | HCM Link company ID ||
|| **company**
[`string`](../../data-types.md) | Company code in the HR system ||
|| **crmCompanyId**
[`integer`](../../data-types.md) | CRM company ID ||
|| **title**
[`string`](../../data-types.md) | Company name ||
|| **data**
[`object`](../../data-types.md) | Additional company data: the `fields.data` object as it was passed to [humanresources.hcmlink.company.add](./humanresources-hcmlink-company-add.md) or [humanresources.hcmlink.company.update](./humanresources-hcmlink-company-update.md). If no data was passed, an empty array `[]` ||
|| **createdAt**
[`string`](../../data-types.md) | Creation date in ISO 8601 format ||
|| **fields**
[`array`](../../data-types.md) | List of company fields [(detailed description)](#fields) ||
|| **person**
[`string`](../../data-types.md) | Individual code in the HR system. Returned if `userId` is passed ||
|#

#### fields Array Element {#fields}

The method returns four field properties. The `entityType` object type, which is passed to [humanresources.hcmlink.company.add](./humanresources-hcmlink-company-add.md#field), is not included in the response.

#|
|| **Name**
`type` | **Description** ||
|| **field**
[`string`](../../data-types.md) | Field code in the HR system ||
|| **title**
[`string`](../../data-types.md) | Field name ||
|| **type**
[`string`](../../data-types.md) | Field type.

Possible values:

- `STRING` — string
- `FIRST_NAME` — first name
- `LAST_NAME` — last name
- `PATRONYMIC_NAME` — middle name
- `PHONE` — phone
- `EMAIL` — email address
- `ADDRESS` — address
- `BIRTHDAY` — date of birth
- `POSITION` — position
- `DEPARTMENT` — department
- `DOCUMENT_REGISTRATION_NUMBER` — document registration number
- `DOCUMENT_UID` — unique document identifier
- `DOCUMENT_DATE` — document date
- `UNKNOWN` — the type is not passed or not recognized ||
|| **ttl**
[`integer`](../../data-types.md) | Field value storage time in seconds ||
|#

## Error Handling

HTTP status: **200**, **403**

```json
{
    "error": "ACCESS_DENIED",
    "error_description": "Access denied! Access denied."
}
```

{% include notitle [Error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `200` | `0` | Operation failed | An internal error occurred while reading the company list. The error is returned inside `result`: `{"result": {"error": 0, "error_description": "Operation failed"}}` ||
|| `403` | `ACCESS_DENIED` | Access denied! Access denied. | The user on whose behalf the application runs is not an administrator ||
|| `403` | `WRONG_AUTH_TYPE` | Current authorization type is denied for this method Application context required | The method was called not from an application with OAuth authorization, for example, through a webhook ||
|#

Invalid `limit` and `offset` values do not cause an error: the method applies the default values. If `userId` is not a number, is less than 1, or is not passed, the method ignores it and returns all companies without the `person` field. If the user with `userId` is not mapped to any individual, the method returns an empty array `[]`.

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./humanresources-hcmlink-company-add.md)
- [{#T}](./humanresources-hcmlink-company-user-list.md)
- [{#T}](./humanresources-hcmlink-employee-list.md)
