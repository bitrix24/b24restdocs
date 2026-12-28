# CRM Banking Details: Methods Overview

{% note tip "" %}

Choose a tool for working with an AI agent:

- use [Alaio Vibecode](../../../../ai-tools/vibecode.md) to build an app for Bitrix24 from a task description without knowing any programming language. The agent writes the code and deploys the app to a server, with no manual hosting setup
- use the [MCP server](../../../../ai-tools/mcp.md) and the [AI agent rules](../../../../ai-tools/agent-rules.md) to have the agent write integration code or work with Bitrix24 data on your behalf. The agent refers to the official REST documentation, confirms actions with consequences, and verifies the result

{% endnote %}

A bank detail stores bank account data: the bank name and address, account number, BIC, correspondent account, IBAN, and SWIFT. It is linked to a contact or company [requisite](../universal/index.md) via the `ENTITY_ID` field. A single requisite can have multiple bank details.

Development of the `crm.requisite.bankdetail.*` methods has stopped. For new integrations, use the REST 3.0 methods [crm.&lt;type&gt;.requisite.bankrequisite.*](../../rest-v3/requisites/index.md). In REST 3.0, bank detail fields are named in camelCase and described in the [Bank Details Fields](../../rest-v3/requisites/index.md#bank-fields) section.

> Quick navigation: [All Methods](#all-methods)

## Getting Started

1. Retrieve the details identifier `ENTITY_ID` using the [crm.requisite.list](../universal/crm-requisite-list.md) method
2. Create a bank detail using the [crm.requisite.bankdetail.add](./crm-requisite-bank-detail-add.md) method: pass `ENTITY_ID`, `NAME`, and the `RQ_*` account fields
3. Update account data using the [crm.requisite.bankdetail.update](./crm-requisite-bank-detail-update.md) method
4. Retrieve a bank detail by ID using the [crm.requisite.bankdetail.get](./crm-requisite-bank-detail-get.md) method
5. Find the bank details of a requisite by the `ENTITY_ID` filter using the [crm.requisite.bankdetail.list](./crm-requisite-bank-detail-list.md) method
6. Delete a bank detail using the [crm.requisite.bankdetail.delete](./crm-requisite-bank-detail-delete.md) method

## Bank Detail Identifiers

- `ID` — the bank detail identifier. It is returned by the [crm.requisite.bankdetail.add](./crm-requisite-bank-detail-add.md), [crm.requisite.bankdetail.get](./crm-requisite-bank-detail-get.md), and [crm.requisite.bankdetail.list](./crm-requisite-bank-detail-list.md) methods
- `ENTITY_ID` — the identifier of the details to which the bank detail is linked. It can be retrieved using the [crm.requisite.list](../universal/crm-requisite-list.md) method
- `COUNTRY_ID` — the country identifier for the set of bank fields. Available values are returned by the [crm.requisite.preset.countries](../presets/crm-requisite-preset-countries.md) method

The link to a requisite cannot be changed: the [crm.requisite.bankdetail.update](./crm-requisite-bank-detail-update.md) method ignores the `ENTITY_ID` field. When a requisite is deleted with the [crm.requisite.delete](../universal/crm-requisite-delete.md) method, its bank details are deleted as well.

The [onCrmBankDetailAdd](../events/on-crm-bank-detail-add.md), [onCrmBankDetailUpdate](../events/on-crm-bank-detail-update.md), and [onCrmBankDetailDelete](../events/on-crm-bank-detail-delete.md) events notify you when bank details are added, updated, or deleted.

## Bank Detail Fields

Mandatory fields are marked with `*`.

#|
|| **Name**
`type` | **Description** ||
|| **ID**
[`integer`](../../../data-types.md) | Identifier of the bank details. Automatically created and unique within the account ||
|| **ENTITY_ID***
[`integer`](../../../data-types.md) | Parent object identifier. Currently, it can only be a requisite identifier. It does not change after creation.

Attribute identifiers can be obtained using the [`crm.requisite.list`](../universal/crm-requisite-list.md) method ||
|| **COUNTRY_ID**
[`integer`](../../../data-types.md) | Identifier of the country corresponding to the set of bank details fields. Available values are returned by the [crm.requisite.preset.countries](../presets/crm-requisite-preset-countries.md) method.

If the field is not passed on creation, `0` is saved. The method does not check the value against the country of the requisite template ||
|| **DATE_CREATE**
[`datetime`](../../../data-types.md) | Create date ||
|| **DATE_MODIFY**
[`datetime`](../../../data-types.md) | Modification date ||
|| **CREATED_BY_ID**
[`user`](../../../data-types.md) | Identifier of the user who created the bank detail ||
|| **MODIFY_BY_ID**
[`user`](../../../data-types.md) | Identifier of the user who modified the bank detail ||
|| **NAME***
[`string`](../../../data-types.md) | Name of the bank details ||
|| **CODE**
[`string`](../../../data-types.md) | Symbolic code of the requisite ||
|| **XML_ID**
[`string`](../../../data-types.md) | Foreign key. Used for exchange operations. Identifier of an object in an external information base.

The purpose of the field may be changed by the end developer. Each application ensures the uniqueness of values in this field.

It is recommended to use a unique prefix to avoid collisions with other applications ||
|| **ACTIVE**
[`char`](../../../data-types.md) | Activity flag. Uses values `Y` or `N`, `Y` by default. Any other value is saved as `Y`.

Currently, the field does not actually affect anything ||
|| **SORT**
[`integer`](../../../data-types.md) | Sorting, `500` by default ||
|| **RQ_BANK_NAME**
[`string`](../../../data-types.md) | Name of the bank ||
|| **RQ_BANK_ADDR**
[`string`](../../../data-types.md) | Address of the bank ||
|| **RQ_BANK_CODE**
[`string`](../../../data-types.md) | Bank code (`Código do banco`, for country BR) ||
|| **RQ_BANK_ROUTE_NUM**
[`string`](../../../data-types.md) | Bank routing number (`Bank Routing Number`) ||
|| **RQ_BIK**
[`string`](../../../data-types.md) | BIC ||
|| **RQ_CODEB**
[`string`](../../../data-types.md) | Code Banque (for country FR) ||
|| **RQ_CODEG**
[`string`](../../../data-types.md) | Code Guichet (for country FR) ||
|| **RQ_RIB**
[`string`](../../../data-types.md) | Clé RIB (for country FR) ||
|| **RQ_MFO**
[`string`](../../../data-types.md) | MFO ||
|| **RQ_ACC_NAME**
[`string`](../../../data-types.md) | Bank account holder name (`Bank Account Holder Name`) ||
|| **RQ_ACC_NUM**
[`string`](../../../data-types.md) | Bank account number (`Bank Account Number`) ||
|| **RQ_ACC_TYPE**
[`string`](../../../data-types.md) | Account type (`Tipo da conta`, for country BR) ||
|| **RQ_AGENCY_NAME**
[`string`](../../../data-types.md) | Bank branch name (`Agência`, for country BR) ||
|| **RQ_IIK**
[`string`](../../../data-types.md) | IIK ||
|| **RQ_ACC_CURRENCY**
[`string`](../../../data-types.md) | Currency of the account ||
|| **RQ_COR_ACC_NUM**
[`string`](../../../data-types.md) | Correspondent account ||
|| **RQ_IBAN**
[`string`](../../../data-types.md) | IBAN ||
|| **RQ_SWIFT**
[`string`](../../../data-types.md) | SWIFT ||
|| **RQ_BIC**
[`string`](../../../data-types.md) | BIC ||
|| **COMMENTS**
[`string`](../../../data-types.md) | Comment ||
|| **ORIGINATOR_ID**
[`string`](../../../data-types.md) | Identifier of the external information base. The purpose of the field may change by the final developer ||
|#

## Overview of Methods {#all-methods}

> Scope: [`crm`](../../../scopes/permissions.md)
>
> Who can execute the methods: depending on the method — access permissions are checked against the contact or company that owns the requisite

#|
|| **Method** | **Description** ||
|| [crm.requisite.bankdetail.add](./crm-requisite-bank-detail-add.md) | Creates a new bank detail ||
|| [crm.requisite.bankdetail.update](./crm-requisite-bank-detail-update.md) | Modifies an existing bank detail ||
|| [crm.requisite.bankdetail.get](./crm-requisite-bank-detail-get.md) | Returns the bank detail by identifier ||
|| [crm.requisite.bankdetail.list](./crm-requisite-bank-detail-list.md) | Returns a list of bank details by filter ||
|| [crm.requisite.bankdetail.delete](./crm-requisite-bank-detail-delete.md) | Deletes a bank detail ||
|| [crm.requisite.bankdetail.fields](./crm-requisite-bank-detail-fields.md) | Returns a formal description of bank detail fields ||
|#
