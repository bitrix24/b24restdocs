# Get data about the digital workplace by id crm.automatedsolution.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute the method: a Bitrix24 administrator or a user with the "Edit automation solutions" or "Edit settings" permission for "Automated solutions" in CRM access permissions

The method `crm.automatedsolution.get` returns the digital workplace by the identifier `id`.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../data-types.md) | Identifier of the digital workplace ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":393}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.automatedsolution.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":393,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.automatedsolution.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type AutomatedSolutionGetResult = {
      automatedSolution: {
        id: number
        title: string
        typeIds: number[]
        additionalTypeIds: number[]
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<AutomatedSolutionGetResult>({
        method: 'crm.automatedsolution.get',
        params: {
          id: 393,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.automatedSolution)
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
      async function getAutomatedSolution() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.automatedsolution.get',
            params: {
              id: 393,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info(result.automatedSolution)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getAutomatedSolution)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.automatedsolution.get(
            bitrix_id=393,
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
                'crm.automatedsolution.get',
                [
                    'id' => 393,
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
        "crm.automatedsolution.get",
        {
            "id": 393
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
        'crm.automatedsolution.get',
        [
            'id' => 393
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "crm.automatedsolution.get", b24.Params{
    	"id": 393,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.automatedsolution.get: %w", err)
    }

    // The method wraps the response in an object with the "automatedSolution" key.
    raw, ok := b24.Unwrap(res.Result, "automatedSolution")
    if !ok {
    	return fmt.Errorf("no automatedSolution key in the response")
    }

    var item struct {
    	ID    b24.ID `json:"id"`
    	Title string `json:"title"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.ID, item.Title)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 393});
    let result: Value = client.call_json("crm.automatedsolution.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
	"result": {
		"automatedSolution": {
			"id": 393,
			"title": "HR",
			"typeIds": [
				4,
				9,
				77,
				157,
				225
			],
			"additionalTypeIds": []
		}
	},
	"time": {
		"start": 1715849396.642359,
		"finish": 1715849396.954623,
		"duration": 0.31226396560668945,
		"processing": 0.0068209171295166016,
		"date_start": "2024-05-16T11:49:56+02:00",
		"date_finish": "2024-05-16T11:49:56+02:00",
		"operating_reset_at": 1715849996,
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
|| **automatedSolution**
[`object`](../../data-types.md) | Information about the digital workplace. The object is nested in `result` [(detailed description)](#automatedSolution) ||
|| **time**
[`time`](../../data-types.md) | Information about the request execution time ||
|#

#### Object automatedSolution {#automatedSolution}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../data-types.md) | Unique identifier of the digital workplace ||
|| **title**
[`string`](../../data-types.md) | Name of the digital workplace ||
|| **typeIds**
[`crm_dynamic_type.id[]`](../data-types.md) | Identifiers of the smart processes linked to the workplace. If no smart processes are linked, an empty array is returned ||
|| **additionalTypeIds**
[`crm_dynamic_type.id[]`](../data-types.md) | Identifiers of the smart processes additionally placed in the workplace. Their primary workplace is a different one. If there are no additional smart processes, an empty array is returned ||
|#

{% note warning %}

The digital workplace identifier and `customSectionId` from the [crm.type.get](../universal/user-defined-object-types/crm-type-get.md) method may differ: they are stored in different tables. The `customSectionId` and `customSections` parameters of the `crm.type.*` methods are deprecated. Take the workplace identifier from the response of [crm.automatedsolution.add](./crm-automated-solution-add.md) or [crm.automatedsolution.list](./crm-automated-solution-list.md)

{% endnote %}

## Error Handling

HTTP status: **400**

```json
{
    "error":"NOT_FOUND",
    "error_description":"Item was not found."
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** ||
|| `ACCESS_DENIED` | Insufficient permissions ||
|| `NOT_FOUND` | Digital workplace with such `id` not found ||
|| `RESTRICTED_BY_TARIFF` | The workplace was installed from the Automated solution gallery and is locked: your current plan does not allow working with it ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Exploring

- [{#T}](./index.md)
- [{#T}](./crm-automated-solution-get-rest-v3.md)
- [{#T}](./crm-automated-solution-add.md)
- [{#T}](./crm-automated-solution-update.md)
- [{#T}](./crm-automated-solution-list.md)
- [{#T}](./crm-automated-solution-delete.md)
- [{#T}](./crm-automated-solution-fields.md)