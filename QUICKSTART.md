# Quickstart

Install development tools and build the static output. Then serve the build over HTTP:

~~~sh
npm ci --ignore-scripts
npm run build
python3 -m http.server --directory dist 8080
~~~

Open the gallery and try Piece Ledger via both its native controls and the cedar board. Then open the [work order](examples/work-order/index.html), edit the quote, and confirm the restock dates stay unchanged. A rejected input or drag leaves the last accepted result in the work order. For an independent leaf, see the [integration guide](docs/INTEGRATION.md).

Existing v1.0.0 can be read from GitHub Packages with the project scope or installed from a verified release archive. A local pack test does not publish. Do not expose package credentials in front-end code.
