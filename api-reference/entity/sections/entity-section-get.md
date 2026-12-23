# Get a List of Storage Sections entity.section.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`entity`](../../scopes/permissions.md)
>
> Who can execute the method: a user with access permission level `R` (read) or higher on the data storage

The `entity.section.get` method returns a list of sections from the application's data storage.

{% note info "" %}

The method works only in the context of an [application](../../../settings/app-installation/index.md).

{% endnote %}

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#| 
|| **Name**
`type` | **Description** ||
|| **ENTITY**^*^
[`string`](../../data-types.md) | Identifier of the application's data storage.

You can obtain the identifier using the [entity.get](../entities/entity-get.md) method. ||
|| **SORT**
[`object`](../../data-types.md) | Object format:

```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n
}
```

where:
- `field_n` — sorting field
- `value_n` — sorting direction: `ASC` or `DESC`

Sorting fields: `ID`, `NAME`, `CODE`, `ACTIVE`, `SORT`, `SECTION` (parent section), `CREATED` (creation date), `CREATED_BY`, `MODIFIED_BY`, `DEPTH_LEVEL`, `LEFT_MARGIN`. With any other field, for example `DATE_CREATE`, the method sorts sections by the modification date `TIMESTAMP_X`.

Default: `{"ID":"ASC"}`.

Example: `{"NAME":"ASC","ID":"DESC"}` ||
|| **FILTER**
[`object`](../../data-types.md) | Object format:

```
{
    field_1: value_1,
    field_2: value_2,
    ...,
    field_n: value_n
}
```

where:
- `field_n` — filtering field
- `value_n` — filter value

Filtering fields: `ID`, `NAME`, `CODE`, `ACTIVE`, `TIMESTAMP_X`, `DATE_CREATE`, `CREATED_BY`, `MODIFIED_BY`, `DEPTH_LEVEL`.

To select the subsections of a section, pass its identifier in the `SECTION_ID` key, for example `{"SECTION_ID": 671}`.

You can add prefixes to the keys `field_n`:
- `>=` — greater than or equal to
- `>` — greater than
- `<=` — less than or equal to
- `<` — less than
- `=` — equal, exact match
- `!=` or `!` — not equal
- `><` — in range, the value is an array of two bounds, for example `{"><ID": [100, 200]}`
- `!><` — not in range
- `%` — contains a substring
- `!%` — does not contain a substring
- `?` — contains at least one of the substrings separated by a vertical bar

Without a prefix, a string value is compared as a pattern: the `%` character in the value matches any sequence of characters. For example, `{"NAME": "Alpha%"}` selects sections whose names start with "Alpha". For an exact match, pass the `=` prefix.

To select sections with an empty field, pass the value `false`: `{"CODE": false}`. For a non-empty field, use `{"!CODE": false}`.

The filter ignores the `SECTION`, `SORT`, `DESCRIPTION`, and `ENTITY` fields, unknown fields, and unknown prefixes. The method skips these conditions without returning an error and selects sections using the remaining conditions ||
|| **start**
[`integer`](../../data-types.md) | Pagination parameter.

The page size is fixed at `50` records.

The formula for obtaining the N-th page:
`start = (N - 1) * 50`

More details can be found in the article [Features of List Methods](../../../settings/how-to-call-rest-api/list-methods-pecularities.md) ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

Example of retrieving sections from the storage, where:
- `ENTITY` — storage identifier `dish`
- `SORT` — sorting by name
- `FILTER` — only active sections

{% list tabs %}

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"ENTITY":"dish","SORT":{"NAME":"ASC"},"FILTER":{"ACTIVE":"Y"},"start":0,"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/entity.section.get
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame, ISODate } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of each SectionItem returned in result[]
    type SectionItem = {
      ID: string
      CODE: string | null
      TIMESTAMP_X: ISODate
      DATE_CREATE: ISODate
      CREATED_BY: string
      MODIFIED_BY: string
      ACTIVE: 'Y' | 'N'
      SORT: string
      NAME: string
      PICTURE: string | null
      DETAIL_PICTURE: string | null
      DESCRIPTION: string | null
      LEFT_MARGIN: string
      RIGHT_MARGIN: string
      DEPTH_LEVEL: string
      ENTITY: string
      SECTION: string | null
    }

    try {
      // entity.section.get returns a single page (max 50 records). For the whole result set
      // use a list helper: $b24.actions.v2.callList.make() returns every record as one
      // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
      // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
      // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
      const response = await $b24.actions.v2.call.make<SectionItem[]>({
        method: 'entity.section.get',
        params: {
          ENTITY: 'dish',
          SORT: { NAME: 'ASC' },
          FILTER: { ACTIVE: 'Y' },
          start: 0,
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('sections:', result.length, result)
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
      async function fetchSections() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          // entity.section.get returns a single page (max 50 records). For the whole result set
          // use a list helper: $b24.actions.v2.callList.make() returns every record as one
          // array, $b24.actions.v2.fetchList.make() yields them in chunks (async generator).
          // NOTE: the list helpers do not accept `order` (it is excluded from their params, so
          // passing it is a TS error) — keep this call.make + `start` variant when sort matters.
          const response = await $b24.actions.v2.call.make({
            method: 'entity.section.get',
            params: {
              ENTITY: 'dish',
              SORT: { NAME: 'ASC' },
              FILTER: { ACTIVE: 'Y' },
              start: 0,
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          // The payload is available only on a successful response
          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('sections:', result.length, result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', fetchSections)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.entity.section.get(
            entity="dish",
            sort={
                "NAME": "ASC",
            },
            filter={
                "ACTIVE": "Y",
            },
            start=0,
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
                'entity.section.get',
                [
                    'ENTITY' => 'dish',
                    'SORT' => ['NAME' => 'ASC'],
                    'FILTER' => ['ACTIVE' => 'Y'],
                    'start' => 0,
                ]
            );

        $result = $response
            ->getResponseData()
            ->getResult();

        echo '<pre>';
        print_r($result);
        echo '</pre>';

    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error getting entity sections: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'entity.section.get',
        {
            ENTITY: 'dish',
            SORT: { NAME: 'ASC' },
            FILTER: { ACTIVE: 'Y' },
        },
        (result) => {
            if (result.error()) {
                console.error(result.error());
                return;
            }

            console.info(result.data());

            if (result.more()) {
                result.next();
            }
        },
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'entity.section.get',
        [
            'ENTITY' => 'dish',
            'SORT' => ['NAME' => 'ASC'],
            'FILTER' => ['ACTIVE' => 'Y'],
            'start' => 0,
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created — see the Go SDK section
    res, err := client.Core().Call(ctx, "entity.section.get", b24.Params{
    	"ENTITY": "dish",
    	"SORT": b24.Params{
    		"NAME": "ASC",
    	},
    	"FILTER": b24.Params{
    		"ACTIVE": "Y",
    	},
    	"start": 0,
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("entity.section.get: %w", err)
    }

    var items []struct {
    	ID         b24.ID `json:"ID"`
    	TimestampX string `json:"TIMESTAMP_X"`
    	DateCreate string `json:"DATE_CREATE"`
    	CreatedBy  string `json:"CREATED_BY"`
    	ModifiedBy string `json:"MODIFIED_BY"`
    	Active     string `json:"ACTIVE"`
    }
    if err := json.Unmarshal(res.Result, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.TimestampX)
    }
    ```

- Rust

    ```rust
    // REST v1 · OAuth
    let params = json!({
        "ENTITY": "dish",
        "SORT": {"NAME": "ASC"},
        "FILTER": {"ACTIVE": "Y"},
        "start": 0
    });
    let result: Value = client.call_json("entity.section.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP Status: **200**

```json
{
    "result": [
        {
            "ID": "671",
            "CODE": null,
            "TIMESTAMP_X": "2026-03-23T17:15:51+02:00",
            "DATE_CREATE": "2026-03-23T17:15:51+02:00",
            "CREATED_BY": "577",
            "MODIFIED_BY": "577",
            "ACTIVE": "Y",
            "SORT": "500",
            "NAME": "Parent Section",
            "PICTURE": null,
            "DETAIL_PICTURE": null,
            "DESCRIPTION": null,
            "LEFT_MARGIN": "1",
            "RIGHT_MARGIN": "6",
            "DEPTH_LEVEL": "1",
            "ENTITY": "dish",
            "SECTION": null
        },
        {
            "ID": "669",
            "CODE": null,
            "TIMESTAMP_X": "2026-03-23T17:14:22+02:00",
            "DATE_CREATE": "2026-03-23T17:14:22+02:00",
            "CREATED_BY": "577",
            "MODIFIED_BY": "577",
            "ACTIVE": "Y",
            "SORT": "500",
            "NAME": "Test Section",
            "PICTURE": null,
            "DETAIL_PICTURE": null,
            "DESCRIPTION": null,
            "LEFT_MARGIN": "7",
            "RIGHT_MARGIN": "8",
            "DEPTH_LEVEL": "1",
            "ENTITY": "dish",
            "SECTION": null
        },
        {
            "ID": "673",
            "CODE": null,
            "TIMESTAMP_X": "2026-03-23T17:16:37+02:00",
            "DATE_CREATE": "2026-03-23T17:16:37+02:00",
            "CREATED_BY": "577",
            "MODIFIED_BY": "577",
            "ACTIVE": "Y",
            "SORT": "500",
            "NAME": "Test Section",
            "PICTURE": null,
            "DETAIL_PICTURE": null,
            "DESCRIPTION": null,
            "LEFT_MARGIN": "4",
            "RIGHT_MARGIN": "5",
            "DEPTH_LEVEL": "2",
            "ENTITY": "dish",
            "SECTION": "671"
        },
        {
            "ID": "675",
            "CODE": "test-section",
            "TIMESTAMP_X": "2026-03-23T17:42:32+02:00",
            "DATE_CREATE": "2026-03-23T17:42:32+02:00",
            "CREATED_BY": "577",
            "MODIFIED_BY": "577",
            "ACTIVE": "Y",
            "SORT": "500",
            "NAME": "Test Section",
            "PICTURE": null,
            "DETAIL_PICTURE": null,
            "DESCRIPTION": "Description of the test section",
            "LEFT_MARGIN": "2",
            "RIGHT_MARGIN": "3",
            "DEPTH_LEVEL": "2",
            "ENTITY": "dish",
            "SECTION": "671"
        }
    ],
    "total": 4,
    "time": {
        "start": 1774338416,
        "finish": 1774338416.415466,
        "duration": 0.4154660701751709,
        "processing": 0,
        "date_start": "2026-03-24T10:46:56+02:00",
        "date_finish": "2026-03-24T10:46:56+02:00",
        "operating_reset_at": 1774339016,
        "operating": 0
    }
}
```

### Returned Data

#| 
|| **Name**
`type` | **Description** ||
|| **result**
[`section[]`](#section) | List of storage sections ||
|| **total**
[`integer`](../../data-types.md) | Total number of sections in the selection ||
|| **next**
[`integer`](../../data-types.md) | The `start` value for the next page. The field is absent on the last page ||
|| **time**
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

#### Section Type {#section}

The method returns numeric values as strings, for example `"ID": "671"`, and empty values as `null`. Custom fields `UF_*` are not included in the response.

#| 
|| **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../../data-types.md) | Identifier of the section ||
|| **CODE**
[`string`](../../data-types.md) | Symbolic code of the section or `null` ||
|| **TIMESTAMP_X**
[`datetime`](../../data-types.md) | Date and time of the last modification ||
|| **DATE_CREATE**
[`datetime`](../../data-types.md) | Date and time of creation ||
|| **CREATED_BY**
[`integer`](../../data-types.md) | Identifier of the user who created the section ||
|| **MODIFIED_BY**
[`integer`](../../data-types.md) | Identifier of the user who modified the section ||
|| **ACTIVE**
[`string`](../../data-types.md) | Active flag: `Y` or `N` ||
|| **SORT**
[`integer`](../../data-types.md) | Sorting index ||
|| **NAME**
[`string`](../../data-types.md) | Name of the section ||
|| **PICTURE**
[`string`](../../data-types.md) | URL of the section picture or `null` ||
|| **DETAIL_PICTURE**
[`string`](../../data-types.md) | URL of the detailed section picture or `null` ||
|| **DESCRIPTION**
[`string`](../../data-types.md) | Description of the section or `null` ||
|| **LEFT_MARGIN**
[`integer`](../../data-types.md) | Left boundary of the section in the tree ||
|| **RIGHT_MARGIN**
[`integer`](../../data-types.md) | Right boundary of the section in the tree ||
|| **DEPTH_LEVEL**
[`integer`](../../data-types.md) | Depth level of the section ||
|| **ENTITY**
[`string`](../../data-types.md) | Identifier of the storage ||
|| **SECTION**
[`integer`](../../data-types.md) | Identifier of the parent section. For a top-level section, `null` ||
|#

## Error Handling

HTTP Status: **400**, **403**

```json
{
    "error": "ERROR_ENTITY_NOT_FOUND",
    "error_description": "Entity not found"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#| 
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | `ERROR_ARGUMENT` | Argument 'ENTITY' is null or empty | The `ENTITY` parameter is not provided ||
|| `400` | `ERROR_ARGUMENT` | Entity code is too long. Max length is 16 characters. | The `ENTITY` value exceeds the allowed length ||
|| `400` | `ERROR_ENTITY_NOT_FOUND` | Entity not found | A storage with the specified `ENTITY` is not found or is not available to the user ||
|| `403` | `ACCESS_DENIED` | Access denied! Application context required | The method is called outside an application, for example via a webhook ||
|#

{% include [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./entity-section-add.md)
- [{#T}](./entity-section-update.md)
- [{#T}](./entity-section-delete.md)
- [{#T}](./index.md)