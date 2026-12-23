# How to Generate a Document with Tabular Data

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

Tabular data for template placeholders is passed to the [documentgenerator.document.add](../document-generator-document-add.md) method as an array of rows in `values`. In `fields`, you need to describe the table provider so that the generator processes the array as repeating rows. The result is a `.docx` document in which the table row with placeholders is repeated for each array element.

The scenario consists of three steps.

1. Upload a `.docx` template with a table using the [documentgenerator.template.add](../templates/document-generator-template-add.md) method and get the template identifier `template.id`
2. Get the template field codes using the [documentgenerator.template.getfields](../templates/document-generator-template-get-fields.md) method: the keys of the `templateFields` object become the keys of `values` and `fields` in the third step
3. Create a document with the table rows using the [documentgenerator.document.add](../document-generator-document-add.md) method and get a link to the document file

## When to Use

- you need to fill a single table with rows of the same structure
- each row of the table contains the same set of values, such as name, price, and image
- you need to display the row number within the table

## How to Prepare the Template {#template}

In the `.docx` template, create a table and fill one row with placeholders, for example `{TableIndex}`, `{TableItemName}`, `{TableItemPrice}`. When the document is created, the generator repeats this row for each list item. Rows above it, such as the table header, are output once.

For an image in the row, insert a placeholder image into the cell and specify the `{TableItemImage}` placeholder in its alt text. For more details on placeholder images, see the article [{#T}](./document-images-seals.md).

## What to Pass in the Request {#request}

- the required request parameters are `templateId` and `value`: the template identifier and the external identifier of the object for which the document is created. The template identifier is returned by the [documentgenerator.template.add](../templates/document-generator-template-add.md) and [documentgenerator.template.list](../templates/document-generator-template-list.md) methods
- in `fields['Table']['PROVIDER']`, specify `Bitrix\DocumentGenerator\DataProvider\ArrayDataProvider` so that the generator processes `values['Table']` as a list of table rows
- in `fields['Table']['OPTIONS']`, specify:
  - `ITEM_NAME` — the internal name of the array element
  - `ITEM_PROVIDER` — `Bitrix\DocumentGenerator\DataProvider\HashDataProvider`. Pass the full class name, including the namespace
- in `values['Table']`, pass the list of table rows
- for table placeholders, such as `TableItemName` and `TableItemPrice`, pass the data access chain: `Table.Item.Name`, `Table.Item.Price`
- for images in the table, specify `TYPE = IMAGE` in `fields`
- for the row number, use the `Table.INDEX` chain; for the total number of rows, use `Table.NUMBER`

## Before You Start

- an inbound webhook or an application with the `documentgenerator` scope on behalf of a user with the permissions listed at the top of the page. The method calls in the steps are the same for both options; only the SDK initialization differs
- a `.docx` template file with a table, prepared as described in [How to Prepare the Template](#template). In the examples, this is the `specification.docx` file with the `{TableIndex}`, `{TableItemName}`, `{TableItemPrice}` placeholders and the `{TableItemImage}` placeholder image
- the identifier of the numerator the template will use to assign numbers to documents. It is returned by the [documentgenerator.numerator.list](../numerators/document-generator-numerator-list.md) method. The examples use `numeratorId` = `1`
- the template region code from the response of the [documentgenerator.region.list](../region/document-generator-region-list.md) method. The examples use `uk`
- product images available at public URLs. In the examples, these are `https://myrestapp.example/upload/product-1.png` and `https://myrestapp.example/upload/product-2.png` — replace them with your own URLs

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

- `name` — the template name, `Product Specification` in the example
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
      -d '{"fields":{"name":"Product Specification","file":["specification.docx","base64_encoded_content_here"],"numeratorId":1,"region":"uk"}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.template.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"fields":{"name":"Product Specification","file":["specification.docx","base64_encoded_content_here"],"numeratorId":1,"region":"uk"},"auth":"**put_access_token_here**"}' \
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

    // Base64-encoded content of the .docx file: in Node.js, readFileSync('specification.docx').toString('base64');
    // in the browser, from the file selected by the user via FileReader
    const fileContent = 'base64_encoded_content_here'

    const templateResponse = await $b24.actions.v2.call.make<TemplateAddResult>({
      method: 'documentgenerator.template.add',
      params: {
        fields: {
          name: 'Product Specification',
          file: ['specification.docx', fileContent],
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
    file_content = base64.b64encode(Path("specification.docx").read_bytes()).decode()

    try:
        template = client.documentgenerator.template.add(
            fields={
                "name": "Product Specification",
                "file": ["specification.docx", file_content],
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
                'name' => 'Product Specification',
                'file' => ['specification.docx', base64_encode(file_get_contents('specification.docx'))],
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
            "name": "Product Specification",
            "file": ["specification.docx", std::env::var("B24_FILE_BASE64")?],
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
            "name": "Product Specification",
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

The method returns the codes of all placeholders from the template file, including those from the alt text of placeholder images, and the service field `DocumentTitle` with the name of the future document. The response example is abbreviated; a complete description of the fields is available on the page of the [documentgenerator.template.getfields](../templates/document-generator-template-get-fields.md) method.

HTTP status: **200**

```json
{
    "result": {
        "templateFields": {
            "TableItemImage": {
                "value": "",
                "default": ""
            },
            "TableIndex": {
                "value": "",
                "default": ""
            },
            "TableItemName": {
                "value": "",
                "default": ""
            },
            "TableItemPrice": {
                "value": "",
                "default": ""
            },
            "DocumentTitle": {
                "title": "Document name",
                "value": "Product Specification A017//12/2026",
                "required": "Y",
                "default": "Product Specification A017//12/2026"
            }
        }
    }
}
```

What to take from the response:

- `TableIndex`, `TableItemName`, `TableItemPrice`, and `TableItemImage` — the field codes of the table row. Pass them as keys in `values` with access chains, and for `TableItemImage`, specify the `IMAGE` type in `fields`
- `DocumentTitle` — the document name: the template name and the number. You do not need to pass it in `values`

The response has no `Table` field: it is a container for the list of rows, and the template has no placeholder for it. You set the `Table` code yourself in step 3 — in `values` and `fields`, and it must match the first part of the `Table.Item.Name` chains.

## 3. Create the Document

Use the [documentgenerator.document.add](../document-generator-document-add.md) method. In `templateId`, pass the template identifier from [step 1](#template-add); in `values`, pass the table rows and the access chains for the field codes from [step 2](#template-fields). The other parameters are described in [What to Pass in the Request](#request).

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"templateId":203,"value":"ORDER_1024","values":{"Table":[{"Name":"Coffee machine","Price":"€499.00","Image":"https://myrestapp.example/upload/product-1.png"},{"Name":"Coffee grinder","Price":"€129.00","Image":"https://myrestapp.example/upload/product-2.png"}],"TableItemName":"Table.Item.Name","TableItemImage":"Table.Item.Image","TableItemPrice":"Table.Item.Price","TableIndex":"Table.INDEX"},"fields":{"Table":{"PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider","OPTIONS":{"ITEM_NAME":"Item","ITEM_PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"}},"TableItemImage":{"TYPE":"IMAGE"}}}' \
      https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/documentgenerator.document.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -d '{"templateId":203,"value":"ORDER_1024","values":{"Table":[{"Name":"Coffee machine","Price":"€499.00","Image":"https://myrestapp.example/upload/product-1.png"},{"Name":"Coffee grinder","Price":"€129.00","Image":"https://myrestapp.example/upload/product-2.png"}],"TableItemName":"Table.Item.Name","TableItemImage":"Table.Item.Image","TableItemPrice":"Table.Item.Price","TableIndex":"Table.INDEX"},"fields":{"Table":{"PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider","OPTIONS":{"ITEM_NAME":"Item","ITEM_PROVIDER":"Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"}},"TableItemImage":{"TYPE":"IMAGE"}},"auth":"**put_access_token_here**"}' \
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

    const response = await $b24.actions.v2.call.make<DocumentAddResult>({
      method: 'documentgenerator.document.add',
      params: {
        templateId,
        value: 'ORDER_1024',
        values: {
          // table rows: one object per row
          Table: [
            {
              Name: 'Coffee machine',
              Price: '€499.00',
              Image: 'https://myrestapp.example/upload/product-1.png',
            },
            {
              Name: 'Coffee grinder',
              Price: '€129.00',
              Image: 'https://myrestapp.example/upload/product-2.png',
            },
          ],
          TableItemName: 'Table.Item.Name',
          TableItemImage: 'Table.Item.Image',
          TableItemPrice: 'Table.Item.Price',
          TableIndex: 'Table.INDEX',
        },
        fields: {
          Table: {
            PROVIDER: 'Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider',
            OPTIONS: {
              ITEM_NAME: 'Item',
              ITEM_PROVIDER: 'Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider',
            },
          },
          TableItemImage: { TYPE: 'IMAGE' },
        },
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
    try:
        bitrix_response = client.documentgenerator.document.add(
            template_id=template_id,
            value="ORDER_1024",
            values={
                # table rows: one dictionary per row
                "Table": [
                    {
                        "Name": "Coffee machine",
                        "Price": "€499.00",
                        "Image": "https://myrestapp.example/upload/product-1.png",
                    },
                    {
                        "Name": "Coffee grinder",
                        "Price": "€129.00",
                        "Image": "https://myrestapp.example/upload/product-2.png",
                    },
                ],
                "TableItemName": "Table.Item.Name",
                "TableItemImage": "Table.Item.Image",
                "TableItemPrice": "Table.Item.Price",
                "TableIndex": "Table.INDEX",
            },
            fields={
                "Table": {
                    "PROVIDER": "Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider",
                    "OPTIONS": {
                        "ITEM_NAME": "Item",
                        "ITEM_PROVIDER": "Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider",
                    },
                },
                "TableItemImage": {"TYPE": "IMAGE"},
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
                    // table rows: one array per row
                    'Table' => [
                        [
                            'Name' => 'Coffee machine',
                            'Price' => '€499.00',
                            'Image' => 'https://myrestapp.example/upload/product-1.png',
                        ],
                        [
                            'Name' => 'Coffee grinder',
                            'Price' => '€129.00',
                            'Image' => 'https://myrestapp.example/upload/product-2.png',
                        ],
                    ],
                    'TableItemName' => 'Table.Item.Name',
                    'TableItemImage' => 'Table.Item.Image',
                    'TableItemPrice' => 'Table.Item.Price',
                    'TableIndex' => 'Table.INDEX',
                ],
                'fields' => [
                    'Table' => [
                        'PROVIDER' => 'Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider',
                        'OPTIONS' => [
                            'ITEM_NAME' => 'Item',
                            'ITEM_PROVIDER' => 'Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider',
                        ],
                    ],
                    'TableItemImage' => ['TYPE' => 'IMAGE'],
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
            "Table": [
                {
                    "Name": "Coffee machine",
                    "Price": "€499.00",
                    "Image": "https://myrestapp.example/upload/product-1.png"
                },
                {
                    "Name": "Coffee grinder",
                    "Price": "€129.00",
                    "Image": "https://myrestapp.example/upload/product-2.png"
                }
            ],
            "TableItemName": "Table.Item.Name",
            "TableItemImage": "Table.Item.Image",
            "TableItemPrice": "Table.Item.Price",
            "TableIndex": "Table.INDEX"
        },
        "fields": {
            "Table": {
                "PROVIDER": "Bitrix\\DocumentGenerator\\DataProvider\\ArrayDataProvider",
                "OPTIONS": {
                    "ITEM_NAME": "Item",
                    "ITEM_PROVIDER": "Bitrix\\DocumentGenerator\\DataProvider\\HashDataProvider"
                }
            },
            "TableItemImage": {"TYPE": "IMAGE"}
        }
    });
    let result: Value = client.call_json("documentgenerator.document.add", &params).await?;
    ```

{% endlist %}

### How It Works

The example uses the template from [step 1](#template-add): a table with the `{TableIndex}`, `{TableItemName}`, `{TableItemPrice}` fields and the `{TableItemImage}` placeholder image.

1. The `Table` field is a container for the list of rows; the template has no placeholder for it. The `Table` code is set in `values` and `fields` to pass the array of values for the table
2. By `ITEM_NAME = Item`, the provider reads each row element as an `Item` object
3. By `ITEM_PROVIDER = HashDataProvider`, the elements are read as a flat associative array
4. Fields like `TableItem...` reference values through the `Table.Item.<Key>` chain, where `<Key>` is the key of the internal associative array, such as `Name`, `Price`, or `Image`

`Table.INDEX` returns the current row number, starting from `1`. `Table.NUMBER` returns the number of elements in `values['Table']`: `2` for the example above.

If a regular string is specified as the value of a field, it is inserted into the table as is in all rows.

### What Is Returned

The method returns the data of the created document. The response example is abbreviated; a complete description of the fields is available on the page of the [documentgenerator.document.add](../document-generator-document-add.md) method.

HTTP status: **200**

```json
{
    "result": {
        "document": {
            "id": 51,
            "title": "Product Specification A017//12/2026",
            "templateId": "203",
            "value": "ORDER_1024",
            "isTransformationError": false,
            "downloadUrl": "/bitrix/services/main/ajax.php?action=documentgenerator.api.document.getfile&SITE_ID=s1&id=51&ts=1773844068",
            "downloadUrlMachine": "https://**put_your_bitrix24_address**/rest/documentgenerator.api.document.getfile.json?auth=a1b2c3d4e5f6a7b8c9d0...&token=documentgenerator%7Ca1b2c3..."
        }
    }
}
```

The response does not contain the expanded table rows: it only confirms that the document was created. Check the substitution result in the file itself.

What to take from the response:

- `id` — the document identifier for further calls
- `downloadUrl` — the DOCX download link for the user, `downloadUrlMachine` — the same link for the application

## Verify the Result

1. Download the file using the link from the response: from a webhook or server code, use `downloadUrlMachine`; in the browser of a Bitrix24 user, use `downloadUrl`
2. Make sure that the table contains as many rows as there are items passed in `values['Table']`
3. Check the row numbering if the template uses a placeholder with `Table.INDEX`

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
|| `400` | `100` | The value of an argument 'itemProvider' has an invalid type | `ITEM_PROVIDER` contains an invalid class name, for example without the namespace. Specify `Bitrix\DocumentGenerator\DataProvider\HashDataProvider`. The document is not created when this error occurs ||
|| `400` | `0` | You do not have permissions to modify templates | Steps 1 and 2: the user has no permission to modify document generator templates ||
|| `400` | `0` | You do not have permissions to view documents | Step 3: the user has no permission to view documents ||
|| `400` | `0` | You do not have permissions to create document on this template | Step 3: the user has no permission to create documents from this template ||
|| `401` | `INVALID_CREDENTIALS` | Invalid request credentials | No active webhook was found with the specified user identifier and code. Check the webhook URL ||
|| `401` | `insufficient_scope` | The request requires higher privileges than provided by the webhook token | The webhook or application does not have the `documentgenerator` scope. Add it in the webhook or application settings ||
|| `401` | `invalid_token` | Unable to get application by token | An invalid application token was passed in the `auth` parameter ||
|| `401` | `expired_token` | The access token provided has expired | The application token has expired. Refresh the token and repeat the call ||
|#

Errors with the `401` status can be returned by any step. After fixing the cause, repeat the step where the error occurred: when an error occurs, neither the template nor the document is created. If the template was already uploaded in step 1, do not upload it again — continue from step 2 with the same `templateId`.

The table has one row instead of several — `ArrayDataProvider` is not specified in `fields['Table']['PROVIDER']`, so the array was processed as a regular value.

Strings like `Table.Item.Name` are displayed in the cells — the data access chain does not match `ITEM_NAME`, or the field codes do not match the template placeholders.

The complete list of errors is available in the "Error Handling" section on the page of the [documentgenerator.document.add](../document-generator-document-add.md) method.

## Continue Learning

- [{#T}](./document-text-data.md)
- [{#T}](./document-date-name.md)
- [{#T}](./document-table-complex.md)
- [{#T}](./document-images-seals.md)
- [{#T}](./index.md)