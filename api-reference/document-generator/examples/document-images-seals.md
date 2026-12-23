# Generate a Document with Images and Stamps

> Scope: [`documentgenerator`](../../scopes/permissions.md)
>
> Who can execute the methods: to complete the entire scenario, the user needs permission to modify document generator templates, to view documents, and to create documents from the template
>
> - [documentgenerator.template.add](../templates/document-generator-template-add.md) and [documentgenerator.template.getfields](../templates/document-generator-template-get-fields.md) — a user with permission to modify document generator templates
> - [documentgenerator.document.add](../document-generator-document-add.md) — a user with permission to view documents and to create documents from the template

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Images, stamps, and signatures for template placeholders are passed to the method [documentgenerator.document.add](../document-generator-document-add.md) as file links in `values`. The files are downloaded from the specified URL and inserted into the document during generation. The result is a `.docx` document in which the template placeholder images are replaced with an image and a stamp.

The scenario consists of three steps.

1. Upload a `.docx` template with placeholder images using the [documentgenerator.template.add](../templates/document-generator-template-add.md) method and retrieve the template identifier `template.id`
2. Retrieve the template field codes using the [documentgenerator.template.getfields](../templates/document-generator-template-get-fields.md) method: the keys of the `templateFields` object become the keys of `values` and `fields` in the third step
3. Create a document with links to the image and stamp files using the [documentgenerator.document.add](../document-generator-document-add.md) method and retrieve a link to the document file

## When to Use

- you need to insert an image from an external link
- you need to add a stamp or signature in a template field

## How to Prepare the Template {#template}

An image is not inserted in place of a text placeholder. The `.docx` template needs a placeholder image:

1. Insert any image of the required size and position into the document
2. Open the alt text of the image and specify a placeholder in it, for example `{Image}` or `{Stamp}`
3. Upload the template using the [documentgenerator.template.add](../templates/document-generator-template-add.md) method in [step 1](#template-add)

When the document is created, the generator replaces the placeholder image with the file from the link in `values`. If no value is passed for the field or the value is empty, the placeholder image is removed from the document.

## What to Pass in the Request {#request}

- the required request parameters are `templateId` and `value`: the template identifier and the external identifier of the object for which the document is created. The template identifier is returned by the [documentgenerator.template.add](../templates/document-generator-template-add.md) and [documentgenerator.template.list](../templates/document-generator-template-list.md) methods
- in `values`, pass absolute URLs of the files. The file URL must be accessible to Bitrix24 without additional authorization
- in `fields`, specify the type for the field code:
  - `IMAGE` — image field
  - `STAMP` — stamp or signature field. It is displayed only if stamps are enabled with the `stampsEnabled` parameter or in the template settings
- a signature is passed the same way as a stamp, but in a separate field. Add another placeholder image with a placeholder to the template, for example `{Signature}`, pass the URL of the signature file in `values`, and specify the `STAMP` type for the field in `fields`, for example `"Signature": {"TYPE": "STAMP"}`. The examples on this page pass only `{Image}` and `{Stamp}`; the signature field is added the same way
- field codes in `values` and `fields` must match the placeholders in the alt text of the placeholder images
- `stampsEnabled` — stamps and signatures mode: `1` — enable, `0` — disable. If the parameter is not passed, the `withStamps` value from the template settings is used

## What You Need Before You Start

- an inbound webhook or an application with the `documentgenerator` scope from a user with the permissions listed at the top of the page. Method calls in the steps are the same for both options, only the SDK initialization differs
- a `.docx` template file with placeholder images, prepared as described in [How to Prepare the Template](#template). The examples use the file `act.docx` with the placeholders `{Image}` and `{Stamp}` in the alt text of the images
- the identifier of the numerator the template uses to assign numbers to documents. It is returned by the [documentgenerator.numerator.list](../numerators/document-generator-numerator-list.md) method. The examples use `numeratorId` = `1`
- the template region code from the response of the [documentgenerator.region.list](../region/document-generator-region-list.md) method. The examples use `uk`
- image and stamp files at public URLs. The examples use `https://myrestapp.example/upload/stamp.png` and `https://myrestapp.example/upload/image.jpg` — replace them with your own URLs

The cURL examples use `templateId` = `203` — replace it with the identifier from the response in [step 1](#template-add). In the SDK examples, the identifier is passed between steps in a variable.

Store the webhook URL and the application secret key in environment variables on the server, and do not place them in code that runs in the browser: anyone who knows the webhook URL can call methods on behalf of the user. Anyone who knows the URL can download a stamp or signature file from a public URL, so do not leave it publicly accessible after the document is generated.

{% include [Note on Examples](../../../_includes/examples.md) %}

### SDK Initialization

The `$b24`, `client`, and `$b24Service` objects from this section are used in all steps. For an inbound webhook, initialize the SDK as follows:

{% list tabs %}

- JS (TS)

    ```ts
    import { B24Hook } from '@bitrix24/b24jssdk'

    // B24_WEBHOOK_URL = 'https://your-domain.bitrix24.com/rest/USER_ID/TOKEN/'
    const $b24 = B24Hook.fromWebhookUrl(process.env.B24_WEBHOOK_URL as string)
    ```

- Python

    ```python
    import os

    from b24pysdk import BitrixWebhook, Client

    token = BitrixWebhook(
        domain="your-domain.bitrix24.com",
        # B24_WEBHOOK_TOKEN = 'USER_ID/TOKEN'
        webhook_token=os.environ["B24_WEBHOOK_TOKEN"],
    )
    client = Client(token)
    ```

- PHP

    ```php
    // composer require bitrix24/b24phpsdk:"^3.0"
    require_once 'vendor/autoload.php';

    use Bitrix24\SDK\Services\ServiceBuilderFactory;
    use Symfony\Component\EventDispatcher\EventDispatcher;
    use Psr\Log\NullLogger;

    // B24_WEBHOOK_URL = 'https://your-domain.bitrix24.com/rest/USER_ID/TOKEN/'
    $b24Service = (new ServiceBuilderFactory(new EventDispatcher(), new NullLogger()))
        ->initFromWebhook(getenv('B24_WEBHOOK_URL'));
    ```

{% endlist %}

If the code runs in an application, initialize the SDK with the application token: on an application page in the Bitrix24 iframe, use `initializeB24Frame()`; on a server, use the token from a Bitrix24 request, for example from the [ONAPPINSTALL](../../common/events/on-app-install.md) event handler.

{% list tabs %}

- JS (TS)

    ```ts
    // application page in the Bitrix24 iframe
    import { initializeB24Frame } from '@bitrix24/b24jssdk'

    const $b24 = await initializeB24Frame()
    ```

- Python

    ```python
    # pip install b24pysdk flask
    import os

    from flask import request
    from b24pysdk import BitrixApp, BitrixToken, Client

    APP = BitrixApp(
        client_id=os.environ["B24_CLIENT_ID"],
        client_secret=os.environ["B24_CLIENT_SECRET"],
    )

    # inside a Flask handler: Bitrix24 passes the token in the form fields auth[domain], auth[access_token], and others
    auth = {k[5:-1]: v for k, v in request.form.items() if k.startswith("auth[")}
    token = BitrixToken(
        domain=auth["domain"],
        auth_token=auth["access_token"],
        refresh_token=auth.get("refresh_token", ""),
        bitrix_app=APP,
    )
    client = Client(token)
    ```

- PHP

    ```php
    // composer require bitrix24/b24phpsdk:"^3.0"
    require_once 'vendor/autoload.php';

    use Bitrix24\SDK\Core\Credentials\ApplicationProfile;
    use Bitrix24\SDK\Core\Credentials\AuthToken;
    use Bitrix24\SDK\Core\Credentials\DefaultOAuthServerUrl;
    use Bitrix24\SDK\Services\ServiceBuilderFactory;
    use Psr\Log\NullLogger;
    use Symfony\Component\EventDispatcher\EventDispatcher;
    use Symfony\Component\HttpFoundation\Request;

    // Bitrix24 request handler: the token arrives in the fields auth[domain], auth[access_token], and others
    $request = Request::createFromGlobals();
    $appProfile = ApplicationProfile::initFromArray([
        'BITRIX24_PHP_SDK_APPLICATION_CLIENT_ID' => getenv('B24_CLIENT_ID'),
        'BITRIX24_PHP_SDK_APPLICATION_CLIENT_SECRET' => getenv('B24_CLIENT_SECRET'),
        'BITRIX24_PHP_SDK_APPLICATION_SCOPE' => 'documentgenerator',
    ]);
    $authToken = AuthToken::initFromEventRequest($request);
    $domain = (string)$request->request->all('auth')['domain'];

    $b24Service = (new ServiceBuilderFactory(new EventDispatcher(), new NullLogger()))
        ->init($appProfile, $authToken, $domain, DefaultOAuthServerUrl::default());
    ```

{% endlist %}

## 1. Upload the Template {#template-add}

Use the [documentgenerator.template.add](../templates/document-generator-template-add.md) method. In `fields`, pass:

- `name` — the template name, `Completion Certificate with Stamp` in the example
- `file` — an array of the file name and the `.docx` file content in Base64. Other ways to pass the file are described on the method page
- `numeratorId` — the numerator identifier, `1` in the example
- `region` — the template region code, `uk` in the example

Run this step once per template: a repeated call creates another template. If the template is already uploaded, skip this step and take its `id` from the response of the [documentgenerator.template.list](../templates/document-generator-template-list.md) method.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"fields":{"name":"Completion Certificate with Stamp","file":["act.docx","base64_encoded_content_here"],"numeratorId":1,"region":"uk"}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.template.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"fields":{"name":"Completion Certificate with Stamp","file":["act.docx","base64_encoded_content_here"],"numeratorId":1,"region":"uk"},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/documentgenerator.template.add
    ```

- JS (TS)

    ```ts
    // The snippets of all steps form one ES module: top-level await requires type="module" or a bundler
    // $b24 is the SDK instance from the "SDK Initialization" section
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, B24Hook } from '@bitrix24/b24jssdk'

    declare const $b24: B24Hook | B24Frame

    type TemplateAddResult = {
      template: {
        id: string
        name: string
      }
    }

    // .docx file content in Base64: in Node.js — readFileSync('act.docx').toString('base64'),
    // in the browser — from the file selected by the user via FileReader
    const fileContent = 'base64_encoded_content_here'

    const templateResponse = await $b24.actions.v2.call.make<TemplateAddResult>({
      method: 'documentgenerator.template.add',
      params: {
        fields: {
          name: 'Completion Certificate with Stamp',
          file: ['act.docx', fileContent],
          numeratorId: 1,
          region: 'uk',
        },
      },
      requestId: Text.getUuidRfc4122()
    })

    if (!templateResponse.isSuccess) {
      throw new Error(templateResponse.getErrorMessages().join('; '))
    }

    // the method returns the identifier as a string
    const templateId = Number(templateResponse.getData()!.result.template.id)
    ```

- Python

    ```python
    import base64
    from pathlib import Path

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    # client is the SDK instance from the "SDK Initialization" section
    file_content = base64.b64encode(Path("act.docx").read_bytes()).decode()

    try:
        template = client.documentgenerator.template.add(
            fields={
                "name": "Completion Certificate with Stamp",
                "file": ["act.docx", file_content],
                "numeratorId": 1,
                "region": "uk",
            },
        ).response.result["template"]
    except BitrixAPIError as error:
        # the next steps cannot run without a template, so stop the scenario
        raise SystemExit(f"Bitrix API error: {error.error_description}")
    except BitrixSDKException as error:
        raise SystemExit(f"Bitrix SDK error: {error.message}")

    # the method returns the identifier as a string
    template_id = int(template["id"])
    ```

- PHP

    ```php
    // $b24Service is the SDK instance from the "SDK Initialization" section
    $templateResponse = $b24Service->core->call(
        'documentgenerator.template.add',
        [
            'fields' => [
                'name' => 'Completion Certificate with Stamp',
                'file' => ['act.docx', base64_encode(file_get_contents('act.docx'))],
                'numeratorId' => 1,
                'region' => 'uk',
            ],
        ]
    );

    // the method returns the identifier as a string
    $templateId = (int)$templateResponse->getResponseData()->getResult()['template']['id'];
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "name": "Completion Certificate with Stamp",
            "file": ["act.docx", std::env::var("B24_FILE_BASE64")?],
            "numeratorId": 1,
            "region": "uk"
        }
    });
    let result: Value = client.call_json("documentgenerator.template.add", &params).await?;
    ```

{% endlist %}

Save `template.id` from the response — this is the `templateId` for steps 2 and 3. The response example is abbreviated; a complete description of the fields is available on the page of the [documentgenerator.template.add](../templates/document-generator-template-add.md) method.

HTTP status: **200**

```json
{
    "result": {
        "template": {
            "id": "203",
            "name": "Completion Certificate with Stamp",
            "region": "uk",
            "active": "Y",
            "moduleId": "rest",
            "numeratorId": "1",
            "withStamps": "N",
            "isDeleted": "N"
        }
    }
}
```

`withStamps` = `N` — stamps are disabled in the template. In step 3, they are enabled for the document with the `stampsEnabled` = `1` parameter.

## 2. Retrieve the Template Fields {#template-fields}

Use the [documentgenerator.template.getfields](../templates/document-generator-template-get-fields.md) method with the parameter:

- `id` — the template identifier from the response in [step 1](#template-add)

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"id":203}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.template.getfields
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"id":203,"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/documentgenerator.template.getfields
    ```

- JS (TS)

    ```ts
    // continuation of the module from step 1: $b24, Text, and templateId are already declared
    type TemplateFieldsResult = {
      templateFields: Record<string, { value: string, default: string, title?: string }>
    }

    const fieldsResponse = await $b24.actions.v2.call.make<TemplateFieldsResult>({
      method: 'documentgenerator.template.getfields',
      params: { id: templateId },
      requestId: Text.getUuidRfc4122()
    })

    if (!fieldsResponse.isSuccess) {
      throw new Error(fieldsResponse.getErrorMessages().join('; '))
    }

    // the templateFields keys are the template placeholder codes
    console.info('Field codes:', Object.keys(fieldsResponse.getData()!.result.templateFields))
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    # template_id is the template identifier from step 1
    try:
        template_fields = client.documentgenerator.template.getfields(
            bitrix_id=template_id,
        ).response.result["templateFields"]
    except BitrixAPIError as error:
        # values for step 3 cannot be built without the field codes, so stop the scenario
        raise SystemExit(f"Bitrix API error: {error.error_description}")
    except BitrixSDKException as error:
        raise SystemExit(f"Bitrix SDK error: {error.message}")

    # the templateFields keys are the template placeholder codes
    print("Field codes:", list(template_fields))
    ```

- PHP

    ```php
    // $templateId is the template identifier from step 1
    $fieldsResponse = $b24Service->core->call(
        'documentgenerator.template.getfields',
        ['id' => $templateId]
    );

    // the templateFields keys are the template placeholder codes
    $templateFields = $fieldsResponse->getResponseData()->getResult()['templateFields'];
    print_r(array_keys($templateFields));
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({"id": 203});
    let result: Value = client.call_json("documentgenerator.template.getfields", &params).await?;
    ```

{% endlist %}

The method returns the placeholder codes from the alt text of the placeholder images and the system field `DocumentTitle` with the name of the future document. The response example is abbreviated; a complete description of the fields is available on the page of the [documentgenerator.template.getfields](../templates/document-generator-template-get-fields.md) method.

HTTP status: **200**

```json
{
    "result": {
        "templateFields": {
            "Image": {
                "value": "",
                "default": ""
            },
            "Stamp": {
                "value": "",
                "default": ""
            },
            "DocumentTitle": {
                "title": "Document name",
                "value": "Completion Certificate with Stamp A017//12/2026",
                "required": "Y",
                "default": "Completion Certificate with Stamp A017//12/2026"
            }
        }
    }
}
```

What to take from the response:

- `Image` and `Stamp` — the codes of the placeholder image fields. Pass them as keys in both `values` and `fields` in step 3. The method does not return the type of these fields: the `IMAGE` or `STAMP` type is set in `fields` when the document is created
- `DocumentTitle` — the document name: the template name and the number. You do not need to pass it in `values`

If an image code is missing from the response, the placeholder is not written in the alt text of the image. Fix the template file and upload it again.

## 3. Create the Document

Use the [documentgenerator.document.add](../document-generator-document-add.md) method. In `templateId`, pass the template identifier from [step 1](#template-add); in `values` and `fields`, pass the field codes from [step 2](#template-fields). The other parameters are described in the [What to Pass in the Request](#request) section.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"templateId":203,"value":"ORDER_1024","stampsEnabled":1,"values":{"Stamp":"https://myrestapp.example/upload/stamp.png","Image":"https://myrestapp.example/upload/image.jpg"},"fields":{"Stamp":{"TYPE":"STAMP"},"Image":{"TYPE":"IMAGE"}}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.document.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"templateId":203,"value":"ORDER_1024","stampsEnabled":1,"values":{"Stamp":"https://myrestapp.example/upload/stamp.png","Image":"https://myrestapp.example/upload/image.jpg"},"fields":{"Stamp":{"TYPE":"STAMP"},"Image":{"TYPE":"IMAGE"}},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/documentgenerator.document.add
    ```

- JS (TS)

    ```ts
    // continuation of the module from steps 1 and 2: $b24, Text, and templateId are already declared
    type DocumentAddResult = {
      document: {
        id: number
        stampsEnabled: boolean
        downloadUrl: string
      }
    }

    const response = await $b24.actions.v2.call.make<DocumentAddResult>({
      method: 'documentgenerator.document.add',
      params: {
        templateId,
        value: 'ORDER_1024',
        stampsEnabled: 1,
        values: {
          // external path to the stamp file
          Stamp: 'https://myrestapp.example/upload/stamp.png',
          // external path to the image file
          Image: 'https://myrestapp.example/upload/image.jpg',
        },
        fields: {
          // field type - stamp
          Stamp: { TYPE: 'STAMP' },
          // field type - image
          Image: { TYPE: 'IMAGE' },
        },
      },
      requestId: Text.getUuidRfc4122()
    })

    if (!response.isSuccess) {
      console.error(response.getErrorMessages().join('; '))
    } else {
      console.info('Created document id:', response.getData()!.result.document.id)
    }
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    # client is the SDK instance from the "SDK Initialization" section, template_id is from step 1
    try:
        bitrix_response = client.documentgenerator.document.add(
            template_id=template_id,
            value="ORDER_1024",
            stamps_enabled=1,
            values={
                # external path to the stamp file
                "Stamp": "https://myrestapp.example/upload/stamp.png",
                # external path to the image file
                "Image": "https://myrestapp.example/upload/image.jpg",
            },
            fields={
                # field type - stamp
                "Stamp": {"TYPE": "STAMP"},
                # field type - image
                "Image": {"TYPE": "IMAGE"},
            },
        ).response
        print(bitrix_response.result)
    except BitrixAPIError as error:
        print(f"Bitrix API error: {error.error_description}")
    except BitrixSDKException as error:
        print(f"Bitrix SDK error: {error.message}")
    ```

- PHP

    ```php
    // $b24Service is the SDK instance from the "SDK Initialization" section, $templateId is from step 1
    try {
        $response = $b24Service->core->call(
            'documentgenerator.document.add',
            [
                'templateId' => $templateId,
                'value' => 'ORDER_1024',
                'stampsEnabled' => 1,
                'values' => [
                    // external path to the stamp file
                    'Stamp' => 'https://myrestapp.example/upload/stamp.png',
                    // external path to the image file
                    'Image' => 'https://myrestapp.example/upload/image.jpg',
                ],
                'fields' => [
                    // field type - stamp
                    'Stamp' => ['TYPE' => 'STAMP'],
                    // field type - image
                    'Image' => ['TYPE' => 'IMAGE'],
                ],
            ]
        );

        $result = $response->getResponseData()->getResult();
        print_r($result);
    } catch (Throwable $e) {
        echo $e->getMessage();
    }
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "templateId": 203,
        "value": "ORDER_1024",
        "stampsEnabled": 1,
        "values": {
            "Stamp": "https://myrestapp.example/upload/stamp.png",
            "Image": "https://myrestapp.example/upload/image.jpg"
        },
        "fields": {"Stamp": {"TYPE": "STAMP"}, "Image": {"TYPE": "IMAGE"}}
    });
    let result: Value = client.call_json("documentgenerator.document.add", &params).await?;
    ```

{% endlist %}

If you pass `stampsEnabled` = `0`, the placeholder image of a `STAMP` field is removed from the document, while an `IMAGE` field is displayed as usual.

### What Is Returned

The method returns the data of the created document. The response example is abbreviated; a complete description of the fields is available on the page of the [documentgenerator.document.add](../document-generator-document-add.md) method.

HTTP status: **200**

```json
{
    "result": {
        "document": {
            "id": 51,
            "title": "Completion Certificate with Stamp A017//12/2026",
            "templateId": "203",
            "value": "ORDER_1024",
            "stampsEnabled": true,
            "isTransformationError": false,
            "downloadUrl": "/bitrix/services/main/ajax.php?action=documentgenerator.api.document.getfile&SITE_ID=s1&id=51&ts=1773844068",
            "downloadUrlMachine": "https://**put_your_bitrix24_address**/rest/documentgenerator.api.document.getfile.json?auth=a1b2c3d4e5f6a7b8c9d0...&token=documentgenerator%7Ca1b2c3..."
        }
    }
}
```

What to take from the response:

- `id` — document identifier for further calls
- `downloadUrl` — DOCX download link for the user, `downloadUrlMachine` — the same link for the application
- `stampsEnabled` — shows whether stamps and signatures are enabled for the created document

## Verify the Result

1. Download the file using the link from the response: from a webhook or server-side code, use `downloadUrlMachine`; in the browser of a Bitrix24 user, use `downloadUrl`
2. Make sure that the image and the stamp are inserted into the intended placeholders and do not remain text links
3. If a placeholder image disappeared from the document, the field value was not passed or the file at the link is unavailable. Check that the file URL opens without authorization and returns an image

## If the Method Returns an Error

HTTP status: **400**

```json
{
    "error": "0",
    "error_description": "Template was not found"
}
```

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Could not find value for parameter {templateId} | Required parameter `templateId` is not provided ||
|| `400` | `0` | Empty required parameter "value" | Required parameter `value` is not provided ||
|| `400` | `0` | Template was not found | No template exists with the specified `templateId` ||
|| `400` | `0` | Cannot create document on deleted template | The template is marked as deleted, create the document from another template ||
|| `400` | `0` | You do not have permissions to modify templates | Steps 1 and 2: the user does not have permission to modify document generator templates ||
|| `400` | `0` | You do not have permissions to view documents | Step 3: the user does not have permission to view documents ||
|| `400` | `0` | You do not have permissions to create document on this template | Step 3: the user does not have permission to create documents from this template ||
|| `401` | `INVALID_CREDENTIALS` | Invalid request credentials | No active webhook was found with the specified user identifier and code. Check the webhook URL ||
|| `401` | `insufficient_scope` | The request requires higher privileges than provided by the webhook token | The webhook or application does not have the `documentgenerator` scope. Add it in the webhook or application settings ||
|| `401` | `invalid_token` | Unable to get application by token | An invalid application token was passed in the `auth` parameter ||
|| `401` | `expired_token` | The access token provided has expired | The application token has expired. Refresh the token and repeat the call ||
|#

Errors with status `401` can be returned by any step. After fixing the cause, repeat the step where the error occurred: if an error occurs, the template and the document are not created. If the template was already uploaded in step 1, do not upload it again — continue from step 2 with the same `templateId`.

If the file at the link is unavailable or the field is empty, the method does not return an error: the document is created, and the placeholder image is removed from it. Below are the signs of such problems in the finished document.

A link is shown in the document instead of an image — the placeholder is written in the template as text, and no type is specified for the field in `fields`. Replace the text placeholder with a placeholder image that has the placeholder in its alt text, and specify `TYPE` = `IMAGE` or `TYPE` = `STAMP`.

The place of the text placeholder is empty — the field has the `IMAGE` or `STAMP` type, but the template contains a text placeholder instead of a placeholder image. Such fields display an image only in place of a picture.

A placeholder image disappeared from the document — the field value was not passed or the file at the link is unavailable. Check that the URL opens without authorization and returns an image.

The stamp did not appear — check `stampsEnabled` in the response. If it is `false`, pass `stampsEnabled` = `1` in the request or enable stamps in the template.

The complete list of errors is available in the "Error Handling" section on the page of the [documentgenerator.document.add](../document-generator-document-add.md) method.

## Continue Learning

- [{#T}](./document-text-data.md)
- [{#T}](./document-date-name.md)
- [{#T}](./document-table-data.md)
- [{#T}](./document-table-complex.md)
- [{#T}](./index.md)