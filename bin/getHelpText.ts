export default function getHelpText(
	text: string,
	columns?: number | undefined
): string {
	let maxWidth = 80
	if (columns && columns > 80) {
		maxWidth = columns
	}
	return text
		.split('\n')
		.flatMap((line) => divideLine(line, maxWidth))
		.join('\n')
}

const padStringWithSpaces = (word: string, padsLeft = 0): string =>
	padsLeft > 0 ? ` ${padStringWithSpaces(word, padsLeft - 1)}` : word

const getSpacePadding = (word: string): number =>
	word.length - word.trimStart().length

function divideLine(text: string, maxWidth: number): string[] {
	if (text.length <= maxWidth) {
		return [text]
	}

	let head = text.substring(0, maxWidth)
	let tail = text.substring(maxWidth)

	if (text.charAt(maxWidth) === ' ') {
		return [head].concat(
			divideLine(
				padStringWithSpaces(tail.trimStart(), getSpacePadding(head)),
				maxWidth
			)
		)
	}

	const dividerIndex = head.lastIndexOf(' ')
	head = text.substring(0, dividerIndex)
	tail = text.substring(dividerIndex)
	return [head].concat(
		divideLine(
			padStringWithSpaces(tail.trimStart(), getSpacePadding(head)),
			maxWidth
		)
	)
}
