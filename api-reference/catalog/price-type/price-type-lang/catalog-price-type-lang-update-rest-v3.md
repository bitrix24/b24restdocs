# Update Price Type Name Translation v 3.0 catalog.pricetype.lang.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`catalog`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with the "Manage price types" access permission

{% note info "" %}

The method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The method `catalog.pricetype.lang.update` updates a price type name translation and returns its fields.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../data-types.md) | Translation identifier.

The identifier is returned by the [catalog.pricetype.lang.add](./catalog-price-type-lang-add-rest-v3.md) method. The identifiers of existing translations are returned by the [catalog.pricetype.lang.list](./catalog-price-type-lang-list-rest-v3.md) method ||
|| **fields***
[`object`](../../../data-types.md) | Object with the translation fields to change. Pass only the fields being changed. [Field description](#fields)

An empty object `{}` does not change the translation: the method returns its current fields ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **catalogGroupId**
[`integer`](../../../data-types.md) | Price type identifier. A translation can be moved to another price type.

The identifier can be retrieved using the [catalog.pricetype.list](../catalog-price-type-list-rest-v3.md) method ||
|| **lang**
[`string`](../../../data-types.md) | Language code, for example `fr`.

Language codes are returned by the [catalog.pricetype.lang.getlanguages](./catalog-price-type-lang-get-languages-rest-v3.md) method ||
|| **name**
[`string`](../../../data-types.md) | Price type name in the selected language ||
|#

{% note warning "" %}

If the change leaves the price type with two translations into the same language, the method returns HTTP status **500** with the `INTERNAL_SERVER_ERROR` error.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/catalog.pricetype.lang.update`

{% endnote %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":313,"fields":{"lang":"fr","name":"Prix de gros"}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/catalog.pricetype.lang.update
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":313,"fields":{"lang":"fr","name":"Prix de gros"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/catalog.pricetype.lang.update
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type PriceTypeLangUpdateResult = {
      item: {
        id: number
        catalogGroupId: number
        lang: string
        name: string
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<PriceTypeLangUpdateResult>({
        method: 'catalog.pricetype.lang.update',
        params: {
          id: 313,
          fields: {
            lang: 'fr',
            name: 'Prix de gros',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Translation updated:', result.item.lang, result.item.name)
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
      async function updatePriceTypeLang() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'catalog.pricetype.lang.update',
            params: {
              id: 313,
              fields: {
                lang: 'fr',
                name: 'Prix de gros',
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Translation updated:', result.item.lang, result.item.name)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updatePriceTypeLang)
    </script>
    ```

- Python

    The method has no ready-made wrapper in `b24pysdk` that calls it in REST 3.0: the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "catalog.pricetype.lang.update"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 313,
                "fields": {
                    "lang": "fr",
                    "name": "Prix de gros",
                },
            },
            prefer_version=3,
        )
        result = response["result"]
        print(result)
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
                'catalog.pricetype.lang.update',
                [
                    'id' => 313,
                    'fields' => [
                        'lang' => 'fr',
                        'name' => 'Prix de gros',
                    ],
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via cURL or fetch.

    ```js
    BX24.callMethod(
        'catalog.pricetype.lang.update',
        {
            id: 313,
            fields: {
                lang: 'fr',
                name: 'Prix de gros',
            },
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'catalog.pricetype.lang.update',
        [
            'id' => 313,
            'fields' => [
                'lang' => 'fr',
                'name' => 'Prix de gros',
            ],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "catalog.pricetype.lang.update", b24.Params{
    	"id": 313,
    	"fields": b24.Params{
    		"lang": "fr",
    		"name": "Prix de gros",
    	},
    })
    if err != nil {
    	return fmt.Errorf("catalog.pricetype.lang.update: %w", err)
    }

    // The method wraps the response in an object with the "item" key.
    raw, ok := b24.Unwrap(res.Result, "item")
    if !ok {
    	return fmt.Errorf("the response has no item key")
    }

    var item struct {
    	ID             int    `json:"id"`
    	CatalogGroupID int    `json:"catalogGroupId"`
    	Lang           string `json:"lang"`
    	Name           string `json:"name"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parsing the response: %w", err)
    }
    fmt.Println(item.ID, item.Lang, item.Name)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({"id": 313, "fields": {"lang": "fr", "name": "Prix de gros"}});
    let result: Value = client.call_json("catalog.pricetype.lang.update", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "id": 313,
            "catalogGroupId": 21,
            "lang": "fr",
            "name": "Prix de gros"
        }
    },
    "time": {
        "start": 1792668069,
        "finish": 1792668069.515849,
        "duration": 0.5158491134643555,
        "processing": 0,
        "date_start": "2026-10-22T14:21:09+02:00",
        "date_finish": "2026-10-22T14:21:09+02:00",
        "operating_reset_at": 1792668660,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Object with the response data ||
|| **result.item**
[`object`](../../../data-types.md) | Translation fields after the change. [Field description](#item) ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

#### Item Object {#item}

#|
|| **Name**
`type` | **Description** ||
|| **id**
[`integer`](../../../data-types.md) | Translation identifier ||
|| **catalogGroupId**
[`integer`](../../../data-types.md) | Price type identifier ||
|| **lang**
[`string`](../../../data-types.md) | Language code ||
|| **name**
[`string`](../../../data-types.md) | Price type name in this language ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION",
        "message": "Entity with ID 999999 was not found."
    }
}
```

{% include notitle [Error handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

In the price type and language check errors, the `field` field contains a numeric error code instead of the parameter name.

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | At least one of the required fields must be not empty: id, filter | Pass the translation `id`. This message comes together with a second one: "Only one of the following values must be provided: id, filter" ||
|| `fields` | Required field `fields` is missing | Pass the `fields` object ||
|| `name` | This request requires data type `string` in field `name` | Pass a string ||
|| `201000000000` | The specified price type does not exist | Check the price type identifier using the [catalog.pricetype.list](../catalog-price-type-list-rest-v3.md) method ||
|| `201200000010` | The specified language does not exist | Pass a language code from the response of the [catalog.pricetype.lang.getlanguages](./catalog-price-type-lang-get-languages-rest-v3.md) method ||
|#

#### Object Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `id` | Field "id" is read-only | Remove `id` from `fields` ||
|#

#### Filter Format Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `filter` | Invalid filter `filter` | The method does not support `filter`. Pass the translation `id` ||
|#

#### Object Not Found Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `id` | Entity with ID `#ID#` was not found | There is no translation with this identifier. Check the identifier using the [catalog.pricetype.lang.list](./catalog-price-type-lang-list-rest-v3.md) method ||
|#

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown field `#FIELD#` found in entity `PriceTypeLangDto` | Pass only `catalogGroupId`, `lang`, `name` in `fields` ||
|#

#### Access Error

Error Code: `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Access denied | Make sure the user has the "Manage price types" access permission ||
|#

#### Internal Error

Error Code: `INTERNAL_SERVER_ERROR`

HTTP status: **500**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Internal server error | The price type already has a translation into the language from `lang`. Change or delete that translation ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./catalog-price-type-lang-add-rest-v3.md)
- [{#T}](./catalog-price-type-lang-get-rest-v3.md)
- [{#T}](./catalog-price-type-lang-list-rest-v3.md)
- [{#T}](./catalog-price-type-lang-delete-rest-v3.md)
- [{#T}](./catalog-price-type-lang-get-languages-rest-v3.md)
- [{#T}](./catalog-price-type-lang-field-list.md)
