# Get CRM Status Entity Types crm.status.entity.types

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute the method: any user

The method `crm.status.entity.types` returns a list of all supported directory types. Pass the code from the `ID` field to the `ENTITY_ID` parameter of the crm.status.* methods.

The set of directories depends on the Bitrix24 account: each deal pipeline and each SPA pipeline has its own stage directory, for example `DEAL_STAGE_9` or `DYNAMIC_177_STAGE_9`. Directories without stages, such as `SOURCE`, have only the `ID` and `NAME` fields in the response.

The method has no REST 3.0 equivalent. In REST 3.0, deal and SPA pipelines are returned by the [crm.&lt;type&gt;.category.list](../rest-v3/categories/crm-entity-category-list-rest-v3.md) method.

## Method Parameters

No parameters.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -H "Accept: application/json" \
         -d '{}' \
         https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.status.entity.types
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.status.entity.types
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each entity type returned in result[]
    type CrmStatusEntityType = {
      ID: string
      NAME: string
      ENTITY_TYPE_ID?: number
      SEMANTIC_INFO?: {
        START_FIELD: string
        FINAL_SUCCESS_FIELD: string
        FINAL_UNSUCCESS_FIELD: string
        FINAL_SORT: number
      } | unknown[]
      PREFIX?: string
      FIELD_ATTRIBUTE_SCOPE?: string
      IS_ENABLED?: boolean
      CATEGORY_ID?: number | string
      PARENT_ID?: string
      CATEGORY_NAME?: string
      CATEGORY_SORT?: number
      IS_DEFAULT_CATEGORY?: boolean
    }

    try {
      const response = await $b24.actions.v2.call.make<CrmStatusEntityType[]>({
        method: 'crm.status.entity.types',
        params: {},
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Entity types:', result.length, result)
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
      async function getStatusEntityTypes() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.status.entity.types',
            params: {},
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Entity types:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getStatusEntityTypes)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.status.entity.types().response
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
                'crm.status.entity.types',
                []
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
        "crm.status.entity.types",
        {},
        function(result) {
            if(result.error())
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
        'crm.status.entity.types',
        []
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.status.entity.types", nil)
    if err != nil {
    	return fmt.Errorf("crm.status.entity.types: %w", err)
    }

    // The response arrives as json.RawMessage — unmarshal it
    // into a struct matching the response shape shown below on this page.
    fmt.Printf("%s\n", res.Result)
    ```

- Rust

    ```rust
    // REST v1
    let result = client.statuses().entity_types().await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
  "result": [
    {
      "ID": "STATUS",
      "NAME": "Lead stages",
      "SEMANTIC_INFO": {
        "START_FIELD": "NEW",
        "FINAL_SUCCESS_FIELD": "CONVERTED",
        "FINAL_UNSUCCESS_FIELD": "JUNK",
        "FINAL_SORT": 0
      },
      "ENTITY_TYPE_ID": 1
    },
    {
      "ID": "SOURCE",
      "NAME": "Sources"
    },
    {
      "ID": "CONTACT_TYPE",
      "NAME": "Contact type"
    },
    {
      "ID": "COMPANY_TYPE",
      "NAME": "Company type"
    },
    {
      "ID": "EMPLOYEES",
      "NAME": "Number of employees"
    },
    {
      "ID": "INDUSTRY",
      "NAME": "Industry"
    },
    {
      "ID": "DEAL_TYPE",
      "NAME": "Deal type"
    },
    {
      "ID": "SMART_INVOICE_STAGE_5",
      "NAME": "Invoice stages",
      "SEMANTIC_INFO": [],
      "PREFIX": "DT31_5",
      "FIELD_ATTRIBUTE_SCOPE": "category_5",
      "ENTITY_TYPE_ID": 31,
      "IS_ENABLED": true,
      "CATEGORY_ID": 5
    },
    {
      "ID": "DEAL_STAGE_1",
      "NAME": "Newest deal stages",
      "PARENT_ID": "DEAL_STAGE",
      "SEMANTIC_INFO": {
        "START_FIELD": "C1:NEW",
        "FINAL_SUCCESS_FIELD": "C1:WON",
        "FINAL_UNSUCCESS_FIELD": "C1:LOSE",
        "FINAL_SORT": 0
      },
      "PREFIX": "C1",
      "FIELD_ATTRIBUTE_SCOPE": "category_1",
      "ENTITY_TYPE_ID": 2,
      "CATEGORY_ID": "1"
    },
    {
      "ID": "DEAL_STAGE",
      "NAME": "General deal stages",
      "SEMANTIC_INFO": {
        "START_FIELD": "NEW",
        "FINAL_SUCCESS_FIELD": "WON",
        "FINAL_UNSUCCESS_FIELD": "LOSE",
        "FINAL_SORT": 0
      },
      "FIELD_ATTRIBUTE_SCOPE": "",
      "ENTITY_TYPE_ID": 2,
      "CATEGORY_ID": 0
    },
    {
      "ID": "QUOTE_STATUS",
      "NAME": "Quote stages",
      "SEMANTIC_INFO": {
        "START_FIELD": "DRAFT",
        "FINAL_SUCCESS_FIELD": "APPROVED",
        "FINAL_UNSUCCESS_FIELD": "DECLAINED",
        "FINAL_SORT": 0
      },
      "ENTITY_TYPE_ID": 7
    },
    {
      "ID": "HONORIFIC",
      "NAME": "Inquiries"
    },
    {
      "ID": "CALL_LIST",
      "NAME": "Call statuses"
    },
    {
      "ID": "SMART_DOCUMENT_STAGE_13",
      "NAME": "Document stages",
      "SEMANTIC_INFO": [],
      "PREFIX": "DT36_13",
      "FIELD_ATTRIBUTE_SCOPE": "category_13",
      "ENTITY_TYPE_ID": 36,
      "IS_ENABLED": true,
      "CATEGORY_ID": 13
    },
    {
      "ID": "DYNAMIC_177_STAGE_7",
      "NAME": "Equipment Procurement (General)",
      "SEMANTIC_INFO": [],
      "PREFIX": "DT177_7",
      "FIELD_ATTRIBUTE_SCOPE": "category_7",
      "ENTITY_TYPE_ID": 177,
      "IS_ENABLED": true,
      "CATEGORY_ID": 7,
      "CATEGORY_NAME": "General",
      "CATEGORY_SORT": 500,
      "IS_DEFAULT_CATEGORY": true
    },
    {
      "ID": "DYNAMIC_177_STAGE_9",
      "NAME": "Equipment Procurement (Second pipeline)",
      "SEMANTIC_INFO": [],
      "PREFIX": "DT177_9",
      "FIELD_ATTRIBUTE_SCOPE": "category_9",
      "ENTITY_TYPE_ID": 177,
      "IS_ENABLED": true,
      "CATEGORY_ID": 9,
      "CATEGORY_NAME": "Second pipeline",
      "CATEGORY_SORT": 500,
      "IS_DEFAULT_CATEGORY": false
    }
  ],
  "time": {
    "start": 1752142616.128453,
    "finish": 1752142616.215683,
    "duration": 0.08722996711730957,
    "processing": 0.018637895584106445,
    "date_start": "2025-07-10T11:16:56+01:00",
    "date_finish": "2025-07-10T11:16:56+01:00",
    "operating_reset_at": 1752143216,
    "operating": 0
  }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`array`](../../data-types.md) | Array of objects describing the types of directories [(detailed field description)](#result)||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Fields of the Result Object {#result}

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`string`](../../data-types.md) | Directory code. Use the value in the `ENTITY_ID` field of the [crm.status.*](./index.md) methods ||
|| **NAME**
[`string`](../../data-types.md) | Directory name. For SPA stages — the SPA name and the pipeline name in parentheses ||
|| **ENTITY_TYPE_ID**
[`integer`](../../data-types.md) | [CRM object type](../data-types.md#object_type) to which the stages belong. Present only for stage directories ||
|| **SEMANTIC_INFO**
[`object`](../../data-types.md) | Codes of the key stages for lead, deal, and estimate stages:
- `START_FIELD` — first stage
- `FINAL_SUCCESS_FIELD` — successful stage
- `FINAL_UNSUCCESS_FIELD` — main failed stage
- `FINAL_SORT` — service field, `0` in the response

For invoice, document, and SPA stages, an empty array `[]` is returned ||
|| **PREFIX**
[`string`](../../data-types.md) | Pipeline stage code prefix without the colon, for example `C1` or `DT177_9`. In a stage code, the prefix is separated by a colon: `C1:NEW`. Absent for stages of the main deal pipeline, leads, and estimates ||
|| **FIELD_ATTRIBUTE_SCOPE**
[`string`](../../data-types.md) | Service pipeline code for required field settings by stage, for example `category_1`. An empty string for the main deal pipeline ||
|| **IS_ENABLED**
[`boolean`](../../data-types.md) | Whether stages are enabled for the object type. Present for invoice, document, and SPA stages ||
|| **CATEGORY_ID**
[`integer`](../../data-types.md) | Pipeline identifier. For additional deal pipelines, it is returned as a string, for example `"1"` ||
|| **PARENT_ID**
[`string`](../../data-types.md) | Code of the main pipeline stage directory. Present for additional deal pipelines, value `DEAL_STAGE` ||
|| **CATEGORY_NAME**
[`string`](../../data-types.md) | Pipeline name. Present for SPA stages ||
|| **CATEGORY_SORT**
[`integer`](../../data-types.md) | Pipeline sort order. Present for SPA stages ||
|| **IS_DEFAULT_CATEGORY**
[`boolean`](../../data-types.md) | Default SPA pipeline. Present for SPA stages ||
|#

## Error Handling

The method does not return errors.

{% include [System errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-status-entity-items.md)
- [{#T}](./crm-status-list.md)
- [{#T}](./crm-status-fields.md)
- [{#T}](./crm-status-add.md)
- [{#T}](./crm-status-update.md)
- [{#T}](./crm-status-delete.md) 