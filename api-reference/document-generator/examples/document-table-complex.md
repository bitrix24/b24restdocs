# How to Generate a Document with Complex Tables

> Scope: [`documentgenerator`](../../scopes/permissions.md)
>
> Who can execute the methods: completing the whole scenario requires permissions to modify document generator templates, to view documents, and to create documents from the template
>
> - [documentgenerator.template.add](../templates/document-generator-template-add.md) and [documentgenerator.template.getfields](../templates/document-generator-template-get-fields.md) — a user with permission to modify document generator templates
> - [documentgenerator.document.add](../document-generator-document-add.md) — a user with permission to view documents and to create documents from the template

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

In the REST document generator, you can fill template placeholders with nested lists: the outer list defines a repeating block, the inner lists are passed in `values` as separate fields, and each element of the outer list references its own inner list through placeholders. The document is created using the [documentgenerator.document.add](../document-generator-document-add.md) method. The result is a `.docx` document in which the repeating `Events` block is output for each event, and each block contains its own table of speakers.

The scenario consists of three steps.

1. Upload a `.docx` template with a repeating block and a table inside it using the [documentgenerator.template.add](../templates/document-generator-template-add.md) method and get the template identifier `template.id`
2. Get the template field codes using the [documentgenerator.template.getfields](../templates/document-generator-template-get-fields.md) method: the keys of the `templateFields` object are the placeholder codes from the template file. The file has no placeholders for the inner lists; their codes are set in the request in the third step
3. Create a document with the outer and inner lists using the [documentgenerator.document.add](../document-generator-document-add.md) method and get a link to the document file

## When to Use

- you need to insert multiple tables of the same structure but with a different number of rows
- you need to build a table within a repeating block

In such scenarios, the outer list defines the structure, while the inner lists are passed as separate fields and linked through chains like `Events.Event.Title` and `Event1Speakers.Speaker.Name`.

## How to Prepare the Template {#template}

A repeating block in a `.docx` template is enclosed between the `{Events.BLOCK_START}` and `{Events.BLOCK_END}` markers, where `Events` is the code of the outer list. Each marker is written as a separate paragraph, and there can be no more than 20 paragraphs and tables between the markers. The generator repeats all paragraphs and tables between the markers for each element of the outer list.

Example of the template content:

```text
{Title}
{Description}

{Events.BLOCK_START}
{EventsEventTitle}
{EventsEventDescription}
| {EventsEventSpeakerName} | {EventsEventSpeakerCompany} | {EventsEventSpeakerPosition} |
{Events.BLOCK_END}
```

The `| ... |` line is a row of the speakers table inside the block. For each event, the generator inserts the placeholders of the inner list into it, for example `{Event1SpeakersSpeakerName}`, and then repeats the row for each speaker.

## What to Pass in the Request {#request}

- the required request parameters are `templateId` and `value`: the template identifier and the external identifier of the object for which the document is created. The template identifier is returned by the [documentgenerator.template.add](../templates/document-generator-template-add.md) and [documentgenerator.template.list](../templates/document-generator-template-list.md) methods
- in `values`, pass the outer list, for example `Events`
- in the elements of the outer list, pass placeholders for the related inner lists, for example `{Event1SpeakersSpeakerName}`
- for the fields of the outer list, pass access chains like `Events.Event.Title`
- for each inner list, pass a separate array in `values`, for example `Event1Speakers`
- for the fields of the inner lists, pass access chains like `Event1Speakers.Speaker.Name`
- in `fields`, describe the outer and inner lists through `ArrayDataProvider`
- in the `OPTIONS` of each list, specify `ITEM_NAME` and `ITEM_PROVIDER` = `Bitrix\DocumentGenerator\DataProvider\HashDataProvider`
- in `fields`, declare the placeholders of the inner list fields, for example `Event1SpeakersSpeakerName`. They are not in the template file, so without a declaration the generator does not substitute the values. It is enough to pass an object with the `TITLE` name for each field

## Before You Start

- an inbound webhook or an application with the `documentgenerator` scope on behalf of a user with the permissions listed at the top of the page. The method calls in the steps are the same for both options; only the SDK initialization differs
- a `.docx` template file with the repeating `Events` block, prepared as described in [How to Prepare the Template](#template). In the examples, this is the `program.docx` file
- the identifier of the numerator the template will use to assign numbers to documents. It is returned by the [documentgenerator.numerator.list](../numerators/document-generator-numerator-list.md) method. The examples use `numeratorId` = `1`
- the template region code from the response of the [documentgenerator.region.list](../region/document-generator-region-list.md) method. The examples use `uk`

The cURL examples use `templateId` = `203` — replace it with the identifier from the response of [step 1](#template-add). In the SDK examples, the identifier is passed between steps in a variable.

Store the webhook URL and the application secret key in environment variables on the server, and do not place them in code that runs in the browser: anyone who has the webhook URL can call methods on behalf of the user.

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

If the code runs in an application, initialize the SDK with the application token: on an application page in the Bitrix24 iframe, use `initializeB24Frame()`; on the server, use the token from the Bitrix24 request, for example from the [ONAPPINSTALL](../../common/events/on-app-install.md) event handler.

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

    # inside a Flask handler: Bitrix24 passes the token in the auth[domain], auth[access_token], and other form fields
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

    // Bitrix24 request handler: the token arrives in the auth[domain], auth[access_token], and other fields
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

- `name` — the template name, `Conference Program` in the example
- `file` — an array of the file name and the Base64-encoded content of the `.docx` file. Other ways to pass the file are described on the method page
- `numeratorId` — the numerator identifier, `1` in the example
- `region` — the template region code, `uk` in the example

The step is performed once per template: a repeated call creates another template. If the template is already uploaded, skip this step and take its `id` from the response of the [documentgenerator.template.list](../templates/document-generator-template-list.md) method.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"fields":{"name":"Conference Program","file":["program.docx","base64_encoded_content_here"],"numeratorId":1,"region":"uk"}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.template.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"fields":{"name":"Conference Program","file":["program.docx","base64_encoded_content_here"],"numeratorId":1,"region":"uk"},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/documentgenerator.template.add
    ```

- JS (TS)

    ```ts
    // The snippets of all steps form one ES module: top-level await works with type="module" or in a bundler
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

    // Base64-encoded content of the .docx file: in Node.js, readFileSync('program.docx').toString('base64');
    // in the browser, from the file selected by the user via FileReader
    const fileContent = 'base64_encoded_content_here'

    const templateResponse = await $b24.actions.v2.call.make<TemplateAddResult>({
      method: 'documentgenerator.template.add',
      params: {
        fields: {
          name: 'Conference Program',
          file: ['program.docx', fileContent],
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
    file_content = base64.b64encode(Path("program.docx").read_bytes()).decode()

    try:
        template = client.documentgenerator.template.add(
            fields={
                "name": "Conference Program",
                "file": ["program.docx", file_content],
                "numeratorId": 1,
                "region": "uk",
            },
        ).response.result["template"]
    except BitrixAPIError as error:
        # the next steps cannot be performed without the template, so the scenario stops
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
                'name' => 'Conference Program',
                'file' => ['program.docx', base64_encode(file_get_contents('program.docx'))],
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
            "name": "Conference Program",
            "file": ["program.docx", std::env::var("B24_FILE_BASE64")?],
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
            "name": "Conference Program",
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

## 2. Get the Template Fields {#template-fields}

Use the [documentgenerator.template.getfields](../templates/document-generator-template-get-fields.md) method with the parameter:

- `id` — the template identifier from the response of [step 1](#template-add)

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

    // the keys of templateFields are the template placeholder codes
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
        # values for step 3 cannot be built without the field codes, so the scenario stops
        raise SystemExit(f"Bitrix API error: {error.error_description}")
    except BitrixSDKException as error:
        raise SystemExit(f"Bitrix SDK error: {error.message}")

    # the keys of templateFields are the template placeholder codes
    print("Field codes:", list(template_fields))
    ```

- PHP

    ```php
    // $templateId is the template identifier from step 1
    $fieldsResponse = $b24Service->core->call(
        'documentgenerator.template.getfields',
        ['id' => $templateId]
    );

    // the keys of templateFields are the template placeholder codes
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

The method returns the codes of all placeholders from the template file, including those from the repeating block and the table inside it, and the service field `DocumentTitle` with the name of the future document. The response example is abbreviated; a complete description of the fields is available on the page of the [documentgenerator.template.getfields](../templates/document-generator-template-get-fields.md) method.

HTTP status: **200**

```json
{
    "result": {
        "templateFields": {
            "Title": {
                "value": "",
                "default": ""
            },
            "Description": {
                "value": "",
                "default": ""
            },
            "EventsEventTitle": {
                "value": "",
                "default": ""
            },
            "EventsEventDescription": {
                "value": "",
                "default": ""
            },
            "EventsEventSpeakerName": {
                "value": "",
                "default": ""
            },
            "EventsEventSpeakerCompany": {
                "value": "",
                "default": ""
            },
            "EventsEventSpeakerPosition": {
                "value": "",
                "default": ""
            },
            "DocumentTitle": {
                "title": "Document name",
                "value": "Conference Program A017//12/2026",
                "required": "Y",
                "default": "Conference Program A017//12/2026"
            }
        }
    }
}
```

What to take from the response:

- `Title` and `Description` — the codes of the fields outside the block. Pass them as keys in `values` with text values
- `EventsEventTitle`, `EventsEventDescription`, `EventsEventSpeakerName`, `EventsEventSpeakerCompany`, and `EventsEventSpeakerPosition` — the codes of the fields inside the `Events` block. Pass them as keys in `values` with access chains like `Events.Event.Title`
- `DocumentTitle` — the document name: the template name and the number. You do not need to pass it in `values`

The response has no `Events`, `Event1Speakers`, `Event2Speakers` fields or placeholders like `Event1SpeakersSpeakerName`: block markers are not counted as fields, and you set the lists and the placeholders of the inner tables yourself in step 3 — in `values` and `fields`.

## 3. Create the Document

Use the [documentgenerator.document.add](../document-generator-document-add.md) method. In `templateId`, pass the template identifier from [step 1](#template-add); in `values`, pass the lists and the access chains for the field codes from [step 2](#template-fields). The other parameters are described in [What to Pass in the Request](#request).

The example creates a document with a block of events, and each event contains its own table of speakers.

The codes for each event are built from its sequence number `N`, starting from `1`:

- in the `Events` element — the `{EventNSpeakersSpeakerName}`, `{EventNSpeakersSpeakerCompany}`, `{EventNSpeakersSpeakerPosition}` placeholders
- in `values` — the `EventNSpeakers` list of speakers and the access chains `EventNSpeakersSpeakerName` = `EventNSpeakers.Speaker.Name`, and likewise for `Company` and `Position`
- in `fields` — the description of the `EventNSpeakers` list and the declarations of `EventNSpeakersSpeakerName`, `EventNSpeakersSpeakerCompany`, `EventNSpeakersSpeakerPosition`

For example, for the second event `N` = `2`: the `Event2Speakers` list and the `{Event2SpeakersSpeakerName}` placeholder. In the JS, Python, and PHP examples, `values` and `fields` are built in a loop from the array of events, so there can be any number of events and speakers. The cURL examples show the resulting request for two events.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"templateId":203,"value":"EVENTS_2026","values":{"Title":"Digital Office Conference Program","Description":"<b>Talks and speakers schedule</b>","Events":[{"Title":"Sales automation","Description":"How to set up automation rules and triggers in the pipeline","SpeakerName":"{Event1SpeakersSpeakerName}","SpeakerCompany":"{Event1SpeakersSpeakerCompany}","SpeakerPosition":"{Event1SpeakersSpeakerPosition}"},{"Title":"Working with documents","Description":"How to create contracts and invoices from templates","SpeakerName":"{Event2SpeakersSpeakerName}","SpeakerCompany":"{Event2SpeakersSpeakerCompany}","SpeakerPosition":"{Event2SpeakersSpeakerPosition}"}],"EventsEventTitle":"Events.Event.Title","EventsEventDescription":"Events.Event.Description","EventsEventSpeakerName":"Events.Event.SpeakerName","EventsEventSpeakerCompany":"Events.Event.SpeakerCompany","EventsEventSpeakerPosition":"Events.Event.SpeakerPosition","Event1Speakers":[{"Name":"John Smith","Company":"Alpha Soft Ltd.","Position":"Lead Developer"},{"Name":"Emily Johnson","Company":"Alpha Soft Ltd.","Position":"Product Manager"}],"Event1SpeakersSpeakerName":"Event1Speakers.Speaker.Name","Event1SpeakersSpeakerCompany":"Event1Speakers.Speaker.Company","Event1SpeakersSpeakerPosition":"Event1Speakers.Speaker.Position","Event2Speakers":[{"Name":"David Brown","Company":"Vector Inc.","Position":"Head of Department"}],"Event2SpeakersSpeakerName":"Event2Speakers.Speaker.Name","Event2SpeakersSpeakerCompany":"Event2Speakers.Speaker.Company","Event2SpeakersSpeakerPosition":"Event2Speakers.Speaker.Position"},"fields":{"Events":{"PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider","OPTIONS":{"ITEM_NAME":"Event","ITEM_PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"}},"Event1Speakers":{"PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider","OPTIONS":{"ITEM_NAME":"Speaker","ITEM_PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"}},"Event2Speakers":{"PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider","OPTIONS":{"ITEM_NAME":"Speaker","ITEM_PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"}},"Event1SpeakersSpeakerName":{"TITLE":"Speaker name"},"Event1SpeakersSpeakerCompany":{"TITLE":"Speaker company"},"Event1SpeakersSpeakerPosition":{"TITLE":"Speaker position"},"Event2SpeakersSpeakerName":{"TITLE":"Speaker name"},"Event2SpeakersSpeakerCompany":{"TITLE":"Speaker company"},"Event2SpeakersSpeakerPosition":{"TITLE":"Speaker position"}}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.document.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"templateId":203,"value":"EVENTS_2026","values":{"Title":"Digital Office Conference Program","Description":"<b>Talks and speakers schedule</b>","Events":[{"Title":"Sales automation","Description":"How to set up automation rules and triggers in the pipeline","SpeakerName":"{Event1SpeakersSpeakerName}","SpeakerCompany":"{Event1SpeakersSpeakerCompany}","SpeakerPosition":"{Event1SpeakersSpeakerPosition}"},{"Title":"Working with documents","Description":"How to create contracts and invoices from templates","SpeakerName":"{Event2SpeakersSpeakerName}","SpeakerCompany":"{Event2SpeakersSpeakerCompany}","SpeakerPosition":"{Event2SpeakersSpeakerPosition}"}],"EventsEventTitle":"Events.Event.Title","EventsEventDescription":"Events.Event.Description","EventsEventSpeakerName":"Events.Event.SpeakerName","EventsEventSpeakerCompany":"Events.Event.SpeakerCompany","EventsEventSpeakerPosition":"Events.Event.SpeakerPosition","Event1Speakers":[{"Name":"John Smith","Company":"Alpha Soft Ltd.","Position":"Lead Developer"},{"Name":"Emily Johnson","Company":"Alpha Soft Ltd.","Position":"Product Manager"}],"Event1SpeakersSpeakerName":"Event1Speakers.Speaker.Name","Event1SpeakersSpeakerCompany":"Event1Speakers.Speaker.Company","Event1SpeakersSpeakerPosition":"Event1Speakers.Speaker.Position","Event2Speakers":[{"Name":"David Brown","Company":"Vector Inc.","Position":"Head of Department"}],"Event2SpeakersSpeakerName":"Event2Speakers.Speaker.Name","Event2SpeakersSpeakerCompany":"Event2Speakers.Speaker.Company","Event2SpeakersSpeakerPosition":"Event2Speakers.Speaker.Position"},"fields":{"Events":{"PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider","OPTIONS":{"ITEM_NAME":"Event","ITEM_PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"}},"Event1Speakers":{"PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider","OPTIONS":{"ITEM_NAME":"Speaker","ITEM_PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"}},"Event2Speakers":{"PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider","OPTIONS":{"ITEM_NAME":"Speaker","ITEM_PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"}},"Event1SpeakersSpeakerName":{"TITLE":"Speaker name"},"Event1SpeakersSpeakerCompany":{"TITLE":"Speaker company"},"Event1SpeakersSpeakerPosition":{"TITLE":"Speaker position"},"Event2SpeakersSpeakerName":{"TITLE":"Speaker name"},"Event2SpeakersSpeakerCompany":{"TITLE":"Speaker company"},"Event2SpeakersSpeakerPosition":{"TITLE":"Speaker position"}},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/documentgenerator.document.add
    ```

- JS (TS)

    ```ts
    // continuation of the module from steps 1 and 2: $b24, Text, and templateId are already declared
    type DocumentAddResult = {
      document: {
        id: number
        downloadUrl: string
      }
    }

    const arrayProvider = 'Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider'
    const hashProvider = 'Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider'

    type Speaker = { Name: string, Company: string, Position: string }

    // source data: events and their speakers, any number of them
    const events: { Title: string, Description: string, speakers: Speaker[] }[] = [
      {
        Title: 'Sales automation',
        Description: 'How to set up automation rules and triggers in the pipeline',
        speakers: [
          { Name: 'John Smith', Company: 'Alpha Soft Ltd.', Position: 'Lead Developer' },
          { Name: 'Emily Johnson', Company: 'Alpha Soft Ltd.', Position: 'Product Manager' },
        ],
      },
      {
        Title: 'Working with documents',
        Description: 'How to create contracts and invoices from templates',
        speakers: [
          { Name: 'David Brown', Company: 'Vector Inc.', Position: 'Head of Department' },
        ],
      },
    ]

    const speakerFields = { Name: 'Speaker name', Company: 'Speaker company', Position: 'Speaker position' }

    // the outer list: each item carries placeholders of its own speakers table
    const eventItems: Record<string, string>[] = []

    const values: Record<string, unknown> = {
      Title: 'Digital Office Conference Program',
      Description: '<b>Talks and speakers schedule</b>',
      Events: eventItems,
      EventsEventTitle: 'Events.Event.Title',
      EventsEventDescription: 'Events.Event.Description',
      EventsEventSpeakerName: 'Events.Event.SpeakerName',
      EventsEventSpeakerCompany: 'Events.Event.SpeakerCompany',
      EventsEventSpeakerPosition: 'Events.Event.SpeakerPosition',
    }
    // the outer list must come before the inner lists in fields
    const fields: Record<string, unknown> = {
      Events: {
        PROVIDER: arrayProvider,
        OPTIONS: { ITEM_NAME: 'Event', ITEM_PROVIDER: hashProvider },
      },
    }

    events.forEach((event, index) => {
      // the inner list codes are built from the event number: Event1Speakers, Event2Speakers...
      const list = `Event${index + 1}Speakers`

      // the inner list is passed as a separate field in values
      values[list] = event.speakers
      fields[list] = {
        PROVIDER: arrayProvider,
        OPTIONS: { ITEM_NAME: 'Speaker', ITEM_PROVIDER: hashProvider },
      }

      const item: Record<string, string> = { Title: event.Title, Description: event.Description }
      for (const [field, title] of Object.entries(speakerFields)) {
        values[`${list}Speaker${field}`] = `${list}.Speaker.${field}`
        // the inner list placeholders are not in the template, so they are declared in fields
        fields[`${list}Speaker${field}`] = { TITLE: title }
        item[`Speaker${field}`] = `{${list}Speaker${field}}`
      }

      eventItems.push(item)
    })

    const response = await $b24.actions.v2.call.make<DocumentAddResult>({
      method: 'documentgenerator.document.add',
      params: {
        templateId,
        value: 'EVENTS_2026',
        values,
        fields,
      },
      requestId: Text.getUuidRfc4122()
    })

    if (!response.isSuccess) {
      console.error(response.getErrorMessages().join('; '))
    } else {
      console.info('Created document:', response.getData()!.result.document.id)
    }
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    # client is the SDK instance from the "SDK Initialization" section, template_id is from step 1
    array_provider = "Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider"
    hash_provider = "Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"

    # source data: events and their speakers, any number of them
    events = [
        {
            "Title": "Sales automation",
            "Description": "How to set up automation rules and triggers in the pipeline",
            "speakers": [
                {"Name": "John Smith", "Company": "Alpha Soft Ltd.", "Position": "Lead Developer"},
                {"Name": "Emily Johnson", "Company": "Alpha Soft Ltd.", "Position": "Product Manager"},
            ],
        },
        {
            "Title": "Working with documents",
            "Description": "How to create contracts and invoices from templates",
            "speakers": [
                {"Name": "David Brown", "Company": "Vector Inc.", "Position": "Head of Department"},
            ],
        },
    ]

    speaker_fields = {"Name": "Speaker name", "Company": "Speaker company", "Position": "Speaker position"}

    # the outer list: each item carries placeholders of its own speakers table
    event_items = []
    values = {
        "Title": "Digital Office Conference Program",
        "Description": "<b>Talks and speakers schedule</b>",
        "Events": event_items,
        "EventsEventTitle": "Events.Event.Title",
        "EventsEventDescription": "Events.Event.Description",
        "EventsEventSpeakerName": "Events.Event.SpeakerName",
        "EventsEventSpeakerCompany": "Events.Event.SpeakerCompany",
        "EventsEventSpeakerPosition": "Events.Event.SpeakerPosition",
    }
    # the outer list must come before the inner lists in fields
    fields = {
        "Events": {
            "PROVIDER": array_provider,
            "OPTIONS": {"ITEM_NAME": "Event", "ITEM_PROVIDER": hash_provider},
        },
    }

    for number, event in enumerate(events, start=1):
        # the inner list codes are built from the event number: Event1Speakers, Event2Speakers...
        list_code = f"Event{number}Speakers"

        # the inner list is passed as a separate field in values
        values[list_code] = event["speakers"]
        fields[list_code] = {
            "PROVIDER": array_provider,
            "OPTIONS": {"ITEM_NAME": "Speaker", "ITEM_PROVIDER": hash_provider},
        }

        item = {"Title": event["Title"], "Description": event["Description"]}
        for field, title in speaker_fields.items():
            values[f"{list_code}Speaker{field}"] = f"{list_code}.Speaker.{field}"
            # the inner list placeholders are not in the template, so they are declared in fields
            fields[f"{list_code}Speaker{field}"] = {"TITLE": title}
            item[f"Speaker{field}"] = f"{{{list_code}Speaker{field}}}"

        event_items.append(item)

    try:
        bitrix_response = client.documentgenerator.document.add(
            template_id=template_id,
            value="EVENTS_2026",
            values=values,
            fields=fields,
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
        $arrayProvider = 'Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider';
        $hashProvider = 'Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider';

        // source data: events and their speakers, any number of them
        $events = [
            [
                'Title' => 'Sales automation',
                'Description' => 'How to set up automation rules and triggers in the pipeline',
                'speakers' => [
                    ['Name' => 'John Smith', 'Company' => 'Alpha Soft Ltd.', 'Position' => 'Lead Developer'],
                    ['Name' => 'Emily Johnson', 'Company' => 'Alpha Soft Ltd.', 'Position' => 'Product Manager'],
                ],
            ],
            [
                'Title' => 'Working with documents',
                'Description' => 'How to create contracts and invoices from templates',
                'speakers' => [
                    ['Name' => 'David Brown', 'Company' => 'Vector Inc.', 'Position' => 'Head of Department'],
                ],
            ],
        ];

        $speakerFields = ['Name' => 'Speaker name', 'Company' => 'Speaker company', 'Position' => 'Speaker position'];

        $values = [
            'Title' => 'Digital Office Conference Program',
            'Description' => '<b>Talks and speakers schedule</b>',
            // the outer list: each item carries placeholders of its own speakers table
            'Events' => [],
            'EventsEventTitle' => 'Events.Event.Title',
            'EventsEventDescription' => 'Events.Event.Description',
            'EventsEventSpeakerName' => 'Events.Event.SpeakerName',
            'EventsEventSpeakerCompany' => 'Events.Event.SpeakerCompany',
            'EventsEventSpeakerPosition' => 'Events.Event.SpeakerPosition',
        ];
        // the outer list must come before the inner lists in fields
        $fields = [
            'Events' => [
                'PROVIDER' => $arrayProvider,
                'OPTIONS' => ['ITEM_NAME' => 'Event', 'ITEM_PROVIDER' => $hashProvider],
            ],
        ];

        foreach ($events as $index => $event) {
            // the inner list codes are built from the event number: Event1Speakers, Event2Speakers...
            $list = 'Event' . ($index + 1) . 'Speakers';

            // the inner list is passed as a separate field in values
            $values[$list] = $event['speakers'];
            $fields[$list] = [
                'PROVIDER' => $arrayProvider,
                'OPTIONS' => ['ITEM_NAME' => 'Speaker', 'ITEM_PROVIDER' => $hashProvider],
            ];

            $item = ['Title' => $event['Title'], 'Description' => $event['Description']];
            foreach ($speakerFields as $field => $title) {
                $values[$list . 'Speaker' . $field] = $list . '.Speaker.' . $field;
                // the inner list placeholders are not in the template, so they are declared in fields
                $fields[$list . 'Speaker' . $field] = ['TITLE' => $title];
                $item['Speaker' . $field] = '{' . $list . 'Speaker' . $field . '}';
            }

            $values['Events'][] = $item;
        }

        $response = $b24Service->core->call(
            'documentgenerator.document.add',
            [
                'templateId' => $templateId,
                'value' => 'EVENTS_2026',
                'values' => $values,
                'fields' => $fields,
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
        "value": "EVENTS_2026",
        "values": {
            "Title": "Digital Office Conference Program",
            "Description": "<b>Talks and speakers schedule</b>",
            "Events": [
                {
                    "Title": "Sales automation",
                    "Description": "How to set up automation rules and triggers in the pipeline",
                    "SpeakerName": "{Event1SpeakersSpeakerName}",
                    "SpeakerCompany": "{Event1SpeakersSpeakerCompany}",
                    "SpeakerPosition": "{Event1SpeakersSpeakerPosition}"
                },
                {
                    "Title": "Working with documents",
                    "Description": "How to create contracts and invoices from templates",
                    "SpeakerName": "{Event2SpeakersSpeakerName}",
                    "SpeakerCompany": "{Event2SpeakersSpeakerCompany}",
                    "SpeakerPosition": "{Event2SpeakersSpeakerPosition}"
                }
            ],
            "EventsEventTitle": "Events.Event.Title",
            "EventsEventDescription": "Events.Event.Description",
            "EventsEventSpeakerName": "Events.Event.SpeakerName",
            "EventsEventSpeakerCompany": "Events.Event.SpeakerCompany",
            "EventsEventSpeakerPosition": "Events.Event.SpeakerPosition",
            "Event1Speakers": [
                {
                    "Name": "John Smith",
                    "Company": "Alpha Soft Ltd.",
                    "Position": "Lead Developer"
                },
                {
                    "Name": "Emily Johnson",
                    "Company": "Alpha Soft Ltd.",
                    "Position": "Product Manager"
                }
            ],
            "Event1SpeakersSpeakerName": "Event1Speakers.Speaker.Name",
            "Event1SpeakersSpeakerCompany": "Event1Speakers.Speaker.Company",
            "Event1SpeakersSpeakerPosition": "Event1Speakers.Speaker.Position",
            "Event2Speakers": [
                {
                    "Name": "David Brown",
                    "Company": "Vector Inc.",
                    "Position": "Head of Department"
                }
            ],
            "Event2SpeakersSpeakerName": "Event2Speakers.Speaker.Name",
            "Event2SpeakersSpeakerCompany": "Event2Speakers.Speaker.Company",
            "Event2SpeakersSpeakerPosition": "Event2Speakers.Speaker.Position"
        },
        "fields": {
            "Events": {
                "PROVIDER": "Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider",
                "OPTIONS": {
                    "ITEM_NAME": "Event",
                    "ITEM_PROVIDER": "Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"
                }
            },
            "Event1Speakers": {
                "PROVIDER": "Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider",
                "OPTIONS": {
                    "ITEM_NAME": "Speaker",
                    "ITEM_PROVIDER": "Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"
                }
            },
            "Event2Speakers": {
                "PROVIDER": "Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider",
                "OPTIONS": {
                    "ITEM_NAME": "Speaker",
                    "ITEM_PROVIDER": "Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"
                }
            },
            "Event1SpeakersSpeakerName": {"TITLE": "Speaker name"},
            "Event1SpeakersSpeakerCompany": {"TITLE": "Speaker company"},
            "Event1SpeakersSpeakerPosition": {"TITLE": "Speaker position"},
            "Event2SpeakersSpeakerName": {"TITLE": "Speaker name"},
            "Event2SpeakersSpeakerCompany": {"TITLE": "Speaker company"},
            "Event2SpeakersSpeakerPosition": {"TITLE": "Speaker position"}
        }
    });
    let result: Value = client.call_json("documentgenerator.document.add", &params).await?;
    ```

{% endlist %}

### What Is Returned

The method returns the data of the created document. The response example is abbreviated; a complete description of the fields is available on the page of the [documentgenerator.document.add](../document-generator-document-add.md) method.

HTTP status: **200**

```json
{
    "result": {
        "document": {
            "id": 51,
            "title": "Conference Program A017//12/2026",
            "templateId": "203",
            "value": "EVENTS_2026",
            "isTransformationError": false,
            "downloadUrl": "/bitrix/services/main/ajax.php?action=documentgenerator.api.document.getfile&SITE_ID=s1&id=51&ts=1773844068",
            "downloadUrlMachine": "https://**put_your_bitrix24_address**/rest/documentgenerator.api.document.getfile.json?auth=a1b2c3d4e5f6a7b8c9d0...&token=documentgenerator%7Ca1b2c3..."
        }
    }
}
```

The response only confirms that the document was created. Expanded nested lists are not returned in it, so check the substitution result in the file itself.

What to take from the response:

- `id` — the document identifier for further calls
- `downloadUrl` — the DOCX download link for the user, `downloadUrlMachine` — the same link for the application

## Verify the Result

1. Download the file using the link from the response: from a webhook or server code, use `downloadUrlMachine`; in the browser of a Bitrix24 user, use `downloadUrl`
2. Make sure that the repeating block is built according to the number of items in the outer list `Events`
3. Check that inside each block the speakers table contains the rows of its own inner list, not a shared set

## If the Method Returns an Error

HTTP status: **400**

```json
{
    "error": "100",
    "error_description": "The value of an argument 'itemProvider' has an invalid type"
}
```

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `100` | Could not find value for parameter {templateId} | Required parameter `templateId` is not provided ||
|| `400` | `0` | Empty required parameter "value" | Required parameter `value` is not provided ||
|| `400` | `0` | Template was not found | No template exists with the specified `templateId` ||
|| `400` | `0` | Cannot create document on deleted template | The template is marked as deleted; create the document from another template ||
|| `400` | `100` | The value of an argument 'itemProvider' has an invalid type | `ITEM_PROVIDER` of one of the lists contains an invalid class name, for example without the namespace. Specify `Bitrix\DocumentGenerator\DataProvider\HashDataProvider`. The document is not created when this error occurs ||
|| `400` | `0` | You do not have permissions to modify templates | Steps 1 and 2: the user has no permission to modify document generator templates ||
|| `400` | `0` | You do not have permissions to view documents | Step 3: the user has no permission to view documents ||
|| `400` | `0` | You do not have permissions to create document on this template | Step 3: the user has no permission to create documents from this template ||
|| `401` | `INVALID_CREDENTIALS` | Invalid request credentials | No active webhook was found with the specified user identifier and code. Check the webhook URL ||
|| `401` | `insufficient_scope` | The request requires higher privileges than provided by the webhook token | The webhook or application does not have the `documentgenerator` scope. Add it in the webhook or application settings ||
|| `401` | `invalid_token` | Unable to get application by token | An invalid application token was passed in the `auth` parameter ||
|| `401` | `expired_token` | The access token provided has expired | The application token has expired. Refresh the token and repeat the call ||
|#

Errors with the `401` status can be returned by any step. After fixing the cause, repeat the step where the error occurred: when an error occurs, neither the template nor the document is created. If the template was already uploaded in step 1, do not upload it again — continue from step 2 with the same `templateId`.

The method does not return errors in list links: the document is created, but the tables are filled incorrectly. Below are the signs of such problems in the finished document.

The same list of speakers is displayed in all blocks — the codes of the inner lists do not match the placeholders passed in the items of the outer list.

The inner tables remain empty — check `fields`:

- the placeholders of the inner list fields, for example `Event1SpeakersSpeakerName`, are declared in `fields`
- the outer list is described before the inner ones
- `ArrayDataProvider` is specified for each inner list

The block is not repeated — check that the `{Events.BLOCK_START}` and `{Events.BLOCK_END}` markers are written in the template as separate paragraphs and that the code in them matches the outer list code in `values` and `fields`.

The complete list of errors is available in the "Error Handling" section on the page of the [documentgenerator.document.add](../document-generator-document-add.md) method.

## Points to Note

- in `fields`, the outer list must come before the related inner lists. If you change the order, the inner tables remain empty
- the codes of the inner lists must match the placeholders passed in the outer list
- values can contain HTML markup, for example `<b>Talks and speakers schedule</b>`: the generator converts it into document formatting
- the generator treats any string value with paired tags or the `<br>` tag as HTML markup, and the tags themselves do not end up in the document as text. If values come from users, escape the `<`, `>`, and `&` characters, for example with the `htmlspecialchars` function in PHP or `html.escape` in Python: the generator outputs escaped text as is, without formatting

## Continue Your Learning

- [{#T}](./document-text-data.md)
- [{#T}](./document-date-name.md)
- [{#T}](./document-table-data.md)
- [{#T}](./document-images-seals.md)
- [{#T}](./index.md)