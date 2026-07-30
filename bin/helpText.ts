import { getVersion } from '../getVersion.ts'

const helpText = `
browser-support-spec

A command line utility for creating a browserlist support file based on a set of web technologies.

Synopsis
  browser-support-spec {scope | search keyword | list feature... | print feature...  | version | help}

Description
  browser-support-spec is a command-line tool that runs in the Node.js runtime environment. You are therefore required to have Node.js v24.15 (or later) installed for this software to run. It reads local CanIUse and MDN compatibility data to generate browser support lists containing the names of all the web browsers that support all of the required web features specified in the query.

  browser-support-spec accepts the following commands:

  scope
    scope is used to print out the name of all of the browsers the tool checks support against. The browser scope is the default one for the CanIUse API.
  search
    search is used to list all web technologies whose name matches with the argument "keyword". This command is useful for getting to know the different identifiers present in the CanIUse database.
  list
    list is used to print out to the console a list displaying the full name and the oldest stable version of each of the web browsers available in the set browserscope which support all of the web features/APIs present in the argument "feature".
  print
    print functions just like list, except that instead of printing the browser names to the console, print writes a .browserlistrc file containing the CanIUse identifier and the oldest stable version of each browser supporting the full set of web features present in the argument "feature".
  version
    Display the program version.
  help
    Display this help text.

Bugs
  Anomalies for this software may be reported on the URI https://github.com/vegardbb/browser-support-spec/issues.

Author
  Vegard Bjerkli Bugge (vegardbb)

browser-support-spec ${getVersion()}, built on 30 Jul 2026
`

export default helpText
