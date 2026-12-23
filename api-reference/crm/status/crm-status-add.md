# Create CRM Status Element crm.status.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../scopes/permissions.md)
>
> Who can execute the method: user with CRM administrator rights

{% note warning "DEPRECATED" %}

The development of this method has been halted. For directories, please use the REST 3.0 method [crm.dictionary.&lt;directory&gt;.add](../rest-v3/dictionaries/crm-dictionary-add-rest-v3.md), for stages of deals and SPAs, use [crm.&lt;type&gt;.category.stage.add](../rest-v3/categories/crm-entity-category-stage-add-rest-v3.md), and for estimate stages, use [crm.quote.stage.add](../rest-v3/categories/crm-quote-stage-add-rest-v3.md). REST 3.0 has no stages of leads and invoices and no call list status directory, so use this method for them.

{% endnote %}

The method `crm.status.add` creates a new element in the specified CRM directory: deal stage, source, company type, and others.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields*** 
[`object`](../../data-types.md) | Object with fields of the new directory element. The list of available fields is described [below](#fields).

The method silently discards the `ID`, `SYSTEM`, and `NAME_INIT` fields and any keys not listed in the table below ||
|#

### Parameter fields {#fields}

#|
|| **Name**
`type` | **Description** ||
|| **ENTITY_ID*** 
[`string`](../../data-types.md) | Type of directory, for example `DEAL_STAGE`, `SOURCE`. You can get the list of types using the method [crm.status.entity.types](./crm-status-entity-types.md). The value is case-sensitive: pass the code exactly as the method returned it ||
|| **STATUS_ID*** 
[`string`](../../data-types.md) | Status value code. The code must be unique within the directory. Length and character restrictions depend on the type of directory and are described [below](#status-id). The code cannot be changed after creation ||
|| **NAME*** 
[`string`](../../data-types.md) | Name. A string consisting only of spaces is treated as empty ||
|| **SORT** 
[`integer`](../../data-types.md) | Sorting. If the value is not passed, or if `0` or a negative number is passed, the method saves `10` ||
|| **COLOR** 
[`string`](../../data-types.md) | Hex color code, for example `#39A8EF`. If you pass a code without `#`, the method adds it. If the value is not passed, the color is empty. Use for status stages ||
|| **DESCRIPTION** 
[`string`](../../data-types.md) | Value description, up to 65,535 characters. Default is an empty string ||
|| **SEMANTICS** 
[`string`](../../data-types.md) | Group of stages:
- `"S"` — "Success", 
- `"F"` — "Failure", 
- `""` — "In Progress"

Use for status stages. By default, the method creates a stage in the "In Progress" group. A directory can have only one successful stage, and the group order is described [below](#sort) ||
|#

### Field Features

#### Restrictions for STATUS_ID {#status-id}

Follow the length and character restrictions for different types of directories:

- `STATUS` — lead stages. Maximum length is 21 characters; only Latin letters, numbers, hyphens, and underscores
- `QUOTE_STATUS` — estimate stages. Maximum length is 22 characters; only Latin letters, numbers, hyphens, and underscores
- `DEAL_STAGE` — stages of the main deal pipeline. Maximum length is 22 characters; only Latin letters, numbers, hyphens, and underscores
- `DEAL_STAGE_xx` — deal stages in other pipelines, where xx is the pipeline identifier. Maximum length is 22 characters minus the length of the pipeline prefix with the colon: for pipeline `9` with the prefix `C9:`, it is 19 characters. Only Latin letters, numbers, hyphens, and underscores
- other `ENTITY_ID` values — maximum length is 50 characters minus the length of the pipeline prefix with the colon, if there is one. Any characters are allowed

If a code is too long or contains invalid characters, the method does not save it and returns an `ERROR_CORE` error.

#### Pipeline Prefix in STATUS_ID {#prefix}

For deal stages in additional pipelines and for SPA, invoice, and document stages, the code starts with the pipeline prefix, for example `C1:` or `DT177_9:`. The system uses the prefix to determine the pipeline of the stage. The [crm.status.entity.types](./crm-status-entity-types.md) method returns the pipeline prefix in the `PREFIX` field.

The method adds the prefix automatically:

- the code `DECISION` for the `DEAL_STAGE_1` directory is saved as `C1:DECISION`
- the code `C1:DECISION` is saved unchanged
- a code with the prefix of another pipeline, for example `C5:DECISION`, is saved as `C1:DECISION`: the method discards everything before the colon and substitutes the prefix of the current pipeline

In directories without pipelines, such as `SOURCE`, the part of the code before the colon is also discarded: the code `X:PARTNER` is saved as `PARTNER`.

#### Stage Order and SORT {#sort}

In a stage directory, the `SORT` field defines the order of groups:

1. Stages of the "In Progress" group
2. Stage of the "Success" group
3. Stages of the "Failure" group

The method checks the order when a stage is created:

- an "In Progress" stage cannot be placed after the successful stage: its `SORT` must be less than that of the successful stage
- a failed stage `"F"` requires a `SORT` greater than that of the successful stage
- a second successful stage `"S"` cannot be created

For example, if the successful stage has `SORT` equal to `60`, create an intermediate stage with `SORT` less than `60` and a failed stage with `SORT` greater than `60`.

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
         -H "Content-Type: application/json" \
         -H "Accept: application/json" \
         -d '{"fields":{"ENTITY_ID":"DEAL_STAGE_1","STATUS_ID":"DECISION","NAME":"Decision making","SORT":45,"COLOR":"#FFA900"}}' \
         https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/crm.status.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"ENTITY_ID":"DEAL_STAGE_1","STATUS_ID":"DECISION","NAME":"Decision making","SORT":45,"COLOR":"#FFA900"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/crm.status.add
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
        method: 'crm.status.add',
        params: {
          fields: {
            ENTITY_ID: 'DEAL_STAGE_1',
            STATUS_ID: 'DECISION',
            NAME: 'Decision making',
            SORT: 45,
            COLOR: '#FFA900',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Created status id:', result)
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
      async function addStatus() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'crm.status.add',
            params: {
              fields: {
                ENTITY_ID: 'DEAL_STAGE_1',
                STATUS_ID: 'DECISION',
                NAME: 'Decision making',
                SORT: 45,
                COLOR: '#FFA900',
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
          console.info('Created status id:', result)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addStatus)
    </script>
    ```

- Python

    ```python

    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    try:
        bitrix_response = client.crm.status.add(
            fields={
                "ENTITY_ID": "DEAL_STAGE_1",
                "STATUS_ID": "DECISION",
                "NAME": "Decision making",
                "SORT": 45,
                "COLOR": "#FFA900",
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
                'crm.status.add',
                [
                    'fields' => [
                        'ENTITY_ID' => 'DEAL_STAGE_1',
                        'STATUS_ID' => 'DECISION',
                        'NAME'     => 'Decision making',
                        'SORT'     => 45,
                        'COLOR'    => '#FFA900',
                    ],
                ]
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

    ```js
    BX24.callMethod(
        "crm.status.add",
        {
            fields: {
                ENTITY_ID: "DEAL_STAGE_1",
                STATUS_ID: "DECISION",
                NAME: "Decision making",
                SORT: 45,
                COLOR: "#FFA900"
            }
        },
        function(result) {
            if(result.error())
                console.error(result.error());
            else
                console.dir(result.data());
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.status.add',
        [
            'fields' => [
                'ENTITY_ID' => 'DEAL_STAGE_1',
                'STATUS_ID' => 'DECISION',
                'NAME' => 'Decision making',
                'SORT' => 45,
                'COLOR' => '#FFA900'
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
    res, err := client.Core().Call(ctx, "crm.status.add", b24.Params{
    	"fields": b24.Params{
    		"ENTITY_ID": "DEAL_STAGE_1",
    		"STATUS_ID": "DECISION",
    		"NAME":      "Decision making",
    		"SORT":      45,
    		"COLOR":     "#FFA900",
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.status.add: %w", err)
    }

    var newID b24.ID
    if err := json.Unmarshal(res.Result, &newID); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println("id:", newID)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "fields": {
            "ENTITY_ID": "DEAL_STAGE_1",
            "STATUS_ID": "DECISION",
            "NAME": "Decision making",
            "SORT": 70,
            "COLOR": "#FFA900"
        }
    });
    let result: Value = client.call_json("crm.status.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": 773,
    "time": {
        "start": 1752215174.862923,
        "finish": 1752215174.916697,
        "duration": 0.053774118423461914,
        "processing": 0.014070987701416016,
        "date_start": "2025-07-11T07:26:14+01:00",
        "date_finish": "2025-07-11T07:26:14+01:00",
        "operating_reset_at": 1752215774,
        "operating": 0
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result** 
[`integer`](../../data-types.md) | Identifier of the created directory element ||
|| **time** 
[`time`](../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": "",
    "error_description": "The field STATUS_ID is required."
}
```

{% include notitle [Error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Status** | **Code** | **Description** | **Value** ||
|| `400` | Empty value | `The field ENTITY_ID is required., The field STATUS_ID is required.` | The required field `ENTITY_ID` or `STATUS_ID` was not passed. If both are missing, both messages arrive in the same response, separated by a line break ||
|| `400` | Empty value | `Parameter 'fields' must be array.` | The `fields` parameter received a value that is not an object ||
|| `400` | Empty value | `Specified entity type is not supported.` | The `ENTITY_ID` field received a directory that does not exist in CRM ||
|| `400` | Empty value | `The field Title is required.` | The element name `NAME` was not passed or is a string of spaces ||
|| `400` | Empty value | `The field DESCRIPTION must be a string.` | The `DESCRIPTION` field received a value that is not a string ||
|| `400` | `ERROR_CORE` | `Description must not exceed 65535 characters.<br>` | The `DESCRIPTION` field is longer than 65,535 characters ||
|| `400` | Empty value | `Cannot create more stages after the final stage because the final successful stage already exists. Try using sort order values less than that of the final stage.` | An "In Progress" stage has a `SORT` greater than or equal to the `SORT` of the successful stage ||
|| `400` | Empty value | `Cannot add semantics with the specified sort order.` | A failed stage has a `SORT` less than or equal to the `SORT` of the successful stage ||
|| `400` | Empty value | `Only one success status can exist for any one type` | The directory already has a successful stage, and `SEMANTICS` received `"S"` ||
|| `400` | Empty value | `This type of semantics is not supported.` | `SEMANTICS` received a value other than `"S"`, `"F"`, and `""` ||
|| `400` | Empty value | `Access denied.` | The user does not have the permission to modify CRM settings ||
|| `400` | `ERROR_CORE` | `The specified status ID already exists.<br>` | The `ENTITY_ID` directory already contains an element with this `STATUS_ID`. The text ends with the `<br>` tag ||
|| `400` | `ERROR_CORE` | `Exceeded maximum length of status ID: 19.<br>` | The `STATUS_ID` code is longer than allowed. The number in the text is the maximum length for the directory ||
|| `400` | `ERROR_CORE` | `Status ID may include Latin characters, numbers, minus and underscore characters only<br>` | The lead, deal, or estimate stage code contains invalid characters ||
|#

{% include [System errors](../../../_includes/system-errors.md) %}


## Continue Learning

- [{#T}](./crm-status-list.md)
- [{#T}](./crm-status-get.md)
- [{#T}](./crm-status-update.md)
- [{#T}](./crm-status-delete.md)
- [{#T}](./crm-status-fields.md)
- [{#T}](./crm-status-entity-types.md) 
- [{#T}](../../../tutorials/crm/how-to-add-crm-objects/how-to-add-category-to-spa.md)