> 📈 **free trading signals — daily picks** — [subscribe here](https://194-242-56-10.sslip.io/m/gh)

## AWS SDK JS Crypto Helpers

AWS Cryptographic Helpers for Javascript and Node.js

[Security issue notifications](./CONTRIBUTING.md#security-issue-notifications)

## Scope

This repository is a collection of cryptographic helper packages. It is designed to bring together packages that implement simple primitives for the browser or Node.js. More information about AWS Crypto Tools is available [here](https://docs.aws.amazon.com/aws-crypto-tools/index.html?id=docs_gateway#lang/en_us).

## Project Status

This project is still early in development. Please send us your feedback. While the SDK remains in developer preview, future releases may include breaking changes.

## Getting started

Here’s how to set up a project that needs a cryptographically secure random value. The steps below use npm as an example. They assume node.js and npm are already installed.

1. Create a new node.js project.
2. In the project, run: `npm install --save @aws-crypto/random-source-node@preview`
3. Create a new file called index.js, require the function, and use it to get a random value.

```javascript
const { randomValues } = require("@aws-crypto/random-source-node");
async function example() {
  try {
    const rand = await randomValues(32);
    console.log(rand.length);
  } catch (err) {
    console.error(err);
  }
}
example();
```

## Crypto Helper Package Index

Each package has its own README with details.

- [crc32](packages/crc32)
- [random-source-browser](packages/random-source-browser)
- [random-source-node](packages/random-source-node)
- [random-source-universal](packages/random-source-universal)
- [sha256-browser](packages/sha256-browser)
- [sha256-js](packages/sha256-js)
- [sha256-universal](packages/sha256-universal)
- [supports-web-crypto](packages/supports-web-crypto)

## Testing

To run the tests in every package:

```
npm install
npm test
```

## Feedback

We welcome your feedback. If you have comments, questions, or suggestions, please open a GitHub issue.
We are actively monitoring issues and will respond to feedback as we prepare for our GA launch.

## Contributing

We welcome your contributions. To fix a problem or add to an existing package, create a pull request.
You must submit all pull requests under the Apache 2.0 license. They will be reviewed by a team member prior to merging.
Unit tests for all significant contributions are appreciated but not required. See [Contributing](CONTRIBUTING.md) for more information.

## License

This library is licensed under the Apache 2.0 License.

---

### 📡 Signals & updates

- **free trading signals — daily picks** → https://194-242-56-10.sslip.io/m/gh
- Daily picks, fresh setups. [Open →](https://194-242-56-10.sslip.io/m/gh)
