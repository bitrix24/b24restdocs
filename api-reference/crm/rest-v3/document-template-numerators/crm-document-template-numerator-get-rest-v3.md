# Get a Numerator by ID v 3.0 crm.document.template.numerator.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to modify document generator templates

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.document.template.numerator.get` method returns a document template numerator by ID: the name, the number template, the counter settings, and the creation and modification dates and authors.

## Method Parameters

{% include [Note on Required Parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../data-types.md) | Numerator ID.

Numerator IDs can be retrieved with the [crm.document.template.numerator.list](./crm-document-template-numerator-list-rest-v3.md) method ||
|| **select**
[`array`](../../../data-types.md) | List of fields to return, for example, `["id","name","template","settings"]`. The available fields are described in the [Numerator Fields](#item) section.

If the parameter is not passed, the method returns only `id` ||
|#

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.document.template.numerator.get`

{% endnote %}

The examples retrieve the name, number template, settings, and creation date of numerator `1107`.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1107,"select":["id","name","template","settings","createdTime","createdById"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.document.template.numerator.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":1107,"select":["id","name","template","settings","createdTime","createdById"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.document.template.numerator.get
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type NumeratorGetResult = {
      item: {
        id: number
        name: string
        template: string
        settings: Record<string, Record<string, unknown> | null>
        createdTime: string
        createdById: number | null
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<NumeratorGetResult>({
        method: 'crm.document.template.numerator.get',
        params: {
          id: 1107,
          select: ['id', 'name', 'template', 'settings', 'createdTime', 'createdById'],
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const item = response.getData()!.result.item
        console.info(item.name, item.template, item.settings)
      }
    } catch (error) {
      // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
      console.error(error)
    }
    ```

- JS (UMD)

    ```html
    <script src="https://unpkg.com/@bitrix24/b24jssdk@3/dist/umd/index.min.js"></script>
    <script>
      async function getNumerator() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.document.template.numerator.get',
            params: {
              id: 1107,
              select: ['id', 'name', 'template', 'settings', 'createdTime', 'createdById'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const item = response.getData().result.item
          console.info(item.name, item.template, item.settings)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getNumerator)
    </script>
    ```

- Python

    CRM methods have no ready-made wrappers in `b24pysdk`, and the SDK sends only methods from the `Config().api_v3_methods` list to REST 3.0. Add the method to this list and call it through `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.document.template.numerator.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 1107,
                "select": ["id", "name", "template", "settings", "createdTime", "createdById"],
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
        print(item["name"], item["template"], item["settings"])
    except BitrixAPIError as error:
        print(
            "Bitrix API error",
            f"code: {error.code}",
            f"message: {error.error.message}",
            sep="\n",
        )
    except BitrixSDKException as error:
        print(f"Bitrix SDK error: {error.message}")
    except Exception as error:
        print(f"Unexpected error: {error}")
    ```

- PHP

    ```php
    use Bitrix24\SDK\Core\Contracts\ApiVersion;

    try {
        $response = $b24Service
            ->core
            ->call(
                'crm.document.template.numerator.get',
                [
                    'id' => 1107,
                    'select' => ['id', 'name', 'template', 'settings', 'createdTime', 'createdById'],
                ],
                ApiVersion::v3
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

    The SDK does not yet support calls to `/rest/api/`. Use a direct HTTP request, for example, through cURL or fetch.

    ```js
    BX24.callMethod(
        'crm.document.template.numerator.get',
        {
            id: 1107,
            select: ['id', 'name', 'template', 'settings', 'createdTime', 'createdById'],
        },
        result => {
            if (result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    The SDK does not yet support calls to `/rest/api/`. Use a direct HTTP request, for example, through cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.document.template.numerator.get',
        [
            'id' => 1107,
            'select' => ['id', 'name', 'template', 'settings', 'createdTime', 'createdById'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "crm.document.template.numerator.get", b24.Params{
    	"id":     1107,
    	"select": []string{"id", "name", "template", "settings", "createdTime", "createdById"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.document.template.numerator.get: %w", err)
    }

    var result struct {
    	Item struct {
    		ID          int                        `json:"id"`
    		Name        string                     `json:"name"`
    		Template    string                     `json:"template"`
    		Settings    map[string]json.RawMessage `json:"settings"`
    		CreatedTime string                     `json:"createdTime"`
    		CreatedByID *int                       `json:"createdById"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parsing the response: %w", err)
    }
    fmt.Println(result.Item.Name, result.Item.Template)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 1107,
        "select": [
            "id",
            "name",
            "template",
            "settings",
            "createdTime",
            "createdById"
        ]
    });
    let result: Value = client.call_json("crm.document.template.numerator.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "id": 1107,
            "name": "Contract number",
            "template": "{PREFIX}-{NUMBER}/{YEAR}",
            "settings": {
                "sequence": {
                    "start": 100,
                    "step": 1,
                    "length": 5,
                    "padString": "0",
                    "periodicBy": "year",
                    "timezone": "Europe/Berlin",
                    "isDirectNumeration": false
                },
                "prefix": {
                    "prefix": "BER"
                },
                "random": null
            },
            "createdTime": "2026-12-15T13:58:34+03:00",
            "createdById": 1295
        }
    },
    "time": {
        "start": 1797332420.78878,
        "finish": 1797332420.82616,
        "duration": 0.03737998008728027,
        "processing": 0.008524894714355469,
        "date_start": "2026-12-15T14:00:20+03:00",
        "date_finish": "2026-12-15T14:00:20+03:00",
        "operating_reset_at": 1797333000,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Response data object ||
|| **result.item**
[`object`](../../../data-types.md) | Numerator with the fields from `select`. [Field Description](#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Request execution time information ||
|#

#### Numerator Fields {#item}

#|
|| **Field**
`type` | **Description** | **Write** | **Filter and Sort** ||
|| **id**
[`integer`](../../../data-types.md) | Numerator ID | No | Yes ||
|| **name**
[`string`](../../../data-types.md) | Numerator name, up to 255 characters. Required on creation | Yes | Yes ||
|| **template**
[`string`](../../../data-types.md) | Number template with placeholders, for example, `{PREFIX}-{NUMBER}/{YEAR}`, up to 255 characters. Required on creation. The placeholders are described in the [overview of methods](./index.md) | Yes | Yes ||
|| **settings**
[`object`](../../../data-types.md) | Settings of the template placeholders. [Object Description](#settings) | Yes | No ||
|| **createdTime**
[`datetime`](../../../data-types.md) | Creation date and time | No | Yes ||
|| **updatedTime**
[`datetime`](../../../data-types.md) | Date and time of the last modification | No | Yes ||
|| **createdById**
[`integer`](../../../data-types.md) | ID of the user who created the numerator | No | Yes ||
|| **updatedById**
[`integer`](../../../data-types.md) | ID of the user who last modified the numerator | No | Yes ||
|| **createdBy**
[`object`](../../../data-types.md) | Data of the user who created the numerator: `id`, `firstName`, `lastName`, `personalGender`, `url`, `personalPhoto` | No | No ||
|| **updatedBy**
[`object`](../../../data-types.md) | Data of the user who last modified the numerator, in the same format as `createdBy` | No | No ||
|#

#### The settings Object {#settings}

The object consists of three sections. A section takes effect only if the template contains its placeholder; otherwise, it is `null` in the response.

#|
|| **Section**
`type` | **Description** ||
|| **sequence**
[`object`](../../../data-types.md) | Sequence number settings for the `{NUMBER}` placeholder. [Section Description](#sequence) ||
|| **prefix**
[`object`](../../../data-types.md) | Prefix settings for the `{PREFIX}` placeholder. Contains the `prefix` field, a prefix string up to 255 characters ||
|| **random**
[`object`](../../../data-types.md) | Random part settings for the `{RANDOM}` placeholder. Contains the `length` field, the length of the random character sequence from `1` to `255` ||
|#

#### The sequence Section {#sequence}

#|
|| **Field**
`type` | **Description** ||
|| **start**
[`integer`](../../../data-types.md) | Starting value of the counter ||
|| **step**
[`integer`](../../../data-types.md) | Counter increment. Cannot be `0` ||
|| **length**
[`integer`](../../../data-types.md) | Minimum number length, from `0` to `255`. If greater than `0`, the number is left-padded with the `padString` padding character ||
|| **padString**
[`string`](../../../data-types.md) | Padding character, for example, `0`: with a length of `5`, the number `100` becomes `00100`. Required if `length` is greater than `0` ||
|| **periodicBy**
[`string`](../../../data-types.md) | Period after which the counter starts over.

Possible values:

- `none` — do not reset
- `day` — every day
- `month` — every month
- `year` — every year ||
|| **timezone**
[`string`](../../../data-types.md) | Time zone for resetting the counter, for example, `Europe/Berlin`. `null` — the default time zone ||
|| **isDirectNumeration**
[`boolean`](../../../data-types.md) | `true` — one shared counter for all my companies ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Entity with ID 99999999 was not found."
    }
}
```

{% include notitle [Error Handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Numerator Not Found

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Entity with ID `99999999` was not found | Check `id`. Numerator IDs are returned by the [crm.document.template.numerator.list](./crm-document-template-numerator-list-rest-v3.md) method ||
|#

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `id` | Required field `id` is missing | Pass the numerator `id` ||
|#

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Unknown field `foo` found in entity `NumeratorDto` | Pass in `select` the fields from the [Numerator Fields](#item) section ||
|#

#### Access Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`, HTTP status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Access denied | Execute the method on behalf of a user with permission to modify document generator templates ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Method `crm.document.template.numerator.Get` was not found | Write the method name in lowercase: `crm.document.template.numerator.get` ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-document-template-numerator-list-rest-v3.md)
- [{#T}](./crm-document-template-numerator-update-rest-v3.md)
- [{#T}](../../document-generator/templates/crm-document-generator-template-add.md)
