# Overview of REST 3.0

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../ai-tools/mcp.md) and the [AI agent rules](../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

REST 3.0 is a new version of the API in Bitrix24 that makes working with integrations more predictable and structured. Key improvements include:

- a unified response format for all methods
- retrieving related data in a single request
- repeated calls without duplicates using the `Idempotency-Key` header
- built-in OpenAPI documentation

Both versions work simultaneously and do not replace each other. The old methods keep working at the previous address, while only the methods already migrated to the new version are available at the REST 3.0 address — see the list in the [Where REST 3.0 is available](#where) section.

> Quick navigation: [comparison table of versions](#table)

## Which version to choose {#choose}

Use REST 3.0 if the method is available in the new version and you need one of the following:

- protection against duplicates when a request is repeated, using the [`Idempotency-Key`](#idempotency) header
- fields of related objects in `select` in a single request — see [Connections between objects](#connection)
- a common [filter](#filter) schema with operators and condition groups
- a unified response and error format for all methods

Use the old version if:

- the method is not available in REST 3.0 — check the [OpenAPI documentation](#openapi)
- parameters are passed in `form-data` format or in the query string
- the integration is written with BX24.js or PHP CRest
- you need list traversal or `batch` through the SDK in b24gosdk or b24pysdk

## How to call the new version {#call}

Call address: `https://{installation_address}/rest/api/{user_id}/{webhook_code}/{method}`.

- `{installation_address}` — the address of Bitrix24.

- `/rest/api/` — indicates the version of REST. After `rest/`, specify `/api/` — this is the main difference in calling the new version from the old one. If `/api/` is not specified, Bitrix24 will execute the method of the old version of REST if it exists. For methods available only in REST 3.0, the error `ERROR_METHOD_NOT_FOUND` with status 404 is returned.

- `/{user_id}/{webhook_code}/` — webhook authorization data. An application calls the method at an address without this segment and passes the authorization token separately. For details, see [Application authorization](#oauth).

- `{method}` — the method being called.

**Example of calling a new method with webhook authorization**

```bash
curl -X POST \
-H "Content-Type: application/json" \
-H "Accept: application/json" \
-d '{"fields":{"taskId":51,"text":"Message from external system"}}' \
https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.chat.message.send
```

**Example of calling a new method with application authorization**

```bash
curl -X POST \
-H "Content-Type: application/json" \
-H "Accept: application/json" \
-d '{"fields":{"taskId":51,"text":"Message from external system"},"auth":"**put_access_token_here**"}' \
https://**put_your_bitrix24_address**/rest/api/tasks.task.chat.message.send
```

### Application authorization {#oauth}

An application passes `access_token` in one of the following ways:

- in the `Authorization: Bearer **put_access_token_here**` header
- in the `auth` field in the request body, as in the example above
- in the `auth` parameter in the query string: `/rest/api/tasks.task.chat.message.send?auth=**put_access_token_here**`

If the token is passed both in the header and in the `auth` parameter, Bitrix24 uses the token from the header.

**Example of a call with the token in the header**

```bash
curl -X POST \
-H "Content-Type: application/json" \
-H "Accept: application/json" \
-H "Authorization: Bearer **put_access_token_here**" \
-d '{"fields":{"taskId":51,"text":"Message from external system"}}' \
https://**put_your_bitrix24_address**/rest/api/tasks.task.chat.message.send
```

For a [batch call](#batch), the `auth` field in the body does not work: the `batch` body is a JSON array. Pass the token in the `Authorization` header or in the `auth` query string parameter.

#### Error 401 with the token in the header {#bearer-401}

If in the on-premise version a request with the `auth` field succeeds, but the same request with the `Authorization: Bearer` header returns the `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION` error with status 401, the web server does not pass the header to PHP. Bitrix24 reads the token from the `$_SERVER['HTTP_AUTHORIZATION']` variable, and without it the request is treated as unauthorized.

To make sure the header does not reach PHP:

1. Create a temporary `auth-check.php` file in the site root:

    ```php
    <?php
    var_dump(isset($_SERVER['HTTP_AUTHORIZATION']));
    ```

2. Call it with the `Authorization` header:

    ```bash
    curl -H "Authorization: Bearer test" https://**put_your_bitrix24_address**/auth-check.php
    ```

    The `bool(false)` response means that the web server does not pass the header to PHP. The `bool(true)` response means that the header reaches PHP and the cause of the 401 error is different: check the token

3. Delete the `auth-check.php` file after the check

To configure header passing:

- Apache with mod_php. Add a directive to the Apache configuration that passes the header to PHP:

    ```apache
    SetEnvIfNoCase Authorization "(.+)" HTTP_AUTHORIZATION=$1
    ```

    The directive must take effect when mod_php is used. If a similar line already exists but is inside a condition that applies only without mod_php, for example `<IfModule !mod_php.c>`, move it out of that condition. Check the configuration with the `apachectl configtest` command and restart Apache

- Nginx with PHP-FPM. In the default configuration, Nginx passes request headers to FastCGI, and no extra setup is needed. The official [env-docker](https://github.com/bitrix-tools/env-docker) environment works the same way. If the configuration is custom, make sure header passing is not disabled with the `fastcgi_pass_request_headers off` directive. The `SetEnvIfNoCase` directive is specific to Apache and does not apply to Nginx

Repeat the check with the `auth-check.php` file, then send a REST 3.0 request with the header. If the web server cannot be configured, pass the token in the `auth` parameter.

### Technical requirements

- Pass the request body in JSON format with the header `Content-Type: application/json`. A body in a different format, such as `form-data`, returns the error `BITRIX_REST_V3_EXCEPTION_INVALIDJSONEXCEPTION`.

- All requests with parameters should be sent only in POST format — as in the examples above. REST 3.0 does not read parameters from the query string. The method [tasks.task.get](./tasks/tasks-task-get-rest-v3.md) called as `GET .../tasks.task.get?id=51` returns the validation error `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`: the required `id` field is not specified. Exceptions:
  - the application token in the `auth` parameter — it can be passed in the query string. For details, see [Application authorization](#oauth)
  - the [OpenAPI documentation](#openapi) method `rest.documentation.index` — it accepts parameters only in the query string

- Requests without parameters can be sent as GET or POST, for example, the method without parameters `rest.documentation.openapi`.

```bash
curl -X GET \
https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/rest.documentation.openapi
```

### Calling through an SDK {#sdk}

#|
|| **SDK** | **REST 3.0 support** ||
|| [bitrix24](../sdk/b24rustsdk/index.md), Rust | Yes. Use a separate client with a webhook URL containing `/rest/api/` or `Client::from_session_v3` for OAuth. For batch requests use `call_batch_v3`. ||
|| [b24gosdk](../sdk/b24gosdk/index.md), Go | Yes. Pass a base address that contains the `/rest/api/` segment, nothing else needs to be configured ||
|| [b24pysdk](../sdk/b24pysdk/index.md), Python | Yes. Pass the `prefer_version=3` parameter when creating the client: `Client(..., prefer_version=3)`.

Only the methods that the SDK recognizes as available in the new version are sent to REST 3.0. The client sends the remaining calls to the previous version of REST, and no error is raised ||
|| [b24jssdk](../sdk/b24jssdk/index.md), JS and TS | Yes. Call the methods through the `$b24.actions.v3` namespace instead of `$b24.actions.v2` ||
|| [b24phpsdk](../sdk/b24phpsdk/index.md), PHP | Yes, in SDK v3 for PHP 8.4+. Pass `ApiVersion::v3` as the last argument of the call: `$b24Service->core->call('tasks.task.get', ['id' => 51], ApiVersion::v3)`. The class is imported as follows: `use Bitrix24\SDK\Core\Contracts\ApiVersion;` ||
|| BX24.js, PHP CRest | No. Use direct HTTP requests, for example, via `curl` or `fetch` ||
|#

{% note warning "" %}

List traversal and `batch` in b24gosdk and b24pysdk work only with the previous version of REST. In these two SDKs, call REST 3.0 methods one at a time, without `batch` and without automatic page traversal by the SDK.

{% endnote %}

## Where REST 3.0 is available {#where}

Not all Bitrix24 methods are migrated to REST 3.0. The current list of the new version methods is returned by the [OpenAPI documentation](#openapi).

The REST 3.0 methods are described in the following sections:

#|
|| **Section** | **What the methods do** ||
|| [Tasks](./tasks/index.md) | Create and modify tasks, work with the task chat, results, files, and access permissions ||
|| [CRM](./crm/index.md) | Work with items of deals, leads, contacts, companies, estimates, invoices, and SPAs, their fields, pipelines and stages, product items, requisites, addresses, activities and emails, timeline comments, card views, and directories. This section also includes [CRM forms](./crm/form/index.md) — the `crm.form.*` group of methods. The rest of the timeline, the document generator, automation, and other CRM sections are still available only in the old version ||
|| [Knowledge Base 2.0](./note/index.md) | Maintain knowledge bases, documents, and attached files ||
|| [E-mail](./mail/index.md) | Work with mailboxes, messages, and recipients ||
|| [Trade Catalog](./catalog/index.md) | Work with trade catalogs, catalog sections, products, services, variations, product images and properties, property values, property parameters, section property settings, warehouses, inventory balances, inventory documents, prices, price types, rounding rules, markups, units of measurement, ratios, and VAT rates ||
|| [Company Structure](./departments/index.md) | Work with departments, teams, members, and roles — the `humanresources.*` group of methods. The `department.*` methods of the same section belong to the old version ||
|| [Online Booking](./booking/index.md#rest-v3) | Work with resources and their schedules, bookings, clients, and the waitlist, and search for free time ||
|| [Event Log](./event-log/index.md) | Retrieve the entries of the Bitrix24 event log ||
|| [Time Tracking Records](./timeman/record/index.md) | Retrieve and modify time tracking records ||
|| [Call Follow-up](./telephony/follow-up/index.md) | Retrieve the materials that the AI assistant generates after a Bitrix24 video call or a Bitrix24 Sync call — the [call.followup.*](./telephony/follow-up/index.md#all-methods) and [syncconnector.followup.*](./telephony/follow-up/index.md#sync-methods) method groups ||
|| [Forum](./forum/index.md) | Delete forum messages and comments, create and configure custom fields of messages and values of "List" type fields ||
|| [Information Blocks](./iblock/index.md) | Retrieve information block elements with properties. Work only with information blocks that have REST access enabled in the admin panel ||
|#

A method of the same section can exist in both versions with different parameters and a different response. For example, `tasks.task.get` exists both in the [old version](./tasks/tasks-task-get.md) and in [REST 3.0](./tasks/tasks-task-get-rest-v3.md). Rely on the REST 3.0 note at the beginning of the method page.

## OpenAPI documentation {#openapi}

In REST 3.0, automatically generated documentation in OpenAPI standard is available. The documentation describes the methods, parameters, and response schemas of your Bitrix24, so it shows which methods of the new version are available right now.

You can retrieve the documentation as a whole or in parts. Three methods are available for this:

#|
|| **Method** | **What it returns** ||
|| `rest.documentation.openapi` | The full OpenAPI document with all REST 3.0 methods ||
|| `rest.documentation.index` | A part of the OpenAPI document: the methods of one section. Without parameters, it returns an empty document with a link to the list of parts. The short synonym of the method is `documentation` ||
|| `rest.documentation.config` | The list of document parts with links to them ||
|#

The methods are available with any webhook or application scope.

### Full document

Call the `rest.documentation.openapi` method without parameters. Both GET and POST work.

```bash
curl -X POST \
https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/rest.documentation.openapi
```

The result will be JSON in OpenAPI format. The list of available methods is in the `paths` object, and the object schemas are in `components.schemas`.

```json
{
    "openapi": "3.0.0",
    "info": {
        "title": "Bitrix24 REST V3 API",
        "version": "1.0.0"
    },
    "tags": [
        {
            "name": "tasks",
            "description": "tasks module methods"
        }
    ],
    "paths": {
        "/tasks.task.get": {}
    }
}
```

The method can be called in Swagger, Postman, or another program that works with OpenAPI.

### Document in parts

The full document is large. If you need the methods of only one module, request the relevant part.

1. Retrieve the list of parts with the `rest.documentation.config` method.

    ```bash
    curl -X GET \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/rest.documentation.config
    ```

    The `urls` array lists ready-made addresses of the parts. The first element of the array points to `rest.documentation.index` without parameters, and the last one points to the full document `rest.documentation.openapi`. The `documentationModules` array lists the modules that have REST 3.0 methods.

    ```json
    {
        "urls": [
            {
                "url": "https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/rest.documentation.index",
                "name": "rest.documentation.index"
            },
            {
                "url": "https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/rest.documentation.index?section=booking",
                "name": "booking"
            },
            {
                "url": "https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/rest.documentation.index?section=booking.booking",
                "name": "booking.booking"
            },
            {
                "url": "https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/rest.documentation.openapi",
                "name": "rest.documentation.openapi"
            }
        ],
        "urls.primaryName": "rest.documentation.index",
        "documentationModules": [
            "booking",
            "crm",
            "tasks"
        ],
        "deepLinking": true,
        "validatorUrl": null
    }
    ```

    The response works as a configuration file for Swagger UI: Swagger uses it to show the list of parts you can switch between.

2. Request a part with the `rest.documentation.index` method at the address from the `url` field.

    ```bash
    curl -X GET \
    "https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/rest.documentation.index?section=booking"
    ```

    The method returns an OpenAPI document in the same format as `rest.documentation.openapi`, but the `paths` object contains only the methods of the section.

The `rest.documentation.index` parameters are passed in the query string, not in the request body. This is an exception to the general REST 3.0 rule: the method does not read parameters from the request body.

#|
|| **Parameter** | **Description** ||
|| **section**
[`string`](./data-types.md) | The documentation section: a module, for example, `booking`, or a group of module methods, for example, `booking.booking`. The methods of a group that has its own section are not included in the module section: the `booking.booking.*` methods are in the `booking.booking` part, but not in the `booking` part.

Without this parameter, the method returns an empty document: the `tags` and `paths` objects are empty, and `externalDocs.url` contains the address of `rest.documentation.config` ||
|| **page**
[`integer`](./data-types.md) | The page number of the section. The default is `1`.

A page includes no more than 50 methods. If a section has more methods, it is split into pages, and the part name in `rest.documentation.config` contains the page number and the total number of pages, for example, `crm [2/3]` ||
|#

If the section or page does not exist, the method returns the error `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION` with status 400. If `page` is not a positive integer, the `validation` array of the error contains the message `This request requires data type "int" in field "page".`

## Permissions and scopes {#permissions}

Permissions in REST 3.0 are checked the same way as in the previous version and depend on two conditions.

- The scope of the webhook or application. If the required scope is missing, the method returns the error `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION` with status 403. The scope is specified at the beginning of each method page, and the full list is in the article [Available Scopes in Bitrix24](./scopes/permissions.md).

- The permissions of the user on whose behalf the call is made. If the user has no access to the object, the method returns the error `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION` with status 403.

The `rest.scope.list` method returns the method-to-scope mapping for all modules. It exists only in REST 3.0 and helps to determine the scope when the method page does not specify it.

```bash
curl -X POST \
https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/rest.scope.list
```

## Repeated calls without duplicates {#idempotency}

If a request does not reach Bitrix24 or the response is lost, an integration usually repeats the call. A method that creates or modifies data runs a second time, and a duplicate appears in Bitrix24.

To prevent this, pass the `Idempotency-Key` header in the request — an arbitrary string that identifies a specific call. For example, a UUID.

```bash
curl -X POST \
-H "Content-Type: application/json" \
-H "Accept: application/json" \
-H "Idempotency-Key: 9f1c1a7e-5f1b-4a1e-9a2c-2f5f2b6c7d80" \
-d '{"fields":{"title":"Prepare a report","responsibleId":1,"creatorId":1}}' \
https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.add
```

The first call runs as usual, and its response is stored for 24 hours. When the call is repeated with the same key and the same request body, the method does not run: Bitrix24 returns the stored response and adds the `Idempotent-Replayed: true` header to it.

Bitrix24 returns the `Idempotency-Key` header with the value you passed in both cases, while `Idempotent-Replayed` is returned only on a repeated call. This is how an integration tells a repeat from the first call.

### What to consider

- The header works only in REST 3.0, that is, when calling the `/rest/api/` address. In the previous version of REST it is ignored.

- The header is taken into account in methods that create, modify, and delete data. In methods that retrieve data it is not needed: a repeated call does not change the state of Bitrix24.

- The key is unique within a single application or webhook, a single user, and a single method. The same key in two different methods means two independent calls.

- The response is stored only when the call succeeds. If the method returns an error, a repeated call with the same key runs the method again.

- The key value is 1 to 255 printable ASCII characters.

- Send a repeated call after you receive a response or the timeout expires. Two requests with the same key sent at the same time may both run.

### Errors

#|
|| **Code** | **HTTP status** | **Reason** | **What to do** ||
|| `BITRIX_REST_V3_EXCEPTION_IDEMPOTENCYKEYREUSEDEXCEPTION` | 422 | The key was already used with a different request body | Take a new key. Reuse the previous key only when you repeat the same call ||
|| `BITRIX_REST_V3_EXCEPTION_INVALIDIDEMPOTENCYKEYEXCEPTION` | 400 | The key value does not fit the length limit or contains invalid characters | Pass a string of 1 to 255 printable ASCII characters ||
|#

## Unified response format {#response}

In the previous version of REST, different modules returned results in various formats. For example, the identifier of a created item could be a nested object `"result": { "id": 1823 }` or returned directly in the result as `"result": 1823`. Different methods required writing custom logic for response handling.

The new version of REST returns responses in a unified format that applies to all methods, regardless of the module.

### Structure of a successful response

A successful response comes with status 200 and contains two top-level objects: `result` with the method data and [`time`](./data-types.md#time) with information about the request execution time.

If the method returns data, such as a list of found items or the identifier of a created item, they will be returned as a nested object within `result`.

```json
{
    "result": {
        "item": {
            "id": 42,
            "title": "Prepare report"
        }
    },
    "time": {
        "start": 1787219542,
        "finish": 1787219542.888997,
        "duration": 0.8889970779418945,
        "processing": 0,
        "date_start": "2026-08-20T11:52:22+02:00",
        "date_finish": "2026-08-20T11:52:22+02:00",
        "operating_reset_at": 1787220142,
        "operating": 0.1199338436126709
    }
}
```

If the method returns the result of an operation as true or false, for example, when deleting an item, it will return as a nested object within `result`.

```json
{
    "result": {
        "result": true
    }
}
```

Lists are returned as an array within the `items` key.

```json
{
    "result": {
        "items": [
            {
                "id": 42
            },
            {
                "id": 43
            }
        ]
    }
}
```

### List parameters {#list-params}

List methods, such as `tasks.task.list`, accept common parameters:

- `select` — an array of fields to return
- `filter` — an array of conditions; the syntax is described in the [Filtering](#filter) section
- `order` — sorting in the `{"field": "direction"}` format, where the direction is `asc` or `desc`
- `pagination` — pagination: `limit` is the number of records per page, `page` is the page number, `offset` is the offset from the beginning of the list. If `page` is passed, `offset` is ignored

Allowed values, default values, and sortable fields are listed on the page of each method, for example [tasks.task.list](./tasks/tasks-task-list-rest-v3.md).

```bash
curl -X POST \
-H "Content-Type: application/json" \
-H "Accept: application/json" \
-d '{"select":["id","title"],"order":{"id":"desc"},"pagination":{"limit":2,"page":1}}' \
https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.list
```

The response contains the two tasks with the largest identifiers:

```json
{
    "result": {
        "items": [
            {
                "id": 4757,
                "title": "Contact the client"
            },
            {
                "id": 4647,
                "title": "Prepare a commercial proposal"
            }
        ]
    }
}
```

### Structure of an unsuccessful response

Any method can return an error, for example, due to access denial or incorrect request parameters. An error response comes with a 4xx status and does not contain the `result` object. In the new format, the error contains:

- `code` — the error code, always returned

- `message` — the error message in the language of your Bitrix24, always returned

- `validation` — details about the error, returned if the error is related to request parameters

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating request object",
        "validation": [
            {
                "message": "Required field `id` is not specified",
                "field": "id"
            }
        ]
    }
}
```

### Typical errors {#errors}

Error codes start with the `BITRIX_REST_V3_EXCEPTION_` prefix. The table lists typical errors and statuses common to all methods. Errors of individual mechanisms are listed in their sections: [repeated calls without duplicates](#idempotency), [batch call](#batch).

#|
|| **Code** | **HTTP status** | **Reason** ||
|| `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION` | 400 | A required field is not filled in or the value does not fit the type. This also applies to values in `filter` conditions, for example, a string instead of a number ||
|| `BITRIX_REST_V3_EXCEPTION_INVALIDJSONEXCEPTION` | 400 | The request body is not valid JSON ||
|| `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION` | 400 | A field that the object does not have is specified in a `filter` condition or in a related object field in `select` ||
|| `BITRIX_REST_V3_EXCEPTION_UNKNOWNFILTEROPERATOREXCEPTION` | 400 | An operator that is not in the list of [supported operators](#operators) is specified in a `filter` condition ||
|| `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION` | 400 | An object with the passed identifier is not found ||
|| `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION` | 401 | The request failed authorization: the application token has expired or is invalid, or the webhook data is invalid. In the on-premise version, the cause can be an `Authorization` header that the web server did not pass to PHP. For details, see [Error 401 with the token in the header](#bearer-401) ||
|| `BITRIX_REST_V3_EXCEPTION_ACCESSDENIEDEXCEPTION` | 403 | The user has no permissions for the object ||
|| `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION` | 403 | The webhook or application does not have the required scope ||
|#

## Connections between objects {#connection}

REST 3.0 allows retrieving data from related objects in a single response. For example, a task has a `responsible` field — this field contains the identifier of another object, a user. In the old version of REST, you first had to get the identifier from the `responsible` field using the old method [tasks.task.get](./tasks/tasks-task-get.md), and then separately call the method [user.get](./user/user-get.md) to get data by the user identifier.

In the new version of REST, you can specify the fields of related objects directly in the request [tasks.task.get](./tasks/tasks-task-get-rest-v3.md) using `select`: `"select": ["responsible.name", "responsible.email"]`.

```bash
curl -X POST \
-H "Content-Type: application/json" \
-H "Accept: application/json" \
-d '{"id":3835,"select":["responsible.name","responsible.email"]}' \
https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.get
```

Related fields are specified in the request using a dot: `responsible.name`, `group.title`, `company.phone`. In the response, related fields are transformed into an object with a structure corresponding to the selected fields.

```json
{
    "result": {
        "item": {
            "id": 3835,
            "title": "task",
            "responsible": {
                "name": "Name",
                "email": "mail@bitrix.com"
            }
        }
    }
}
```

If an unknown field of a related object is specified in `select`, the request returns the error `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION` with status 400. The error message states which field is missing and which object it is missing from.

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION",
        "message": "Unknown field `stageId` for entity `UserDto`"
    }
}
```

{% note warning "" %}

An unknown field of the object itself, as opposed to a related object, is not treated as an error: the request succeeds with status 200, and the field is omitted from the response. For example, `"select": ["id", "stageId"]` for the `tasks.task.get` method returns only `id`. Check the contents of the response if an expected field is missing from it.

{% endnote %}

To find out which connections and fields are supported, use the [OpenAPI documentation](#openapi), the `*.field.list` and `*.field.get` group of methods of the corresponding section, or the article [Task Fields in REST 3.0](./tasks/fields-rest-v3.md).

## Filtering {#filter}

In REST 3.0, data filtering is based on logical expressions that can be combined. This scheme works in all methods that support the `filter` parameter.

### Filtering principles

- Conditions within a single level are combined using the logic of **AND** — all must be satisfied simultaneously.

- Groups of conditions can be combined using the logic of **OR** with a special object with the key `"logic": "or"`.

**Example of a simple filter.** Find all records that satisfy two conditions simultaneously:

1. The `status` field equals `NEW`
2. The `id` field equals 3, 4, or 5

```json
{
    "filter": [
        ["status", "=", "NEW"],
        ["id", "in", [3,4,5]]
    ]
}
```

All elements in the `filter` array are combined using AND logic: `status` equals `NEW` **AND** `id` equals 3, 4, or 5.

**Example of a complex filter with logic.** Find all records that satisfy two conditions simultaneously:

1. The `status` field equals `NEW`
2. The `id` field equals 1 or 2, **OR** the `id` field equals 3, 4, or 5

```json
{
    "filter": [
        ["status", "=", "NEW"],
        {
            "logic": "or",
            "conditions": [
                ["id", [1,2]],
                ["id", "in", [3,4,5]]
            ]
        }
    ]
}
```

How to read this filter:

1. `["status", "=", "NEW"]` — a simple condition: the `status` field **equals** the value `NEW`
2. `{"logic": "or", "conditions": [...]}` — a group of two conditions combined using OR logic. An element matches if at least one of them is satisfied
3. `["id", [1,2]]` inside the group — a shorthand for `["id", "in", [1,2]]`: the `id` field equals 1 or 2
4. `["id", "in", [3,4,5]]` inside the group — the `id` field equals 3, 4, or 5
5. The elements of the `filter` array are combined using AND logic: `status` equals `NEW` **AND** `id` equals 1, 2, 3, 4, or 5

### Supported operators {#operators}

#|
|| **Operator** | **Value** | **Example** ||
|| `=` | equals | `["status", "=", "NEW"]` → status exactly NEW ||
|| `!=` | not equals | `["status", "!=", "CLOSED"]` → not closed ||
|| `>` | greater than | `["date", ">", "2025-01-01"]` → after January 1, 2025 ||
|| `>=` | greater than or equal to | `["price", ">=", 1000]` → price from 1000 and above ||
|| `<` | less than | `["date", "<", "2025-01-01"]` → before January 1, 2025 ||
|| `<=` | less than or equal to | `["price", "<=", 1000]` → price up to 1000 inclusive ||
|| `in` | one of the values in the list | `["id", "in", [1,2,3]]` → id = 1 or 2 or 3 ||
|| `between` | in the range | `["date", "between", ["2025-01-01", "2025-12-31"]]` → in 2025 ||
|#

### Which fields are available in the filter {#filterable}

Filtering is not available for every field of an object. The list of fields is returned by the `*.field.list` method of the corresponding section: a field available in the filter has the `filterable` attribute set to `true`. The `sortable` attribute shows the same for sorting.

```bash
curl -X POST \
-H "Content-Type: application/json" \
-H "Accept: application/json" \
-d '{"select":["name","type","filterable","sortable"]}' \
https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/tasks.task.field.list
```

### Filter errors {#filter-errors}

An error in a filter condition returns one of three codes with status 400. The reasons are described in the [typical errors](#errors) table:

- `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION` — the object does not have the field
- `BITRIX_REST_V3_EXCEPTION_UNKNOWNFILTEROPERATOREXCEPTION` — the operator is not in the list
- `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION` — the value does not fit the type

## Batch call {#batch}

The `batch` method combines several calls into a single request. In REST 3.0, its format is different: the request body is a JSON array at the root, without the `cmd` wrapper. Each element of the array describes one call and contains two fields:

- `method` — the method name
- `query` — an object with the method parameters in the same form in which they are passed in a regular call

```bash
curl -X POST \
-H "Content-Type: application/json" \
-H "Accept: application/json" \
-d '[{"method":"tasks.task.get","query":{"id":289,"select":["id","title"]}},{"method":"tasks.task.get","query":{"id":429,"select":["id","title"]}}]' \
https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/batch
```

An application passes the token in the `Authorization` header or in the `auth` query string parameter: the `auth` field cannot be added to a JSON array.

```bash
curl -X POST \
-H "Content-Type: application/json" \
-H "Accept: application/json" \
-H "Authorization: Bearer **put_access_token_here**" \
-d '[{"method":"tasks.task.get","query":{"id":289,"select":["id","title"]}},{"method":"tasks.task.get","query":{"id":429,"select":["id","title"]}}]' \
https://**put_your_bitrix24_address**/rest/api/batch
```

In the response, `result` is an array of results in the same order in which the calls were passed.

```json
{
    "result": [
        {
            "item": {
                "id": 289,
                "title": "Test time 1"
            }
        },
        {
            "item": {
                "id": 429,
                "title": "Deadline automation"
            }
        }
    ]
}
```

{% note warning "" %}

The format of the previous version with the `cmd` object and strings like `"method?param=value"` does not work in REST 3.0: the request returns the error `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`.

{% endnote %}

## Comparison of REST 3.0 with the old version of the API {#table}

#|
|| **What changes** | **Old version of REST** | **REST 3.0** ||
|| Call path | `/rest/{id}/{webhook}/{method}` | `/rest/api/{id}/{webhook}/{method}` ||
|| Body format | JSON or form-data | Only JSON ||
|| Response structure | Different response formats in modules | Unified format for all methods ||
|| Fields and connections | Only fields of the current object of the call are available | Fields of related objects are available, they are specified in `select` with a dot ||
|| Documentation | Method pages in the REST documentation | Method pages and the [OpenAPI description](#openapi) provided by Bitrix24 itself ||
|| Number of requests | More, all related objects are separate calls | Fewer, nested selections reduce the number of separate requests and lower overall server load ||
|| batch | URL-encoding of nested requests, limited ability to pass data to subsequent steps | JSON array of objects with the `method` and `query` fields; parameters are passed without URL encoding. See the [Batch call](#batch) section for details ||
|| Filter | Different capabilities for methods, most do not support complex logic | A common filter scheme in all methods that support the `filter` parameter ||
|| Errors | Format depends on the method | Unified code, description, and HTTP status ||
|| Repeated call | No protection against duplicates | The `Idempotency-Key` header returns the stored response instead of running the method again ||
|| Scopes | A flat list of modules, the `scope` method | Method-to-scope mapping, the `rest.scope.list` method ||
|#

## Continue Learning

- [{#T}](./scopes/permissions.md)
- [{#T}](./data-types.md)
- [{#T}](./tasks/fields-rest-v3.md)
- [{#T}](./tasks/index.md)
- [{#T}](./note/index.md)
- [{#T}](./crm/index.md)
- [{#T}](./catalog/index.md)
- [{#T}](../sdk/index.md)
