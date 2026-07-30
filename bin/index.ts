#!/usr/bin/env node
import { run } from './main.ts'

if (import.meta.main) {
	run(process.argv.slice(2))
}
