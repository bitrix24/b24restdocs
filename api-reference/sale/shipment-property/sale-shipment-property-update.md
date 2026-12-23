# Update Shipment Property sale.shipmentproperty.update

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

The method `sale.shipmentproperty.update` updates the shipment property.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **id***
[`sale_shipment_property.id`](../data-types.md#sale_shipment_property) | Identifier of the shipment property ||
|| **fields***
[`object`](../../data-types.md) | Field values for updating the shipment property.

The `personTypeId`, `propsGroupId`, and `type` fields cannot be changed: the method ignores them and keeps the values of the current property.

The method overwrites the property. The `code`, `description`, and `xmlId` fields that are not passed keep their current values. Other fields that are not passed, including `sort`, `defaultValue`, and `settings`, are reset to their default values. To change a single field, retrieve the property using the [sale.shipmentproperty.get](./sale-shipment-property-get.md) method and pass the remaining values along with the change ||
|#

### Parameter fields

General parameters applicable to shipment properties of any type:

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **name***
[`string`](../../data-types.md) | Name of the shipment property ||
|| **code**
[`string`](../../data-types.md) | Symbolic code of the shipment property ||
|| **active**
[`string`](../../data-types.md) | Indicator of whether the shipment property is active.
Possible values:
- `Y` — yes
- `N` — no

If not provided, the value is reset to `Y` ||
|| **util**
[`string`](../../data-types.md) | Indicator of whether the shipment property is a system property. System properties are not displayed in the public part.
Possible values:
- `Y` — yes
- `N` — no

If not provided, the value is reset to `N` ||
|| **userProps**
[`string`](../../data-types.md) | Indicator of whether the shipment property is included in the customer profile.
Possible values:
- `Y` — yes
- `N` — no

If not provided, the value is reset to `N` ||
|| **isFiltered**
[`string`](../../data-types.md) | Indicator of whether the shipment property is available in the filter on the shipment list page.
Possible values:
- `Y` — yes
- `N` — no

If not provided, the value is reset to `N` ||
|| **sort**
[`integer`](../../data-types.md) | Sort order of the property. If not provided, the value is reset to `100` ||
|| **description**
[`string`](../../data-types.md) | Description of the shipment property ||
|| **required**
[`string`](../../data-types.md) | Indicator of whether filling in the shipment property value is mandatory.
Possible values:
- `Y` — yes
- `N` — no

If not provided, the value is reset to `N` ||
|| **multiple**
[`string`](../../data-types.md) | Indicator of whether the shipment property is multiple. For multiple properties, it is possible to specify several values.
Possible values:
- `Y` — yes
- `N` — no

If not provided, the value is reset to `N` ||
|| **xmlId**
[`string`](../../data-types.md) | External identifier of the shipment property ||
|| **defaultValue**
[`any`](../../data-types.md) | Default value of the shipment property.

For multiple properties where `multiple` is `Y`, you can pass an array of values ||
|| **settings**
[`object`](../../data-types.md) | An object in the format {"field_1": "value_1", ... "field_N": "value_N"} for passing additional settings for the shipment property.

The list of supported keys for this object depends on the property type. The `Y/N`, `LOCATION`, and `ADDRESS` types have no settings. The description of the **settings** parameter for different property types is provided [below](#parametr-settings) ||
|#

Parameters applicable to shipment properties of type `STRING`

#|
|| **Name**
`type` | **Description** ||
|| **isProfileName**
[`string`](../../data-types.md) | Indicator of whether the value of this shipment property should be used as the user's profile name.
Possible values:
- `Y` — yes
- `N` — no

If not provided, the value is reset to `N` ||
|| **isPayer**
[`string`](../../data-types.md) | Indicator of whether the value of this shipment property should be used as the payer's name.
Possible values:
- `Y` — yes
- `N` — no

If not provided, the value is reset to `N` ||
|| **isEmail**
[`string`](../../data-types.md) | Indicator of whether the value of this shipment property should be used as an e-mail (e.g., when registering a new user during order placement).
Possible values:
- `Y` — yes
- `N` — no

If not provided, the value is reset to `N` ||
|| **isPhone**
[`string`](../../data-types.md) | Indicator of whether the value of this shipment property should be used as a phone number.
Possible values:
- `Y` — yes
- `N` — no

If not provided, the value is reset to `N` ||
|| **isZip**
[`string`](../../data-types.md) | Indicator of whether the value of this shipment property should be used as a postal code.
Possible values:
- `Y` — yes
- `N` — no

If not provided, the value is reset to `N` ||
|| **isAddress**
[`string`](../../data-types.md) | Indicator of whether the value of this shipment property should be used as an address.
Possible values:
- `Y` — yes
- `N` — no

If not provided, the value is reset to `N` ||
|#

Parameters applicable to shipment properties of type `LOCATION`

#|
|| **Name**
`type` | **Description** ||
|| **isLocation**
[`string`](../../data-types.md) | Indicator of whether the value of this shipment property should be used as the customer's location for calculating delivery costs.
Possible values:
- `Y` — yes
- `N` — no

If not provided, the value is reset to `N` ||
|| **isLocation4tax**
[`string`](../../data-types.md) | Indicator of whether the value of this shipment property should be used as the customer's location for determining tax rates.
Possible values:
- `Y` — yes
- `N` — no

If not provided, the value is reset to `N` ||
|| **inputFieldLocation**
[`string`](../../data-types.md) | Deprecated field. Not used ||
|#

Parameters applicable to shipment properties of type `ADDRESS`

#|
|| **Name**
`type` | **Description** ||
|| **isAddressFrom**
[`string`](../../data-types.md) | Indicator of whether the value of this shipment property should be used as the customer's address from which the order needs to be picked up for calculating delivery costs.
Possible values:
- `Y` — yes
- `N` — no

If not provided, the value is reset to `N` ||
|| **isAddressTo**
[`string`](../../data-types.md) | Indicator of whether the value of this shipment property should be used as the customer's address to which the order needs to be delivered for calculating delivery costs.
Possible values:
- `Y` — yes
- `N` — no

If not provided, the value is reset to `N` ||
|#

### Parameter settings {#parametr-settings}

Parameters applicable to shipment properties of type `STRING`

#|
|| **Name**
`type` | **Description** ||
|| **minlength**
[`integer`](../../data-types.md) | Minimum allowable length (number of characters) of the shipment property value ||
|| **maxlength**
[`integer`](../../data-types.md) | Maximum allowable length (number of characters) of the shipment property value ||
|| **pattern**
[`string`](../../data-types.md) | Regular expression for validating the shipment property value.
Examples:
Regular expression for validating a phone number ```^((8|\+1)[\- ]?)?(\(?\d{3}\)?[\- ]?)?[\d\- ]{7,10}$```
Regular expression for validating the date format DD/MM/YYYY:
```^(0?[1-9]|[12][0-9]|3[01])[\/\-](0?[1-9]|1[012])[\/\-]\d{4}$``` ||
|| **multiline**
[`string`](../../data-types.md) | Indicator of whether to display a multiline input field for the shipment property value.
Possible values:
- `Y` — yes
- `N` — no

If not provided, the value is reset to `N` ||
|| **cols**
[`integer`](../../data-types.md) | Deprecated parameter. Not used ||
|| **rows**
[`integer`](../../data-types.md) | Deprecated parameter. Not used ||
|| **size**
[`integer`](../../data-types.md) | Deprecated parameter. Not used ||
|#

Parameters applicable to shipment properties of type `NUMBER`

#|
|| **Name**
`type` | **Description** ||
|| **min**
[`integer`](../../data-types.md) | Minimum allowable value for this shipment property ||
|| **max**
[`integer`](../../data-types.md) | Maximum allowable value for this shipment property ||
|| **step**
[`integer`](../../data-types.md) | Step for changing the value. Used in some user interfaces for convenience in changing the shipment property value ||
|#

Parameters applicable to shipment properties of type `ENUM`

#|
|| **Name**
`type` | **Description** ||
|| **multielement**
[`string`](../../data-types.md) | Indicator of whether to display the shipment property as a list of checkboxes.
Value is used in some user interfaces.
Possible values:
- `Y` — yes
- `N` — no

If not provided, the value is reset to `N` ||
|| **size**
[`integer`](../../data-types.md) | Number of displayed values of the shipment property. Value is used in some user interfaces ||
|#

Parameters applicable to shipment properties of type `FILE`

#|
|| **Name**
`type` | **Description** ||
|| **maxsize**
[`integer`](../../data-types.md) | Maximum allowable size of the uploaded file in bytes ||
|| **accept**
[`string`](../../data-types.md) | List of file extensions that are allowed to be uploaded as the value of this shipment property. Example: png, doc, zip ||
|#

Parameters applicable to shipment properties of type `DATE`

#|
|| **Name**
`type` | **Description** ||
|| **time**
[`string`](../../data-types.md) | Indicator of whether to add the option to select time when working with the value of this shipment property. Value is used in some user interfaces.
Possible values:
- `Y` — yes
- `N` — no

If not provided, the value is reset to `N` ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":93,"fields":{"name":"Phone (for contacting the courier)","code":"PHONE","active":"Y","util":"N","userProps":"Y","isFiltered":"N","sort":500,"description":"property description","required":"Y","multiple":"N","settings":{"multiline":"Y","maxlength":100},"xmlId":"","defaultValue":"","isProfileName":"Y","isPayer":"Y","isEmail":"N","isPhone":"N","isZip":"N","isAddress":"N"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.shipmentproperty.update
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"id":93,"fields":{"name":"Phone (for contacting the courier)","code":"PHONE","active":"Y","util":"N","userProps":"Y","isFiltered":"N","sort":500,"description":"property description","required":"Y","multiple":"N","settings":{"multiline":"Y","maxlength":100},"xmlId":"","defaultValue":"","isProfileName":"Y","isPayer":"Y","isEmail":"N","isPhone":"N","isZip":"N","isAddress":"N"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.shipmentproperty.update
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ShipmentPropertyUpdateResult = {
      property: {
        active: string
        code: string
        defaultValue: string
        description: string
        id: number
        inputFieldLocation: string
        isAddress: string
        isAddressFrom: string
        isAddressTo: string
        isEmail: string
        isFiltered: string
        isLocation: string
        isLocation4tax: string
        isPayer: string
        isPhone: string
        isProfileName: string
        isZip: string
        multiple: string
        name: string
        personTypeId: number
        propsGroupId: number
        required: string
        settings: Record<string, string>
        sort: number
        type: string
        userProps: string
        util: string
        xmlId: string
      }
    }

    try {
      const response = await $b24.actions.v2.call.make<ShipmentPropertyUpdateResult>({
        method: 'sale.shipmentproperty.update',
        params: {
          id: 93,
          fields: {
            name: 'Phone (for courier contact)',
            code: 'PHONE',
            active: 'Y',
            util: 'N',
            userProps: 'Y',
            isFiltered: 'N',
            sort: 500,
            description: 'property description',
            required: 'Y',
            multiple: 'N',
            settings: {
              multiline: 'Y',
              maxlength: 100,
            },
            xmlId: '',
            defaultValue: '',
            isProfileName: 'Y',
            isPayer: 'Y',
            isEmail: 'N',
            isPhone: 'N',
            isZip: 'N',
            isAddress: 'N',
          },
        },
        requestId: Text.getUuidRfc4122()
      })

      // The payload is available only on a successful response
      if (!response.isSuccess) {
        console.error(response.getErrorMessages().join('; '))
      } else {
        const result = response.getData()!.result
        console.info('Updated property id:', result.property.id, 'name:', result.property.name)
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
      async function updateShipmentProperty() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.shipmentproperty.update',
            params: {
              id: 93,
              fields: {
                name: 'Phone (for courier contact)',
                code: 'PHONE',
                active: 'Y',
                util: 'N',
                userProps: 'Y',
                isFiltered: 'N',
                sort: 500,
                description: 'property description',
                required: 'Y',
                multiple: 'N',
                settings: {
                  multiline: 'Y',
                  maxlength: 100,
                },
                xmlId: '',
                defaultValue: '',
                isProfileName: 'Y',
                isPayer: 'Y',
                isEmail: 'N',
                isPhone: 'N',
                isZip: 'N',
                isAddress: 'N',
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
          console.info('Updated property id:', result.property.id, 'name:', result.property.name)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', updateShipmentProperty)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "name": "Phone (to contact the courier)",
        "code": "PHONE",
        "active": "Y",
        "util": "N",
        "userProps": "Y",
        "isFiltered": "N",
        "sort": 500,
        "description": "property description",
        "required": "Y",
        "multiple": "N",
        "settings": {
            "multiline": "Y",
            "maxlength": 100,
        },
        "xmlId": "",
        "defaultValue": "",
        "isProfileName": "Y",
        "isPayer": "Y",
        "isEmail": "N",
        "isPhone": "N",
        "isZip": "N",
        "isAddress": "N",
    }

    try:
        bitrix_response = client.sale.shipmentproperty.update(
            bitrix_id=93,
            fields=fields,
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
                'sale.shipmentproperty.update',
                [
                    'id' => 93,
                    'fields' => [
                        'name'          => 'Phone (for contacting the courier)',
                        'code'          => 'PHONE',
                        'active'        => 'Y',
                        'util'          => 'N',
                        'userProps'     => 'Y',
                        'isFiltered'    => 'N',
                        'sort'          => 500,
                        'description'   => 'property description',
                        'required'      => 'Y',
                        'multiple'      => 'N',
                        'settings'      => [
                            'multiline' => 'Y',
                            'maxlength' => 100
                        ],
                        'xmlId'         => '',
                        'defaultValue'  => '',
                        'isProfileName' => 'Y',
                        'isPayer'       => 'Y',
                        'isEmail'       => 'N',
                        'isPhone'       => 'N',
                        'isZip'         => 'N',
                        'isAddress'     => 'N',
                    ],
                ]
            );
    
        $result = $response
            ->getResponseData()
            ->getResult();
    
        echo 'Success: ' . print_r($result, true);
    
    } catch (Throwable $e) {
        error_log($e->getMessage());
        echo 'Error updating shipment property: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
        'sale.shipmentproperty.update', {
            id: 93,
            fields: {
                name: 'Phone (for contacting the courier)',
                code: 'PHONE',
                active: 'Y',
                util: 'N',
                userProps: 'Y',
                isFiltered: 'N',
                sort: 500,
                description: 'property description',
                required: 'Y',
                multiple: 'N',
                settings: {
                    multiline: 'Y',
                    maxlength: 100
                },
                xmlId: '',
                defaultValue: '',
                isProfileName: 'Y',
                isPayer: 'Y',
                isEmail: 'N',
                isPhone: 'N',
                isZip: 'N',
                isAddress: 'N',
            }
        },
        function(result) {
            if (result.error()) {
                console.error(result.error());
            } else {
                console.info(result.data());
            }
        }
    );
    ```

- PHP CRest

    ```php
    require_once('crest.php');

    $result = CRest::call(
        'sale.shipmentproperty.update',
        [
            'id' => 93,
            'fields' => [
                'name' => 'Phone (for contacting the courier)',
                'code' => 'PHONE',
                'active' => 'Y',
                'util' => 'N',
                'userProps' => 'Y',
                'isFiltered' => 'N',
                'sort' => 500,
                'description' => 'property description',
                'required' => 'Y',
                'multiple' => 'N',
                'settings' => [
                    'multiline' => 'Y',
                    'maxlength' => 100
                ],
                'xmlId' => '',
                'defaultValue' => '',
                'isProfileName' => 'Y',
                'isPayer' => 'Y',
                'isEmail' => 'N',
                'isPhone' => 'N',
                'isZip' => 'N',
                'isAddress' => 'N',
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
    res, err := client.Core().Call(ctx, "sale.shipmentproperty.update", b24.Params{
    	"id": 93,
    	"fields": b24.Params{
    		"name":         "Phone (for contacting the courier)",
    		"code":         "PHONE",
    		"active":       "Y",
    		"util":         "N",
    		"userProps":    "Y",
    		"isFiltered":   "N",
    		"sort":         500,
    		"description":  "property description",
    		"required":     "Y",
    		"multiple":     "N",
    		"settings": b24.Params{
    			"multiline": "Y",
    			"maxlength": 100,
    		},
    		"xmlId":         "",
    		"defaultValue":  "",
    		"isProfileName": "Y",
    		"isPayer":       "Y",
    		"isEmail":       "N",
    		"isPhone":       "N",
    		"isZip":         "N",
    		"isAddress":     "N",
    	},
    })
    if err != nil {
    	return fmt.Errorf("sale.shipmentproperty.update: %w", err)
    }

    // The method wraps the response in an object with the "property" key.
    raw, ok := b24.Unwrap(res.Result, "property")
    if !ok {
    	return fmt.Errorf("no property key in the response")
    }

    var item struct {
    	Active             string `json:"active"`
    	Code               string `json:"code"`
    	DefaultValue       string `json:"defaultValue"`
    	Description        string `json:"description"`
    	ID                 b24.ID `json:"id"`
    	InputFieldLocation string `json:"inputFieldLocation"`
    }
    if err := json.Unmarshal(raw, &item); err != nil {
    	return fmt.Errorf("parse response: %w", err)
    }
    fmt.Println(item.Active, item.Code)
    ```

- Rust

    ```rust
    // REST v1
    let params = json!({
        "id": 93,
        "fields": {
            "name": "Phone (for contacting the courier)",
            "code": "PHONE",
            "active": "Y",
            "util": "N",
            "userProps": "Y",
            "isFiltered": "N",
            "sort": 500,
            "description": "property description",
            "required": "Y",
            "multiple": "N",
            "settings": {"multiline": "Y", "maxlength": 100},
            "xmlId": "",
            "defaultValue": "",
            "isProfileName": "Y",
            "isPayer": "Y",
            "isEmail": "N",
            "isPhone": "N",
            "isZip": "N",
            "isAddress": "N"
        }
    });
    let result: Value = client.call_json("sale.shipmentproperty.update", &params).await?;
    ```

{% endlist %}

## Successful Response

HTTP status: **200**

```json
{
   "result":{
      "property":{
         "active":"Y",
         "code":"PHONE",
         "defaultValue":"",
         "description":"property description",
         "id":96,
         "inputFieldLocation":"0",
         "isAddress":"N",
         "isAddressFrom":"N",
         "isAddressTo":"N",
         "isEmail":"N",
         "isFiltered":"N",
         "isLocation":"N",
         "isLocation4tax":"N",
         "isPayer":"Y",
         "isPhone":"N",
         "isProfileName":"Y",
         "isZip":"N",
         "multiple":"N",
         "name":"Phone (for contacting the courier)",
         "personTypeId":3,
         "propsGroupId":6,
         "required":"Y",
         "settings":{
            "maxlength":"100",
            "multiline":"Y"
         },
         "sort":500,
         "type":"STRING",
         "userProps":"Y",
         "util":"N",
         "xmlId":""
      }
   },
   "time":{
      "start":1712818736.235335,
      "finish":1712818736.611224,
      "duration":0.3758888244628906,
      "processing":0.18679594993591309,
      "date_start":"2024-04-11T09:58:56+02:00",
      "date_finish":"2024-04-11T09:58:56+02:00"
   }
}
```

### Returned Data

#|
|| **Name**
`type` | **Description** ||
|| **result**
[`object`](../../data-types.md) | Root element of the response ||
|| **property**
[`sale_shipment_property`](../data-types.md#sale_shipment_property) | Object with information about the updated shipment property. The fields are described in the [sale_order_property](../data-types.md#sale_order_property) type ||
|| **time**
[`time`](../../data-types.md) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
   "error":200840400001,
   "error_description":"property is not exists"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** ||
|| `200840400001` | The updated shipment property was not found ||
|| `200850000003` | Internal error updating the property ||
|| `200850000009` | Error occurs when trying to update a shipment property with the `multiple` parameter set to `Y`, if the `isFiltered` parameter is not provided.
Filtering by multiple shipment properties is not supported ||
|| `200850000010` | Error occurs when trying to update a shipment property with the `multiple` parameter set to `Y`, if the `isFiltered` parameter value is not `N`.
Filtering by multiple shipment properties is not supported ||
|| `200850000011` | Error occurs when trying to update a shipment property of type `LOCATION` with the `isLocation` parameter set to `Y`, if the `multiple` parameter value is not specified.
Multiplicity is not supported for shipment properties marked with the `isLocation` indicator ||
|| `200850000012` | Error occurs when trying to update a shipment property of type `LOCATION` with the `isLocation` parameter set to `Y`, if the `multiple` parameter value is not `N`.
Multiplicity is not supported for shipment properties marked with the `isLocation` indicator ||
|| `200850000013` | Error occurs when trying to update a shipment property of type `LOCATION` with the `isLocation4tax` parameter set to `Y`, if the `multiple` parameter value is not specified.
Multiplicity is not supported for shipment properties marked with the `isLocation4tax` indicator ||
|| `200850000014` | Error occurs when trying to update a shipment property of type `LOCATION` with the `isLocation4tax` parameter set to `Y`, if the `multiple` parameter value is not `N`.
Multiplicity is not supported for shipment properties marked with the `isLocation4tax` indicator ||
|| `200850000015` | Error occurs when trying to update a shipment property of type `STRING` with the `isProfileName` parameter set to `Y`, if the `required` parameter value is not specified.
Profile name is mandatory and cannot be empty ||
|| `200850000016` | Error occurs when trying to update a shipment property of type `STRING` with the `isProfileName` parameter set to `Y`, if the `required` parameter value is not `Y`.
Profile name is mandatory and cannot be empty ||
|| `200040300020` | Insufficient permissions to update the shipment property ||
|| `100` | The `id` parameter is not specified ||
|| `100` | The `fields` parameter is not specified or is empty ||
|| `0` | Required fields are not provided ||
|| `0` | Other errors (e.g., fatal errors) ||
|#

{% include notitle [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-shipment-property-add.md)
- [{#T}](./sale-shipment-property-get.md)
- [{#T}](./sale-shipment-property-list.md)
- [{#T}](./sale-shipment-property-delete.md)
- [{#T}](./sale-shipment-property-get-fields-by-type.md)
