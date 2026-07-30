#!/usr/bin/env node
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { find, getBrowserScope as getCanIUseBrowserScope, getSupport } from 'caniuse-api';

import getBrowserScope from './getBrowserScope.ts';
import getHelpText from './getHelpText.ts';
import helpText from './helpText.ts';
import browserNames from './shortNamesMap.ts';
import { getVersion } from '../getVersion.ts';
import list, { type BrowserVersions } from '../list.ts';
import search from '../search.ts';

const printSearchResult = (query: string): string => {
  const result = search(find)(query);
  return Array.isArray(result) ? result.join('\n') : result;
};

const printListResult = (features: readonly string[]): string => Object.entries(list(getSupport)(features))
  .map(([id, version]) => `${browserNames.get(id) ?? id}: ${version}`)
  .join('\n');

const printBrowserSpec = (filePath: string, browserVersions: BrowserVersions): void => {
  const specification = Object.entries(browserVersions)
    .reduce((text, [id, version]) => `${text}\n${id} >= ${version}`, '> 1%');
  writeFileSync(filePath, specification);
};

const [action, ...argumentsForAction] = process.argv.slice(2);

switch (action) {
  case 'scope':
    console.log(getBrowserScope(getCanIUseBrowserScope)());
    break;
  case 'version':
    console.log(`v${getVersion()}`);
    break;
  case 'help':
    console.log(getHelpText(helpText, process.stdout.columns));
    break;
  case 'search':
    console.log(printSearchResult(argumentsForAction[0] ?? ''));
    break;
  case 'list':
    console.log(printListResult(argumentsForAction));
    break;
  case 'print':
    try {
      printBrowserSpec(join(process.cwd(), '.browserslistrc'), list(getSupport)(argumentsForAction));
      console.log('Printed the browserspec');
    } catch {
      console.log('Printing the browserspec failed');
    }
    break;
}