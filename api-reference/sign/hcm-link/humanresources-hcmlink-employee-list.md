# Get Mapped HCM Link Employee List humanresources.hcmlink.employee.list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`humanresources.hcmlink`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

The `humanresources.hcmlink.employee.list` method retrieves a list of mapped employees from the HR system and Bitrix24.

The method can only be executed in the context of authorization of the [application](../../../settings/app-installation/index.md).

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **company***
[`string`](../../data-types.md) | Company code in the HR system.

You can get the code using [humanresources.hcmlink.company.list](./humanresources-hcmlink-company-list.md) ||
|| **limit**
[`integer`](../../data-types.md) | Number of records per page.

Allowed values: 1 to 1000. Default value: 100. If the value is out of range or is not a number, the method does not return an error and applies 100 ||
|| **offset**
[`integer`](../../data-types.md) | Offset for page navigation.

Default value: 0. The method replaces a negative value or a non-numeric value with 0 ||
|| **updatedAt**
[`string`](../../data-types.md) | Modification date in ISO 8601 format, for example, `2026-08-06T17:51:02+01:00`. If passed, the method returns records whose `updatedAt` is greater than or equal to this date. If the value cannot be parsed as a date, the filter is not applied ||
|#

Records are sorted by `updatedAt` in ascending order. To retrieve only changes, store the `updatedAt` of the last received record and pass it in the next request. The filter includes the boundary, so the record with this `updatedAt` is returned again: discard it by `id`. The method does not return `total` or `next`: if the response contains fewer records than `limit`, this is the last page.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"company":"hr-company-001","limit":50,"offset":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/humanresources.hcmlink.employee.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make({
        method: 'humanresources.hcmlink.employee.list',
        params: {
          company: 'hr-company-001',
          limit: 50,
          offset: 0,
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
      async function getHcmLinkEmployees() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'humanresources.hcmlink.employee.list',
            params: {
              company: 'hr-company-001',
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

      document.addEventListener('DOMContentLoaded', getHcmLinkEmployees)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.humanresources.hcmlink.employee.list(
            company="hr-company-001",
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
                'humanresources.hcmlink.employee.list',
                [
                    'company' => 'hr-company-001',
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
        echo 'Error getting employees: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'humanresources.hcmlink.employee.list',
        {
            company: 'hr-company-001',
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
        'humanresources.hcmlink.employee.list',
        [
            'company' => 'hr-company-001',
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
    res, err := client.Core().Call(ctx, "humanresources.hcmlink.employee.list", b24.Params{
    	"company": "hr-company-001",
    	"limit":   50,
    	"offset":  0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("humanresources.hcmlink.employee.list: %w", err)
    }

    var items []struct {
    	ID        int `json:"id"`
    	Company   string `json:"company"`
    	Person    string `json:"person"`
    	Employees []struct {
    		ID        int            `json:"id"`
    		Employee  string         `json:"employee"`
    		Data      map[string]any `json:"data"`
    		CreatedAt string         `json:"createdAt"`
    	} `json:"employees"`
    	UserID    int    `json:"userId"`
    	Title     string `json:"title"`
    	CreatedAt string `json:"createdAt"`
    	UpdatedAt string `json:"updatedAt"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("response breakdown: %w", err)
    }
    for _, item := range items {
    	fmt.Println(item.ID, item.Person, item.UserID)
    }
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({"company": "hr-company-001", "limit": 50, "offset": 0});
    let result: Value = client.call_json("humanresources.hcmlink.employee.list", &params).await?;
    // For the next page, increase offset by limit.
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": [
        {
            "id": 7,
            "company": "hr-company-001",
            "person": "person-001",
            "employees": [
                {
                    "id": 21,
                    "employee": "employee-001",
                    "data": {
                        "firstName": "Klaus",
                        "lastName": "Weber",
                        "patronymicName": "Klaus",
                        "position": "Manager"
                    },
                    "createdAt": "2026-08-06T17:51:02+01:00"
                }
            ],
            "userId": 25,
            "title": "Klaus Weber",
            "createdAt": "2026-08-06T17:51:02+01:00",
            "updatedAt": "2026-08-06T17:51:02+01:00"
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
[`array`](../../data-types.md) | List of mapped employees [(detailed description)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Request execution time information ||
|#

#### result Array Element {#result}

Each element is an individual `person` with the list of their employees `employees`: one person can have several employment records in a company, for example, in different positions. For more details, see [Employee IDs](./index.md#employee-ids).

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Individual ID in HCM Link ||
|| **company**
[`string`](../../data-types.md) | Company code in the HR system ||
|| **person**
[`string`](../../data-types.md) | Individual code in the HR system ||
|| **employees**
[`array`](../../data-types.md) | List of HR system employees linked to the individual [(detailed description)](#employees) ||
|| **userId**
[`integer`](../../data-types.md) | ID of the Bitrix24 user to whom the individual is mapped. The method also returns individuals without a mapping, and their `userId` equals `0`: the individual was added by [humanresources.hcmlink.employee.set](./humanresources-hcmlink-employee-set.md) without `userId`, or the mapping was removed in the interface or by `employee.set` with `userId` = `0` ||
|| **title**
[`string`](../../data-types.md) | Name of the individual, built from `firstName`, `lastName`, and `patronymicName` according to the Bitrix24 name format ||
|| **createdAt**
[`string`](../../data-types.md) | Creation date in ISO 8601 format ||
|| **updatedAt**
[`string`](../../data-types.md) | Modification date in ISO 8601 format ||
|#

#### employees Array Element {#employees}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | HCM Link employee ID ||
|| **employee**
[`string`](../../data-types.md) | Employee code in the HR system ||
|| **data**
[`object`](../../data-types.md) | Employee data passed in `data[].data` of the [humanresources.hcmlink.employee.set](./humanresources-hcmlink-employee-set.md#employee-data) method. All values are strings; empty values are not saved.

Standard keys:

- `lastName` — last name
- `firstName` — first name
- `patronymicName` — middle name
- `snils` — social insurance number
- `position` — position
- `employeeNumber` — personnel number
- `birthDate` — date of birth
- `gender` — gender

Other keys are returned as is ||
|| **createdAt**
[`string`](../../data-types.md) | Creation date in ISO 8601 format ||
|#

## Error Handling

HTTP status: **200**, **403**

```json
{
    "error": 510,
    "error_description": "Operation failed"
}
```

{% include notitle [Error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `200` | `510` | Operation failed | The company with the `company` code was not found, or the `company` parameter is not passed. The error is returned at the root of the response ||
|| `200` | `0` | Operation failed | An internal error occurred while reading the list. The error is returned inside `result`: `{"result": {"error": 0, "error_description": "Operation failed"}}` ||
|| `403` | `ACCESS_DENIED` | Access denied! Access denied. | The user on whose behalf the application runs is not an administrator ||
|| `403` | `WRONG_AUTH_TYPE` | Current authorization type is denied for this method Application context required | The method was called not from an application with OAuth authorization, for example, through a webhook ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./humanresources-hcmlink-employee-set.md)
- [{#T}](./humanresources-hcmlink-field-value-set.md)
