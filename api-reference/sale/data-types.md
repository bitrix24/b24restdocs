# Data Types and Object Structure in the E-commerce REST API

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

{% if build == 'dev' %}

{% note alert "TO-DO _not exported to prod_" %}

- table sale_order, in the description **clients** needs a link for the method crm.ordercontactcompany.list (the method is not yet described, only a task has been set for developers to obtain information)

{% endnote %}

{% endif %}

E-commerce data types describe the identifiers and object structures used in the parameters and responses of the [`sale.*` Methods](./index.md#all-methods). This reference shows which objects an order consists of, how they reference each other, and the format in which each field is returned. Basic types such as `integer`, `string`, `datetime`, and others are listed in the article [Data Types in REST API](../data-types.md).

## How an Order Is Structured

The order [`sale_order`](#sale_order) is the main e-commerce object. It stores the customer, status, currency, and total amount. Products, delivery, payment, and customer data are stored in separate objects, and each of them references the order through the `orderId` field:

#|
|| **Object** | **What It Is** | **Methods** ||
|| [`sale_basket_item`](#sale_basket_item) | Basket item — a product or service in the order with its price and quantity | [sale.basketitem.*](./basket-item/index.md) ||
|| [`sale_order_shipment`](#sale_order_shipment) | Shipment — delivery of the order's products: delivery service, cost, and status | [sale.shipment.*](./shipment/index.md) ||
|| [`sale_order_payment`](#sale_order_payment) | Payment — a payment for the order: payment system, amount, and paid flag | [sale.payment.*](./payment/index.md) ||
|| [`sale_order_property_value`](#sale_order_property_value) | Order property value, such as the customer's name or phone number | [sale.propertyvalue.*](./property-value/index.md) ||
|#

The products included in a shipment are defined by its line items [`sale_order_shipment_item`](#sale_order_shipment_item): each one references a basket item through `basketId` and specifies how many units to ship. A property value references the property itself, [`sale_order_property`](#sale_order_property), through `orderPropsId`. The set of properties depends on the payer type [`sale_person_type`](#sale_person_type), such as an individual or a legal entity.

Payments are linked to shipments and products through separate binding objects. A payment-to-shipment binding [`sale_payment_item_shipment`](#sale_payment_item_shipment) stores the pair `paymentId` and `shipmentId`. A basket-item-to-payment binding [`sale_payment_item_basket`](#sale_payment_item_basket) stores `paymentId`, `basketId`, and the quantity `quantity` covered by this payment. The order's customer, a CRM contact or company, is returned in the order's `clients` field as [`sale_order_crm_client`](#sale_order_crm_client), and the source the order came from is returned in the `tradeBindings` field as [`sale_order_trade_binding`](#sale_order_trade_binding).

Other fields point to the store's reference data: `statusId` to the statuses [`sale_status`](#sale_status), the shipment's `deliveryId` to the delivery services [`sale_delivery_service`](#sale_delivery_service), and the payment's `paySystemId` to the payment systems [`sale_paysystem`](#sale_paysystem).

The [sale.order.get](./order/sale-order-get.md) method returns an order together with its nested objects. A sample response, trimmed down to the linking fields:

```json
{
  "order": {
    "id": 943,
    "personTypeId": 5,
    "statusId": "N",
    "price": 3500,
    "currency": "EUR",
    "payed": "N",
    "basketItems": [
      {
        "id": 1253,
        "orderId": 943,
        "name": "T-shirt, size M",
        "price": 1500,
        "quantity": 2
      }
    ],
    "shipments": [
      {
        "id": 1091,
        "orderId": 943,
        "deliveryId": 1,
        "deliveryName": "Courier Delivery",
        "priceDelivery": 500,
        "shipmentItems": [
          {
            "id": 1185,
            "orderDeliveryId": 1091,
            "basketId": 1253,
            "quantity": 2
          }
        ]
      }
    ],
    "payments": [
      {
        "id": 537,
        "orderId": 943,
        "paySystemId": 11,
        "sum": 3500,
        "paid": "N"
      }
    ],
    "propertyValues": [
      {
        "id": 10607,
        "orderPropsId": 39,
        "code": "FIO",
        "value": "Klaus Weber"
      }
    ]
  }
}
```

In this example, basket item `1253` is part of shipment `1091`: it is referenced by `basketId` in `shipmentItems`. The order total `price` is 3500: 3000 for two T-shirts and 500 for delivery from `priceDelivery`.

## Data Types

In the field tables, the type is written in one of three ways:

- `sale_order` — the entire object; its fields are described below in the table with the same name
- `sale_order.id` — the object identifier, that is, the value of its `id` field. For objects with uppercase fields, such as [`sale_paysystem`](#sale_paysystem), this is the `ID` field
- `sale_order_payment[]` — an array of objects

The tables describe object fields in cloud Bitrix24. In the on-premise version, the set of fields may differ: for example, a basket item has the internal fields `fuserId`, `lid`, and `module`. Which fields are returned in the response also depends on the method and on the `select` parameter, if the method accepts it.

If a field has no value, the method returns `null` or an empty string. An empty object, such as a property's `settings` or an order's `requisiteLink`, is returned as an empty array `[]`. Methods return empty lists differently:

- the order's `clients` and the basket item's `properties` and `reservations` are returned as `[]`
- the order's `basketItems`, `payments`, `shipments`, `propertyValues`, and `tradeBindings` are omitted from the response

The fields you can pass when creating and updating an object are listed by the `getFields` methods of each section, such as [sale.order.getFields](./order/sale-order-get-fields.md). For properties, there is the [sale.property.getFieldsByType](./property/sale-property-get-fields-by-type.md) method, and for a basket item with a catalog product, there is [sale.basketitem.getFieldsCatalogProduct](./basket-item/sale-basket-item-get-catalog-product-fields.md). Their response format is described in the [`rest_field_description`](#rest_field_description) structure.

This reference explains what the fields mean, their values, and how objects are linked. Call the `getFields` methods when you need to retrieve the current set of fields on a specific Bitrix24 programmatically: whether a field is required or read-only, and fields that are not listed in this reference.

### Object Identifiers

The identifiers below are returned in responses as integers, such as `1`, except for `sale_status.id` and `sale_lang.lid`, which are strings. Pass them in the same form. The "Where to Get" column lists the method that returns the identifiers.

#|
|| **Type** | **Description** | **Where to Get** ||
|| [`sale_order.id`](#sale_order) | Order identifier | [sale.order.list](./order/sale-order-list.md) ||
|| [`sale_basket_item.id`](#sale_basket_item) | Basket item identifier | [sale.basketitem.list](./basket-item/sale-basket-item-list.md) ||
|| [`sale_order_shipment.id`](#sale_order_shipment) | Shipment identifier | [sale.shipment.list](./shipment/sale-shipment-list.md) ||
|| [`sale_order_shipment_item.id`](#sale_order_shipment_item) | Shipment line item identifier | [sale.shipmentitem.list](./shipment-item/sale-shipment-item-list.md) ||
|| [`sale_order_payment.id`](#sale_order_payment) | Payment identifier | [sale.payment.list](./payment/sale-payment-list.md) ||
|| [`sale_payment_item_shipment.id`](#sale_payment_item_shipment) | Identifier of the payment binding to a shipment | [sale.paymentitemshipment.list](./payment-item-shipment/sale-payment-item-shipment-list.md) ||
|| [`sale_payment_item_basket.id`](#sale_payment_item_basket) | Identifier of the basket item binding to a payment | [sale.paymentitembasket.list](./payment-item-basket/sale-payment-item-basket-list.md) ||
|| [`sale_order_property.id`](#sale_order_property) | Order property identifier | [sale.property.list](./property/sale-property-list.md) ||
|| [`sale_order_property_value.id`](#sale_order_property_value) | Order property value identifier | [sale.propertyvalue.list](./property-value/sale-property-value-list.md) ||
|| [`sale_order_property_variant.id`](#sale_order_property_variant) | Property value variant identifier | [sale.propertyvariant.list](./property-variant/sale-property-variant-list.md) ||
|| [`sale_order_property_group.id`](#sale_order_property_group) | Property group identifier | [sale.propertygroup.list](./property-group/sale-property-group-list.md) ||
|| [`sale_shipment_property.id`](#sale_shipment_property) | Shipment property identifier | [sale.shipmentproperty.list](./shipment-property/sale-shipment-property-list.md) ||
|| [`sale_shipment_property_value.id`](#sale_shipment_property_value) | Shipment property value identifier | [sale.shipmentpropertyvalue.list](./shipment-property-value/sale-shipment-property-value-list.md) ||
|| [`sale_order_trade_platform.id`](#sale_order_trade_platform) | Trading platform identifier | [sale.tradePlatform.list](./trade-platform/sale-trade-platform-list.md) ||
|| [`sale_order_trade_binding.id`](#sale_order_trade_binding) | Identifier of the order binding to a source | [sale.tradeBinding.list](./trade-binding/sale-trade-binding-list.md) ||
|| [`sale_person_type.id`](#sale_person_type) | Payer type identifier | [sale.persontype.list](./person-type/sale-person-type-list.md) ||
|| [`sale_status.id`](#sale_status) | String identifier of the status, such as `DN` | [sale.status.list](./status/sale-status-list.md) ||
|| [`sale_lang.lid`](#sale_lang) | String identifier of the language, such as `de` | [sale.statusLang.getListLangs](./status-lang/sale-status-lang-get-list-langs.md) ||
|#

### Objects Without Their Own Identifier and Reference Objects

These types describe the entire object. For delivery services and payment systems, the identifier is the object's `ID` field. Delivery services, their handlers, and payment systems return `ID` as an integer. Payment system handlers return `ID` and `SORT` as strings, such as `"1"` and `"100"`.

#|
|| **Type** | **Description** | **Where to Get** ||
|| [`sale_status_lang`](#sale_status_lang) | Status localization | [sale.statusLang.list](./status-lang/sale-status-lang-list.md) ||
|| [`sale_order_property_relation`](#sale_order_property_relation) | Property binding to a display condition | [sale.propertyRelation.list](./property-relation/sale-property-relation-list.md) ||
|| [`sale_business_value_person_domain`](#sale_business_value_person_domain) | Mapping of a payer type to an individual or a legal entity | [sale.businessValuePersonDomain.list](./business-value-person-domain/sale-business-value-person-domain-list.md) ||
|| [`sale_delivery_handler`](#sale_delivery_handler) | Delivery service handler, a template from which delivery services are created | [sale.delivery.handler.list](./delivery/handler/sale-delivery-handler-list.md) ||
|| [`sale_delivery_service`](#sale_delivery_service) | Delivery service | [sale.delivery.getlist](./delivery/delivery/sale-delivery-get-list.md) ||
|| [`sale_delivery_extra_service`](#sale_delivery_extra_service) | Additional delivery service | [sale.delivery.extra.service.get](./delivery/extra-service/sale-delivery-extra-service-get.md) returns all services of the delivery service passed in `DELIVERY_ID` ||
|| [`sale_paysystem_handler`](#sale_paysystem_handler) | Payment system handler | [sale.paysystem.handler.list](../pay-system/sale-pay-system-handler-list.md) ||
|| [`sale_paysystem`](#sale_paysystem) | Payment system | [sale.paysystem.list](../pay-system/sale-pay-system-list.md) ||
|#

## Object Structure

Objects are listed in the order of the order schema:

- order and its links: [sale_order](#sale_order), [sale_order_crm_client](#sale_order_crm_client), [sale_order_trade_platform](#sale_order_trade_platform), [sale_order_trade_binding](#sale_order_trade_binding)
- basket: [sale_basket_item](#sale_basket_item), [sale_basket_item_property](#sale_basket_item_property), [sale_basket_item_reservation](#sale_basket_item_reservation)
- shipments: [sale_order_shipment](#sale_order_shipment), [sale_order_shipment_item](#sale_order_shipment_item)
- payments and bindings: [sale_order_payment](#sale_order_payment), [sale_payment_item_shipment](#sale_payment_item_shipment), [sale_payment_item_basket](#sale_payment_item_basket)
- properties and values: [sale_order_property](#sale_order_property), [sale_order_property_group](#sale_order_property_group), [sale_order_property_variant](#sale_order_property_variant), [sale_order_property_relation](#sale_order_property_relation), [sale_order_property_value](#sale_order_property_value), [sale_order_property_value_file_value](#sale_order_property_value_file_value), [sale_shipment_property](#sale_shipment_property), [sale_shipment_property_value](#sale_shipment_property_value)
- reference data: [sale_person_type](#sale_person_type), [sale_business_value_person_domain](#sale_business_value_person_domain), [sale_status](#sale_status), [sale_status_lang](#sale_status_lang), [sale_lang](#sale_lang)
- delivery: [sale_delivery_handler](#sale_delivery_handler), [sale_delivery_handler_settings](#sale_delivery_handler_settings), [sale_delivery_handler_settings_config_item](#sale_delivery_handler_settings_config_item), [sale_delivery_handler_profile](#sale_delivery_handler_profile), [sale_delivery_service](#sale_delivery_service), [sale_delivery_config_value_item](#sale_delivery_config_value_item), [sale_delivery_extra_service](#sale_delivery_extra_service), [sale_delivery_extra_service_enum_item](#sale_delivery_extra_service_enum_item)
- payment systems: [sale_paysystem_handler](#sale_paysystem_handler), [sale_paysystem](#sale_paysystem)

### sale_order

#|
|| **Value**
`type` | **Description** ||
|| **id**
[`integer`](../data-types.md) | Identifier of the order ||
|| **lid**
[`string`](../data-types.md) | Identifier of the site to which the order belongs. In cloud Bitrix24, use `s1` ||
|| **dateInsert**
[`datetime`](../data-types.md) | Date of order creation ||
|| **dateUpdate**
[`datetime`](../data-types.md) | Date of order update ||
|| **personTypeId**
[`sale_person_type.id`](#sale_person_type) | Identifier of the payer type ||
|| **personTypeXmlId**
[`string`](../data-types.md) | External identifier of the payer type ||
|| **statusId**
[`sale_status.id`](#sale_status) | Identifier of the status ||
|| **empStatusId**
[`user`](../data-types.md#standart-objects) | Identifier of the user who changed the order status ||
|| **dateStatus**
[`datetime`](../data-types.md) | Date of changing the status ||
|| **marked**
[`string`](../data-types.md) | Indicates that the order is marked as problematic. Bitrix24 sets the value `Y` automatically if a warning occurred while saving the order. The reason is recorded in the `reasonMarked` field. Possible values:
- `Y` — yes
- `N` — no ||
|| **dateMarked**
[`datetime`](../data-types.md) | Date of marking the order ||
|| **empMarkedId**
[`user`](../data-types.md#standart-objects) | Identifier of the user who set the marking ||
|| **reasonMarked**
[`string`](../data-types.md) | Reason for marking the order ||
|| **price**
[`double`](../data-types.md) | Order total, including delivery ||
|| **discountValue**
[`double`](../data-types.md) | Value of the discount ||
|| **taxValue**
[`double`](../data-types.md) | Tax amount for the order ||
|| **userDescription**
[`string`](../data-types.md) | Customer's comment on the order ||
|| **additionalInfo**
[`string`](../data-types.md) | Additional information. Deprecated field, not used ||
|| **comments**
[`string`](../data-types.md) | Manager's comment on the order ||
|| **companyId**
[`integer`](../data-types.md) | Identifier of the company from the e-commerce module ||
|| **responsibleId**
[`user`](../data-types.md#standart-objects) | Identifier of the user responsible for the order ||
|| **recurringId**
[`string`](../data-types.md) | Identifier of the subscription renewal ||
|| **lockedBy**
[`string`](../data-types.md) | Relevant only for the on-premise version.

Identifier of the user who locked the order. The order is locked in the admin panel when the user opens the detail form of the order ||
|| **dateLock**
[`datetime`](../data-types.md) | Date of locking ||
|| **recountFlag**
[`string`](../data-types.md) | Recount flag. Deprecated field, not used. Possible values:
- `Y` — yes
- `N` — no ||
|| **affiliateId**
[`integer`](../data-types.md) | Relevant only for the on-premise version. Identifier of the affiliate ||
|| **updated1c**
[`string`](../data-types.md) | Whether the order was updated through an ERP:
- `Y` — yes
- `N` — no ||
|| **orderTopic**
[`string`](../data-types.md) | Order topic. Deprecated field, not used ||
|| **xmlId**
[`string`](../data-types.md) | External identifier ||
|| **statusXmlId**
[`string`](../data-types.md) | External identifier of the status ||
|| **id1c**
[`string`](../data-types.md) | Identifier in the ERP ||
|| **version**
[`integer`](../data-types.md) | Document version ||
|| **version1c**
[`string`](../data-types.md) | Version in the ERP ||
|| **externalOrder**
[`string`](../data-types.md) | Whether the order is from an external system or not. Possible values:
- `Y` — yes
- `N` — no ||
|| **canceled**
[`string`](../data-types.md) | Whether the order was canceled:
- `Y` — yes
- `N` — no ||
|| **dateCanceled**
[`datetime`](../data-types.md) | Date of cancellation ||
|| **empCanceledId**
[`user`](../data-types.md#standart-objects) | Identifier of the user who canceled the order ||
|| **reasonCanceled**
[`string`](../data-types.md) | Reason for cancellation ||
|| **userId**
[`user`](../data-types.md#standart-objects) | Identifier of the client ||
|| **currency**
[`string`](../data-types.md) | Currency. The list of currencies can be obtained through the method [crm.currency.list](../crm/currency/crm-currency-list.md) ||
|| **accountNumber**
[`string`](../data-types.md) | Order number ||
|| **payed**
[`string`](../data-types.md) | Whether the order is paid. The order field is named `payed`, while the similar payment field is `paid`. Possible values:
- `Y` — yes
- `N` — no ||
|| **deducted**
[`string`](../data-types.md) | Whether the order is shipped. Deprecated field: Bitrix24 calculates it when saving the order and sets `Y` if all non-empty shipments of the order are shipped. Check the state of individual shipments in the `deducted` field of the [sale_order_shipment](#sale_order_shipment) object. Possible values:
- `Y` — yes
- `N` — no ||
|| **basketItems**
[`sale_basket_item[]`](#sale_basket_item) | Items in the order basket ||
|| **clients**
[`sale_order_crm_client[]`](#sale_order_crm_client) | CRM contacts and companies linked to the order ||
|| **payments**
[`sale_order_payment[]`](#sale_order_payment) | Payments of the order ||
|| **shipments**
[`sale_order_shipment[]`](#sale_order_shipment) | Shipments of the order ||
|| **propertyValues**
[`sale_order_property_value[]`](#sale_order_property_value) | Values of the order properties. In the order response, they are returned without the `orderId` field ||
|| **requisiteLink**
[`object`](../data-types.md) | Requisites selected for the order:
- `requisiteId` and `bankDetailId` — the client's requisite and bank requisite
- `mcRequisiteId` and `mcBankDetailId` — your company's requisite and bank requisite

Links of requisites to CRM objects are returned by the method [crm.requisite.link.list](../crm/requisites/links/crm-requisite-link-list.md); for orders, [entity_type_id = 14](../crm/data-types.md#object_type) ||
|| **tradeBindings**
[`sale_order_trade_binding[]`](#sale_order_trade_binding) | Trading platforms of the order ||
|#

### sale_order_crm_client

#|
|| **Value**
`type` | **Description** ||
|| **id**
[`integer`](../data-types.md) | Identifier of the binding ||
|| **entityId**
[`integer`](../data-types.md) | Identifier of the CRM object ||
|| **entityTypeId**
[`integer`](../data-types.md) | Identifier of the [CRM object type](../crm/data-types.md#object_type) ||
|| **isPrimary**
[`string`](../data-types.md) | Indicates the primary client.

Possible values:
- `Y` — yes
- `N` — no ||
|| **orderId**
[`sale_order.id`](#sale_order) | Identifier of the order ||
|| **roleId**
[`integer`](../data-types.md) | Client role in the order. Deprecated field, not used ||
|| **sort**
[`integer`](../data-types.md) | Sorting ||
|#

### sale_order_trade_platform

#|
|| **Value**
`type` | **Description** ||
|| **id**
[`integer`](../data-types.md) | Identifier of the trading platform ||
|| **code**
[`string`](../data-types.md) | Code of the trading platform ||
|| **active**
[`string`](../data-types.md) | Whether the trading platform is active. Possible values:

- `Y` — yes
- `N` — no ||
|| **name**
[`string`](../data-types.md) | Name of the trading platform ||
|| **description**
[`string`](../data-types.md) | Description of the trading platform ||
|| **settings**
[`string`](../data-types.md) | Settings of the trading platform in serialized form ||
|| **catalogSectionTabClassName**
[`string`](../data-types.md) | Class for processing the tab in the catalog section settings ||
|| **class**
[`string`](../data-types.md) | Class of the trading platform ||
|| **xmlId**
[`string`](../data-types.md) | External identifier ||
|#

### sale_order_trade_binding
#|
|| **Value**
`type` | **Description** ||
|| **id**
[`integer`](../data-types.md) | Identifier of the binding ||
|| **xmlId**
[`string`](../data-types.md) | External identifier of the binding ||
|| **externalOrderId**
[`string`](../data-types.md) | Order number in the external system ||
|| **orderId**
[`sale_order.id`](#sale_order) | Identifier of the order ||
|| **tradingPlatformId**
[`string`](../data-types.md) | Identifier of the trading platform [`sale_order_trade_platform`](#sale_order_trade_platform). In the binding, it is returned as a string, such as `"7"`, although the platform `id` in [sale.tradePlatform.list](./trade-platform/sale-trade-platform-list.md) is a number ||
|| **tradingPlatformXmlId**
[`string`](../data-types.md) | External identifier of the trading platform ||
|| **params**
[`string`](../data-types.md) | Parameters in serialized form ||
|#

### sale_basket_item

#|
|| **Value**
`type` | **Description** ||
|| **id**
[`integer`](../data-types.md) | Identifier of the basket item ||
|| **orderId**
[`sale_order.id`](#sale_order) | Identifier of the order ||
|| **sort**
[`integer`](../data-types.md) | Position in the list of order items ||
|| **productId**
[`integer`](../data-types.md) | Identifier of the product. Equals `0` for a custom line without a catalog product, for example, if the item was added by the [sale.basketitem.add](./basket-item/sale-basket-item-add.md) method with `productId` = `0` ||
|| **price**
[`double`](../data-types.md) | Price of the product including discounts and markups ||
|| **customPrice**
[`string`](../data-types.md) | Whether the price is specified manually:
- `Y` — yes
- `N` — no ||
|| **currency**
[`string`](../data-types.md) | Currency of the price. Must match the currency of the order. The list of currencies can be obtained using the method [crm.currency.list](../crm/currency/crm-currency-list.md), detailed information about the currency can be obtained using the method [crm.currency.get](../crm/currency/crm-currency-get.md) ||
|| **quantity**
[`double`](../data-types.md) | Quantity ||
|| **xmlId**
[`string`](../data-types.md) | External code of the basket item for synchronization with external systems, such as an ERP.

If it is not passed, Bitrix24 generates it automatically ||
|| **dateInsert**
[`datetime`](../data-types.md) | Date of adding the basket item ||
|| **dateUpdate**
[`datetime`](../data-types.md) | Date of updating the basket item ||
|| **properties**
[`sale_basket_item_property[]`](#sale_basket_item_property) | Properties of the basket item ||
|| **name**
[`string`](../data-types.md) | Name of the product ||
|| **basePrice**
[`double`](../data-types.md) | Price of the product without discounts and markups.

The equation `basePrice = price + discountPrice` always holds ||
|| **discountPrice**
[`double`](../data-types.md) | Amount of the final discount/markup. For markup, the value is negative ||
|| **weight**
[`double`](../data-types.md) | Weight in grams.

For on-premise versions, the unit of weight measurement is specified in the settings of the e-commerce module (sale) ||
|| **dimensions**
[`string`](../data-types.md) | Dimensions of the product in millimeters.

The field is either empty or contains a serialized array with keys:
- `WIDTH` — width
- `HEIGHT` — height
- `LENGTH` — length ||
|| **measureCode**
[`string`](../data-types.md) | Unit of measure code ||
|| **measureName**
[`string`](../data-types.md) | Name of the unit of measure ||
|| **canBuy**
[`string`](../data-types.md) | Is the product available for purchase:
- `Y` — yes
- `N` — no ||
|| **vatRate**
[`double`](../data-types.md) | Tax rate as a fraction of one: `0.1` means 10 %. Can be equal to `null` (“No VAT” — in case VAT rates are used) ||
|| **vatIncluded**
[`string`](../data-types.md) | Is the tax included in the price:
- `Y` — yes
- `N` — no ||
|| **barcodeMulti**
[`string`](../data-types.md) | Field available only when inventory accounting is enabled. Indicates whether the barcode is unique. Possible values:
- `Y` — yes
- `N` — no

Filling this field manually for catalog products is not recommended ||
|| **type**
[`integer`](../data-types.md) | Type of the item. Does not correspond to the type of product in the catalog. Possible values:
- `1` — set
- `2` — service
- `null` — any other

Setting this value manually is not recommended ||
|| **catalogXmlId**
[`string`](../data-types.md) | External identifier of the catalog for synchronization with external systems, such as an ERP ||
|| **productXmlId**
[`string`](../data-types.md) | External identifier of the product for synchronization with external systems, such as an ERP ||
|| **reservations**
[`sale_basket_item_reservation[]`](#sale_basket_item_reservation) | Reservations of the basket item ||
|#

### sale_basket_item_property

#|
|| **Value**
`type` | **Description** ||
|| **id**
[`integer`](../data-types.md) | Identifier of the basket item property ||
|| **basketId**
[`sale_basket_item.id`](#sale_basket_item) | Identifier of the basket item the property belongs to ||
|| **name**
[`string`](../data-types.md) | Name of the property, up to 255 characters ||
|| **value**
[`string`](../data-types.md) | Value of the property, up to 255 characters ||
|| **code**
[`string`](../data-types.md) | Symbolic code of the property, up to 255 characters. Bitrix24 does not check the code for uniqueness. For catalog lines, Bitrix24 adds service properties with the codes `CATALOG.XML_ID` and `PRODUCT.XML_ID` ||
|| **sort**
[`integer`](../data-types.md) | Sort order of the property within the line. Default is `100` ||
|| **xmlId**
[`string`](../data-types.md) | External code of the property, up to 255 characters. If it is not passed on creation, Bitrix24 generates a code like `bx_6b1a627972130` ||
|#

### sale_basket_item_reservation

#|
|| **Value**
`type` | **Description** ||
|| **id**
[`integer`](../data-types.md) | Identifier of the reservation ||
|| **basketId**
[`sale_basket_item.id`](#sale_basket_item) | Identifier of the basket item reservation ||
|| **storeId**
[`integer`](../data-types.md) | Identifier of the warehouse ||
|| **quantity**
[`double`](../data-types.md) | Quantity ||
|| **dateReserve**
[`datetime`](../data-types.md) | Date of reservation ||
|| **dateReserveEnd**
[`datetime`](../data-types.md) | Date of reservation end ||
|| **reservedBy**
[`user`](../data-types.md#standart-objects) | Identifier of the user who added the reservation ||
|#

### sale_order_shipment

#|
|| **Value**
`type` | **Description** ||
|| **id**
[`integer`](../data-types.md) | Identifier of the shipment ||
|| **dateInsert**
[`datetime`](../data-types.md) | Date of creating the shipment ||
|| **orderId**
[`sale_order.id`](#sale_order) | Identifier of the order ||
|| **accountNumber**
[`string`](../data-types.md) | Shipment number in the format `<order number>/<sequence number>`, such as `2069/2` ||
|| **allowDelivery**
[`string`](../data-types.md) | Indicator of delivery permission.

Possible values:
- `Y` — yes (delivery allowed)
- `N` — no (delivery not allowed) ||
|| **dateAllowDelivery**
[`datetime`](../data-types.md) | Date of the last change of the `allowDelivery` value, both to `Y` and to `N`. A new shipment is created with the value `N`, so the field is also filled in when a shipment is created with `Y`. If the shipment was created with `N` and the value has not changed, `null` ||
|| **empAllowDeliveryId**
[`user`](../data-types.md#standart-objects) | User who last changed the `allowDelivery` value. Filled in in the same cases as `dateAllowDelivery`, otherwise `null` ||
|| **deducted**
[`string`](../data-types.md) | Indicates whether the shipment has been shipped.

Possible values:
- `Y` — yes (shipped)
- `N` — no (not shipped) ||
|| **dateDeducted**
[`datetime`](../data-types.md) | Date of the last change of the `deducted` value, both to `Y` and to `N`, including when a shipment is canceled. A new shipment is created with the value `N`, so the field is also filled in when a shipment is created with `Y`. If the shipment was created with `N` and the value has not changed, `null` ||
|| **empDeductedId**
[`user`](../data-types.md#standart-objects) | User who last changed the `deducted` value. Filled in in the same cases as `dateDeducted`, otherwise `null` ||
|| **reasonUndoDeducted**
[`string`](../data-types.md) | Reason for canceling the shipment deduction. Deprecated field, not used ||
|| **system**
[`string`](../data-types.md) | Indicates a system shipment.

REST methods do not return system shipments, so the value is always `N` ||
|| **deliveryId**
[`sale_delivery_service.id`](#sale_delivery_service) | Identifier of the delivery service ||
|| **deliveryName**
[`string`](../data-types.md) | Name of the delivery service ||
|| **deliveryXmlId**
[`string`](../data-types.md) | External identifier of the delivery service. If there is no value, an empty string ||
|| **statusId**
[`sale_status.id`](#sale_status) | Identifier of the delivery status, such as `DN` ||
|| **statusXmlId**
[`string`](../data-types.md) | External identifier of the delivery status. If there is no value, an empty string ||
|| **canceled**
[`string`](../data-types.md) | Indicates a canceled shipment. Deprecated field, not used: it is read-only, a new shipment receives the value `N`, and REST methods do not change it.

Possible values:
- `Y` — yes
- `N` — no ||
|| **dateCanceled**
[`datetime`](../data-types.md) | Date and time of shipment cancellation. Deprecated field, not used ||
|| **empCanceledId**
[`user`](../data-types.md#standart-objects) | User who changed the canceled flag of the shipment `canceled`. Deprecated field, not used ||
|| **marked**
[`string`](../data-types.md) | Indicates a problematic shipment.

Possible values:
- `Y` — yes
- `N` — no ||
|| **dateMarked**
[`datetime`](../data-types.md) | Date when the shipment was marked as problematic, that is, when the `marked` flag was set to `Y`. The value is retained when the flag is cleared. If the shipment has not been marked, `null` ||
|| **reasonMarked**
[`string`](../data-types.md) | Reason for marking the shipment. If there is no reason, an empty string ||
|| **empMarkedId**
[`user`](../data-types.md#standart-objects) | User who set the marking flag to `Y`. If the shipment has not been marked, `null` ||
|| **deliveryDocDate**
[`datetime`](../data-types.md) | Date of the shipment document. If the date has not been set, `null` ||
|| **deliveryDocNum**
[`string`](../data-types.md) | Number of the shipment document ||
|| **trackingNumber**
[`string`](../data-types.md) | Identifier of the shipment ||
|| **trackingDescription**
[`string`](../data-types.md) | Description of the shipment status ||
|| **trackingLastCheck**
[`string`](../data-types.md) | Time of the last status check. The method returns the field as a string. If the status has not been checked, an empty string ||
|| **trackingStatus**
[`string`](../data-types.md) | Status of the shipment ||
|| **currency**
[`string`](../data-types.md) | Currency of the shipment, matches the order currency ||
|| **customPriceDelivery**
[`string`](../data-types.md) | Indicates that the delivery cost was set manually rather than calculated by the delivery service. How the field affects `priceDelivery` and `basePriceDelivery` is described on the pages of the [sale.shipment.add](./shipment/sale-shipment-add.md) and [sale.shipment.update](./shipment/sale-shipment-update.md) methods.

Possible values:
- `Y` — the cost is set manually
- `N` — the cost is not set manually: it is taken from `basePriceDelivery` or calculated by the delivery service ||
|| **basePriceDelivery**
[`double`](../data-types.md) | Base delivery cost (without discounts/markups) ||
|| **priceDelivery**
[`double`](../data-types.md) | Delivery cost ||
|| **discountPrice**
[`double`](../data-types.md) | Discount on delivery. If there is no discount, `0`. The field is not returned in the [sale.shipment.add](./shipment/sale-shipment-add.md) response ||
|| **comments**
[`string`](../data-types.md) | Manager's comment ||
|| **companyId**
[`integer`](../data-types.md) | Identifier of the company from the e-commerce module. The value is saved without checking that the company exists.

Defaults to the order's company; if the order has no company, `null` ||
|| **responsibleId**
[`user`](../data-types.md#standart-objects) | Identifier of the user responsible for the shipment ||
|| **dateResponsibleId**
[`datetime`](../data-types.md) | Date of the last change of `responsibleId`. Filled in already when the shipment is created, including when the responsible person is taken from the order ||
|| **empResponsibleId**
[`user`](../data-types.md#standart-objects) | User who assigned the responsible person. For a shipment created via REST, the user on whose behalf the create method was called ||
|| **xmlId**
[`string`](../data-types.md) | External identifier of the shipment.

Can be used to synchronize the shipment with an external system ||
|| **externalDelivery**
[`string`](../data-types.md) | Indicates a shipment uploaded from an external system, such as an ERP.

Possible values:
- `Y` — yes
- `N` — no ||
|| **id1c**
[`string`](../data-types.md) | Identifier of the shipment in the ERP ||
|| **updated1c**
[`string`](../data-types.md) | Indicates that the shipment has been synchronized with the ERP. Possible values:
- `Y` — yes
- `N` — no ||
|| **version1c**
[`string`](../data-types.md) | Version of the shipment document in the ERP, if the shipment was updated from the ERP ||
|| **shipmentItems**
[`sale_order_shipment_item[]`](#sale_order_shipment_item) | Array of products in the shipment line items. If there are no products, an empty array `[]` ||
|#

### sale_order_shipment_item

#|
|| **Value**
`type` | **Description** ||
|| **id**
[`integer`](../data-types.md) | Identifier of the shipment line item ||
|| **orderDeliveryId**
[`sale_order_shipment.id`](#sale_order_shipment) | Identifier of the shipment ||
|| **basketId**
[`sale_basket_item.id`](#sale_basket_item) | Identifier of the basket item ||
|| **quantity**
[`double`](../data-types.md) | Quantity of the product in the shipment ||
|| **reservedQuantity**
[`double`](../data-types.md) | Reserved quantity of the product ||
|| **xmlId**
[`string`](../data-types.md) | External identifier.

Can be used to synchronize the current product position of the delivery with a similar position in an external system ||
|| **dateInsert**
[`datetime`](../data-types.md) | Date the product was added to the shipment ||
|#

### sale_order_payment

#|
|| **Value**
`type` | **Description** ||
|| **id**
[`integer`](../data-types.md) | Identifier of the payment ||
|| **orderId**
[`sale_order.id`](#sale_order) | Identifier of the order ||
|| **paySystemXmlId**
[`string`](../data-types.md) | External identifier of the payment system ||
|| **paySystemIsCash**
[`string`](../data-types.md) | Payment type of the payment system, as in the `IS_CASH` field of the [`sale_paysystem`](#sale_paysystem) object:
- `N` — cashless
- `Y` — cash
- `A` — acquiring operation ||
|| **accountNumber**
[`string`](../data-types.md) | System number of the payment ||
|| **paid**
[`string`](../data-types.md) | Whether the payment has been made. The payment field is named `paid`, while the similar order field is `payed`. Possible values:
- `Y` — yes
- `N` — no ||
|| **datePaid**
[`datetime`](../data-types.md) | Date of payment ||
|| **empPaidId**
[`user`](../data-types.md#standart-objects) | User who made the payment ||
|| **paySystemId**
[`sale_paysystem.id`](#sale_paysystem) | Identifier of the payment system ||
|| **psStatus**
[`string`](../data-types.md) | Status of the payment system transaction — whether the order has been successfully paid (for payment systems that allow automatic retrieval of data on orders processed through them):
- `Y` — yes
- `N` — no ||
|| **psStatusCode**
[`string`](../data-types.md) | Code of the payment system transaction status ||
|| **psStatusDescription**
[`string`](../data-types.md) | Description of the payment system transaction status ||
|| **psStatusMessage**
[`string`](../data-types.md) | Message of the payment system transaction status ||
|| **psSum**
[`double`](../data-types.md) | Amount of the payment system transaction ||
|| **psCurrency**
[`string`](../data-types.md) | Currency of the payment system ||
|| **psResponseDate**
[`datetime`](../data-types.md) | Date of the payment system response ||
|| **payVoucherNum**
[`string`](../data-types.md) | Number of the payment document ||
|| **payVoucherDate**
[`datetime`](../data-types.md) | Date of the payment document ||
|| **datePayBefore**
[`datetime`](../data-types.md) | Date by which the invoice must be paid. Only the date is saved, the time is reset to zero, for example, `2026-12-20T00:00:00+01:00` ||
|| **dateBill**
[`datetime`](../data-types.md) | Date of invoice issuance ||
|| **xmlId**
[`string`](../data-types.md) | External identifier ||
|| **sum**
[`double`](../data-types.md) | Amount of the payment ||
|| **currency**
[`string`](../data-types.md) | Currency of the payment ||
|| **paySystemName**
[`string`](../data-types.md) | Name of the payment system ||
|| **companyId**
[`integer`](../data-types.md) | Identifier of the company that will receive the payment ||
|| **payReturnNum**
[`string`](../data-types.md) | Number of the return document ||
|| **priceCod**
[`double`](../data-types.md) | Cost of payment upon delivery (used, for example, for cash on delivery) ||
|| **payReturnDate**
[`date`](../data-types.md) | Date of the return document ||
|| **empReturnId**
[`user`](../data-types.md#standart-objects) | Identifier of the user who performed the return ||
|| **payReturnComment**
[`string`](../data-types.md) | Comment on the return ||
|| **responsibleId**
[`user`](../data-types.md#standart-objects) | Identifier of the user responsible for the payment ||
|| **empResponsibleId**
[`user`](../data-types.md#standart-objects) | Identifier of the user who appointed the responsible person ||
|| **dateResponsibleId**
[`datetime`](../data-types.md) | Date of appointing the responsible person ||
|| **isReturn**
[`string`](../data-types.md) | Whether a return was made:
- `N` — no
- `Y` — yes, to the customer's internal account
- `P` — yes, through the payment system used for the payment ||
|| **comments**
[`string`](../data-types.md) | Comments on the payment ||
|| **updated1c**
[`string`](../data-types.md) | Whether the payment was updated through an ERP:
- `Y` — yes
- `N` — no ||
|| **id1c**
[`string`](../data-types.md) | Identifier in the ERP ||
|| **version1c**
[`string`](../data-types.md) | Version of the payment document from the ERP ||
|| **externalPayment**
[`string`](../data-types.md) | Indicates an external payment. Possible values:
- `Y` — yes
- `F` — yes, the payment was uploaded from the ERP together with the order
- `N` — no ||
|| **psInvoiceId**
[`string`](../data-types.md) | Identifier of the payment in the payment system ||
|| **marked**
[`string`](../data-types.md) | Indicates a problematic payment. Possible values:
- `Y` — yes
- `N` — no ||
|| **reasonMarked**
[`string`](../data-types.md) | Reason for marking ||
|| **dateMarked**
[`datetime`](../data-types.md) | Date of marking the payment ||
|| **empMarkedId**
[`user`](../data-types.md#standart-objects) | Identifier of the user who marked the payment ||
|#

### sale_payment_item_shipment

#|
|| **Value**
`type` | **Description** ||
|| **id**
[`integer`](../data-types.md) | Identifier of the payment binding to the shipment ||
|| **shipmentId**
[`sale_order_shipment.id`](#sale_order_shipment) | Identifier of the shipment. After the shipment is deleted, the binding remains, and the field keeps the identifier of the deleted shipment ||
|| **paymentId**
[`sale_order_payment.id`](#sale_order_payment) | Identifier of a payment of the same order as the shipment ||
|| **xmlId**
[`string`](../data-types.md) | External identifier of the binding. If it is not passed on creation, Bitrix24 generates a value like `bx_6b1a62a4c0417`. If the value is cleared with an empty string in [sale.paymentitemshipment.update](./payment-item-shipment/sale-payment-item-shipment-update.md), `null` ||
|| **dateInsert**
[`datetime`](../data-types.md) | Date of adding the payment binding to the shipment ||
|#

### sale_payment_item_basket

#|
|| **Value**
`type` | **Description** ||
|| **id**
[`integer`](../data-types.md) | Identifier of the basket item binding to the payment ||
|| **paymentId**
[`sale_order_payment.id`](#sale_order_payment) | Identifier of the payment ||
|| **basketId**
[`sale_basket_item.id`](#sale_basket_item) | Identifier of the basket item ||
|| **quantity**
[`double`](../data-types.md) | Quantity of the product ||
|| **xmlId**
[`string`](../data-types.md) | External identifier of the record ||
|| **dateInsert**
[`datetime`](../data-types.md) | Date of adding the basket item binding to the payment ||
|#

### sale_order_property

#|
|| **Value**
`type` | **Description** ||
|| **id**
[`integer`](../data-types.md) | Identifier of the order property ||
|| **personTypeId**
[`sale_person_type.id`](#sale_person_type) | Identifier of the payer type ||
|| **propsGroupId**
[`sale_order_property_group.id`](#sale_order_property_group) | Identifier of the property group ||
|| **name**
[`string`](../data-types.md) | Name of the order property ||
|| **type**
[`string`](../data-types.md) | Type of the order property.

Possible values:
- `STRING`
- `Y/N`
- `NUMBER`
- `ENUM`
- `FILE`
- `DATE`
- `LOCATION`
- `ADDRESS` ||
|| **code**
[`string`](../data-types.md) | Character code of the order property ||
|| **active**
[`string`](../data-types.md) | Indicates whether the order property is active.

Possible values:
- `Y` — yes
- `N` — no ||
|| **util**
[`string`](../data-types.md) | Indicates a service order property. Service properties are not displayed in the public part.

Possible values:
- `Y` — yes
- `N` — no ||
|| **userProps**
[`string`](../data-types.md) | Indicates whether the order property is included in the customer profile.

Possible values:
- `Y` — yes
- `N` — no ||
|| **isFiltered**
[`string`](../data-types.md) | Indicates whether the order property is available in the filter on the order list page.

Possible values:
- `Y` — yes
- `N` — no ||
|| **sort**
[`integer`](../data-types.md) | Sorting ||
|| **description**
[`string`](../data-types.md) | Description of the order property ||
|| **required**
[`string`](../data-types.md) | Indicates whether filling in the order property value is mandatory.

Possible values:
- `Y` — yes
- `N` — no ||
|| **multiple**
[`string`](../data-types.md) | Indicates a multiple order property. For multiple properties, it is possible to specify multiple values.

Possible values:
- `Y` — yes
- `N` — no ||
|| **xmlId**
[`string`](../data-types.md) | External identifier of the order property ||
|| **defaultValue**
[`any`](../data-types.md) | Default value of the order property: a string or a number.

For multiple order properties (`multiple`), an array of values is supported ||
|| **settings**
[`object`](../data-types.md) | Settings of the property. Their structure is described in the `settings` parameter of the method [sale.property.add](./property/sale-property-add.md) ||
|| **isProfileName**
[`string`](../data-types.md) | The property value is used as the user's profile name.

Possible values:
- `Y` — yes
- `N` — no

Relevant only for order properties of type `STRING` ||
|| **isPayer**
[`string`](../data-types.md) | The property value is used as the payer's name.

Possible values:
- `Y` — yes
- `N` — no

Relevant only for order properties of type `STRING` ||
|| **isEmail**
[`string`](../data-types.md) | The property value is used as an e-mail, for example, when registering a new user during checkout.

Possible values:
- `Y` — yes
- `N` — no

Relevant only for order properties of type `STRING` ||
|| **isPhone**
[`string`](../data-types.md) | The property value is used as a phone number.

Possible values:
- `Y` — yes
- `N` — no

Relevant only for order properties of type `STRING` ||
|| **isZip**
[`string`](../data-types.md) | The property value is used as a postal code.

Possible values:
- `Y` — yes
- `N` — no

Relevant only for order properties of type `STRING` ||
|| **isAddress**
[`string`](../data-types.md) | The property value is used as an address.

Possible values:
- `Y` — yes
- `N` — no

Relevant only for order properties of type `STRING` ||
|| **isLocation**
[`string`](../data-types.md) | The property value is used as the buyer's location for calculating delivery costs.

Possible values:
- `Y` — yes
- `N` — no

Relevant only for order properties of type `LOCATION` ||
|| **isLocation4tax**
[`string`](../data-types.md) | The property value is used as the buyer's location for determining tax rates.

Possible values:
- `Y` — yes
- `N` — no

Relevant only for order properties of type `LOCATION` ||
|| **inputFieldLocation**
[`string`](../data-types.md) | Relevant only for order properties of type `LOCATION`. Deprecated field, not used ||
|| **isAddressFrom**
[`string`](../data-types.md) | The property value is used as the address from which the order is picked up, for calculating delivery costs.

Possible values:
- `Y` — yes
- `N` — no

Relevant only for order properties of type `ADDRESS` ||
|| **isAddressTo**
[`string`](../data-types.md) | The property value is used as the address to which the order is delivered, for calculating delivery costs.

Possible values:
- `Y` — yes
- `N` — no

Relevant only for order properties of type `ADDRESS` ||
|#

### sale_order_property_group

#|
|| **Value**
`type` | **Description** ||
|| **id**
[`integer`](../data-types.md) | Identifier of the property group ||
|| **name**
[`string`](../data-types.md) | Name of the property group that the customer sees during checkout ||
|| **personTypeId**
[`sale_person_type.id`](#sale_person_type) | Identifier of the payer type the group belongs to. It cannot be changed after the group is created ||
|| **sort**
[`integer`](../data-types.md) | Display order of the group among the groups of the payer type. Default is `100`. The value `0` and a non-numeric value are saved as `0`, and method responses return `null` ||
|#

### sale_order_property_variant

#|
|| **Value**
`type` | **Description** ||
|| **id**
[`integer`](../data-types.md) | Identifier of the property value variant ||
|| **name**
[`string`](../data-types.md) | Name of the property value variant ||
|| **value**
[`string`](../data-types.md) | Code of the property value variant ||
|| **orderPropsId**
[`sale_order_property.id`](#sale_order_property) | Identifier of the property ||
|| **description**
[`string`](../data-types.md) | Description of the property value variant ||
|| **sort**
[`integer`](../data-types.md) | Sorting ||
|#

### sale_order_property_relation

Binding of an order property to a display condition. The objects are returned by [sale.propertyRelation.list](./property-relation/sale-property-relation-list.md) and created by [sale.propertyRelation.add](./property-relation/sale-property-relation-add.md).

#|
|| **Value**
`type` | **Description** ||
|| **entityId**
[`integer`](../data-types.md) | Identifier of the object to which the property is bound ||
|| **entityType**
[`string`](../data-types.md) | Type of the object:

- `P` — payment system
- `D` — delivery
- `L` — landing
- `T` — trading platform ||
|| **propertyId**
[`sale_order_property.id`](#sale_order_property) | Identifier of the property ||
|#

### sale_order_property_value

#|
|| **Value**
`type` | **Description** ||
|| **id**
[`integer`](../data-types.md) | Identifier of the property value ||
|| **name**
[`string`](../data-types.md) | Name of the property ||
|| **orderId**
[`sale_order.id`](#sale_order) | Identifier of the order ||
|| **code**
[`string`](../data-types.md) | Character code of the property. If the property has no code, `null` ||
|| **value**
[`any`](../data-types.md) | Value of the property. The format depends on the property type: a string, an array of values, or a file object [`sale_order_property_value_file_value`](#sale_order_property_value_file_value). The formats for each type are described in the `propertyValues` parameter of the [sale.propertyvalue.modify](./property-value/sale-property-value-modify.md) method.

If the value is empty, `null` ||
|| **orderPropsId**
[`sale_order_property.id`](#sale_order_property) | Identifier of the property ||
|| **orderPropsXmlId**
[`string`](../data-types.md) | External identifier of the order property ||
|#

### sale_order_property_value_file_value

#|
|| **Value**
`type` | **Description** ||
|| **id**
[`string`](../data-types.md) | Identifier of the file ||
|| **contentType**
[`string`](../data-types.md) | MIME type of the file ||
|| **description**
[`string`](../data-types.md) | Description of the file ||
|| **externalId**
[`string`](../data-types.md) | External identifier of the file ||
|| **fileName**
[`string`](../data-types.md) | Name of the file ||
|| **fileSize**
[`string`](../data-types.md) | Size of the file in bytes, e.g., `"18"` ||
|| **handlerId**
[`string`](../data-types.md) | Internal identifier of the file storage ||
|| **meta**
[`string`](../data-types.md) | Internal file metadata ||
|| **moduleId**
[`string`](../data-types.md) | Module affiliation ||
|| **originalName**
[`string`](../data-types.md) | Original name of the file ||
|| **src**
[`string`](../data-types.md) | Address of the file. In cloud Bitrix24, it is a full URL, e.g., `https://cdn-com.bitrix24.com/...`. The address can also be returned as a path from the site root, e.g., `/upload/...` ||
|| **subdir**
[`string`](../data-types.md) | Subdirectory where the file is located on disk ||
|| **timestampX**
[`string`](../data-types.md) | Date of the file record change ||
|| **versionOriginalId**
[`string`](../data-types.md) | Version of the file ||
|| **width**
[`string`](../data-types.md) | Width of the image in pixels (relevant only for image files) ||
|| **height**
[`string`](../data-types.md) | Height of the image in pixels (relevant only for image files) ||
|#

### sale_shipment_property

Shipment property. Its fields, their types, and the allowed property types are exactly the same as in [sale_order_property](#sale_order_property): the [sale.shipmentproperty.*](./shipment-property/index.md) methods return and accept the same set of fields as [sale.property.*](./property/index.md), and [sale.shipmentproperty.getFieldsByType](./shipment-property/sale-shipment-property-get-fields-by-type.md) returns the same fields as [sale.property.getFieldsByType](./property/sale-property-get-fields-by-type.md).

The only difference is the purpose: a shipment property is filled in for each shipment of the order rather than for the order as a whole. Its values are stored in the [sale_shipment_property_value](#sale_shipment_property_value) object and are changed by the [sale.shipmentpropertyvalue.*](./shipment-property-value/index.md) methods.

### sale_shipment_property_value

#|
|| **Value**
`type` | **Description** ||
|| **id**
[`integer`](../data-types.md) | Identifier of the property value ||
|| **name**
[`string`](../data-types.md) | Name of the property ||
|| **shipmentId**
[`sale_order_shipment.id`](#sale_order_shipment) | Identifier of the shipment ||
|| **code**
[`string`](../data-types.md) | Character code of the property. If the property has no code, `null` ||
|| **value**
[`any`](../data-types.md) | Value of the property. The formats for each property type are described in the `value` parameter of the [sale.shipmentpropertyvalue.modify](./shipment-property-value/sale-shipment-property-value-modify.md#value) method:
- a string for most property types
- an array of strings for a multiple property
- an address object with the keys `fieldcollection`, `id`, `languageid`, `latitude`, `longitude`, `links` for a property of type `ADDRESS`

If the value is empty, `null` ||
|| **shipmentPropsId**
[`sale_shipment_property.id`](#sale_shipment_property) | Identifier of the property ||
|| **shipmentPropsXmlId**
[`string`](../data-types.md) | External code of the shipment property ||
|#

### sale_person_type

#|
|| **Value**
`type` | **Description** ||
|| **id**
[`integer`](../data-types.md) | Identifier of the payer type. Read-only ||
|| **name**
[`string`](../data-types.md) | Name of the payer type, such as `Individual`. Required when creating and updating ||
|| **code**
[`string`](../data-types.md) | Character code of the payer type, unique across all types. System types have the codes `CRM_CONTACT` and `CRM_COMPANY`. If no code is set, `null` ||
|| **sort**
[`string`](../data-types.md) | Sorting. Returned as a string, such as `"100"`. Default is `"150"` ||
|| **active**
[`string`](../data-types.md) | Indicates whether the payer type is active:
- `Y` — active
- `N` — inactive

Default is `Y` ||
|| **xmlId**
[`string`](../data-types.md) | External identifier for synchronizing the payer type with an external system. If not set, `null` ||
|#

### sale_business_value_person_domain

#|
|| **Value**
`type` | **Description** ||
|| **personTypeId**
[`sale_person_type.id`](#sale_person_type) | Identifier of the payer type ||
|| **domain**
[`string`](../data-types.md) | Value corresponding to the payer type: individual or legal entity. Possible values:

- `I` — individual
- `E` — legal entity

The value is used to export orders to an ERP and by business meanings — settings that map order data to payment system fields ||
|#

### sale_status

#|
|| **Value**
`type` | **Description** ||
|| **id**
[`string`](../data-types.md) | Character identifier of the status ||
|| **type**
[`string`](../data-types.md) | Type of status:
- `O` — order status
- `D` — delivery status ||
|| **notify**
[`string`](../data-types.md) | Indicates whether to send an email to the user when the order or shipment transitions to this status:
- `Y` — notify
- `N` — do not notify ||
|| **color**
[`string`](../data-types.md) | HEX color code of the status (e.g., `#FF0000`) ||
|| **sort**
[`integer`](../data-types.md) | Sorting ||
|| **xmlId**
[`string`](../data-types.md) | External identifier of the status ||
|#

### sale_status_lang

#|
|| **Value**
`type` | **Description** ||
|| **statusId**
[`sale_status.id`](#sale_status) | Character identifier of the status ||
|| **lid**
[`sale_lang.lid`](#sale_lang) | Identifier of the language ||
|| **name**
[`string`](../data-types.md) | Name of the status ||
|| **description**
[`string`](../data-types.md) | Description of the status ||
|#

### sale_lang

A language for which a status localization can be set. An array of these objects is returned by [sale.statusLang.getListLangs](./status-lang/sale-status-lang-get-list-langs.md), and the `lid` identifier is passed to the [sale.statusLang.*](./status-lang/index.md) methods.

#|
|| **Value**
`type` | **Description** ||
|| **active**
[`string`](../data-types.md) | Indicates whether the language is active. Possible values:
- `Y` — active
- `N` — inactive ||
|| **lid**
[`string`](../data-types.md) | Character identifier of the language ||
|| **name**
[`string`](../data-types.md) | Name of the language ||
|#

### sale_delivery_handler

#|
|| **Value**
`type` | **Description** ||
|| **ID**
[`integer`](../data-types.md) | Identifier of the delivery service handler.

Identifiers of delivery service handlers can be obtained using the method [sale.delivery.handler.list](./delivery/handler/sale-delivery-handler-list.md) ||
|| **NAME**
[`string`](../data-types.md) | Name of the delivery service handler ||
|| **CODE**
[`string`](../data-types.md) | Character code of the delivery service handler ||
|| **SORT**
[`integer`](../data-types.md) | Sorting ||
|| **DESCRIPTION**
[`string`](../data-types.md) | Description of the delivery service handler ||
|| **SETTINGS**
[`sale_delivery_handler_settings`](#sale_delivery_handler_settings) | Object containing information about the delivery service settings ||
|| **PROFILES**
[`sale_delivery_handler_profile[]`](#sale_delivery_handler_profile) | Array containing the list of delivery profiles ||
|#

### sale_delivery_handler_settings

#|
|| **Value**
`type` | **Description** ||
|| **CALCULATE_URL**
[`string`](../data-types.md) | URL for calculating delivery costs.

Bitrix24 sends parcel data to this address: what to deliver, where, and how. The response must return the delivery cost.

The request and response format is described on the webhook page [Delivery Cost Calculation](./delivery/webhooks/calculate.md) ||
|| **CREATE_DELIVERY_REQUEST_URL**
[`string`](../data-types.md) | URL for creating a delivery order.

Bitrix24 sends parcel data to this address: what to deliver, where, and how. Use this data to place an order with the delivery service.

The request and response format is described on the webhook page [Creating a Delivery Order](./delivery/webhooks/create-delivery-request.md) ||
|| **CANCEL_DELIVERY_REQUEST_URL**
[`string`](../data-types.md) | URL for canceling a delivery order.

Bitrix24 sends to this address the identifiers of the delivery service `DELIVERY_ID` and of the transport request `REQUEST_ID` to be canceled.

The request and response format is described on the webhook page [Canceling a Delivery Order](./delivery/webhooks/cancel-delivery-request.md) ||
|| **HAS_CALLBACK_TRACKING_SUPPORT**
[`string`](../data-types.md) | Indicates whether the delivery service will send notifications about the status of the delivery order (see the method [sale.delivery.request.sendmessage](./delivery/delivery-request/sale-delivery-request-send-message.md)).

If support is enabled, a delivery activity is created for the manager when delivery is ordered. Delivery status changes are posted to this activity.

Possible values:

- `Y` — support exists
- `N` — no support ||
|| **CONFIG**
[`sale_delivery_handler_settings_config_item[]`](#sale_delivery_handler_settings_config_item) | Array of objects with available settings for the delivery service created using this handler ||
|#

### sale_delivery_handler_settings_config_item

#|
|| **Value**
`type` | **Description** ||
|| **TYPE**
[`string`](../data-types.md) | Type of the setting field.

Possible values:

- `STRING` — string
- `Y/N` — checkbox (yes / no)
- `NUMBER` — number
- `ENUM` — list
- `DATE` — date
- `LOCATION` — location ||
|| **CODE**
[`string`](../data-types.md) | Character code of the setting ||
|| **NAME**
[`string`](../data-types.md) | Name of the setting ||
|| **OPTIONS**
[`object`](../data-types.md) | Options for selection in a setting of type `ENUM`. An object in which the key is the option code and the value is its name, for example:

```json
{
    "Option1Code": "Option1Value",
    "Option2Code": "Option2Value",
    "Option3Code": "Option3Value"
}
```

The field is not used for settings of other types ||
|#

### sale_delivery_handler_profile

A delivery service handler profile. It is returned in the `PROFILES` field of the [sale_delivery_handler](#sale_delivery_handler) object in the [sale.delivery.handler.list](./delivery/handler/sale-delivery-handler-list.md) response and is passed to [sale.delivery.handler.add](./delivery/handler/sale-delivery-handler-add.md) and [sale.delivery.handler.update](./delivery/handler/sale-delivery-handler-update.md).

#|
|| **Value**
`type` | **Description** ||
|| **NAME**
[`string`](../data-types.md) | Name of the delivery service handler profile ||
|| **CODE**
[`string`](../data-types.md) | Character code of the delivery service handler profile ||
|| **DESCRIPTION**
[`string`](../data-types.md) | Description of the delivery service handler profile ||
|#

### sale_delivery_service

#|
|| **Value**
`type` | **Description** ||
|| **ID**
[`integer`](../data-types.md) | Identifier of the delivery service.

Identifiers of delivery services can be obtained using the method [sale.delivery.getlist](./delivery/delivery/sale-delivery-get-list.md) ||
|| **PARENT_ID**
[`integer`](../data-types.md) | Identifier of the parent delivery service.

Identifiers of delivery services can be obtained using the method [sale.delivery.getlist](./delivery/delivery/sale-delivery-get-list.md) ||
|| **NAME**
[`string`](../data-types.md) | Name of the delivery service ||
|| **CURRENCY**
[`string`](../data-types.md) | Character code of the currency of the delivery service ||
|| **DESCRIPTION**
[`string`](../data-types.md) | Description of the delivery service ||
|| **SORT**
[`integer`](../data-types.md) | Sorting ||
|| **ACTIVE**
[`string`](../data-types.md) | Indicates whether the delivery service is active.

Possible values:

- `Y` — active
- `N` — inactive ||
|| **LOGOTYPE**
[`integer`](../data-types.md) | Logo file identifier or `null` ||
|#

### sale_delivery_config_value_item

A delivery service setting value. An array of these objects is returned by [sale.delivery.config.get](./delivery/delivery/sale-delivery-config-get.md) and accepted by [sale.delivery.config.update](./delivery/delivery/sale-delivery-config-update.md) in the `CONFIG` parameter.

#|
|| **Value**
`type` | **Description** ||
|| **CODE**
[`string`](../data-types.md) | Character code of the setting ||
|| **VALUE**
[`any`](../data-types.md) | Value of the setting ||
|#

### sale_delivery_extra_service

#|
|| **Value**
`type` | **Description** ||
|| **ID**
[`integer`](../data-types.md) | Identifier of the additional delivery service. In the [sale.delivery.extra.service.get](./delivery/extra-service/sale-delivery-extra-service-get.md) response, it is returned as a string, such as `"128"`.

Identifiers of delivery services can be obtained using the method [sale.delivery.extra.service.get](./delivery/extra-service/sale-delivery-extra-service-get.md) ||
|| **TYPE**
[`string`](../data-types.md) | Type of the service.

Possible values:

- `enum` — list (selecting an option from a pre-formed list)
- `checkbox` — single service (e.g., delivery to the door)
- `quantity` — quantitative service (e.g., required number of loaders) ||
|| **NAME**
[`string`](../data-types.md) | Name of the service ||
|| **ACTIVE**
[`string`](../data-types.md) | Indicates whether the service is active.

Possible values:
- `Y` — active
- `N` — inactive ||
|| **CODE**
[`string`](../data-types.md) | Character code of the service ||
|| **SORT**
[`integer`](../data-types.md) | Sorting. Returned as a string in the response, such as `"100"` ||
|| **DESCRIPTION**
[`string`](../data-types.md) | Description of the service ||
|| **PRICE**
[`double`](../data-types.md) | Cost of the service in the currency of the delivery service, or `null`. Returned only for services of type **single service** (`checkbox`) and **quantitative service** (`quantity`) ||
|| **ITEMS**
[`sale_delivery_extra_service_enum_item[]`](#sale_delivery_extra_service_enum_item) | List of options available for selection.

Field relevant only for services of type **list** (`enum`) ||
|#

### sale_delivery_extra_service_enum_item

A selectable option of an additional service of type **list** (`enum`). It is returned in the `ITEMS` field of the [sale_delivery_extra_service](#sale_delivery_extra_service) object in the [sale.delivery.extra.service.get](./delivery/extra-service/sale-delivery-extra-service-get.md) response and is passed to [sale.delivery.extra.service.add](./delivery/extra-service/sale-delivery-extra-service-add.md) and [sale.delivery.extra.service.update](./delivery/extra-service/sale-delivery-extra-service-update.md).

#|
|| **Value**
`type` | **Description** ||
|| **TITLE**
[`string`](../data-types.md) | Name of the option in the list ||
|| **CODE**
[`string`](../data-types.md) | Character code of the option in the list ||
|| **PRICE**
[`double`](../data-types.md) | Cost of the service when selecting this option in the currency of the delivery service, or `null` if no cost is set ||
|#

### sale_paysystem_handler

#|
|| **Value**
`type` | **Description** ||
|| **ID**
[`string`](../data-types.md) | Identifier of the payment system handler. Returned as a string, such as `"1"` ||
|| **NAME**
[`string`](../data-types.md) | Name of the handler ||
|| **CODE**
[`string`](../data-types.md) | Code of the handler ||
|| **SORT**
[`string`](../data-types.md) | Sorting. Returned as a string, such as `"100"` ||
|| **SETTINGS**
[`object`](../data-types.md) | Settings of the handler. The structure corresponds to that specified when adding the handler through [sale.paysystem.handler.add](../pay-system/sale-pay-system-handler-add.md) in the `SETTINGS` parameter ||
|#

### sale_paysystem

#|
|| **Value**
`type` | **Description** ||
|| **ID**
[`integer`](../data-types.md) | Identifier of the payment system. This value is passed in the payment's `paySystemId` ||
|| **NAME**
[`string`](../data-types.md) | Name of the payment system ||
|| **DESCRIPTION**
[`string`](../data-types.md) | Description of the payment system ||
|| **XML_ID**
[`string`](../data-types.md) | External identifier of the payment system ||
|| **PERSON_TYPE_ID**
[`sale_person_type.id`](#sale_person_type) | Identifier of the payer type ||
|| **ACTION_FILE**
[`string`](../data-types.md) | For REST payment systems, this is the code of the REST handler specified when adding the handler using the method [sale.paysystem.handler.add](../pay-system/sale-pay-system-handler-add.md).

For system payment systems, this is the code of the system payment system handler ||
|| **RESULT_FILE**
[`string`](../data-types.md) | Service field of legacy handlers. For REST payment systems, it returns `null` ||
|| **HAVE_PAYMENT**
[`string`](../data-types.md) | Service flag: the handler has a payment scenario. Possible values: `Y`, `N`. For REST payment systems — `N` ||
|| **HAVE_ACTION**
[`string`](../data-types.md) | Service flag of legacy handlers: an `action.php` action file exists. Possible values: `Y`, `N`. For REST payment systems — `N` ||
|| **HAVE_RESULT**
[`string`](../data-types.md) | Service flag: the handler can check the payment status. Possible values: `Y`, `N`. For REST payment systems — `N` ||
|| **HAVE_PREPAY**
[`string`](../data-types.md) | Service flag: the handler supports prepayment. Possible values: `Y`, `N`. For REST payment systems — `N` ||
|| **HAVE_PRICE**
[`string`](../data-types.md) | Service flag: the handler calculates the payment cost. Possible values: `Y`, `N`. For REST payment systems — `N` ||
|| **HAVE_RESULT_RECEIVE**
[`string`](../data-types.md) | Service flag: the handler receives notifications from the payment service about the payment result. Possible values: `Y`, `N`. For REST payment systems — `Y` ||
|| **ACTIVE**
[`string`](../data-types.md) | Indicates whether the payment system is active. Possible values:
- `Y` — yes
- `N` — no ||
|| **ENTITY_REGISTRY_TYPE**
[`string`](../data-types.md) | Binding of the payment system:
- `ORDER` — value for store orders, deals, smart processes
- `CRM_INVOICE` — value for CRM invoices
- `CRM_QUOTE` — value for CRM estimates ||
|| **NEW_WINDOW**
[`string`](../data-types.md) | Indicates the "Open in a new window" setting. Possible values:
- `Y` — yes
- `N` — no ||
|| **ALLOW_EDIT_PAYMENT**
[`string`](../data-types.md) | Indicates the "Allow automatic payment recalculation" setting. Possible values:
- `Y` — yes
- `N` — no ||
|| **AUTO_CHANGE_1C**
[`string`](../data-types.md) | Indicates the "Allow automatic payment change when importing from an ERP" setting. Possible values:
- `Y` — yes
- `N` — no ||
|| **CAN_PRINT_CHECK**
[`string`](../data-types.md) | Indicates the "Allow printing checks" setting. Possible values:
- `Y` — yes
- `N` — no ||
|| **ENCODING**
[`string`](../data-types.md) | Setting "Encoding". Possible values: `windows-1251`, `utf-8`, `iso-8859-1`.

Not used for REST handlers ||
|| **IS_CASH**
[`string`](../data-types.md) | Type of payment. Possible values:
- `N` — cashless
- `Y` — cash
- `A` — acquiring operation ||
|| **PSA_NAME**
[`string`](../data-types.md) | Title of the payment system ||
|| **PS_MODE**
[`string`](../data-types.md) | Operating mode of the payment system for handlers that support multiple operating modes ||
|| **SORT**
[`integer`](../data-types.md) | Sorting ||
|| **TARIFF**
[`string`](../data-types.md) | Not used ||
|#

## Objects Used in Responses

### rest_field_description

#|
|| **Value**
`type` | **Description** ||
|| **isImmutable**
[`boolean`](../data-types.md) | Indicates a field that cannot be changed after creation.

The value of such a field can be passed when creating the object but cannot be changed during an update ||
|| **isReadOnly**
[`boolean`](../data-types.md) | Indicates a read-only field.

The value of such a field is generated by Bitrix24, so you do not need to pass it when adding or updating the object ||
|| **isRequired**
[`boolean`](../data-types.md) | Indicates whether the field is required for add or update operations ||
|| **type**
[`string`](../data-types.md) | Data type of the field values. Possible values:
- `integer`
- `double`
- `string`
- `char`
- `list`
- `text`
- `file`
- `date`
- `datetime`
- `datatype`
- `productproperty`
- `any` — the value format depends on other settings, such as the property type ||
|| **fields**
[`object`](../data-types.md) | Descriptions of nested fields in the same `rest_field_description` format. Returned for fields of the composite type `datatype`, such as `settings` in the response of [sale.property.getFieldsByType](./property/sale-property-get-fields-by-type.md) ||
|#