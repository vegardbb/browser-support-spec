# browser-support-spec

Node.js command-line application that generates a list of browsers that support the requested web technologies by searching the CanIUse API.

Browser support information is read locally from [`caniuse-db`](https://www.npmjs.com/package/caniuse-db) and [`@mdn/browser-compat-data`](https://www.npmjs.com/package/@mdn/browser-compat-data). The application does not call an external compatibility API at runtime.

## Development

This project requires Node.js 24.15 or later. Node runs the TypeScript 7 source files directly using native type stripping.

```bash
npm install
npm run check-types
npm test
```

Use `npm run report-coverage` to produce a coverage report.

## Setup

Install **browser-support-spec** globally in NPM:

```bash
npm i browser-support-spec -g
```

Upon whence you may want to print out the package version in the console:

```bash
browser-support-spec version
```

If you want to uninstall this utility, run this

```bash
npm uninstall -g browser-support-spec
```

## Functionality

```bash
browser-support-spec {scope | search keyword | list feature... | print feature...  | version | help}
```

### Standard utility commands

| Command   | #Args | Description                                                                               |
| --------- | ----- | ----------------------------------------------------------------------------------------- |
| `version` | 0     | Outputs the current version of the project                                                |
| `help`    | 0     | Ostensibly describes the different the commands the program will respond to               |
| `scope`   | 0     | Print out the name of all of the web browsers browser-support-spec checks support against |

### Find web features represented in the CanIUse API

| Command  | #Args | Description                                                                                                                                                          |
| -------- | ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `search` | 1     | Searches local CanIUse feature data and prints the identifiers of web technologies whose names match the input string parameter |

### Build a browser support spec using the CanIUse API

| Command | #Args | Description                                                                                                                                                                                                                                         |
| ------- | ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `list`  | 1..n  | Uses local compatibility data to print the names (not their abbreviations) of the web browsers which support all of the features listed as arguments for this command. Names are case sensitive. |
| `print` | 1..n  | Functions just like `list`, but instead of logging out the specification to the console, it prints the output list to a new file named `.browserlistrc`, which will be stored in the current directory the user runs the command from.              |
