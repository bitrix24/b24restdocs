# How to Change Product Custom Field Values

> Scope: [`catalog`](../../api-reference/scopes/permissions.md)
>
> Who can execute the methods: to complete the entire scenario, you need the strictest of the listed permissions — "Edit product"
>
> - [catalog.product.list](../../api-reference/catalog/product/catalog-product-list.md) and [catalog.product.get](../../api-reference/catalog/product/catalog-product-get.md) — a user with one of the "View product catalog", "View catalog products", or "Edit selling price" permissions and permission to read products in the information block
> - [catalog.productProperty.list](../../api-reference/catalog/product-property/catalog-product-property-list.md) — a user with permission to view the catalog
> - [catalog.productPropertyEnum.list](../../api-reference/catalog/product-property-enum/catalog-product-property-enum-list.md) — a user with the "View product catalog" permission
> - [catalog.product.update](../../api-reference/catalog/product/catalog-product-update.md) — a user with the "Edit product" permission and one of the following permissions: "View product catalog", "View catalog products", or "Edit selling price"

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../ai-tools/mcp.md) and the [AI agent rules](../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

Product custom fields in the catalog are stored as Commercial catalog properties. Property values can be changed using the [catalog.product.update](../../api-reference/catalog/product/catalog-product-update.md) method. As a result, the single-value list property of the product gets a new option, and the multiple-value one gets a new set of options. You can see this in the product card and in the response of the [catalog.product.get](../../api-reference/catalog/product/catalog-product-get.md) method.

The scenario consists of five steps. First, you need the product identifier and its current values, then the identifiers of the properties and their list options — only then can you build `fields` for the update.

1. Find a product using the [catalog.product.list](../../api-reference/catalog/product/catalog-product-list.md) method
2. Retrieve the product using the [catalog.product.get](../../api-reference/catalog/product/catalog-product-get.md) method
3. Find product properties using the [catalog.productProperty.list](../../api-reference/catalog/product-property/catalog-product-property-list.md) method
4. Retrieve list property values using the [catalog.productPropertyEnum.list](../../api-reference/catalog/product-property-enum/catalog-product-property-enum-list.md) method
5. Update property values using the [catalog.product.update](../../api-reference/catalog/product/catalog-product-update.md) method

## Prepare the Data

To perform this example, you need:

- an inbound webhook with scope `catalog`
- the Commercial catalog identifier `iblockId`. This can be obtained using the [catalog.catalog.list](../../api-reference/catalog/catalog/catalog-catalog-list.md) method

In this example, two properties are being changed:

- a single-value list property `singlePropertyId`
- a multiple-value list property `multiplePropertyId`

Both properties and their list options must already exist in the catalog, and the single-value property must have at least two options. You will obtain the property and list option identifiers in steps 3 and 4.

## 1. Find a Product

Call [catalog.product.list](../../api-reference/catalog/product/catalog-product-list.md) with a filter by `iblockId`. In `select`, pass `id`, `iblockId`, and `name` to select the product for update and display the name in diagnostics.

{% include [Note on examples](../../_includes/examples.md) %}

{% list tabs %}

- JS

    ```js
    // npm install @bitrix24/b24jssdk
    import { B24Hook } from '@bitrix24/b24jssdk'

    const $b24 = B24Hook.fromWebhookUrl(process.env.B24_HOOK)
    // B24_HOOK = 'https://your-domain.bitrix24.com/rest/USER_ID/TOKEN/'

    async function call(method, params) {
        const response = await $b24.actions.v2.call.make({ method, params })

        if (!response.isSuccess) {
            throw new Error(response.getErrorMessages().join('; '))
        }

        return response.getData().result
    }

    async function getProducts(iblockId) {
        const result = await call('catalog.product.list', {
            select: ['id', 'iblockId', 'name'],
            filter: {
                iblockId: iblockId,
                active: 'Y',
            },
            order: {
                id: 'ASC',
            },
            start: 0,
        })

        return result.products
    }
    ```

- Python

    ```python
    # pip install b24pysdk
    from b24pysdk import BitrixWebhook

    token = BitrixWebhook(
        domain="your-domain.bitrix24.com",
        webhook_token="USER_ID/TOKEN",
    )

    def call_method(method: str, params: dict):
        return token.call_method(method, params)["result"]

    def get_products(iblock_id: int):
        result = call_method("catalog.product.list", {
            "select": ["id", "iblockId", "name"],
            "filter": {
                "iblockId": iblock_id,
                "active": "Y",
            },
            "order": {
                "id": "ASC",
            },
            "start": 0,
        })

        return result["products"]
    ```


- PHP

    ```php
    <?php
    // composer require bitrix24/b24phpsdk:"^3.0"
    require_once 'vendor/autoload.php';

    use Bitrix24\SDK\Services\ServiceBuilderFactory;

    $webhookUrl = 'https://your-domain.bitrix24.com/rest/USER_ID/TOKEN/';
    $b24 = ServiceBuilderFactory::createServiceBuilderFromWebhook($webhookUrl);

    function callMethod($b24, string $method, array $params): array
    {
        return $b24->core
            ->call($method, $params)
            ->getResponseData()
            ->getResult();
    }

    function getProducts($b24, int $iblockId): array
    {
        $result = callMethod($b24, 'catalog.product.list', [
            'select' => ['id', 'iblockId', 'name'],
            'filter' => [
                'iblockId' => $iblockId,
                'active' => 'Y',
            ],
            'order' => [
                'id' => 'ASC',
            ],
            'start' => 0,
        ]);

        return $result['products'];
    }
    ```
- Rust

    ```rust
    let result: Value = client.call_json("catalog.product.list", &json!({
        "select": ["id", "iblockId", "name"],
        "filter": {"iblockId": 23, "active": "Y"},
        "order": {"id": "ASC"},
        "start": 0
    })).await?;
    ```

{% endlist %}

Shortened response:

```json
{
    "result": {
        "products": [
            {
                "id": 1243,
                "iblockId": 23,
                "name": "Monitor"
            }
        ]
    },
    "total": 1
}
```

Save `result.products[].id`. The product identifier will be required to retrieve current property values and to update the product.

The method returns products page by page. This example uses the first page, up to 50 products. If your catalog contains more products, iterate through the pages using the `start` parameter.

## 2. Retrieve the Product

Call [catalog.product.get](../../api-reference/catalog/product/catalog-product-get.md) and pass the product `id`.

{% list tabs %}

- JS

    ```js
    async function getProduct(productId) {
        const result = await call('catalog.product.get', {
            id: productId,
        })

        return result.product
    }
    ```

- Python

    ```python
    def get_product(product_id: int):
        result = call_method("catalog.product.get", {
            "id": product_id,
        })

        return result["product"]
    ```


- PHP

    ```php
    function getProduct($b24, int $productId): array
    {
        $result = callMethod($b24, 'catalog.product.get', [
            'id' => $productId,
        ]);

        return $result['product'];
    }
    ```
- Rust

    ```rust
    let result: Value = client.call_json("catalog.product.get", &json!({"id": std::env::var("PRODUCT_ID")?.parse::<u64>()?})).await?;
    ```

{% endlist %}

Shortened response:

```json
{
    "result": {
        "product": {
            "id": 1243,
            "iblockId": 23,
            "name": "Monitor",
            "property258": {
                "value": "433",
                "valueId": "9743"
            },
            "property259": [
                {
                    "value": "439",
                    "valueId": "9744"
                },
                {
                    "value": "443",
                    "valueId": "9745"
                }
            ]
        }
    }
}
```

`result.product.propertyN` contains the current property values: `value` is the list option identifier, and `valueId` is the identifier of the value record. The example passes `valueId` in step 5 in the method's format, but for list properties it does not affect the result. If the property is empty and returns `null`, pass only `value`.

## 3. Find Product Properties

Call [catalog.productProperty.list](../../api-reference/catalog/product-property/catalog-product-property-list.md) using a filter for the `iblockId` from the "Prepare the Data" section. For list properties, the `propertyType` field is equal to `L`. The field `multiple` indicates whether the property is single or multiple.

`catalog.product.update` treats a single-value list property with exactly one list option as a checkbox. `catalog.productProperty.list` returns `userType: null` for such a property, so you can recognize a checkbox only by the number of options in step 4. A checkbox is updated with `Y` or `N` values rather than a list option identifier: any other value clears the property.

```json
{
    "fields": {
        "property295": {
            "value": "Y"
        }
    }
}
```

Next, the example uses standard list properties: a single-value one with two or more options and a multiple-value one. Their values are passed as list option identifiers.

{% list tabs %}

- JS

    ```js
    async function getProductProperties(iblockId) {
        const result = await call('catalog.productProperty.list', {
            select: ['id', 'iblockId', 'name', 'propertyType', 'userType', 'multiple'],
            filter: {
                iblockId: iblockId,
                propertyType: 'L',
            },
            order: {
                id: 'ASC',
            },
            start: 0,
        })

        return result.productProperties
    }
    ```

- Python

    ```python
    def get_product_properties(iblock_id: int):
        result = call_method("catalog.productProperty.list", {
            "select": ["id", "iblockId", "name", "propertyType", "userType", "multiple"],
            "filter": {
                "iblockId": iblock_id,
                "propertyType": "L",
            },
            "order": {
                "id": "ASC",
            },
            "start": 0,
        })

        return result["productProperties"]
    ```


- PHP

    ```php
    function getProductProperties($b24, int $iblockId): array
    {
        $result = callMethod($b24, 'catalog.productProperty.list', [
            'select' => ['id', 'iblockId', 'name', 'propertyType', 'userType', 'multiple'],
            'filter' => [
                'iblockId' => $iblockId,
                'propertyType' => 'L',
            ],
            'order' => [
                'id' => 'ASC',
            ],
            'start' => 0,
        ]);

        return $result['productProperties'];
    }
    ```
- Rust

    ```rust
    let result: Value = client.call_json("catalog.productProperty.list", &json!({
        "select": ["id", "iblockId", "name", "propertyType", "userType", "multiple"],
        "filter": {"iblockId": 23, "propertyType": "L"},
        "order": {"id": "ASC"},
        "start": 0
    })).await?;
    ```

{% endlist %}

Short response:

```json
{
    "result": {
        "productProperties": [
            {
                "id": 258,
                "iblockId": 23,
                "name": "Color",
                "propertyType": "L",
                "userType": null,
                "multiple": "N"
            },
            {
                "id": 259,
                "iblockId": 23,
                "name": "Package contents",
                "propertyType": "L",
                "userType": null,
                "multiple": "Y"
            }
        ]
    },
    "total": 2
}
```

Retain `result.productProperties[].id` of the selected properties. The property ID is required for the field name `propertyN` in the [catalog.product.update](../../api-reference/catalog/product/catalog-product-update.md) method, for example `property258`.

## 4. Retrieve List Property Values

Call [catalog.productPropertyEnum.list](../../api-reference/catalog/product-property-enum/catalog-product-property-enum-list.md) for each property.

{% list tabs %}

- JS

    ```js
    async function getPropertyEnumValues(propertyId) {
        const result = await call('catalog.productPropertyEnum.list', {
            select: ['id', 'propertyId', 'value', 'sort'],
            filter: {
                propertyId: propertyId,
            },
            order: {
                id: 'ASC',
            },
            start: 0,
        })

        return result.productPropertyEnums
    }
    ```

- Python

    ```python
    def get_property_enum_values(property_id: int):
        result = call_method("catalog.productPropertyEnum.list", {
            "select": ["id", "propertyId", "value", "sort"],
            "filter": {
                "propertyId": property_id,
            },
            "order": {
                "id": "ASC",
            },
            "start": 0,
        })

        return result["productPropertyEnums"]
    ```


- PHP

    ```php
    function getPropertyEnumValues($b24, int $propertyId): array
    {
        $result = callMethod($b24, 'catalog.productPropertyEnum.list', [
            'select' => ['id', 'propertyId', 'value', 'sort'],
            'filter' => [
                'propertyId' => $propertyId,
            ],
            'order' => [
                'id' => 'ASC',
            ],
            'start' => 0,
        ]);

        return $result['productPropertyEnums'];
    }
    ```
- Rust

    ```rust
    let result: Value = client.call_json("catalog.productPropertyEnum.list", &json!({
        "select": ["id", "propertyId", "value", "sort"],
        "filter": {"propertyId": 258},
        "order": {"id": "ASC"},
        "start": 0
    })).await?;
    ```

{% endlist %}

Short response:

```json
{
    "result": {
        "productPropertyEnums": [
            {
                "id": 433,
                "propertyId": 258,
                "value": "Red",
                "sort": 500
            },
            {
                "id": 435,
                "propertyId": 258,
                "value": "Blue",
                "sort": 500
            }
        ]
    },
    "total": 2
}
```

Retain `result.productPropertyEnums[].id` for the required list options. These identifiers must be passed in `value` when updating a list property. If a single-value property returns one option, it is a checkbox: choose another property or pass `Y` and `N`.

The update method does not check that an option belongs to the property: an option identifier of another property does not cause an error and is not written, while the previous property values are deleted. Pass only the `id` values from the response for this property.

## 5. Update Property Values

Call [catalog.product.update](../../api-reference/catalog/product/catalog-product-update.md). Pass the properties in `fields` in `propertyN` format, where `N` is the property identifier.

For a single property, pass an object:

```json
{
    "valueId": "9743",
    "value": 435
}
```

For a multiple property, pass an array of objects with all the options the product should keep. The method deletes the current values of the list property and writes the passed list entirely: an option that is not in the request is deleted, even if you previously passed its `valueId`.

{% list tabs %}

- JS

    ```js
    function buildPropertyUpdateFields(product, singlePropertyId, singleEnumId, multiplePropertyId, multipleEnumIds) {
        const singlePropertyName = `property${singlePropertyId}`
        const multiplePropertyName = `property${multiplePropertyId}`

        const fields = {
            [singlePropertyName]: {
                valueId: product[singlePropertyName]?.valueId,
                value: singleEnumId,
            },
            [multiplePropertyName]: multipleEnumIds.map((enumId, index) => ({
                valueId: product[multiplePropertyName]?.[index]?.valueId,
                value: enumId,
            })),
        }

        return fields
    }

    async function updateProductProperties(productId, fields) {
        const result = await call('catalog.product.update', {
            id: productId,
            fields: fields,
        })

        return result.element
    }
    ```

- Python

    ```python
    def build_property_update_fields(
        product: dict,
        single_property_id: int,
        single_enum_id: int,
        multiple_property_id: int,
        multiple_enum_ids: list,
    ):
        single_property_name = f"property{single_property_id}"
        multiple_property_name = f"property{multiple_property_id}"

        current_multiple_values = product.get(multiple_property_name) or []
        multiple_values = []
        for index, enum_id in enumerate(multiple_enum_ids):
            current_value = current_multiple_values[index] if index < len(current_multiple_values) else {}
            multiple_values.append({
                "valueId": current_value.get("valueId"),
                "value": enum_id,
            })

        return {
            single_property_name: {
                "valueId": (product.get(single_property_name) or {}).get("valueId"),
                "value": single_enum_id,
            },
            multiple_property_name: multiple_values,
        }

    def update_product_properties(product_id: int, fields: dict):
        result = call_method("catalog.product.update", {
            "id": product_id,
            "fields": fields,
        })

        return result["element"]
    ```


- PHP

    ```php
    function buildPropertyUpdateFields(
        array $product,
        int $singlePropertyId,
        int $singleEnumId,
        int $multiplePropertyId,
        array $multipleEnumIds
    ): array {
        $singlePropertyName = 'property' . $singlePropertyId;
        $multiplePropertyName = 'property' . $multiplePropertyId;

        $multipleValues = [];
        foreach ($multipleEnumIds as $index => $enumId) {
            $multipleValues[] = [
                'valueId' => $product[$multiplePropertyName][$index]['valueId'] ?? null,
                'value' => $enumId,
            ];
        }

        return [
            $singlePropertyName => [
                'valueId' => $product[$singlePropertyName]['valueId'] ?? null,
                'value' => $singleEnumId,
            ],
            $multiplePropertyName => $multipleValues,
        ];
    }

    function updateProductProperties($b24, int $productId, array $fields): array
    {
        $result = callMethod($b24, 'catalog.product.update', [
            'id' => $productId,
            'fields' => $fields,
        ]);

        return $result['element'];
    }
    ```
- Rust

    ```rust
    let current: Value = client.call_json("catalog.product.get", &json!({"id": std::env::var("PRODUCT_ID")?.parse::<u64>()?})).await?;
    let product = current.get("product").ok_or("Missing product")?;
    let result: Value = client.call_json("catalog.product.update", &json!({
        "id": std::env::var("PRODUCT_ID")?.parse::<u64>()?,
        "fields": {
            "property258": {"valueId": product["property258"]["valueId"], "value": 435},
            "property259": [
                {"valueId": product["property259"][0]["valueId"], "value": 439},
                {"valueId": product["property259"][1]["valueId"], "value": 441}
            ]
        }
    })).await?;
    ```

{% endlist %}

Short response:

```json
{
    "result": {
        "element": {
            "id": 1243,
            "iblockId": 23,
            "name": "Monitor",
            "property258": {
                "value": "435",
                "valueId": "9762"
            },
            "property259": [
                {
                    "value": "439",
                    "valueId": "9763"
                },
                {
                    "value": "441",
                    "valueId": "9764"
                }
            ]
        }
    }
}
```

Check the `result.element.propertyN` fields in the response. The `value` values must match the list option identifiers from the request. The `valueId` values in the response are new: the method wrote the values again.

## Launch the Scenario

After adding the functions from the previous steps, replace:

- `iblockId` — the Commercial catalog identifier
- `singlePropertyId` — the single list property identifier
- `multiplePropertyId` — the multiple list property identifier
- `singleEnumId` — the new single property value
- `multipleEnumIds` — the new multiple property values

The example updates the first active product of the catalog from step 1 and overwrites the values of the selected properties. Run it on a test catalog or replace `products[0].id` with the identifier of a test product.

{% list tabs %}

- JS

    ```js
    const iblockId = 23
    const singlePropertyId = 258
    const multiplePropertyId = 259
    const singleEnumId = 435
    const multipleEnumIds = [439, 441]

    const products = await getProducts(iblockId)
    if (products.length === 0) {
        throw new Error('There are no active products in the catalog')
    }

    const productId = products[0].id
    const product = await getProduct(productId)
    const properties = await getProductProperties(iblockId)
    const singleEnumValues = await getPropertyEnumValues(singlePropertyId)
    const multipleEnumValues = await getPropertyEnumValues(multiplePropertyId)

    console.log('Product properties:', properties)

    // The update method does not reject an option of another property, so check in advance
    const singleIds = singleEnumValues.map((item) => Number(item.id))
    const multipleIds = multipleEnumValues.map((item) => Number(item.id))
    if (singleIds.length < 2) {
        throw new Error('The single-value property has one option: it is a checkbox, pass Y or N')
    }
    if (!singleIds.includes(singleEnumId) || !multipleEnumIds.every((id) => multipleIds.includes(id))) {
        throw new Error('The list option does not belong to the property')
    }

    const fields = buildPropertyUpdateFields(
        product,
        singlePropertyId,
        singleEnumId,
        multiplePropertyId,
        multipleEnumIds,
    )

    const updatedProduct = await updateProductProperties(productId, fields)
    console.log(updatedProduct)
    ```

- Python

    ```python
    iblock_id = 23
    single_property_id = 258
    multiple_property_id = 259
    single_enum_id = 435
    multiple_enum_ids = [439, 441]

    products = get_products(iblock_id)
    if not products:
        raise RuntimeError("There are no active products in the catalog")

    product_id = int(products[0]["id"])
    product = get_product(product_id)
    properties = get_product_properties(iblock_id)
    single_enum_values = get_property_enum_values(single_property_id)
    multiple_enum_values = get_property_enum_values(multiple_property_id)

    print("Product properties:", properties)

    # The update method does not reject an option of another property, so check in advance
    single_ids = {int(item["id"]) for item in single_enum_values}
    multiple_ids = {int(item["id"]) for item in multiple_enum_values}
    if len(single_ids) < 2:
        raise RuntimeError("The single-value property has one option: it is a checkbox, pass Y or N")
    if single_enum_id not in single_ids or not set(multiple_enum_ids) <= multiple_ids:
        raise RuntimeError("The list option does not belong to the property")

    fields = build_property_update_fields(
        product,
        single_property_id,
        single_enum_id,
        multiple_property_id,
        multiple_enum_ids,
    )

    updated_product = update_product_properties(product_id, fields)
    print(updated_product)
    ```


- PHP

    ```php
    $iblockId = 23;
    $singlePropertyId = 258;
    $multiplePropertyId = 259;
    $singleEnumId = 435;
    $multipleEnumIds = [439, 441];

    $products = getProducts($b24, $iblockId);
    if (empty($products)) {
        throw new RuntimeException('There are no active products in the catalog');
    }

    $productId = (int)$products[0]['id'];
    $product = getProduct($b24, $productId);
    $properties = getProductProperties($b24, $iblockId);
    $singleEnumValues = getPropertyEnumValues($b24, $singlePropertyId);
    $multipleEnumValues = getPropertyEnumValues($b24, $multiplePropertyId);

    print_r($properties);

    // The update method does not reject an option of another property, so check in advance
    $singleIds = array_map('intval', array_column($singleEnumValues, 'id'));
    $multipleIds = array_map('intval', array_column($multipleEnumValues, 'id'));
    if (count($singleIds) < 2) {
        throw new RuntimeException('The single-value property has one option: it is a checkbox, pass Y or N');
    }
    if (!in_array($singleEnumId, $singleIds, true) || array_diff($multipleEnumIds, $multipleIds)) {
        throw new RuntimeException('The list option does not belong to the property');
    }

    $fields = buildPropertyUpdateFields(
        $product,
        $singlePropertyId,
        $singleEnumId,
        $multiplePropertyId,
        $multipleEnumIds
    );

    $updatedProduct = updateProductProperties($b24, $productId, $fields);
    print_r($updatedProduct);
    ```
{% endlist %}

## Verify the Result

Open the product card in the catalog and check the property values. They should match the values passed in `singleEnumId` and `multipleEnumIds`.

You can verify the result via REST using the [catalog.product.get](../../api-reference/catalog/product/catalog-product-get.md) method. Pass the product `id` and check the `propertyN` fields in the response.

## Errors and Diagnostics

If the method returns an error, check the request data.

#|
|| **Code** | **Reason and action** ||
|| `200040300010` | No permission to view the product catalog. Check user permissions and scope `catalog` ||
|| `200040300040`, `200040300043` | No permission to read or change the product. Check user permissions for the catalog ||
|| `200040300000` | Information block not found. Check `iblockId` ||
|| Empty code, `product does not exist.` | Product not found. Check `productId` from step 1 ||
|| `0`, `Access Denied` | No permission to view the catalog in `catalog.productProperty.list` or `catalog.productPropertyEnum.list` ||
|| `0`, `Required filter fields: iblockId` | `iblockId` was not passed in the `filter` of the `catalog.product.list` method ||
|#

If the method returns success, but `value` in `propertyN` is empty or wrong, an option of another property was passed or the property is a checkbox. Check the option identifiers and repeat the scenario from step 4.

## Key Considerations

- `crm.product.*` methods are deprecated. For Commercial catalog products, use [catalog.product.*](../../api-reference/catalog/product/index.md) methods
- To change a product price, use [catalog.price.*](../../api-reference/catalog/price/index.md) methods
- To change product images, use [catalog.productImage.*](../../api-reference/catalog/product-image/index.md) methods or the `previewPicture` and `detailPicture` fields of the [catalog.product.update](../../api-reference/catalog/product/catalog-product-update.md) method
- A list property from `fields` is overwritten entirely: pass all the options that should remain. Properties that are not in `fields` keep their values
- To adapt the scenario to a string or number property, skip step 4 and pass the value itself in `value`. For such properties, `valueId` is taken into account: a value with `valueId` is updated and keeps its identifier, and the current values of a multiple property whose `valueId` is not in the request are deleted
- List property values must be passed using identifiers from [catalog.productPropertyEnum.list](../../api-reference/catalog/product-property-enum/catalog-product-property-enum-list.md)

## Continue Learning

- [Get a product by identifier catalog.product.get](../../api-reference/catalog/product/catalog-product-get.md)
- [Get a list of products by filter catalog.product.list](../../api-reference/catalog/product/catalog-product-list.md)
- [Update a product catalog.product.update](../../api-reference/catalog/product/catalog-product-update.md)
- [Get a list of product or variation properties catalog.productProperty.list](../../api-reference/catalog/product-property/catalog-product-property-list.md)
- [Get a list of list property values catalog.productPropertyEnum.list](../../api-reference/catalog/product-property-enum/catalog-product-property-enum-list.md)
