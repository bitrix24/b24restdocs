# Create a Recurring Item Template v 3.0 crm.[type].recurring.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the method: a user with permission to add items of this CRM object type

{% note info "" %}

This method belongs to REST 3.0. The call specifics and response format of the new API version are described in the [REST 3.0 overview](../../../rest-v3.md).

{% endnote %}

The `crm.<type>.recurring.add` method creates a recurring item template and returns its ID. Bitrix24 automatically creates deals, invoices, or SPA items on the template schedule. The object type is set by the `<type>` segment of the method name.

A template is created active: the schedule starts working immediately. To pause the template, call the [crm.&lt;type&gt;.recurring.update](./crm-entity-recurring-update-rest-v3.md) method with `isActive: false`.

## Method Name for the Object Type

#|
|| **Object Type** | **Method** ||
|| Deal | `crm.deal.recurring.add` ||
|| Invoice | `crm.smartinvoice.recurring.add` ||
|| SPA | `crm.smartprocess<entityTypeId>.recurring.add`, for example `crm.smartprocess185.recurring.add` ||
|#

The methods exist only for SPAs with the `isRecurringEnabled: true` setting. For an SPA, substitute its type ID `entityTypeId` in the method name. SPA type IDs `entityTypeId` are returned by the [crm.smartprocess.list](../smart-process-types/crm-smart-process-list-rest-v3.md) method.

The method name is written in lowercase: `crm.smartinvoice.recurring.add`, rather than `crm.smartInvoice.recurring.add`. A name with different capitalization returns the [Method Not Found](#method-not-found) error.

## Method Parameters

{% include [Note on Required Parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../../data-types.md) | Template fields. [Parameter Description](#fields) ||
|#

### Parameter fields {#fields}

{% include [Note on Required Parameters](../../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **schedule***
[`object`](../../../data-types.md) | Schedule: repeat at an interval or create an item once. [Object Description](./crm-entity-recurring-get-rest-v3.md#schedule) ||
|| **onCreate**
[`object`](../../../data-types.md) | Settings for new items: the pipeline, the start and close dates, and for an invoice, an email to the client. [Object Description](./crm-entity-recurring-get-rest-v3.md#on-create) ||
|| **isActive**
[`boolean`](../../../data-types.md) | Whether the schedule is active. On creation, only `true` is accepted: the value `false` causes a validation error ||
|| **title**, **opportunity**, **contactsId**, and others
[`mixed`](../../../data-types.md) | Item fields: title, amount, client, custom fields, and others. Each new item receives them. The list of fields is returned by the `crm.<type>.recurring.field.list` method, and the fields are described on the [Deal Fields](../items/fields-deal.md), [Invoice Fields](../items/fields-smart-invoice.md), and [SPA Fields](../items/fields-smart-process.md) pages ||
|#

Pass the required item fields, including required custom fields, when creating the template. Otherwise, the method returns a validation error with a list of the fields.

## Code Examples

{% include [Note on Examples](../../../../_includes/examples.md) %}

{% note info "" %}

The new API call differs by adding the `/api/` segment to the request URL:

`https://{installation_address}/rest/api/{user_id}/{webhook_token}/crm.deal.recurring.add`

{% endnote %}

The examples create a "Monthly service" deal template for 5,000 euros: a deal is created on the first day of every month starting January 1, 2027, and its close date is 14 days after creation. For another object type, replace the method name using the table above.

{% list tabs %}

- cURL (Webhook)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"title":"Monthly service","opportunity":5000,"currencyId":"EUR","schedule":{"mode":"repeat","startDate":"2027-01-01","interval":{"unit":"month","value":1},"end":{"mode":"never"}},"onCreate":{"closeDate":{"mode":"offset","unit":"day","value":14}}}}' \
    https://**put_your_bitrix24_address**/rest/api/**put_your_user_id_here**/**put_your_webhook_here**/crm.deal.recurring.add
    ```

- cURL (OAuth)

    ```bash
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"title":"Monthly service","opportunity":5000,"currencyId":"EUR","schedule":{"mode":"repeat","startDate":"2027-01-01","interval":{"unit":"month","value":1},"end":{"mode":"never"}},"onCreate":{"closeDate":{"mode":"offset","unit":"day","value":14}}},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/api/crm.deal.recurring.add
    ```

- JS (TS)

    ```ts
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    type RecurringAddResult = {
      id: number
    }

    try {
      const response = await $b24.actions.v3.call.make<RecurringAddResult>({
        method: 'crm.deal.recurring.add',
        params: {
          fields: {
            title: 'Monthly service',
            opportunity: 5000,
            currencyId: 'EUR',
            schedule: {
              mode: 'repeat',
              startDate: '2027-01-01',
              interval: {
                unit: 'month',
                value: 1,
              },
              end: {
                mode: 'never',
              },
            },
            onCreate: {
              closeDate: {
                mode: 'offset',
                unit: 'day',
                value: 14,
              },
            },
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Template created:', result.id)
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
      async function addRecurringTemplate() {
        try {
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v3.call.make({
            method: 'crm.deal.recurring.add',
            params: {
              fields: {
                title: 'Monthly service',
                opportunity: 5000,
                currencyId: 'EUR',
                schedule: {
                  mode: 'repeat',
                  startDate: '2027-01-01',
                  interval: {
                    unit: 'month',
                    value: 1,
                  },
                  end: {
                    mode: 'never',
                  },
                },
                onCreate: {
                  closeDate: {
                    mode: 'offset',
                    unit: 'day',
                    value: 14,
                  },
                },
              },
            },
            requestId: B24Js.Text.getUuidRfc4122()
          })

          if (!response.isSuccess) {
            console.error(response.getErrorMessages().join('; '))
            return
          }

          const result = response.getData().result
          console.info('Template created:', result.id)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addRecurringTemplate)
    </script>
    ```

- Python

    CRM methods have no ready-made wrappers in `b24pysdk`, and the SDK sends only methods from the `Config().api_v3_methods` list to REST 3.0. Add the method to this list and call it through `bitrix_token.call_method` with `prefer_version=3`.

    ```python
    from b24pysdk import Config
    from b24pysdk.errors import BitrixSDKException
    from b24pysdk.errors.v3 import BitrixAPIError

    method = "crm.deal.recurring.add"
    Config().configure(api_v3_methods=Config().api_v3_methods | {method})

    try:
        response = bitrix_token.call_method(
            api_method=method,
            params={
                "fields": {
                    "title": "Monthly service",
                    "opportunity": 5000,
                    "currencyId": "EUR",
                    "schedule": {
                        "mode": "repeat",
                        "startDate": "2027-01-01",
                        "interval": {
                            "unit": "month",
                            "value": 1,
                        },
                        "end": {
                            "mode": "never",
                        },
                    },
                    "onCreate": {
                        "closeDate": {
                            "mode": "offset",
                            "unit": "day",
                            "value": 14,
                        },
                    },
                },
            },
            prefer_version=3,
        )
        print(response["result"]["id"])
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
                'crm.deal.recurring.add',
                [
                    'fields' => [
                        'title' => 'Monthly service',
                        'opportunity' => 5000,
                        'currencyId' => 'EUR',
                        'schedule' => [
                            'mode' => 'repeat',
                            'startDate' => '2027-01-01',
                            'interval' => [
                                'unit' => 'month',
                                'value' => 1,
                            ],
                            'end' => [
                                'mode' => 'never',
                            ],
                        ],
                        'onCreate' => [
                            'closeDate' => [
                                'mode' => 'offset',
                                'unit' => 'day',
                                'value' => 14,
                            ],
                        ],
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

    The SDK does not yet support calls to `/rest/api/`. Use a direct HTTP request, for example, through cURL or fetch.

    ```js
    BX24.callMethod(
        'crm.deal.recurring.add',
        {
            fields: {
                title: 'Monthly service',
                opportunity: 5000,
                currencyId: 'EUR',
                schedule: {
                    mode: 'repeat',
                    startDate: '2027-01-01',
                    interval: {
                        unit: 'month',
                        value: 1,
                    },
                    end: {
                        mode: 'never',
                    },
                },
                onCreate: {
                    closeDate: {
                        mode: 'offset',
                        unit: 'day',
                        value: 14,
                    },
                },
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

    The SDK does not yet support calls to `/rest/api/`. Use a direct HTTP request, for example, through cURL or fetch.

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'crm.deal.recurring.add',
        [
            'fields' => [
                'title' => 'Monthly service',
                'opportunity' => 5000,
                'currencyId' => 'EUR',
                'schedule' => [
                    'mode' => 'repeat',
                    'startDate' => '2027-01-01',
                    'interval' => [
                        'unit' => 'month',
                        'value' => 1,
                    ],
                    'end' => [
                        'mode' => 'never',
                    ],
                ],
                'onCreate' => [
                    'closeDate' => [
                        'mode' => 'offset',
                        'unit' => 'day',
                        'value' => 14,
                    ],
                ],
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
    res, err := client.Core().Call(ctx, "crm.deal.recurring.add", b24.Params{
    	"fields": b24.Params{
    		"title":       "Monthly service",
    		"opportunity": 5000,
    		"currencyId":  "EUR",
    		"schedule": b24.Params{
    			"mode":      "repeat",
    			"startDate": "2027-01-01",
    			"interval": b24.Params{
    				"unit":  "month",
    				"value": 1,
    			},
    			"end": b24.Params{
    				"mode": "never",
    			},
    		},
    		"onCreate": b24.Params{
    			"closeDate": b24.Params{
    				"mode":  "offset",
    				"unit":  "day",
    				"value": 14,
    			},
    		},
    	},
    })
    if err != nil {
    	return fmt.Errorf("crm.deal.recurring.add: %w", err)
    }

    var result struct {
    	ID int `json:"id"`
    }
    if err := json.Unmarshal(res.Result, &result); err != nil {
    	return fmt.Errorf("parsing the response: %w", err)
    }
    fmt.Println(result.ID)
    ```

- Rust

    ```rust
    // REST 3.0
    let params = json!({
        "fields": {
            "title": "Monthly service",
            "opportunity": 5000,
            "currencyId": "EUR",
            "schedule": {
                "mode": "repeat",
                "startDate": "2027-01-01",
                "interval": {"unit": "month", "value": 1},
                "end": {"mode": "never"}
            },
            "onCreate": {
                "closeDate": {"mode": "offset", "unit": "day", "value": 14}
            }
        }
    });
    let result: Value = client.call_json("crm.deal.recurring.add", &params).await?;
    ```

{% endlist %}

## Response Handling

HTTP status: **200**

```json
{
    "result": {
        "id": 10235
    },
    "time": {
        "start": 1797332705.417961,
        "finish": 1797332705.721227,
        "duration": 0.3032660484313965,
        "processing": 0.2486279010772705,
        "date_start": "2026-12-15T14:05:05+03:00",
        "date_finish": "2026-12-15T14:05:05+03:00",
        "operating_reset_at": 1797333180,
        "operating": 0.7857818603515625
    }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../../data-types.md) | Response data object ||
|| **result.id**
[`integer`](../../../data-types.md) | ID of the created template ||
|| **time**
[`time`](../../../data-types.md#time) | Request execution time information ||
|#

## Error Handling

HTTP status: **400**

```json
{
    "error": {
        "code": "BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION",
        "message": "Error validating request object.",
        "validation": [
            {
                "message": "A template is created active; pause it with update.",
                "field": "isActive"
            }
        ]
    }
}
```

{% include notitle [Error Handling](../../../../_includes/error-info-v3.md) %}

### Possible Error Codes

#### Request Validation Errors {#validation}

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_REQUESTVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `fields` | Required field `fields` is missing | Pass the template fields in `fields` ||
|| `isActive` | A template is created active; pause it with update | Do not pass `isActive: false` on creation. Pause the template with the [crm.&lt;type&gt;.recurring.update](./crm-entity-recurring-update-rest-v3.md) method ||
|| `schedule` | Schedule fields do not match the selected mode | Pass `repeat` or `once` in `schedule.mode`, along with the fields of that schedule type ||
|| `schedule.end` | The end field does not match the selected schedule mode | For `repeat`, pass `end`: `{"mode": "never"}`, `{"mode": "date", ...}`, or `{"mode": "count", ...}` ||
|| `schedule.interval.unit` | Unknown recurrence unit | Pass `day`, `week`, `month`, or `year` ||
|| `schedule.interval.value` | The recurrence interval must be positive | Pass an integer greater than zero ||
|| `onCreate.categoryId` | The instance category is unavailable | Pass a pipeline from the [crm.&lt;type&gt;.category.list](../categories/crm-entity-category-list-rest-v3.md) method ||
|| `onCreate.email` | Email settings are available for Smart Invoice only | Do not pass `email` in a deal or SPA template ||
|| `CRM_FIELD_ERROR_REQUIRED` | The field "Name" is required | Pass the value of the required item field in `fields` ||
|#

If there are several violations, the method returns all of them in the `validation` array.

#### Object Validation Errors

Error Code: `BITRIX_REST_V3_EXCEPTION_VALIDATION_DTOVALIDATIONEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `schedule` | Required field "schedule" is empty | Pass the schedule in `fields.schedule` ||
|#

#### Unknown Field Error

Error Code: `BITRIX_REST_V3_EXCEPTION_UNKNOWNDTOPROPERTYEXCEPTION`, HTTP status: **400**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Unknown field `foo` found in entity `RecurringTemplateEntityTypeDealDto` | Check the field names with the `crm.<type>.recurring.field.list` method ||
|#

#### Feature Not Available on the Plan

Error Code: `FEATURE_NOT_AVAILABLE_ON_CURRENT_PLAN`, HTTP status: **403**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | This feature is not available on your current plan | Switch to a plan that includes recurring items ||
|#

#### Method Not Found {#method-not-found}

Error Code: `BITRIX_REST_V3_EXCEPTION_METHODNOTFOUNDEXCEPTION`, HTTP status: **404**

#|
|| **Field** | **Error Description** | **How to Fix** ||
|| `-` | Method `crm.deal.recurring.Add` was not found | Write the method name in lowercase, for example, `crm.deal.recurring.add`. For an SPA, check the `isRecurringEnabled` setting with the [crm.smartprocess.get](../smart-process-types/crm-smart-process-get-rest-v3.md) method ||
|#

{% include [System Errors](../../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./crm-entity-recurring-get-rest-v3.md)
- [{#T}](./crm-entity-recurring-update-rest-v3.md)
- [{#T}](./crm-entity-recurring-expose-rest-v3.md)
