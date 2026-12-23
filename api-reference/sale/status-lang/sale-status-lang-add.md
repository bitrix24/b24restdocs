# Add Localization sale.statusLang.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

The method `sale.statusLang.add` adds localization for the order or delivery status.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Field values (detailed description provided [below](#parameter-fields)) for adding status localization in the form of a structure:

```js
fields: {
    statusId: 'value',
    lid: 'value',
    name: 'value',
    description: 'value'
}
```

||
|#

### Parameter fields

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **statusId***
[`sale_status.id`](../data-types.md) | Symbolic identifier of the status ||
|| **lid***
[`sale_lang.lid`](../data-types.md) | Language identifier. Current possible values are listed below:

- ar — Arabic
- br — Portuguese
- de — German
- en — English
- fr — French
- hi — Hindi
- id — Indonesian
- in — English (India)
- it — Italian
- ja — Japanese
- la — Spanish
- ms — Malay
- pl — Polish
- de — German
- sc — Chinese (Simplified)
- tc — Chinese (Traditional)
- th — Thai
- tr — Turkish
- ua — Ukrainian
- vn — Vietnamese

The list of available languages can be obtained using the method [sale.statusLang.getListLangs](./sale-status-lang-get-list-langs.md)
||
|| **name***
[`string`](../../data-types.md) | Name of the status for the created localization ||
|| **description**
[`string`](../../data-types.md) | Description of the status for the created localization ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"statusId":"RD","lid":"de","name":"Returned by Customer","description":"The customer returned the product due to a defect"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.statusLang.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"statusId":"RD","lid":"de","name":"Returned by Customer","description":"The customer returned the product due to a defect"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.statusLang.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type StatusLangAddResult = {
      statusLang: {
        description: string
        lid: string
        name: string
        statusId: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<StatusLangAddResult>({
        method: 'sale.statusLang.add',
        params: {
          fields: {
            statusId: 'RD',
            lid: 'ru',
            name: 'Returned by buyer',
            description: 'Buyer returned the item due to a defect',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info(result.statusLang)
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
      async function addStatusLang() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.statusLang.add',
            params: {
              fields: {
                statusId: 'RD',
                lid: 'ru',
                name: 'Returned by buyer',
                description: 'Buyer returned the item due to a defect',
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
          console.info(result.statusLang)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addStatusLang)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "statusId": "RD",
        "lid": "ru",
        "name": "Returned by the customer",
        "description": "The customer returned the product because of a defect",
    }

    try:
        bitrix_response = client.sale.statuslang.add(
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
                'sale.statusLang.add',
                [
                    'fields' => [
                        'statusId'    => 'RD',
                        'lid'         => 'de',
                        'name'        => 'Returned by Customer',
                        'description' => 'The customer returned the product due to a defect'
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error adding status language: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.statusLang.add',
        {
            fields: {
                statusId: 'RD',
                lid: 'de',
                name: 'Returned by Customer',
                description: 'The customer returned the product due to a defect'
            }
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
        'sale.statusLang.add',
        [
            'fields' =>
            [
                'statusId' => 'RD',
                'lid' => 'de',
                'name' => 'Returned by Customer',
                'description' => 'The customer returned the product due to a defect'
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
    res, err := client.Core().Call(ctx, "sale.statusLang.add", b24.Params{
    	"fields": b24.Params{
    		"statusId":    "RD",
    		"lid":         "ru",
    		"name":        "Returned by Customer",
    		"description": "The customer returned the product due to a defect",
    	},
    })
    if err != nil {
        return fmt.Errorf("sale.statusLang.add: %w", err)
    }

    // The method wraps the response in an object with the "statusLang" key.
    raw, ok := b24.Unwrap(res.Result, "statusLang")
    if !ok {
        return fmt.Errorf("no statusLang key in the response")
    }

    var item struct {
    	Description string `json:"description"`
    	Lid         string `json:"lid"`
    	Name        string `json:"name"`
    	StatusID    string `json:"statusId"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
        return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Description, item.Lid)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "statusId": "RD",
            "lid": "de",
            "name": "Returned by Customer",
            "description": "The customer returned the product due to a defect"
        }
    });
    let result: Value = client.call_json("sale.statusLang.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "statusLang": {
            "description": "The customer returned the product due to a defect",
            "lid": "de",
            "name": "Returned by Customer",
            "statusId": "RD"
        }
    },
    "time": {
        "start": 1712218058.514339,
        "finish": 1712218060.34603,
        "duration": 1.831691026687622,
        "processing": 0.042268991470336914,
        "date_start": "2024-04-04T11:07:38+02:00",
        "date_finish": "2024-04-04T11:07:40+02:00"
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response ||
|| **statusLang**
[`sale_status_lang`](../data-types.md) | Object containing information about the added status localization ||
|| **time**
[`time`](../../data-types.md) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": 201750000003,
    "error_description": "Duplicate entry for key [statusId, lid]"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** ||
|| `201750000003` | Localization for the provided status already exists ||
|| `201750000004` | An unknown localization language identifier `lid` was provided ||
|| `200040300020` | Insufficient permissions to add status localization ||
|| `100` | The `fields` parameter is missing or empty ||
|| `0` | Required fields in the `fields` structure are not provided ||
|| `0` | Other errors (e.g., fatal errors) ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning 

- [{#T}](./index.md)
- [{#T}](./sale-status-lang-get-list-langs.md)
- [{#T}](./sale-status-lang-list.md)
- [{#T}](./sale-status-lang-delete-by-filter.md)
- [{#T}](./sale-status-lang-get-fields.md)
