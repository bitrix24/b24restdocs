# Generate a Document with Date and Name Modifiers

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

Modifiers in document templates are formatting rules that control how field values, such as dates or full names, are displayed.

Input data can be pre-formatted in the application or passed through REST. The result is a `.docx` document in which the date is displayed in the specified format and the name follows the specified template.

The scenario consists of three steps.

1. Upload a `.docx` template with date and name placeholders using the [documentgenerator.template.add](../templates/document-generator-template-add.md) method and retrieve the template identifier `template.id`
2. Retrieve the template field codes using the [documentgenerator.template.getfields](../templates/document-generator-template-get-fields.md) method: the keys of the `templateFields` object become the keys of `values` and `fields` in the third step
3. Create a document with field types and formats using the [documentgenerator.document.add](../document-generator-document-add.md) method and retrieve a link to the document file

## When to Use

- you need to format a date using the document generator
- you need to display a full name in a specified format

## What to Pass in the Request {#request}

Date and name modifiers are applied to the values of the template placeholders through the `values` and `fields` parameters of the [documentgenerator.document.add](../document-generator-document-add.md) method. In addition, the request requires `templateId` — the template identifier, and `value` — the external identifier of the object. The template identifier is returned by the [documentgenerator.template.add](../templates/document-generator-template-add.md) and [documentgenerator.template.list](../templates/document-generator-template-list.md) methods.

In the template, the date and the name are regular text placeholders, for example `{SomeDate}` and `{SomeName}`. Keys in `values` and `fields` must match their codes.

{% note tip "User Documentation" %}

- [Modifiers in document templates](https://helpdesk.bitrix24.com/open/25799327/)

{% endnote %}

### For Date

- in `values`, pass the date in Atom format, for example `2026-03-18T08:24:18+01:00`, or in the site date format, for example `18.03.2026 08:24:18` for the `DD.MM.YYYY HH:MI:SS` format. If the generator cannot recognize the date, the field in the document remains empty
- in `fields`, specify the field type: `TYPE` = `DATE`. Without the `DATE` type, the value is inserted into the document as passed, without formatting
- if necessary, set the default output format via `FORMAT['format']`:

    - `d` — day of the month with leading zero
    - `j` — day of the month without leading zero
    - `m` — month number with leading zero
    - `n` — month number without leading zero
    - `F` — month name in the form used within a date, for example `March`
    - `f` — month name in its base form, capitalized, for example `March`
    - `y` — year in two digits
    - `Y` — year in four digits
    - `H` — hours in 24-hour format with leading zero
    - `i` — minutes with leading zero
    - `s` — seconds with leading zero

Date and time formatting symbols can be combined:

- `d.m.y` — `18.03.26`
- `j F Y` — `18 March 2026`
- `H:i:s` — `08:24:18`
- `Y-m-d H:i:s` — `2026-03-18 08:24:18`

The examples above show the output for the date `2026-03-18T08:24:18+01:00`. The month name is displayed in the language of the region specified in the template.

### For Name

- in `values`, pass the name as an object with parts of the full name, for example `{"NAME": "John", "LAST_NAME": "Smith", "GENDER": "M"}`. Object keys:

    - `NAME` — first name
    - `LAST_NAME` — last name
    - `SECOND_NAME` — patronymic
    - `TITLE` — salutation
    - `GENDER` — gender: `M` — male, `F` — female

- in `fields`, specify the field type: `TYPE` = `NAME`
- in `FORMAT['format']`, you can pass the output template:

    - `#TITLE#` — salutation
    - `#NAME#` — first name
    - `#LAST_NAME#` — last name
    - `#SECOND_NAME#` — patronymic
    - `#NAME_SHORT#` — first letter of the first name with a dot
    - `#LAST_NAME_SHORT#` — first letter of the last name with a dot
    - `#SECOND_NAME_SHORT#` — first letter of the patronymic with a dot

- in `FORMAT['case']`, you can pass the default grammatical case for Russian names:

    - `-1` — nominative
    - `0` — genitive
    - `1` — dative
    - `2` — accusative
    - `3` — instrumental
    - `4` — prepositional

Only values written in Cyrillic are declined; names in Latin script are displayed as passed. If `GENDER` is not specified, the module attempts to determine the gender from the patronymic. If neither `GENDER` nor the patronymic is specified, the gender is not determined and declension does not work.

If `FORMAT['format']` is not passed, the name is displayed according to the name format from the settings of the template [region](../region/index.md). If `FORMAT['case']` is not passed, the name is displayed as passed.

The values in `FORMAT` apply by default to all occurrences of the placeholder. A modifier in the template itself, for example `{SomeName~case=1}`, takes precedence: at this point of the document, a Cyrillic name is displayed in the dative case, even if a different case is passed in `FORMAT['case']`.

## What You Need Before You Start

- an inbound webhook or an application with the `documentgenerator` scope from a user with the permissions listed at the top of the page. Method calls in the steps are the same for both options, only the SDK initialization differs
- a `.docx` template file with the placeholders `{SomeDate}` and `{SomeName}` in the text. The examples use the file `attorney.docx`
- the identifier of the numerator the template uses to assign numbers to documents. It is returned by the [documentgenerator.numerator.list](../numerators/document-generator-numerator-list.md) method. The examples use `numeratorId` = `1`
- the template region code from the response of the [documentgenerator.region.list](../region/document-generator-region-list.md) method. The examples use `uk`: the region determines the language of month names and the default name format

The cURL examples use `templateId` = `203` — replace it with the identifier from the response in [step 1](#template-add). In the SDK examples, the identifier is passed between steps in a variable.

Store the webhook URL and the application secret key in environment variables on the server, and do not place them in code that runs in the browser: anyone who knows the webhook URL can call methods on behalf of the user.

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

- `name` — the template name, `Power of Attorney` in the example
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
      -d '{"fields":{"name":"Power of Attorney","file":["attorney.docx","base64_encoded_content_here"],"numeratorId":1,"region":"uk"}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.template.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"fields":{"name":"Power of Attorney","file":["attorney.docx","base64_encoded_content_here"],"numeratorId":1,"region":"uk"},"auth":"**put_access_token_here**"}' \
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

    // .docx file content in Base64: in Node.js — readFileSync('attorney.docx').toString('base64'),
    // in the browser — from the file selected by the user via FileReader
    const fileContent = 'base64_encoded_content_here'

    const templateResponse = await $b24.actions.v2.call.make<TemplateAddResult>({
      method: 'documentgenerator.template.add',
      params: {
        fields: {
          name: 'Power of Attorney',
          file: ['attorney.docx', fileContent],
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
    file_content = base64.b64encode(Path("attorney.docx").read_bytes()).decode()

    try:
        template = client.documentgenerator.template.add(
            fields={
                "name": "Power of Attorney",
                "file": ["attorney.docx", file_content],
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
                'name' => 'Power of Attorney',
                'file' => ['attorney.docx', base64_encode(file_get_contents('attorney.docx'))],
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
            "name": "Power of Attorney",
            "file": ["attorney.docx", std::env::var("B24_FILE_BASE64")?],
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
            "name": "Power of Attorney",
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

The method returns the codes of all placeholders from the template file and the system field `DocumentTitle` with the name of the future document. The response example is abbreviated; a complete description of the fields is available on the page of the [documentgenerator.template.getfields](../templates/document-generator-template-get-fields.md) method.

HTTP status: **200**

```json
{
    "result": {
        "templateFields": {
            "SomeDate": {
                "value": "",
                "default": ""
            },
            "SomeName": {
                "value": "",
                "default": ""
            },
            "DocumentTitle": {
                "title": "Document name",
                "value": "Power of Attorney A017//12/2026",
                "required": "Y",
                "default": "Power of Attorney A017//12/2026"
            }
        }
    }
}
```

What to take from the response:

- `SomeDate` and `SomeName` — the date and name field codes. Pass them as keys in both `values` and `fields` in step 3. The method does not return the type of these fields: the `DATE` or `NAME` type is set in `fields` when the document is created
- `DocumentTitle` — the document name: the template name and the number. You do not need to pass it in `values`

If the template contains a modifier, for example `{SomeName~case=1}`, the response contains the field code without the modifier — `SomeName`.

## 3. Create the Document

Use the [documentgenerator.document.add](../document-generator-document-add.md) method. In `templateId`, pass the template identifier from [step 1](#template-add); in `values` and `fields`, pass the field codes from [step 2](#template-fields). Values and formats are described in the [What to Pass in the Request](#request) section.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"templateId":203,"value":"ORDER_1024","values":{"SomeDate":"2026-03-18T08:24:18+01:00","SomeName":{"NAME":"John","LAST_NAME":"Smith","GENDER":"M"}},"fields":{"SomeDate":{"TYPE":"DATE","FORMAT":{"format":"d.m.Y H:i"}},"SomeName":{"TYPE":"NAME","FORMAT":{"format":"#NAME# #LAST_NAME#"}}}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.document.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"templateId":203,"value":"ORDER_1024","values":{"SomeDate":"2026-03-18T08:24:18+01:00","SomeName":{"NAME":"John","LAST_NAME":"Smith","GENDER":"M"}},"fields":{"SomeDate":{"TYPE":"DATE","FORMAT":{"format":"d.m.Y H:i"}},"SomeName":{"TYPE":"NAME","FORMAT":{"format":"#NAME# #LAST_NAME#"}}},"auth":"**put_access_token_here**"}' \
      https://**put_your_bitrix24_address**/rest/documentgenerator.document.add
    ```

- JS (TS)

    ```ts
    // continuation of the module from steps 1 and 2: $b24, Text, and templateId are already declared
    type DocumentAddResult = {
      document: {
        id: number
        title: string
        downloadUrl: string
      }
    }

    const response = await $b24.actions.v2.call.make<DocumentAddResult>({
      method: 'documentgenerator.document.add',
      params: {
        templateId,
        value: 'ORDER_1024',
        values: {
          // the date is passed in Atom format
          SomeDate: '2026-03-18T08:24:18+01:00',
          // the name is passed as an object with parts of the full name
          SomeName: {
            NAME: 'John',
            LAST_NAME: 'Smith',
            GENDER: 'M',
          },
        },
        fields: {
          SomeDate: {
            TYPE: 'DATE',
            FORMAT: {
              format: 'd.m.Y H:i',
            },
          },
          SomeName: {
            TYPE: 'NAME',
            FORMAT: {
              format: '#NAME# #LAST_NAME#',
            },
          },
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
            values={
                # the date is passed in Atom format
                "SomeDate": "2026-03-18T08:24:18+01:00",
                # the name is passed as a dictionary with parts of the full name
                "SomeName": {
                    "NAME": "John",
                    "LAST_NAME": "Smith",
                    "GENDER": "M",
                },
            },
            fields={
                "SomeDate": {
                    "TYPE": "DATE",
                    "FORMAT": {"format": "d.m.Y H:i"},
                },
                "SomeName": {
                    "TYPE": "NAME",
                    "FORMAT": {"format": "#NAME# #LAST_NAME#"},
                },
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
                'values' => [
                    // the date is passed in Atom format
                    'SomeDate' => '2026-03-18T08:24:18+01:00',
                    // the name is passed as an array with parts of the full name
                    'SomeName' => [
                        'NAME' => 'John',
                        'LAST_NAME' => 'Smith',
                        'GENDER' => 'M',
                    ],
                ],
                'fields' => [
                    // field type - date
                    'SomeDate' => [
                        'TYPE' => 'DATE',
                        'FORMAT' => [
                            'format' => 'd.m.Y H:i',
                        ],
                    ],
                    // field type - name
                    'SomeName' => [
                        'TYPE' => 'NAME',
                        'FORMAT' => [
                            'format' => '#NAME# #LAST_NAME#',
                        ],
                    ],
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
        "values": {
            "SomeDate": "2026-03-18T08:24:18+01:00",
            "SomeName": {"NAME": "John", "LAST_NAME": "Smith", "GENDER": "M"}
        },
        "fields": {
            "SomeDate": {"TYPE": "DATE", "FORMAT": {"format": "d.m.Y H:i"}},
            "SomeName": {
                "TYPE": "NAME",
                "FORMAT": {"format": "#NAME# #LAST_NAME#"}
            }
        }
    });
    let result: Value = client.call_json("documentgenerator.document.add", &params).await?;
    ```

{% endlist %}

In the document, the `{SomeDate}` placeholder is replaced with `18.03.2026 08:24`, and `{SomeName}` with `John Smith`. The time in the document may shift if the time zone of the Bitrix24 account or the user differs from the `+01:00` offset in the passed date.

### What Is Returned

The method returns the data of the created document. The `values` field returns the original values you passed, while the formatted values are inserted into the document file. The response example is abbreviated; a complete description of the fields is available on the page of the [documentgenerator.document.add](../document-generator-document-add.md) method.

HTTP status: **200**

```json
{
    "result": {
        "document": {
            "id": 51,
            "title": "Power of Attorney A017//12/2026",
            "templateId": "203",
            "value": "ORDER_1024",
            "values": {
                "_creationMethod": "rest",
                "stampsEnabled": false,
                "SomeDate": "2026-03-18T08:24:18+01:00",
                "SomeName": {
                    "NAME": "John",
                    "LAST_NAME": "Smith",
                    "GENDER": "M"
                }
            },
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

## Verify the Result

1. Retrieve the document with the [documentgenerator.document.get](../document-generator-document-get.md) method using the `id` from the response. The method returns the passed values in the `values` field without formatting, so check the formatting result in the file
2. Download the file: from a webhook or server-side code, use `downloadUrlMachine`; in the browser of a Bitrix24 user, use `downloadUrl`
3. Check that the date is displayed in the format from `FORMAT['format']`, and the name follows the output template
4. If the format was not applied, compare the field codes in `values` and `fields`: they must match each other and the template placeholders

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

The date is displayed as is, without formatting — check that `TYPE` = `DATE` is specified for this field in `fields`.

The date field in the document is empty — the generator could not recognize the date. Pass it in Atom format, for example `2026-03-18T08:24:18+01:00`, or in the site date format.

The name is not declined — pass `GENDER` explicitly or add the patronymic in `SECOND_NAME`. Check that the name parts are written in Cyrillic: names in Latin script are not declined.

The complete list of errors is available in the "Error Handling" section on the page of the [documentgenerator.document.add](../document-generator-document-add.md) method.

## Continue Learning

- [{#T}](./document-text-data.md)
- [{#T}](./document-table-data.md)
- [{#T}](./document-table-complex.md)
- [{#T}](./document-images-seals.md)
- [{#T}](./index.md)