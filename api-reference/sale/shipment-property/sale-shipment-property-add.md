# Add Shipment Property sale.shipmentproperty.add

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../ai-tools/mcp.md) and the [AI agent rules](../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

> Scope: [`sale`](../../scopes/permissions.md)
>
> Who can execute the method: administrator

The method `sale.shipmentproperty.add` adds a shipment property.

## Method Parameters

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **fields***
[`object`](../../data-types.md) | Field values for creating a shipment property ||
|#

### Parameter fields

Common parameters applicable to shipment properties of any type:

{% include [Note on required parameters](../../../_includes/required.md) %}

#|
|| **Name**
`type` | **Description** ||
|| **personTypeId***
[`sale_person_type.id`](../data-types.md#sale_person_type) | Identifier of the payer type.

You can retrieve the identifier using the [sale.persontype.list](../person-type/sale-person-type-list.md) method ||
|| **propsGroupId***
[`sale_order_property_group.id`](../data-types.md#sale_order_property_group) | Identifier of the property group. The group must belong to the payer type specified in `personTypeId`.

You can retrieve the identifier using the [sale.propertygroup.list](../property-group/sale-property-group-list.md) method, and create a group using the [sale.propertygroup.add](../property-group/sale-property-group-add.md) method ||
|| **name***
[`string`](../../data-types.md) | Name of the shipment property ||
|| **type***
[`string`](../../data-types.md) | Type of the shipment property. The type cannot be changed after creation.

Possible values:
- `STRING` — string
- `Y/N` — yes or no
- `NUMBER` — number
- `ENUM` — list
- `FILE` — file
- `DATE` — date
- `LOCATION` — location
- `ADDRESS` — address

The [sale.shipmentproperty.getFieldsByType](./sale-shipment-property-get-fields-by-type.md) method returns the fields and settings available for the type ||
|| **code**
[`string`](../../data-types.md) | Symbolic code of the shipment property. If not provided, the code remains empty ||
|| **active**
[`string`](../../data-types.md) | Indicator of the activity status of the shipment property.
Possible values:
- `Y` — yes
- `N` — no

If not provided, defaults to `Y` ||
|| **util**
[`string`](../../data-types.md) | Indicator of whether the shipment property is a system property. System properties are not displayed in the public part.
Possible values:
- `Y` — yes
- `N` — no

If not provided, defaults to `N`
 ||
|| **userProps**
[`string`](../../data-types.md) | Indicator of whether the shipment property is included in the customer profile.
Possible values:
- `Y` — yes
- `N` — no

If not provided, defaults to `N` ||
|| **isFiltered**
[`string`](../../data-types.md) | Indicator of whether the shipment property is available in the filter on the shipment list page.
Possible values:
- `Y` — yes
- `N` — no

If not provided, defaults to `N` ||
|| **sort**
[`integer`](../../data-types.md) | Sort order of the property. If not provided, defaults to `100` ||
|| **description**
[`string`](../../data-types.md) | Description of the shipment property ||
|| **required**
[`string`](../../data-types.md) | Indicator of whether the value of the shipment property is required.
Possible values:
- `Y` — yes
- `N` — no

If not provided, defaults to `N` ||
|| **multiple**
[`string`](../../data-types.md) | Indicator of whether the shipment property is multiple. For multiple properties, it is possible to specify several values.
Possible values:
- `Y` — yes
- `N` — no

If not provided, defaults to `N` ||
|| **xmlId**
[`string`](../../data-types.md) | External identifier of the shipment property. If not provided, it is generated automatically in the format `bx_<string>` ||
|| **defaultValue**
[`any`](../../data-types.md) | Default value of the shipment property.

For multiple properties where `multiple` is `Y`, you can pass an array of values ||
|| **settings**
[`object`](../../data-types.md) | An object in the format `{"field_1": "value_1", ... "field_N": "value_N"}` for passing additional settings for the shipment property.

The list of supported keys for this object depends on the property type. The `Y/N`, `LOCATION`, and `ADDRESS` types have no settings. The description of the **settings** parameter for different property types is provided [below](#parametr-settings) ||
|#

Parameters applicable to shipment properties of type `STRING`

#|
|| **Name**
`type` | **Description** ||
|| **isProfileName**
[`string`](../../data-types.md) | Indicator of whether the value of this shipment property should be used as the user profile name.
Possible values:
- `Y` — yes
- `N` — no

If not provided, defaults to `N` ||
|| **isPayer**
[`string`](../../data-types.md) | Indicator of whether the value of this shipment property should be used as the payer's name.
Possible values:
- `Y` — yes
- `N` — no

If not provided, defaults to `N` ||
|| **isEmail**
[`string`](../../data-types.md) | Indicator of whether the value of this shipment property should be used as an e-mail (e.g., when registering a new user during order placement).
Possible values:
- `Y` — yes
- `N` — no

If not provided, defaults to `N` ||
|| **isPhone**
[`string`](../../data-types.md) | Indicator of whether the value of this shipment property should be used as a phone number.
Possible values:
- `Y` — yes
- `N` — no

If not provided, defaults to `N` ||
|| **isZip**
[`string`](../../data-types.md) | Indicator of whether the value of this shipment property should be used as a postal code.
Possible values:
- `Y` — yes
- `N` — no

If not provided, defaults to `N` ||
|| **isAddress**
[`string`](../../data-types.md) | Indicator of whether the value of this shipment property should be used as an address.
Possible values:
- `Y` — yes
- `N` — no

If not provided, defaults to `N` ||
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

If not provided, defaults to `N` ||
|| **isLocation4tax**
[`string`](../../data-types.md) | Indicator of whether the value of this shipment property should be used as the customer's location for determining tax rates.
Possible values:
- `Y` — yes
- `N` — no

If not provided, defaults to `N` ||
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

If not provided, defaults to `N` ||
|| **isAddressTo**
[`string`](../../data-types.md) | Indicator of whether the value of this shipment property should be used as the customer's address to which the order needs to be delivered for calculating delivery costs.
Possible values:
- `Y` — yes
- `N` — no

If not provided, defaults to `N` ||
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

If not provided, defaults to `N` ||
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

If not provided, defaults to `N` ||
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

If not provided, defaults to `N` ||
|#

## Code Examples

{% include [Note on examples](../../../_includes/examples.md) %}

{% list tabs %}

- cURL (Webhook)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"personTypeId":3,"propsGroupId":6,"name":"Phone (for contacting the courier)","type":"STRING","code":"PHONE","active":"Y","util":"N","userProps":"Y","isFiltered":"N","sort":500,"description":"property description","required":"Y","multiple":"N","settings":{"multiline":"Y","maxlength":100},"xmlId":"","defaultValue":"","isProfileName":"Y","isPayer":"Y","isEmail":"N","isPhone":"N","isZip":"N","isAddress":"N"}}' \
    https://**put_your_bitrix24_address**/rest/**put_your_user_id_here**/**put_your_webhook_here**/sale.shipmentproperty.add
    ```

- cURL (OAuth)

    ```http
    curl -X POST \
    -H "Content-Type: application/json" \
    -H "Accept: application/json" \
    -d '{"fields":{"personTypeId":3,"propsGroupId":6,"name":"Phone (for contacting the courier)","type":"STRING","code":"PHONE","active":"Y","util":"N","userProps":"Y","isFiltered":"N","sort":500,"description":"property description","required":"Y","multiple":"N","settings":{"multiline":"Y","maxlength":100},"xmlId":"","defaultValue":"","isProfileName":"Y","isPayer":"Y","isEmail":"N","isPhone":"N","isZip":"N","isAddress":"N"},"auth":"**put_access_token_here**"}' \
    https://**put_your_bitrix24_address**/rest/sale.shipmentproperty.add
    ```

- JS (TS)

    ```ts
    // This snippet is an ES module: top-level await requires type="module" or a bundler.
    // $b24 is an already-initialized SDK instance (see the SDK "Get started" guide).
    import { Text } from '@bitrix24/b24jssdk'
    import type { B24Frame } from '@bitrix24/b24jssdk'

    declare const $b24: B24Frame

    // Shape of the payload returned in result (match the "response handling" section of the page)
    type ShipmentPropertyAddResult = {
      property: {
        id: number
        active: string
        code: string
        defaultValue: string
        description: string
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
      const response = await $b24.actions.v2.call.make<ShipmentPropertyAddResult>({
        method: 'sale.shipmentproperty.add',
        params: {
          fields: {
            personTypeId: 3,
            propsGroupId: 6,
            name: 'Phone (for courier contact)',
            type: 'STRING',
            code: 'PHONE',
            active: 'Y',
            util: 'N',
            userProps: 'Y',
            isFiltered: 'N',
            sort: 500,
            description: 'Property description',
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
        console.info('Added shipment property id:', result.property.id, result.property)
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
      async function addShipmentProperty() {
        try {
          // Initialize the SDK inside a Bitrix24 frame
          const $b24 = await B24Js.initializeB24Frame()

          const response = await $b24.actions.v2.call.make({
            method: 'sale.shipmentproperty.add',
            params: {
              fields: {
                personTypeId: 3,
                propsGroupId: 6,
                name: 'Phone (for courier contact)',
                type: 'STRING',
                code: 'PHONE',
                active: 'Y',
                util: 'N',
                userProps: 'Y',
                isFiltered: 'N',
                sort: 500,
                description: 'Property description',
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
          console.info('Added shipment property id:', result.property.id, result.property)
        } catch (error) {
          // Thrown on transport or SDK failures (AjaxError, SdkError, etc.)
          console.error(error)
        }
      }

      document.addEventListener('DOMContentLoaded', addShipmentProperty)
    </script>
    ```

- Python

    ```python
    from b24pysdk.errors import BitrixAPIError, BitrixSDKException

    fields = {
        "personTypeId": 3,
        "propsGroupId": 6,
        "name": "Phone (to contact the courier)",
        "type": "STRING",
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
        bitrix_response = client.sale.shipmentproperty.add(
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
                'sale.shipmentproperty.add',
                [
                    'fields' => [
                        'personTypeId'  => 3,
                        'propsGroupId'  => 6,
                        'name'          => 'Phone (for contacting the courier)',
                        'type'          => 'STRING',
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
                            'maxlength' => 100,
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
        echo 'Error adding shipment property: ' . $e->getMessage();
    }
    ```

- BX24.js

    ```js
    BX24.callMethod(
    'sale.shipmentproperty.add', {
        fields: {
            personTypeId: 3,
            propsGroupId: 6,
            name: 'Phone (for contacting the courier)',
            type: 'STRING',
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
        'sale.shipmentproperty.add',
        [
            'fields' => [
                'personTypeId' => 3,
                'propsGroupId' => 6,
                'name' => 'Phone (for contacting the courier)',
                'type' => 'STRING',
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
    res, err := client.Core().Call(ctx, "sale.shipmentproperty.add", b24.Params{
    	"fields": b24.Params{
    		"personTypeId": 3,
    		"propsGroupId": 6,
    		"name":         "Phone (for contacting the courier)",
    		"type":         "STRING",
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
    	return fmt.Errorf("sale.shipmentproperty.add: %w", err)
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
        "fields": {
            "personTypeId": 3,
            "propsGroupId": 6,
            "name": "Phone (for contacting the courier)",
            "type": "STRING",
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
    let result: Value = client.call_json("sale.shipmentproperty.add", &params).await?;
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
      "start":1712818563.754118,
      "finish":1712818566.840385,
      "duration":3.0862669944763184,
      "processing":1.0286660194396973,
      "date_start":"2024-04-11T09:56:03+02:00",
      "date_finish":"2024-04-11T09:56:06+02:00"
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
[`sale_shipment_property`](../data-types.md#sale_shipment_property) | Object containing information about the added shipment property. The fields are described in the [sale_order_property](../data-types.md#sale_order_property) type ||
|| **time**
[`time`](../../data-types.md) | Information about the request execution time ||
|#

## Error Handling

HTTP status: **400**

```json
{
   "error":0,
   "error_description":"Required fields: propsGroupId"
}
```

{% include notitle [error handling](../../../_includes/error-info.md) %}

### Possible Error Codes

#|
|| **Code** | **Description** ||
|| `200850000005` | An empty value is specified for the payer type ||
|| `200850000006` | Property saving error, for example, the property group is not found or belongs to a different payer type ||
|| `200850000009` | Error occurs when trying to create a shipment property with the `multiple` parameter set to `Y`, if the `isFiltered` parameter is not provided.
Filtering by multiple shipment properties is not supported ||
|| `200850000010` | Error occurs when trying to create a shipment property with the `multiple` parameter set to `Y`, if the `isFiltered` parameter is not equal to `N`.
Filtering by multiple shipment properties is not supported ||
|| `200850000011` | Error occurs when trying to create a shipment property of type `LOCATION` with the `isLocation` parameter set to `Y`, if the `multiple` parameter is not specified. 
Multiplicity is not supported for shipment properties marked with the `isLocation` indicator ||
|| `200850000012` | Error occurs when trying to create a shipment property of type `LOCATION` with the `isLocation` parameter set to `Y`, if the `multiple` parameter is not equal to `N`. 
Multiplicity is not supported for shipment properties marked with the `isLocation` indicator ||
|| `200850000013` | Error occurs when trying to create a shipment property of type `LOCATION` with the `isLocation4tax` parameter set to `Y`, if the `multiple` parameter is not specified. 
Multiplicity is not supported for shipment properties marked with the `isLocation4tax` indicator ||
|| `200850000014` | Error occurs when trying to create a shipment property of type `LOCATION` with the `isLocation4tax` parameter set to `Y`, if the `multiple` parameter is not equal to `N`. 
Multiplicity is not supported for shipment properties marked with the `isLocation4tax` indicator ||
|| `200850000015` | Error occurs when trying to create a shipment property of type `STRING` with the `isProfileName` parameter set to `Y`, if the `required` parameter is not specified. 
Profile name is required and cannot be empty ||
|| `200850000016` | Error occurs when trying to create a shipment property of type `STRING` with the `isProfileName` parameter set to `Y`, if the `required` parameter is not equal to `Y`. 
Profile name is required and cannot be empty ||
|| `200040300020` | Insufficient permissions to add shipment property ||
|| `100` | The `fields` parameter is not specified or is empty ||
|| `0` | Required fields are not provided ||
|| `0` | Other errors (e.g., fatal errors) ||
|#

{% include notitle [system errors](../../../_includes/system-errors.md) %}

## Continue Learning

- [{#T}](./index.md)
- [{#T}](./sale-shipment-property-update.md)
- [{#T}](./sale-shipment-property-get.md)
- [{#T}](./sale-shipment-property-list.md)
- [{#T}](./sale-shipment-property-delete.md)
- [{#T}](./sale-shipment-property-get-fields-by-type.md)
- [{#T}](../../../tutorials/sale/delivery-in-crm.md)
