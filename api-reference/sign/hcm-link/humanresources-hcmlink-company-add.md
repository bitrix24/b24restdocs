# Add HCM Link Company humanresources.hcmlink.company.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`humanresources.hcmlink`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

The `humanresources.hcmlink.company.add` method adds a company from an HR system to the HCM Link integration.

The method can only be executed in the context of authorization of the [application](../../../settings/app-installation/index.md).

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Company data from the HR system [(detailed description)](#fields) ||
|#

### fields Parameter {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **company***
[`string`](../../data-types.md) | Company code in the HR system, for example, a GUID from an ERP system.

The code is unique within the integration. If a company with this code has already been added, the method does not create a new one: it overwrites the data of the existing company and returns its ID ||
|| **crmCompanyId***
[`integer`](../../data-types.md) | CRM company ID.

You can get the ID using [crm.item.list](../../crm/universal/crm-item-list.md) with the `entityTypeId = 4` parameter and the `isMyCompany = Y` filter ||
|| **title***
[`string`](../../data-types.md) | Company name ||
|| **data**
[`object`](../../data-types.md) | Additional company data in any format, for example, `{"taxId": "1234567890"}`. The method saves the object as is, without validating keys, and returns it in [humanresources.hcmlink.company.list](./humanresources-hcmlink-company-list.md).

Bitrix24 reads the `config` key as a JSON string with an array of `{"title": "...", "value": "..."}` objects — the company connection parameters.

If `data` is not passed or is not an object, an empty array is saved, and the list methods return `"data": []` ||
|| **fields***
[`array`](../../data-types.md) | List of HR system fields. The array must not be empty [(detailed description)](#field) ||
|#

### fields.fields Array Element {#field}

#|
|| **Name**
`type` | **Description** ||
|| **field***
[`string`](../../data-types.md) | Field code in the HR system ||
|| **title***
[`string`](../../data-types.md) | Field name ||
|| **type**
[`string`](../../data-types.md) | Field type. If no value is passed, the method saves the field with the internal `UNKNOWN` type.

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
- `DOCUMENT_UID` — unique document ID
- `DOCUMENT_DATE` — document date ||
|| **entityType**
[`string`](../../data-types.md) | Type of object the field belongs to. If no value is passed, the method saves the field with the internal `UNKNOWN` type.

Possible values:

- `EMPLOYEE` — employee
- `COMPANY` — company
- `DOCUMENT` — document ||
|| **ttl**
[`integer`](../../data-types.md) | Field value storage time in seconds.

Default value: 86400 ||
|#

## Code Examples

{% include [Examples note](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"company":"hr-company-001","crmCompanyId":12,"title":"Muller GmbH","data":{"taxId":"1234567890"},"fields":[{"field":"personal_number","title":"Personnel Number","type":"STRING","entityType":"EMPLOYEE","ttl":86400}]},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/humanresources.hcmlink.company.add
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make({
        method: 'humanresources.hcmlink.company.add',
        params: {
          fields: {
            company: 'hr-company-001',
            crmCompanyId: 12,
            title: 'Muller GmbH',
            data: {
              taxId: '1234567890',
            },
            fields: [
              {
                field: 'personal_number',
                title: 'Personnel Number',
                type: 'STRING',
                entityType: 'EMPLOYEE',
                ttl: 86400,
              },
            ],
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        console.info(response.getData()!.result)
      }
    } catch (error) {
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@1/dist/umd/index.min.js"></script>
    <script>
      async function addHcmLinkCompany() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'humanresources.hcmlink.company.add',
            params: {
              fields: {
                company: 'hr-company-001',
                crmCompanyId: 12,
                title: 'Muller GmbH',
                data: {
                  taxId: '1234567890'
                },
                fields: [
                  {
                    field: 'personal_number',
                    title: 'Personnel Number',
                    type: 'STRING',
                    entityType: 'EMPLOYEE',
                    ttl: 86400
                  }
                ]
              }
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

      document.addEventListener('DOMContentLoaded', addHcmLinkCompany)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.humanresources.hcmlink.company.add(
            fields={
                "company": "hr-company-001",
                "crmCompanyId": 12,
                "title": "Muller GmbH",
                "data": {
                    "inn": "1234567890",
                },
                "fields": [
                    {
                        "field": "personal_number",
                        "title": "Personnel Number",
                        "type": "STRING",
                        "entityType": "EMPLOYEE",
                        "ttl": 86400,
                    },
                ],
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
                'humanresources.hcmlink.company.add',
                [
                    'fields' => [
                        'company' => 'hr-company-001',
                        'crmCompanyId' => 12,
                        'title' => 'Muller GmbH',
                        'data' => [
                            'taxId' => '1234567890',
                        ],
                        'fields' => [
                            [
                                'field' => 'personal_number',
                                'title' => 'Personnel Number',
                                'type' => 'STRING',
                                'entityType' => 'EMPLOYEE',
                                'ttl' => 86400,
                            ],
                        ],
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding company: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'humanresources.hcmlink.company.add',
        {
            fields: {
                company: 'hr-company-001',
                crmCompanyId: 12,
                title: 'Muller GmbH',
                data: { taxId: '1234567890' },
                fields: [{ field: 'personal_number', title: 'Personnel Number', type: 'STRING', entityType: 'EMPLOYEE', ttl: 86400 }]
            }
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
        'humanresources.hcmlink.company.add',
        [
            'fields' => [
                'company' => 'hr-company-001',
                'crmCompanyId' => 12,
                'title' => 'Muller GmbH',
                'data' => [
                    'taxId' => '1234567890',
                ],
                'fields' => [
                    [
                        'field' => 'personal_number',
                        'title' => 'Personnel Number',
                        'type' => 'STRING',
                        'entityType' => 'EMPLOYEE',
                        'ttl' => 86400,
                    ],
                ],
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the "SDK for Go" section
    res, err := client.Core().Call(ctx, "humanresources.hcmlink.company.add", b24.Params{
    	"fields": b24.Params{
    		"company":      "hr-company-001",
    		"crmCompanyId": 12,
    		"title":        "Muller GmbH",
    		"data": b24.Params{
    			"taxId": "1234567890",
    		},
    		"fields": []b24.Params{
    			{
    				"field":      "personal_number",
    				"title":      "Personnel Number",
    				"type":       "STRING",
    				"entityType": "EMPLOYEE",
    				"ttl":        86400,
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("humanresources.hcmlink.company.add: %w", err)
    }

    var id int
    if err := json.Unmarshal(res.Result, &id); err != nil {
    	return fmt.Errorf("response parsing: %w", err)
    }
    fmt.Println(id)
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "fields": {
            "company": "hr-company-001",
            "crmCompanyId": 12,
            "title": "Muller GmbH",
            "data": {"taxId": "1234567890"},
            "fields": [
                {
                    "field": "personal_number",
                    "title": "Personnel Number",
                    "type": "STRING",
                    "entityType": "EMPLOYEE",
                    "ttl": 86400
                }
            ]
        }
    });
    let result: Value = client.call_json("humanresources.hcmlink.company.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": 15,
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
[`integer`](../../data-types.md) | ID of the added HCM Link company ||
|| **time**
[`time`](../../data-types.md#time) | Request execution time information ||
|#

## Error Handling

HTTP status: **200**, **403**

```json
{
    "result": {
        "error": 0,
        "error_description": "Operation failed"
    }
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `200` | `0` | Operation failed | `crmCompanyId`, `company`, `title`, or `fields` is not passed or is empty, or a save error occurred. The error is returned inside `result`: `{"result": {"error": 0, "error_description": "Operation failed"}}` ||
|| `200` | `510` | Operation failed | The CRM company with the `crmCompanyId` ID was not found. The error is returned at the root of the response: `{"error": 510, "error_description": "Operation failed"}` ||
|| `403` | `ACCESS_DENIED` | Access denied! Access denied. | The user on whose behalf the application runs is not an administrator ||
|| `403` | `WRONG_AUTH_TYPE` | Current authorization type is denied for this method Application context required | The method was called not from an application with OAuth authorization, for example, through a webhook ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./humanresources-hcmlink-company-update.md)
- [{#T}](./humanresources-hcmlink-company-list.md)
- [{#T}](./humanresources-hcmlink-employee-set.md)
