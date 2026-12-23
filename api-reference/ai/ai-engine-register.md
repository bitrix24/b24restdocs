# Register the Service ai.engine.register

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`ai_admin`](../scopes/permissions.md)
>
> Who can execute the method: administrator

The method `ai.engine.register` registers a custom AI service.

The method is available in Bitrix24 Cloud. It is not registered in the REST API in the on-premise edition.

## Method Parameters

{% include [Note on required parameters](../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **name***
[`string`](../data-types.md) | The name of the service that will be displayed in the interface ||
|| **code***
[`string`](../data-types.md) | A unique code for the service.

Only characters `A-Za-z0-9-_` are allowed ||
|| **category***
[`string`](../data-types.md) | The category of the service.

Possible values:
- `text` — text requests
- `image` — image generation
- `audio` — audio processing
- `call` — call recording processing
- `vision` — image analysis
- `classify` — data classification ||
|| **completions_url***
[`string`](../data-types.md) | The URL endpoint of the handler, which must respond with HTTP status `200` during registration verification [(detailed description)](#endpoint) ||
|| **settings**
[`object`](../data-types.md) | Additional settings for the service [(detailed description)](#settings). If the parameter is not passed, an empty settings set is saved ||
|#

### Settings Parameter {#settings}

The method accepts `settings` as a JSON object without a strict schema. The following fields are used in the service code:

#|
|| **Name**
`type` | **Description** ||
|| **code_alias**
[`string`](../data-types.md) | The alias of the model.

Defaults to `ChatGPT` ||
|| **model_context_type**
[`string`](../data-types.md) | The method of calculating context.

Possible values:
- `token` — count by tokens
- `symbol` — count by characters

Defaults to `token` ||
|| **model_context_limit**
[`integer`](../data-types.md) | The context limit.

Defaults to `15666` ||
|#

## Endpoint {#endpoint}

`completions_url` must point to your endpoint that accepts requests from Bitrix24 and processes them in the expected format.

{% note info "" %}

You can use the endpoint template as a foundation. In production, separate request acceptance from request processing.

{% endnote %}

The [template](https://helpdesk.bitrix24.com/examples/endpoint.zip) endpoint can be used as a basis for your own service.

### Endpoint Requirements

1. The endpoint must quickly accept the request and return a response or queue the task in its internal queue. The initial response time should not exceed five seconds — after the timeout, the connection is terminated.
2. Processing must be asynchronous: acknowledge the request and send the result through a callback.
3. The request payload includes `callbackUrl` and `errorCallbackUrl`. After processing, the result should be sent to `callbackUrl`, and error information to `errorCallbackUrl`.
4. In response to the POST request, the endpoint must return JSON and HTTP status `202`. Any other status is considered a processing error.

The `ttl` parameter contains the planned job lifetime in seconds. The default is `14400`, and the maximum is `86400`. After the lifetime expires, `errorCallbackUrl` no longer accepts an error. A successful result may be accepted by `callbackUrl` later while the job record still exists, but you should not rely on this behavior.

{% note info "" %}

The endpoint's response to the initial request does not replace the callback mechanism. After accepting the request successfully, the endpoint must return HTTP status `202` and `json_encode(['result' => 'OK'])`.

{% endnote %}

### Features for the Audio Category

For the `audio` category, the `prompt` key receives an object with the following fields:

#|
|| **Name**
`type` | **Description** ||
|| **file**
[`string`](../data-types.md) | Link to the file. The file may come without an extension ||
|| **fields**
[`object`](../data-types.md) | Additional data about the file [(detailed description)](#audio-fields) ||
|| **fileExtension**
[`string`](../data-types.md) | The file extension, if it can be determined. May come as an empty string ||
|#

#### Fields Object {#audio-fields}

#|
|| **Name**
`type` | **Description** ||
|| **type**
[`string`](../data-types.md) | Content-Type of the file. Especially important if the file is sent without an extension, e.g., `audio/ogg` ||
|| **prompt**
[`string`](../data-types.md) | Auxiliary prompt for file recognition, e.g., company name ||
|#

### Features for the Image Category

For the `image` category, the `prompt` key receives an object with the following fields:

#|
|| **Name**
`type` | **Description** ||
|| **prompt**
[`string`](../data-types.md) | Text description of what needs to be generated ||
|| **style**
[`string`](../data-types.md) | The style of image generation. May be absent if no style was specified ||
|| **format**
[`string`](../data-types.md) \| [`null`](../data-types.md) | Image format.

Possible values:
- `square` — square image with a 1:1 ratio, 1024×1024 pixels
- `portrait` — vertical image with a 9:16 ratio, 1024×1792 pixels
- `landscape` — horizontal image with a 16:9 ratio, 1792×1024 pixels
- `null` — format is not specified ||
|| **images_number**
[`integer`](../data-types.md) | The number of images to generate. May be absent if no value was specified ||
|#

### Additional Fields in the Request to the Endpoint

#|
|| **Name**
`type` | **Description** ||
|| **auth**
[`object`](../data-types.md) \| [`null`](../data-types.md) | Application authorization data. Returns `null` if the service is registered without application context ||
|| **payload_raw**
[`string`](../data-types.md) | Raw value of the prompt. When using BitrixGPT, this may contain the symbolic code of the used prompt ||
|| **payload_provider**
[`string`](../data-types.md) | Symbolic code of the pre-prompt provider. When using BitrixGPT, this may contain `prompt` ||
|| **payload_prompt_text**
[`string`](../data-types.md) \| [`null`](../data-types.md) | If `payload_provider = prompt`, contains the original pre-prompt instruction. For other `payload_provider` values, returns `null` ||
|| **payload_markers**
[`object`](../data-types.md) | Additional user markers used in prompt formation ||
|| **payload_role**
[`string`](../data-types.md) \| [`null`](../data-types.md) | Role or instruction used in prompt formation. In GPT-like systems, this value is usually passed as a system message. Returns `null` if the role is not specified ||
|| **collect_context**
[`boolean`](../data-types.md) | A flag indicating whether to pass context to the model ||
|| **context**
[`array`](../data-types.md) | An array of previous messages in chronological order. The volume sent depends on the provider's settings and the type of context calculation ||
|| **max_tokens**
[`integer`](../data-types.md) | Maximum number of tokens in the response ||
|| **temperature**
[`double`](../data-types.md) | A parameter that controls the degree of randomness of the output ||
|| **callbackUrl**
[`string`](../data-types.md) | URL to which the result of successful processing should be sent ||
|| **errorCallbackUrl**
[`string`](../data-types.md) | URL to which error information should be sent ||
|| **ttl**
[`integer`](../data-types.md) | Planned job lifetime in seconds. The default is `14400`, and the maximum is `86400` ||
|#

Context should only be passed to the model if the request includes `collect_context = true`. If the parameter is absent or set to `false`, context can be omitted.

### Endpoint Request and Callback Example

Bitrix24 sends a POST request to `completions_url`. The set of additional fields depends on the scenario. Example for the `text` category:

```json
{
    "prompt": "Prepare a brief meeting summary",
    "payload_raw": "Prepare a brief meeting summary",
    "payload_provider": "text",
    "payload_prompt_text": null,
    "payload_markers": {
        "language": "en"
    },
    "payload_role": "You are an assistant that prepares summaries",
    "context": [
        {
            "role": "user",
            "content": "We discussed the launch timeline and assignees"
        }
    ],
    "collect_context": true,
    "max_tokens": 1000,
    "temperature": 0.7,
    "auth": null,
    "category": "text",
    "ttl": 14400,
    "callbackUrl": "https://example.bitrix24.com/bitrix/services/main/ajax.php?action=ai.controller.integration.thirdparty.callbackSuccess&hash=example&rid=example",
    "errorCallbackUrl": "https://example.bitrix24.com/bitrix/services/main/ajax.php?action=ai.controller.integration.thirdparty.callbackError&hash=example&rid=example"
}
```

After accepting the request, the endpoint must return HTTP status `202` and JSON within five seconds:

```json
{
    "result": "OK"
}
```

After processing, send the result to `callbackUrl` in a POST request:

```json
{
    "result": "The launch is scheduled for September 15. The assignee is Klaus Weber."
}
```

The `result` value can be a string or a JSON object. An object is accepted as the model response in full. If you pass an array, the first element is used as the response for the `text` and `audio` categories.

If processing fails, send the error to `errorCallbackUrl`:

```json
{
    "message": "Provider temporarily unavailable",
    "code": 503,
    "api_request_completed": false
}
```

The `api_request_completed` field indicates whether the request to the AI provider was completed. If the value is `false`, Bitrix24 restores the deducted limit.

Example structure of a message for a GPT-like model:

```json
[
    {
        "role": "system",
        "content": "$payload_role"
    },
    {
        "role": "user",
        "content": "$prompt"
    }
]
```

## Code Examples

{% include [Note on Examples](../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "name": "Acme GPT",
        "code": "acme_gpt",
        "category": "text",
        "completions_url": "https://api.example.com/bitrix24/ai/completions",
        "settings": {
          "code_alias": "ChatGPT",
          "model_context_type": "token",
          "model_context_limit": 15666
        }
      }' \
      https://**put_your_bitrix24_address**/rest/**put_your_webhook_id**/**put_your_webhook_code**/ai.engine.register.json
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{
        "name": "Acme GPT",
        "code": "acme_gpt",
        "category": "text",
        "completions_url": "https://api.example.com/bitrix24/ai/completions",
        "settings": {
          "code_alias": "ChatGPT",
          "model_context_type": "token",
          "model_context_limit": 15666
        },
        "auth": "**put_access_token_here**"
      }' \
      https://**put_your_bitrix24_address**/rest/ai.engine.register
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    try {
      const response = await $b24.actions.v2.call.make<number>({
        method: 'ai.engine.register',
        params: {
          name: 'Acme GPT',
          code: 'acme_gpt',
          category: 'text',
          completions_url: 'https://api.example.com/bitrix24/ai/completions',
          settings: {
            code_alias: 'ChatGPT',
            model_context_type: 'token',
            model_context_limit: 15666,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Registered AI engine ID:', result)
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
      async function registerAiEngine() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'ai.engine.register',
            params: {
              name: 'Acme GPT',
              code: 'acme_gpt',
              category: 'text',
              completions_url: 'https://api.example.com/bitrix24/ai/completions',
              settings: {
                code_alias: 'ChatGPT',
                model_context_type: 'token',
                model_context_limit: 15666,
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
          console.info('Registered AI engine ID:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', registerAiEngine)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.ai.engine.register(
            name='Acme GPT',
            code='acme_gpt',
            category='text',
            completions_url='https://api.example.com/bitrix24/ai/completions',
            settings={
                "code_alias": "ChatGPT",
                "model_context_type": "token",
                "model_context_limit": 15666,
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
                'ai.engine.register',
                [
                    'name' => 'Acme GPT',
                    'code' => 'acme_gpt',
                    'category' => 'text',
                    'completions_url' => 'https://api.example.com/bitrix24/ai/completions',
                    'settings' => [
                        'code_alias' => 'ChatGPT',
                        'model_context_type' => 'token',
                        'model_context_limit' => 15666,
                    ],
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo 'Success: ' . print_r($result, true);
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error registering AI engine: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```javascript
    BX24.callMethod(
        'ai.engine.register',
        {
            name: 'Acme GPT',
            code: 'acme_gpt',
            category: 'text',
            completions_url: 'https://api.example.com/bitrix24/ai/completions',
            settings: {
                code_alias: 'ChatGPT',
                model_context_type: 'token',
                model_context_limit: 15666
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
                console.log(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'ai.engine.register',
        [
            'name' => 'Acme GPT',
            'code' => 'acme_gpt',
            'category' => 'text',
            'completions_url' => 'https://api.example.com/bitrix24/ai/completions',
            'settings' => [
                'code_alias' => 'ChatGPT',
                'model_context_type' => 'token',
                'model_context_limit' => 15666,
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "ai.engine.register", b24.Params{
    	"name":            "Acme GPT",
    	"code":            "acme_gpt",
    	"category":        "text",
    	"completions_url": "https://api.example.com/bitrix24/ai/completions",
    	"settings": b24.Params{
    		"code_alias":          "ChatGPT",
    		"model_context_type":  "token",
    		"model_context_limit": 15666,
    	},
    })
    if err != nil {
    	return fmt.Errorf("ai.engine.register: %w", err)
    }

    var value b24.ID
    if err := json.Unmarshal(res.Result, &value); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("result:", value)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "name": "Acme GPT",
        "code": "acme_gpt",
        "category": "text",
        "completions_url": "https://api.example.com/bitrix24/ai/completions",
        "settings": {
            "code_alias": "ChatGPT",
            "model_context_type": "token",
            "model_context_limit": 15666
        }
    });
    let result: Value = client.call_json("ai.engine.register", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": 12,
    "time": {
        "start": 1774078200,
        "finish": 1774078200.315271,
        "duration": 0.31527090072631836,
        "processing": 0.02,
        "date_start": "2026-03-20T09:50:00+02:00",
        "date_finish": "2026-03-20T09:50:00+02:00",
        "operating_reset_at": 1774078800,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`integer`](../data-types.md) | Identifier of the registered service ||
|| **time**
[`time`](../data-types.md#time) | Information about the execution time of the request ||
|#

## Error Handling

HTTP Status: **400**

```json
{
    "error": "ENGINE_REGISTER_ERROR_CODE_UNIQUE",
    "error_description": "A record with this `code` already exists."
}
```

{% include notitle [Error Handling](../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** | **Value** ||
|| `ENGINE_REGISTER_ERROR_NAME` | The `name` key with a string value is required | The `name` parameter is missing, an empty value is provided, or the value is not a string ||
|| `ENGINE_REGISTER_ERROR_CODE` | The `code` key with a string value is required | The `code` parameter is missing, an empty value is provided, or the value is not a string ||
|| `ENGINE_REGISTER_ERROR_CODE_FORMAT` | The `code` key must contain only characters `A-Za-z0-9-_` | Invalid characters are present in `code` ||
|| `ENGINE_REGISTER_ERROR_CODE_UNIQUE` | A record with this `code` already exists | A service with this code is already registered in the same category ||
|| `ENGINE_REGISTER_ERROR_CATEGORY` | The `category` key is required | The `category` parameter is missing or an empty value is provided ||
|| `ENGINE_REGISTER_ERROR_CATEGORY_FORMAT` | The `category` key can contain one of the values: `text, image, audio, call, vision, classify` | The provided `category` value is not in the list of available categories ||
|| `ENGINE_REGISTER_ERROR_COMPLETIONS_URL` | The `completions_url` key with a string value is required | The `completions_url` parameter is missing, an empty value is provided, or the value is not a string ||
|| `ENGINE_REGISTER_ERROR_COMPLETIONS_URL_FAIL` | The value of the `completions_url` key must be a valid URL that returns status `200` upon verification | The URL is unavailable, invalid, or returns a status other than `200` upon verification ||
|| `ENGINE_REGISTER_ERROR_SETTINGS_FORMAT` | The value of the `settings` key must be valid JSON | The `settings` parameter is not provided as an object ||
|#

{% include [System Errors](../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./ai-engine-list.md)
- [{#T}](./ai-engine-unregister.md)
