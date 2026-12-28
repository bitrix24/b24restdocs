# B24RustSDK for Rust

Use the [`bitrix24`](https://crates.io/crates/bitrix24) crate to call the Bitrix24 REST API from a server-side Rust application. For your first request, call [user.current](../../api-reference/user/user-current.md) to get the ID of the user who owns the webhook.

## Create a project

Install Rust 1.88 or later with Cargo. Create an application and switch to the project directory.

```bash
cargo new b24-demo
cd b24-demo
```

Add these lines to the `[dependencies]` section of `Cargo.toml`.

```toml
bitrix24 = { version = "0.2.0", features = ["typed"] }
serde_json = "1"
tokio = { version = "1", features = ["macros", "rt-multi-thread"] }
```

If your project already uses version 0.1, review the [breaking changes](https://github.com/bitrix24/b24rustsdk/blob/main/CHANGELOG.md#migration-from-01) before upgrading.

To test with a local copy of the SDK, place the `b24rustsdk` directory next to `b24-demo`. In the `bitrix24` dependency, replace `version = "0.2.0"` with `path = "../b24rustsdk"`.

## Make your first request

Create an [inbound webhook](../../local-integrations/local-webhooks.md) for REST v1 with the `user_brief` scope. Set the `B24_WEBHOOK_URL` environment variable to the full HTTPS webhook URL without a method name. This URL contains a secret. Keep it out of source code and logs.

Replace the contents of `src/main.rs` with this code.

```rust
use bitrix24::Client;
use serde_json::{json, Value};

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let url = std::env::var("B24_WEBHOOK_URL")?;
    let client = Client::new(&url)?;
    run(&client).await
}

async fn run(client: &Client) -> Result<(), Box<dyn std::error::Error>> {
    let user: Value = client.call_json("user.current", &json!({})).await?;
    println!("ID = {}", user["ID"]);
    Ok(())
}
```

Run `cargo run`. On success, the program prints the user ID. The `call_json` method extracts the `result` field from the response. To access `next` and `total` when paging through a list, use `client.call`.

## Run an example from the documentation

1. Check the REST version and permissions on the method page. For [REST 3.0](../../api-reference/rest-v3.md), pass the webhook URL for that version to `Client::new`.
2. In `run`, replace the lines from `let user` through `println!` with the code from the `Rust` tab. Keep `Ok(())`.
3. Supply your parameter values and run `cargo run`. Test examples that create, update, or delete data in a test Bitrix24 account. If a write response is lost, check the result before retrying.

Replace sample IDs and dates with your own values. Set the variables read by `std::env::var` before running a snippet. For instance, `B24_FILE_BASE64` holds Base64-encoded file contents. Replace URLs under `.example` and `example.com` with your own HTTPS handlers. Test messaging only with addresses and numbers you control.

Most snippets store the response in `result`. Use the fields you need in your application. Avoid logging the complete response, as it may contain personal data or URLs with tokens.

The `typed` feature enables typed functions. For example, you can use these two lines in `run` for the same REST v1 `user.current` request.

```rust
let user = client.user().current().await?;
println!("ID = {:?}", user.id);
```

## Call a method as an application

For application-only methods, configure [OAuth 2.0](../../settings/oauth/index.md). Set `features = ["typed", "oauth"]` in the `bitrix24` dependency. Implement `TokenStore` to securely store and update tokens. Load a `bitrix24::oauth::Session` for the installation and user.

Replace the webhook client constructor with `Client::from_session(session)?` for REST v1 or `Client::from_session_v3(session)?` for REST 3.0. The SDK adds the token to the request. Omit `auth` from the parameters.

## Check BI Connector responses

[BI Connector](../../api-reference/biconnector/index.md#errors) methods can return HTTP 200 with an error inside `result.error`. Starting with version 0.2.0, the SDK returns it as `Error::Api`, so you do not need to check the `error` field after `call_json`. Version 0.1.0 treats such a response as successful.

In a batch, `BatchResult::get` returns the error of the failed command. Bitrix24 treats that command as successful and may run later commands even with `halt = true`. Check which changes took effect before retrying.
