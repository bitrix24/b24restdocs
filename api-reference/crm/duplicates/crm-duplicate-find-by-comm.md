# Get Leads, Contacts, and Companies with Matching Data crm.duplicate.findbycomm

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
> 
> Who can execute the method: a user with permission to read leads, contacts, or companies — at least one of these types

The method `crm.duplicate.findbycomm` returns the identifiers of leads, contacts, and companies that contain phone numbers or email addresses from a specified list. The search does not consider the phone extension.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **type***
[`string`](../../data-types.md) | Type of communication. Possible values:
- `EMAIL` — email address
- `PHONE` — phone ||
|| **values***
[`string[]`](../../data-types.md) | Array of emails or phone numbers.  

The method processes no more than 20 distinct non-empty string values. Empty and non-string values, as well as duplicate search criteria, are skipped ||
|| **entity_type**
[`string`](../../data-types.md) | Type of object. Possible values:
- `LEAD` — lead
- `CONTACT` — contact
- `COMPANY` — company

If not specified — the search is performed across all three types. An unrecognized value, such as `FOO`, works the same as an unspecified parameter.

For other CRM object types, such as `QUOTE`, `SMART_INVOICE`, or `DYNAMIC_1038`, the method returns an empty array `[]` without an error. For `DEAL`, the method returns an error ||
|#

### Method Operation Features

For each processed value, the method searches for up to 20 matches in total across the selected object types. If the limit is reached, some matches may be missing from the response. Split the requests by object type if you need to check each type.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -H "Accept: application/json" \
         -d '{"entity_type":"CONTACT","type":"PHONE","values":["8976543","11223355"]}' \
         https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.duplicate.findbycomm
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -H "Accept: application/json" \
         -d '{"auth":"**put_access_token_here**","entity_type":"CONTACT","type":"PHONE","values":["8976543","11223355"]}' \
         https://**put_your_bitrix24_address**/rest/crm.duplicate.findbycomm
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type FindByCommResult = {
      LEAD?: number[]
      CONTACT?: number[]
      COMPANY?: number[]
    } | []

    try {
      const response = await $b24.actions.v2.call.make<FindByCommResult>({
        method: 'crm.duplicate.findbycomm',
        params: {
          entity_type: 'CONTACT',
          type: 'PHONE',
          values: ['8976543', '11223355'],
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Contacts with duplicate phone:', Array.isArray(result) ? [] : result.CONTACT ?? [])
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
      async function findDuplicatesByComm() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.duplicate.findbycomm',
            params: {
              entity_type: 'CONTACT',
              type: 'PHONE',
              values: ['8976543', '11223355'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Contacts with duplicate phone:', Array.isArray(result) ? [] : result.CONTACT ?? [])
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', findDuplicatesByComm)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.duplicate.findbycomm(
            entity_type="CONTACT",
            type="PHONE",
            values=["8976543", "11223355"],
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
                'crm.duplicate.findbycomm',
                [
                    'entity_type' => 'CONTACT',
                    'type'        => 'PHONE',
                    'values'      => ['8976543', '11223355'],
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
        "crm.duplicate.findbycomm",
        {
            entity_type: "CONTACT",
            type: "PHONE",
            values: ["8976543", "11223355"]
        },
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
        'crm.duplicate.findbycomm',
        [
            'entity_type' => 'CONTACT',
            'type' => 'PHONE',
            'values' => ['8976543', '11223355']
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.duplicate.findbycomm", b24.Params{
    	"entity_type": "CONTACT",
    	"type":        "PHONE",
    	"values":      []string{"8976543", "11223355"},
    })
    if err != nil {
    	return fmt.Errorf("crm.duplicate.findbycomm: %w", err)
    }

    // The CONTACT key is present only if contacts are found.
    raw, ok := b24.Unwrap(res.Result, "CONTACT")
    if !ok {
    	fmt.Println("No matches found")
    	return nil
    }

    fmt.Printf("%s\n", raw)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "entity_type": "CONTACT",
        "type": "PHONE",
        "values": ["8976543", "11223355"]
    });
    let result: Value = client.call_json("crm.duplicate.findbycomm", &params).await?;
    ```

{% endlist %}

## Response Handling

[System field visibility](../index.md#system-field-visibility) limits the search to the categories and object types where the requested communication type is visible to the user. Matches on a hidden phone number or email are not returned and do not count toward the search limit.

HTTP status: **200**

```json
{
    "result": {
        "CONTACT": [275, 2297]
    },
    "time": {
        "start": 1750684060.672785,
        "finish": 1750684060.724903,
        "duration": 0.05211806297302246,
        "processing": 0.018191099166870117,
        "date_start": "2025-06-23T16:07:40+03:00",
        "date_finish": "2025-06-23T16:07:40+03:00",
        "operating_reset_at": 1750684660,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) or [`array`](../../data-types.md) | Found elements [(detailed description)](#result) ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Object result {#result}

`result` contains only the object types for which matches are found. If there are no matches, `result` contains an empty array `[]`.

#|
|| **Name**
`type` | **Description** ||
|| **LEAD**
[`integer[]`](../../data-types.md) | Array of identifiers of found leads ||
|| **CONTACT**
[`integer[]`](../../data-types.md) | Array of identifiers of found contacts ||
|| **COMPANY**
[`integer[]`](../../data-types.md) | Array of identifiers of found companies ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "",
    "error_description": "Communication type is not defined."
}
```

{% include notitle [Error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `Access denied.` | The user has no permission to read leads, contacts, or companies ||
|| `400` | Empty value | `Communication type is not defined.` | Required parameter `type` is not specified ||
|| `400` | Empty value | `Communication type '{type}' is not supported in current context.` | An unsupported communication type was specified ||
|| `400` | Empty value | `Communication values is not defined.` | The `values` parameter is not specified, is not an array, or is an empty array ||
|| `400` | Empty value | `Deal is not supported in current context.` | The `entity_type` parameter is set to `DEAL` ||
|#

{% include [System errors](./../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./crm-entity-merge-batch.md)
- [{#T}](../../../tutorials/crm/how-to-get-lists/search-by-phone-and-email.md)