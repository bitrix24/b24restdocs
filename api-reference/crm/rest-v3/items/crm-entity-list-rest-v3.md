# Get a List of CRM Items v 3.0 crm.[type].list

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to view items of this CRM object type. For my company, a CRM administrator

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.<type>.list` method returns a list of CRM items with filtering, sorting, and pagination. The object type is set by the `<type>` segment of the method name.

The list includes only the items the user can view. The method skips items the user has no access to without returning an error.

## Method Name for the Object Type

#|
|| **Object type** | **Method** | **Fields** ||
|| Deal | `crm.deal.list` | [Deal fields](./fields-deal.md) ||
|| Lead | `crm.lead.list` | [Lead fields](./fields-lead.md) ||
|| Contact | `crm.contact.list` | [Contact fields](./fields-contact.md) ||
|| Company | `crm.company.list` | [Company fields](./fields-company.md) ||
|| Vendor contact | `crm.contractorcontact.list` | [Contact fields](./fields-contact.md) ||
|| Signing contact | `crm.documentcontact.list` | [Contact fields](./fields-contact.md) ||
|| Vendor | `crm.contractorcompany.list` | [Company fields](./fields-company.md) ||
|| Estimate | `crm.quote.list` | [Estimate fields](./fields-quote.md) ||
|| Invoice | `crm.smartinvoice.list` | [Invoice fields](./fields-smart-invoice.md) ||
|| My company | `crm.mycompany.list` | [My company fields](./fields-my-company.md) ||
|| SPA | `crm.smartprocess<entityTypeId>.list`, for example, `crm.smartprocess1038.list` | [SPA fields](./fields-smart-process.md) ||
|#

For an SPA, the method name includes the type ID `entityTypeId`. SPA type IDs `entityTypeId` are returned by the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method.

The method name is written in lowercase: `crm.smartinvoice.list`, not `crm.smartInvoice.list`. If the name is written in a different case or contains a nonexistent `entityTypeId`, the method returns the ["Method Not Found"](#method-not-found) error.

The number of items matching the same filter, without retrieving the list, is returned by the [crm.&lt;type&gt;.aggregate](./crm-entity-aggregate-rest-v3.md) method.

## Method Parameters

{% include [Note on required parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **select**
[`array`](../../../data-types.md) | List of fields to return for each item. [Parameter description](#select)

If the parameter is not passed, each item in the list contains only `id` ||
|| **filter**
[`array`](../../../data-types.md) | Item selection conditions in the REST 3.0 format. [Parameter description](#filter)

If the parameter is not passed, the method returns all available items ||
|| **order**
[`object`](../../../data-types.md) | Sorting in the format `{"field": "direction"}`. [Parameter description](#order)

Default: `{"id": "ASC"}` ||
|| **pagination**
[`object`](../../../data-types.md) | Pagination parameters. [Parameter description](#pagination)

By default, the method returns the first 50 items ||
|#

### The select Parameter {#select}

Field names are written in camelCase: `title`, `stageId`, `assignedById`. Each object type has its own set of fields, which are described on these pages:

- [deal fields](./fields-deal.md)
- [lead fields](./fields-lead.md)
- [contact fields](./fields-contact.md)
- [company fields](./fields-company.md)
- [estimate fields](./fields-quote.md)
- [invoice fields](./fields-smart-invoice.md)
- [my company fields](./fields-my-company.md)
- [SPA fields](./fields-smart-process.md)

The list of fields is returned by the [crm.&lt;type&gt;.field.list](../fields/crm-entity-field-list-rest-v3.md) method.

Items in the response contain only the fields from `select`. The `id` field is not added automatically: include it in the list if you need it in the response. An empty array `[]` returns items as empty arrays. The asterisk `*` is not supported.

Related objects are requested by the field name without the `Id` suffix: `assignedBy`, `stage`, `category`, `company`. There are two ways:

- the whole related object name, for example, `assignedBy`, returns all fields of the object
- a dot-notation path, for example, `assignedBy.firstName`, `stage.name`, or `company.title`, returns only the selected fields

A path can contain only one dot: `company.assignedBy.firstName` causes an unknown field error. The exception is requisite addresses of contacts and companies, for example, `requisite.addresses.city`. For employees — `assignedBy`, `createdBy`, and others — the name is stored in the `firstName` and `lastName` fields; there is no `name` field. For more information about related fields, see the [REST 3.0 overview](../../../rest-v3.md#connection).

Custom fields are passed by name, for example, `UF_CRM_1687529546`. Their list is returned by the [crm.&lt;type&gt;.field.custom.list](../fields/crm-entity-field-custom-list-rest-v3.md) method.

An unknown field in `select` — of the item itself or of a related object — causes the `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION` error. The method does not silently skip such a field.

### The filter Parameter {#filter}

A filter is an array of conditions. The conditions in the array are combined with AND logic. A condition is written in one of these ways:

- `["field", "operator", value]` — for example, `["opportunity", ">=", 10000]`
- `["field", value]` — the `=` operator, or `in` for an array value: `["id", [17, 19]]`

Operators: `=`, `!=`, `>`, `>=`, `<`, `<=`, `in`, `between`. They are described in the [REST 3.0 overview](../../../rest-v3.md#operators). The `comments` field also supports the `search` operator for [comment text search](#comments-search). The `like` operator is available only for the lead address fields `address.*` and the requisite fields `requisite.*` of contacts and companies. There are no other operators: `like` and partial string search are not supported for other fields, and `["title", "=", "Supply"]` finds only items with exactly this title.

You can filter by fields whose `filterable` attribute is `true` in the [crm.&lt;type&gt;.field.list](../fields/crm-entity-field-list-rest-v3.md) response. The value must match the field type:

#|
|| **Field type** | **Value format** ||
|| `int`, `float` | Number: `69`, `10000` ||
|| `bool` | `true` or `false`. The strings `Y` and `N` cause a validation error ||
|| `date-time` | Date and time with a time zone: `2026-11-03T12:41:00+01:00`. A value without a time zone or a date only causes a validation error ||
|| `date` | Date: `2026-11-01` ||
|| `string` | String, compared for an exact match ||
|#

#### Condition Groups

To combine conditions with OR logic, pass a group — an object with these keys:

- `type` — the value `filter`. Inside the `filter` array, the key is required: a group without it causes the `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION` error
- `logic` — `and` or `or`, `and` by default
- `negative` — `true` inverts the group: items that do not meet the group condition match
- `conditions` — an array of conditions and nested groups

Example: items of pipeline `69` with an amount of 10,000 or more whose stage is `DT1038_69:CLIENT` or whose responsible person is user `1`.

```json
{
    "filter": [
        ["categoryId", "=", 69],
        ["opportunity", ">=", 10000],
        {
            "type": "filter",
            "logic": "or",
            "conditions": [
                ["stageId", "=", "DT1038_69:CLIENT"],
                ["assignedById", "=", 1]
            ]
        }
    ]
}
```

If the whole filter is a single group, you can pass it as an object instead of an array: `"filter": {"logic": "or", "conditions": [...]}`. In this case, `type` can be omitted.

Filter limits:

- group nesting — up to 8 levels
- conditions and groups in a filter — up to 100
- values in all `in` lists of a filter — up to 1000

#### Related Fields in the Filter

A condition can be set on a field of a related object using dot notation:

- a field of a linked CRM item — `["company.title", "=", "Müller GmbH"]`, `["myCompany.title", "=", "My company"]`, `["contact.name", "=", "Klaus"]`
- a phone, email, website, or messenger value — `["phone.value", "=", "+49300000000"]`, for a deal — `["contact.phone.value", "=", "+49300000000"]`. Only the `=` and `in` operators are available for these fields
- a UTM tag — `["utm.source", "=", "google"]`, the fields `source`, `medium`, `campaign`, `content`, `term`
- the time of the last communication — `["lastCommunication.callTime", ">", "2026-11-01T00:00:00+01:00"]`
- the text of the primary client for deals, invoices, and SPAs — `["contact.fullName", "=", "klaus"]`, `["contact.comments", "=", "delivery"]`, `["company.comments", "=", "wholesale"]`. The `=` operator searches by part of the text, case-insensitive. For estimates, only `contact.fullName` works. For more information, see the [deal fields](./fields-deal.md#client-fields) page
- the lead address — `["address.city", "=", "Munich"]`. The address fields also support the `like` operator. For more information, see the [lead fields](./fields-lead.md#address) page. See also the [B24PhpSDK example of a city search](../../../../sdk/b24phpsdk/index.md#lead-like)
- contact and company requisites — `["requisite.inn", "=", "21/815/08150"]`, `["requisite.addresses.city", "like", "%Munic%"]`. For more information, see the [company fields](./fields-company.md#requisite) page

Fields of employees, stages, pipelines, and other reference lists cannot be filtered using dot notation: `["assignedBy.lastName", "=", "Schmidt"]` causes the `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION` error. Filter by ID instead: `assignedById`, `stageId`, `categoryId`.

#### Filtering by Activities, Stage History, Source, and Products {#extra-filters}

You can select items not only by their own fields but also by related data: activities, stage history, the end-to-end analytics source, and products.

These conditions exist only in the filter: you cannot pass them in `select` and `order`. The `activity.*`, `stageHistory.*`, `trackingTrace.sourceId`, and `trackingTrace.channelCode` conditions and the [Activities view](#activity-view) conditions are combined with other conditions only with AND logic: in a group with `"logic": "or"` or `"negative": true`, the method returns the `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION` error.

The `stageHistory.*` conditions and the Activities view conditions work only if the webhook or app has the entire `crm` scope. If access is granted only to individual methods or to some of the fields, the method returns an [access error](#insufficient-scope).

The `activity.*` conditions select items by related activities. They are available for leads, deals, contacts, companies, estimates, invoices, and SPAs. For my companies, this filter causes an error.

#|
|| **Condition** | **Operators** | **Value** ||
|| `activity.createdTime` — activity creation date
`activity.deadlineTime` — activity deadline | `>`, `>=`, `<`, `<=`, `between` | Date and time with a time zone: `2026-12-01T00:00:00+03:00` ||
|| `activity.assignedById` — person responsible for the activity
`activity.authorId` — activity author | `=`, `in` | User ID ||
|| `activity.kind` — activity kind | `=`, `in` | `planned` — scheduled activity, `incoming` — incoming activity ||
|| `activity.typeCode` — activity type | `=`, `in` | Activity type code, for example, `CRM_TODO.*.*` — universal activity, `2.1` — incoming call. The codes are returned by the [crm.dictionary.activitytypecode.list](../dictionaries/crm-dictionary-list-rest-v3.md#activity-type-codes) method; the code is case-sensitive ||
|| `activity.isCompleted` — activity status | `=` | `true` — the activity is completed, `false` — not completed ||
|#

All `activity.*` conditions are checked against the same activity of the item. The method searches only among activities created in the last 365 days.

Example: deals with an incomplete activity assigned to user `1` with a deadline in December 2026.

```json
{
    "filter": [
        ["activity.assignedById", "=", 1],
        ["activity.isCompleted", "=", false],
        ["activity.deadlineTime", "between", ["2026-12-01T00:00:00+03:00", "2026-12-31T23:59:59+03:00"]]
    ]
}
```

The `stageHistory.*` conditions select items by stage history. They are available only for leads and deals. Each condition can be passed once. All conditions are checked against the same stage history record.

#|
|| **Condition** | **Operators** | **Value** ||
|| `stageHistory.stageId` — stage the item was at | `=`, `in` | Stage ID, for example, `NEW`. For a deal outside the default pipeline — `C<pipeline ID>:<stage>`, for example, `C9:NEW` ||
|| `stageHistory.supposedStageId` — stage including skipped ones | `=`, `in` | Stage ID. If the item moved across several stages at once, the skipped stages are considered passed ||
|| `stageHistory.stageSemanticId` — group of this stage | `=`, `in` | Group of the stage the item was at: `P` — in progress, `S` — successful, `F` — failed ||
|| `stageHistory.activeDate` — active period | `between` | Period in the `["2026-12-01", "2026-12-31"]` format, both dates inclusive. Matching items are those that reached the stage no later than the end of the period and were not closed before its start — as in the "Active period" field of the list filter ||
|#

The `trackingTrace.sourceId` condition selects items by the end-to-end analytics source. Operators — `=` and `in`. The value is a source ID, including an archived one, as in the `trackingSourceId` field, or the `organic` string for items without a source. The condition checks the entire history of the item, not just the current source.

The `trackingTrace.channelCode` condition selects items by the customer journey channel in end-to-end analytics, for example, `call` — a call, `form` — a CRM form. Operators — `=` and `in`. Lowercase channel codes are returned by the [crm.dictionary.trackingpathchannel.list](../dictionaries/crm-dictionary-list-rest-v3.md#tracking-path-channels) method.

The `productsId` condition selects items by products. It is available for leads, deals, estimates, invoices, and SPAs. Matching items are those that have a product row with one of the passed products. Operators: `=` for a single product ID and `in` for a list. An empty list `[]` finds no items. In a group with `"negative": true`, the condition causes an error.

#### Activities View {#activity-view}

In Bitrix24, the list of leads, deals, and SPA items can be opened in the "Activities" view — a Kanban board where items are arranged by activity due dates. The filter can select items of one of its columns. For an SPA, counters must be enabled for this. The column is set by the required `activityViewStage` condition with the `=` operator:

- `OVERDUE` — overdue
- `PENDING` — due today
- `THIS_WEEK` — due this week
- `NEXT_WEEK` — due next week
- `IDLE` — idle
- `LATER` — due later

Additional conditions:

- `activityCounterType` with the `=` and `in` operators — counter type, as in the list filter:
  - `INCOMING_CHANNEL` — inbound
  - `READY_TODO` — pressing
  - `PENDING` — for today
  - `OVERDUE` — overdue
  - `IDLE` — no activities
- `activityViewUserScope` with the `=` operator — whose activities to take into account: `all` — all employees, `others` — other employees. Without this condition, the column is built from the current user's activities
- `activityResponsibleId` with the `=` and `in` operators — IDs of the persons responsible for activities

How to select employees depends on the activity counter mode. The mode is returned by the [crm.settings.get](../settings/crm-settings-get-rest-v3.md) method for the `crm.counter.activity_responsible.used` setting:

- `true` — by the person responsible for the activity. Employees are set by `activityResponsibleId`
- `false` — by the person responsible for the item. Employees are set by the `assignedById` condition with the `=` or `in` operator, and `activityResponsibleId` causes an error

`activityViewUserScope` cannot be passed together with employee IDs.

The `categoryId` condition with the `=` operator sets the pipeline from which the column is built.

Example: items with overdue activities of all employees in the default pipeline.

```json
{
    "filter": [
        ["activityViewStage", "=", "OVERDUE"],
        ["activityViewUserScope", "=", "all"],
        ["categoryId", "=", 0]
    ]
}
```

If the object type has no Activities view or counters are disabled for the SPA, the method returns the `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION` error.

#### Comment Search {#comments-search}

For leads, deals, contacts, companies, and estimates, the `comments` field is filtered with the `search` operator, a case-insensitive search through the comment text. A word is matched as part of the text: the query `Bitrix` finds a comment containing the word `BitrixGPT`.

```json
{
    "filter": [
        ["comments", "search", "delivery | payment"]
    ]
}
```

Search string syntax:

- words separated by a space or `&` — the comment contains all the words
- words separated by `|` — the comment contains at least one of the words
- `~` before a word — the comment does not contain the word, for example, `delivery & ~payment`
- a phrase in double quotes is matched as a whole

Limitations:

- the search string must not be empty and must not exceed 2000 bytes
- each search word counts as a condition and is included in the limit of 100 filter conditions
- the `search` operator works only with the `comments` field and only in the `list` and [aggregate](./crm-entity-aggregate-rest-v3.md) methods
- for SPAs, invoices, and my companies, the `comments` field cannot be filtered: the method returns the "requires attribute `Filterable`" error

To find items with or without a comment, use `["comments", "!=", null]` and `["comments", "=", null]`. Other operators and values with the `comments` field cause the `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION` error.

#### Empty Values and Multiple Fields

The `["field", "=", null]` condition finds items where the field is empty, and `["field", "!=", null]` finds items where it is filled in. You can filter this way by:
- regular and custom fields. A string is considered empty if it is `null` or `""`, a number if it is `null` or `0`, and other types if they are `null`
- the `contactId`, `contactsId`, and `observersId` bindings — items without contacts or observers
- the `phone`, `email`, `web`, and `im` fields — items without a phone, email, website, or messenger
- the `trackingSourceId` field — items without an end-to-end analytics source

`null` can be passed only with the `=` and `!=` operators. For the `id` field and inside an array for the `in` operator, `null` causes the `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION` error.

An empty link to a CRM item is stored in different ways: in the response, `companyId` is `null`, but the database may contain `0`. To find all items without a company, check both values:

```json
{
    "filter": [
        {
            "type": "filter",
            "logic": "or",
            "conditions": [
                ["companyId", "=", 0],
                ["companyId", "=", null]
            ]
        }
    ]
}
```

For the multiple fields `contactsId` and `observersId`, only the `=`, `!=`, and `in` operators are available. The condition `["contactsId", "in", [5, 7]]` finds items linked to at least one of the contacts. For ID fields of linked items, for example, `contactId`, the `between` operator is not supported.

{% note warning "" %}

If `filter` is passed as neither an array nor an object, for example, as a string or a number, the method does not return an error: the condition is not applied, and the response contains all available items. An object with fields such as `{"id": 17}` causes the `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION` error.

{% endnote %}

### The order Parameter {#order}

An object where the key is a field name and the value is the sort direction. You can sort by fields whose `sortable` attribute is `true` in the [crm.&lt;type&gt;.field.list](../fields/crm-entity-field-list-rest-v3.md) response. Multiple fields, for example, `contactsId`, do not support sorting. Dot-notation fields of related objects cannot be sorted either, except in three cases:

- fields of the primary contact and company for deals, invoices, and SPAs, for example, `{"company.title": "ASC"}`. The list of fields is on the [deal fields](./fields-deal.md#client-fields) page
- lead address fields, for example, `{"address.city": "ASC"}`
- the nearest activity for leads, deals, contacts, companies, invoices, and SPAs — `{"nearestActivity": "ASC"}`

Possible direction values:

- `ASC` — ascending
- `DESC` — descending

The direction is case-insensitive: `asc` and `ASC` work the same way.

If several fields are passed, items are sorted by them in the listed order: `{"stageId": "ASC", "opportunity": "DESC"}`. If `id` is not in `order`, the method adds it as the last key with the `ASC` direction. As a result, the order of items with equal values does not change between pages.

String fields are sorted by value. For example, `stageId` is sorted by the stage code, not by the stage position in the pipeline.

Default: `{"id": "ASC"}`

### The pagination Parameter {#pagination}

#|
|| **Name**
`type` | **Description** ||
|| **limit**
[`integer`](../../../data-types.md) | Number of items per page. Values greater than `1000` are reduced to `1000`. Zero, negative, and non-numeric values cause an error.

Default: `50` ||
|| **page**
[`integer`](../../../data-types.md) | Page number, starting from `1`. The offset is calculated as `(page - 1) × limit`. Zero and negative values return the first page.

If `page` is passed, the `offset` parameter is ignored ||
|| **offset**
[`integer`](../../../data-types.md) | Number of items to skip from the beginning of the list. A negative value causes an error.

Default: `0` ||
|#

Other keys in `pagination` cause an error. The method ignores the `start` parameter from the previous REST version.

{% note info "" %}

The response does not contain the total number of items. If a page returns fewer items than specified in `limit`, it is the last page. The number of items matching a filter is returned by the [crm.&lt;type&gt;.aggregate](./crm-entity-aggregate-rest-v3.md) method.

{% endnote %}

## Differences Between Object Types

- `crm.company.list` does not return companies from the "My companies" list. Retrieve them with the `crm.mycompany.list` method
- `crm.deal.list` does not return recurring deal templates. The method also skips templates of recurring invoices and of SPAs with recurrence enabled
- for an SPA, the set of fields depends on the type settings: for example, without stages there is no `stageId`, and without client linking there are no `companyId` and `contactId`. For details, see the [SPA fields](./fields-smart-process.md) page

{% note warning "" %}

For SPAs, the `stageSemanticId` field and the `stageSemantic` object are present in the `crm.<type>.field.list` response, but in `select`, `filter`, and `order` they cause the error `Unknown field stageSemanticId`. Retrieve the stage group of an SPA from the `stage` object — the `semanticId` field. For deals, `stageSemanticId` works.

{% endnote %}

## Code Examples

{% include [Note on examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.smartprocess1038.list`

{% endnote %}

The examples retrieve SPA items with the type ID `1038` from pipeline `69` with an amount of 10,000 or more — the first page of two items, sorted by amount in descending order. For a different object type, replace the method name according to the table above.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","title","stageId","opportunity","assignedBy.firstName"],"filter":[["categoryId","=",69],["opportunity",">=",10000]],"order":{"opportunity":"DESC"},"pagination":{"limit":2,"page":1}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.smartprocess1038.list
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"select":["id","title","stageId","opportunity","assignedBy.firstName"],"filter":[["categoryId","=",69],["opportunity",">=",10000]],"order":{"opportunity":"DESC"},"pagination":{"limit":2,"page":1},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.smartprocess1038.list
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type ItemListResult = {
      items: {
        id: number
        title: string
        stageId: string
        opportunity: number
        assignedBy: {
          firstName: string
        }
      }[]
    }

    try {
      const response = await $b24.actions.v3.call.make<ItemListResult>({
        method: 'crm.smartprocess1038.list',
        params: {
          select: ['id', 'title', 'stageId', 'opportunity', 'assignedBy.firstName'],
          filter: [
            ['categoryId', '=', 69],
            ['opportunity', '>=', 10000],
          ],
          order: {
            opportunity: 'DESC',
          },
          pagination: {
            limit: 2,
            page: 1,
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Items:', result.items)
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
      async function listItems() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.smartprocess1038.list',
            params: {
              select: ['id', 'title', 'stageId', 'opportunity', 'assignedBy.firstName'],
              filter: [
                ['categoryId', '=', 69],
                ['opportunity', '>=', 10000],
              ],
              order: {
                opportunity: 'DESC',
              },
              pagination: {
                limit: 2,
                page: 1,
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Items:', result.items)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', listItems)
    </script>
    ```

- Python

    `b24pysdk` has no ready-made wrappers for CRM methods, and the SDK sends to REST 3.0 only the methods from the `Config().api_v3_methods` list. Add the method to this list and call it via `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.smartprocess1038.list"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "select": ["id", "title", "stageId", "opportunity", "assignedBy.firstName"],
                "filter": [
                    ["categoryId", "=", 69],
                    ["opportunity", ">=", 10000],
                ],
                "order": {"opportunity": "DESC"},
                "pagination": {"limit": 2, "page": 1},
            },
            prefer_version=3,
        )
        for item in response["result"]["items"]:
            print(item["id"], item["title"], item["opportunity"])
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
                'crm.smartprocess1038.list',
                [
                    'select' => ['id', 'title', 'stageId', 'opportunity', 'assignedBy.firstName'],
                    'filter' => [
                        ['categoryId', '=', 69],
                        ['opportunity', '>=', 10000],
                    ],
                    'order' => [
                        'opportunity' => 'DESC',
                    ],
                    'pagination' => [
                        'limit' => 2,
                        'page' => 1,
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```js
    BX24.callMethod(
        'crm.smartprocess1038.list',
        {
            select: ['id', 'title', 'stageId', 'opportunity', 'assignedBy.firstName'],
            filter: [
                ['categoryId', '=', 69],
                ['opportunity', '>=', 10000],
            ],
            order: {
                opportunity: 'DESC',
            },
            pagination: {
                limit: 2,
                page: 1,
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

    SDKs do not yet support the `/rest/api/` address in calls. Use direct HTTP requests, for example, via `curl` or `fetch`.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.smartprocess1038.list',
        [
            'select' => ['id', 'title', 'stageId', 'opportunity', 'assignedBy.firstName'],
            'filter' => [
                ['categoryId', '=', 69],
                ['opportunity', '>=', 10000],
            ],
            'order' => [
                'opportunity' => 'DESC',
            ],
            'pagination' => [
                'limit' => 2,
                'page' => 1,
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
    res, err := client.Core().Call(ctx, "crm.smartprocess1038.list", b24.Params{
    	"select": []string{"id", "title", "stageId", "opportunity", "assignedBy.firstName"},
    	"filter": []any{
    		[]any{"categoryId", "=", 69},
    		[]any{"opportunity", ">=", 10000},
    	},
    	"order": b24.Params{
    		"opportunity": "DESC",
    	},
    	"pagination": b24.Params{
    		"limit": 2,
    		"page":  1,
    	},
    }, b24.WithIdempotent())
    if err != nil {
    	return fmt.Errorf("crm.smartprocess1038.list: %w", err)
    }

    raw, ok := b24.Unwrap(res.Result, "items")
    if !ok {
    	return fmt.Errorf("response has no items key")
    }

    var items []struct {
    	ID          int     `json:"id"`
    	Title       string  `json:"title"`
    	StageID     string  `json:"stageId"`
    	Opportunity float64 `json:"opportunity"`
    	AssignedBy  struct {
    		FirstName string `json:"firstName"`
    	} `json:"assignedBy"`
    }
    if err := json.Unmarshal(raw, &items); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    for _, it := range items {
    	fmt.Println(it.ID, it.Title, it.Opportunity)
    }
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "select": [
            "id",
            "title",
            "stageId",
            "opportunity",
            "assignedBy.firstName"
        ],
        "filter": [["categoryId", "=", 69], ["opportunity", ">=", 10000]],
        "order": {"opportunity": "DESC"},
        "pagination": {"limit": 2, "page": 1}
    });
    let result: Value = client.call_json("crm.smartprocess1038.list", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "items": [
            {
                "id": 21,
                "title": "Office equipment repair",
                "stageId": "DT1038_69:CLIENT",
                "opportunity": 95000,
                "assignedBy": {
                    "firstName": "Anna"
                }
            },
            {
                "id": 19,
                "title": "Cartridge supply",
                "stageId": "DT1038_69:PREPARATION",
                "opportunity": 48000,
                "assignedBy": {
                    "firstName": "Anna"
                }
            }
        ]
    },
    "time": {
        "start": 1793706441,
        "finish": 1793706441.814752,
        "duration": 0.8147521018981934,
        "processing": 0,
        "date_start": "2026-11-03T12:47:21+01:00",
        "date_finish": "2026-11-03T12:47:21+01:00",
        "operating_reset_at": 1793706780,
        "operating": 0.14652299880981445
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Object with response data ||
|| **result.isTruncated**
[`boolean`](../../../data-types.md) | Present in the `crm.contact.list` and `crm.company.list` response only if requisites `requisite` are requested in `select`. `true` — more than 1000 requisites or addresses were selected and some of them were not returned, `false` — all of them were returned ||
|| **result.items**
[`array`](../../../data-types.md) | Array of items on the current page. If no items match the filter or the page is beyond the end of the list, the array is empty ||
|| **result.items[]**
[`object`](../../../data-types.md) | CRM item. The set of fields is defined by the `select` parameter; without it, the item contains only `id`. Related fields from `select` are returned as nested objects, for example, `"assignedBy": {"firstName": "Anna"}`. The fields are described on the fields page of the object type ||
|| **time**
[`time`](../../../data-types.md#time) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION",
        "message": "Invalid filter \"{\"logic\":\"or\",\"conditions\":[[\"id\",17],[\"id\",\"in\",[21,23]]]}\"."
    }
}
```

{% include notitle [Error handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `#FIELD#` | DTO `#DTO#` in field `#FIELD#` requires attribute `Filterable` to perform this request | The field cannot be used in a filter. Use fields whose `filterable` attribute is `true` in `crm.<type>.field.list` ||
|| `#FIELD#` | DTO `#DTO#` in field `#FIELD#` requires attribute `Sortable` to perform this request | The field cannot be used for sorting. Use fields whose `sortable` attribute is `true` in `crm.<type>.field.list` ||
|| `#FIELD#` | This request requires data type `#TYPE#` in field `#FIELD#` | Pass a value of the field type: a number, `true` or `false`, or a date and time with a time zone ||
|| `activity.typeCode` | Entity with ID `NOPE` was not found | Pass a code from the [crm.dictionary.activitytypecode.list](../dictionaries/crm-dictionary-list-rest-v3.md#activity-type-codes) method in the same case ||
|#

#### Filter Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDFILTEREXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Invalid filter `#FILTER#` | Check the condition from the error message. Common causes: a group inside an array without `"type": "filter"`, an invalid `logic` value, a condition that does not consist of two or three elements, an object such as `{"id": 17}` instead of an array of conditions, an operator not allowed for the field, `null` with an operator other than `=` and `!=` or for the `id` field, a dot-notation path to an employee or reference list field ||
|| `-` | Invalid filter `Filter node limit exceeded.` | Reduce the filter to 100 conditions and groups ||
|| `-` | Invalid filter `Filter depth limit exceeded.` | Reduce group nesting to 8 levels ||
|| `-` | Invalid filter `Filter collection operand limit exceeded.` | Pass no more than 1000 values in all `in` lists ||
|| `-` | Invalid filter `Comment search length limit exceeded.` | Shorten the `comments` search string to 2000 bytes ||
|| `-` | Invalid filter `Invalid comment search expression.` | Fix the `comments` search string: for example, close parentheses and quotation marks ||
|| `-` | Invalid filter `activity.*` | Remove the `activity.*` conditions from the filter: my companies have no activity filter ||
|| `-` | Invalid filter `[["trackingTrace.channelCode","=","nope"]]` | Pass a channel code from the [crm.dictionary.trackingpathchannel.list](../dictionaries/crm-dictionary-list-rest-v3.md#tracking-path-channels) method in lowercase ||
|| `-` | Invalid filter `stageHistory` | Remove the `stageHistory.*` conditions: they are available only for leads and deals ||
|| `-` | Invalid filter `activityViewStage` | Add `["activityViewStage", "=", "<column>"]` to the top level of the filter: without it and inside a group with `"logic": "or"`, the Activities view conditions do not work ||
|| `-` | Invalid filter `activityViewUserScope` | Keep one of the conditions: `activityViewUserScope` or employee IDs ||
|| `-` | Invalid filter `This entity type does not support the activity view.` | Remove the Activities view conditions: this view is available only for leads, deals, and SPAs ||
|| `-` | Invalid filter `This entity type does not support activity counters.` | Counters are disabled for the SPA. Enable them in the type settings ||
|| `-` | Invalid filter `The user role does not match the activity view mode.` | Set employees with the `assignedById` condition: in the mode by the person responsible for the item, `activityResponsibleId` does not work ||
|#

#### Unknown Filter Operator

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNFILTEROPERATOREXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown filter operator `#OPERATOR#` | Use the operators from the [REST 3.0 overview](../../../rest-v3.md#operators) ||
|#

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Unknown field `#FIELD#` found in entity `#DTO#` | Check the field name in `select`, `filter`, or `order` on the fields page of the object type. The error also occurs for a dot-notation path in `order` and a path with two dots in `select` ||
|#

#### Select Format Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDSELECTEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Invalid field in `select`: #SELECT# | Pass `select` as an array of strings, for example, `["id","title"]` ||
|#

#### Sort Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDORDEREXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Invalid sort order `#ORDER#` | Pass `order` as an object, for example, `{"opportunity":"DESC"}`, with the `ASC` or `DESC` direction ||
|#

#### Pagination Error

Error Code: `BITRIX_REST_V3_EXCEPTION_INVALIDPAGINATIONEXCEPTION`

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Incorrect `pagination` parameter value: #PAGINATION# | Pass `pagination` as an object with only the `limit`, `page`, and `offset` keys. Pass a positive number in `limit`, a non-negative number in `offset`, and a number in `page` ||
|#

#### Insufficient Access Permissions {#insufficient-scope}

Error Code: `BITRIX_REST_V3_EXCEPTION_INSUFFICIENTSCOPEEXCEPTION`, HTTP status: **403**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Insufficient access permissions: required scope is missing | The filter contains `stageHistory.*` conditions or Activities view conditions, and the webhook or app does not have the entire `crm` scope. Grant the entire `crm` scope or remove these conditions ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error description** | **How to Fix** ||
|| `-` | Method `#METHOD#` was not found | Check the method name: it is written in lowercase, for example, `crm.smartinvoice.list`. For an SPA, check `entityTypeId` with the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method ||
|#

{% include [System errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](../history/crm-entity-history-list-rest-v3.md)
- [{#T}](./index.md)
- [{#T}](./crm-entity-add-rest-v3.md)
- [{#T}](./crm-entity-update-rest-v3.md)
- [{#T}](./crm-entity-get-rest-v3.md)
- [{#T}](./crm-entity-delete-rest-v3.md)
- [{#T}](./crm-entity-aggregate-rest-v3.md)
- [{#T}](../fields/crm-entity-field-list-rest-v3.md)
