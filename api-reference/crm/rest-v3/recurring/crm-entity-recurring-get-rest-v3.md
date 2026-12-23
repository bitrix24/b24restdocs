# Get a Recurring Item Template v 3.0 crm.[type].recurring.get

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to view items of this CRM object type

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.<type>.recurring.get` method returns a recurring item template by ID: the item fields, the schedule, the settings for new items, and the schedule status. The object type is set by the `<type>` segment of the method name.

## Method Name for the Object Type

#|
|| **Object Type** | **Method** ||
|| Deal | `crm.deal.recurring.get` ||
|| Invoice | `crm.smartinvoice.recurring.get` ||
|| SPA | `crm.smartprocess<entityTypeId>.recurring.get`, for example, `crm.smartprocess185.recurring.get` ||
|#

These methods are available only for SPAs with the `isRecurringEnabled: true` setting. For an SPA, the method name includes the type ID `entityTypeId`. SPA type IDs `entityTypeId` are returned by the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method.

The method name is written in lowercase: `crm.smartinvoice.recurring.get`, not `crm.smartInvoice.recurring.get`. If the name is written in a different case, the method returns the [Method Not Found](#method-not-found) error.

## Method Parameters

{% include [Note on Required Parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`integer`](../../../data-types.md) | Template ID.

Template IDs can be retrieved with the [crm.&lt;type&gt;.recurring.list](./crm-entity-recurring-list-rest-v3.md) method ||
|| **select**
[`array`](../../../data-types.md) | List of fields to return, for example, `["id","schedule","nextExecutionDate"]`. The item fields and the template fields from the [Template Fields](#template-fields) section are available.

If the parameter is not passed, the method returns all fields ||
|#

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.deal.recurring.get`

{% endnote %}

The examples retrieve the amount, schedule, and status of the recurring deal template `10235`. For another object type, replace the method name using the table above.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":10235,"select":["id","opportunity","currencyId","isActive","nextExecutionDate","createdCount","schedule","onCreate"]}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.recurring.get
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":10235,"select":["id","opportunity","currencyId","isActive","nextExecutionDate","createdCount","schedule","onCreate"],"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.recurring.get
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type RecurringGetResult = {
      item: {
        id: number
        opportunity: number
        currencyId: string
        isActive: boolean
        nextExecutionDate: string | null
        createdCount: number
        schedule: Record<string, unknown>
        onCreate: Record<string, unknown>
      }
    }

    try {
      const response = await $b24.actions.v3.call.make<RecurringGetResult>({
        method: 'crm.deal.recurring.get',
        params: {
          id: 10235,
          select: ['id', 'opportunity', 'currencyId', 'isActive', 'nextExecutionDate', 'createdCount', 'schedule', 'onCreate'],
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const item = response.getData()!.result.item
        console.info(item.isActive, item.nextExecutionDate, item.schedule)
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
      async function getRecurringTemplate() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.deal.recurring.get',
            params: {
              id: 10235,
              select: ['id', 'opportunity', 'currencyId', 'isActive', 'nextExecutionDate', 'createdCount', 'schedule', 'onCreate'],
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const item = response.getData().result.item
          console.info(item.isActive, item.nextExecutionDate, item.schedule)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', getRecurringTemplate)
    </script>
    ```

- Python

    CRM methods have no ready-made wrappers in `b24pysdk`, and the SDK sends only methods from the `Config().api_v3_methods` list to REST 3.0. Add the method to this list and call it through `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.recurring.get"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "id": 10235,
                "select": ["id", "opportunity", "currencyId", "isActive", "nextExecutionDate", "createdCount", "schedule", "onCreate"],
            },
            prefer_version=3,
        )
        item = response["result"]["item"]
        print(item["isActive"], item["nextExecutionDate"], item["schedule"])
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
                'crm.deal.recurring.get',
                [
                    'id' => 10235,
                    'select' => ['id', 'opportunity', 'currencyId', 'isActive', 'nextExecutionDate', 'createdCount', 'schedule', 'onCreate'],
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
        'crm.deal.recurring.get',
        {
            id: 10235,
            select: ['id', 'opportunity', 'currencyId', 'isActive', 'nextExecutionDate', 'createdCount', 'schedule', 'onCreate'],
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
        'crm.deal.recurring.get',
        [
            'id' => 10235,
            'select' => ['id', 'opportunity', 'currencyId', 'isActive', 'nextExecutionDate', 'createdCount', 'schedule', 'onCreate'],
        ]
    );

    echo '<PRE>';
    print_r($result);
    echo '</PRE>';
    ```

- Go

    ```go
    // client and ctx are already created; the client's base URL contains /rest/api/
    res, err := client.Core().Call(ctx, "crm.deal.recurring.get", b24.Params{
    	"id":     10235,
    	"select": []string{"id", "opportunity", "currencyId", "isActive", "nextExecutionDate", "createdCount", "schedule", "onCreate"},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.deal.recurring.get: %w", err)
    }

    var result struct {
    	Item struct {
    		ID                int             `json:"id"`
    		Opportunity       float64         `json:"opportunity"`
    		CurrencyID        string          `json:"currencyId"`
    		IsActive          bool            `json:"isActive"`
    		NextExecutionDate *string         `json:"nextExecutionDate"`
    		CreatedCount      int             `json:"createdCount"`
    		Schedule          json.RawMessage `json:"schedule"`
    		OnCreate          json.RawMessage `json:"onCreate"`
    	} `json:"item"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parsing the response: %w", err)
    }
    fmt.Println(result.Item.IsActive, string(result.Item.Schedule))
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "id": 10235,
        "select": [
            "id",
            "opportunity",
            "currencyId",
            "isActive",
            "nextExecutionDate",
            "createdCount",
            "schedule",
            "onCreate"
        ]
    });
    let result: Value = client.call_json("crm.deal.recurring.get", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "item": {
            "id": 10235,
            "opportunity": 5000,
            "currencyId": "EUR",
            "isActive": true,
            "nextExecutionDate": "2027-01-01",
            "createdCount": 0,
            "schedule": {
                "mode": "repeat",
                "startDate": "2027-01-01",
                "interval": {
                    "unit": "month",
                    "value": 1
                },
                "end": {
                    "mode": "never"
                }
            },
            "onCreate": {
                "categoryId": 0,
                "closeDate": {
                    "mode": "offset",
                    "unit": "day",
                    "value": 14
                }
            }
        }
    },
    "time": {
        "start": 1797332705.980506,
        "finish": 1797332706.130978,
        "duration": 0.15047216415405273,
        "processing": 0.06793594360351562,
        "date_start": "2026-12-15T14:05:05+03:00",
        "date_finish": "2026-12-15T14:05:06+03:00",
        "operating_reset_at": 1797333300,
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
[`object`](../../../data-types.md) | Template with the fields from `select`. [Field descriptions](#template-fields) ||
|| **time**
[`time`](../../../data-types.md#time) | Request execution time information ||
|#

#### Template Fields {#template-fields}

A template contains the item fields of its type: title, amount, client, custom fields, and others. They are described on the [Deal Fields](../items/fields-deal.md), [Invoice Fields](../items/fields-smart-invoice.md), and [SPA Fields](../items/fields-smart-process.md) pages. In addition, a template has the fields from the table.

#|
|| **Field**
`type` | **Description** | **Write** | **Filter and Sort** ||
|| **id**
[`integer`](../../../data-types.md) | Template ID | No | Yes ||
|| **schedule**
[`object`](../../../data-types.md) | Schedule. Required on creation. [Object description](#schedule) | Yes | No ||
|| **onCreate**
[`object`](../../../data-types.md) | Settings for new items. [Object description](#on-create) | Yes | No ||
|| **isActive**
[`boolean`](../../../data-types.md) | `true` — the schedule is running, `false` — the template is paused | Yes | Yes ||
|| **nextExecutionDate**
[`date`](../../../data-types.md) | Date when Bitrix24 creates the next item. `null` if the template is paused or the schedule has ended | No | Yes ||
|| **createdCount**
[`integer`](../../../data-types.md) | Number of items created from the template, including those created with the [crm.&lt;type&gt;.recurring.expose](./crm-entity-recurring-expose-rest-v3.md) method | No | Yes ||
|| **startDate**
[`date`](../../../data-types.md) | Start date of the recurrence or the reference date of a one-time creation | No | Yes ||
|| **limitDate**
[`date`](../../../data-types.md) | End date of the recurrence or the calculated date of a one-time creation. `null` if there is none | No | Yes ||
|| **repeatLimit**
[`integer`](../../../data-types.md) | Number of items to create if the schedule is limited by count. `null` if it is not | No | Yes ||
|#

#### Schedule Object {#schedule}

There are two kinds of schedule; the kind is set by the `mode` field.

**Repeat** — `"mode": "repeat"`:

#|
|| **Field**
`type` | **Description** ||
|| **mode**
[`string`](../../../data-types.md) | `repeat` ||
|| **startDate**
[`date`](../../../data-types.md) | Date of the first creation in the `YYYY-MM-DD` format ||
|| **interval**
[`object`](../../../data-types.md) | Recurrence interval: `unit` — the unit, `day`, `week`, `month`, or `year`, `value` — the number of units, an integer greater than zero. For example, `{"unit": "week", "value": 2}` means every two weeks ||
|| **end**
[`object`](../../../data-types.md) | When to stop:

- `{"mode": "never"}` — no end
- `{"mode": "date", "date": "YYYY-MM-DD"}` — until a date
- `{"mode": "count", "count": 6}` — after the specified number of items ||
|#

**Create once** — `"mode": "once"`:

#|
|| **Field**
`type` | **Description** ||
|| **mode**
[`string`](../../../data-types.md) | `once` ||
|| **referenceDate**
[`date`](../../../data-types.md) | Reference date in the `YYYY-MM-DD` format, for example, the payment date ||
|| **offsetBefore**
[`object`](../../../data-types.md) | How long before the reference date to create the item: `unit` — `day`, `week`, or `month`, `value` — the number. If not passed, the item is created on the reference date ||
|#

The schedule is replaced as a whole: when updating it, pass all fields of the required kind.

#### onCreate Object {#on-create}

#|
|| **Field**
`type` | **Description** ||
|| **categoryId**
[`integer`](../../../data-types.md) | Pipeline for new items. Pipeline IDs are returned by the [crm.&lt;type&gt;.category.list](../categories/crm-entity-category-list-rest-v3.md) method. If pipelines are disabled for the object type, pass the same pipeline as the template has ||
|| **beginDate**
[`object`](../../../data-types.md) | Start date of a new item: `{"mode": "creationDate"}` — the creation date, `{"mode": "offset", "unit": "day", "value": 3}` — the creation date plus the specified period. Units: `day`, `week`, `month`, `year` ||
|| **closeDate**
[`object`](../../../data-types.md) | End date of a new item in the same format as `beginDate` ||
|| **email**
[`object`](../../../data-types.md) | Sending an email with the new invoice to the client. Invoices only. [Object description](#email) ||
|#

When updating, each passed setting is replaced as a whole; the others are retained.

#### email Object {#email}

To turn sending off, pass `{"enabled": false}`. To turn it on, pass all fields:

#|
|| **Field**
`type` | **Description** ||
|| **enabled**
[`boolean`](../../../data-types.md) | `true` — send an email with each new invoice ||
|| **senderId**
[`integer`](../../../data-types.md) | Sender ID from the [mail.mailbox.senders](../../../mail/mailbox/mail-mailbox-senders.md) method, only for senders of the `sender` or `mailboxSender` type ||
|| **recipientEmailIds**
[`integer[]`](../../../data-types.md) | Up to 10 IDs of `email` field values of the invoice's contact or company. The values are returned by the [crm.contact.get](../items/crm-entity-get-rest-v3.md) and [crm.company.get](../items/crm-entity-get-rest-v3.md) methods ||
|| **emailTemplateId**
[`integer`](../../../data-types.md) | ID of an email template for invoices from the [crm.emailtemplate.list](../email-templates/crm-email-template-list-rest-v3.md) method ||
|| **documentTemplateId**
[`integer`](../../../data-types.md) | Document template ID from the [crm.documentgenerator.template.list](../../document-generator/templates/crm-document-generator-template-list.md) method ||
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

#### Template Not Found

Error Code: `BITRIX_REST_V3_EXCEPTION_ENTITYNOTFOUNDEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Entity with ID `99999999` was not found | Check `id`. The template does not exist, it is a regular item rather than a template, or you do not have permission to view it. Template IDs are returned by the [crm.&lt;type&gt;.recurring.list](./crm-entity-recurring-list-rest-v3.md) method ||
|#

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Unknown field `foo` found in entity `RecurringTemplateEntityTypeDealDto` | Check the field names in `select` with the `crm.<type>.recurring.field.list` method ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Method `crm.deal.recurring.Get` was not found | Write the method name in lowercase, for example, `crm.deal.recurring.get`. For an SPA, check the `isRecurringEnabled` setting with the [crm.smartprocess.get](../smart-process-types/crm-smart-process-get-rest-v3.md) method ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-entity-recurring-list-rest-v3.md)
- [{#T}](./crm-entity-recurring-update-rest-v3.md)
- [{#T}](./crm-entity-recurring-expose-rest-v3.md)
- [{#T}](../items/fields-deal.md)
