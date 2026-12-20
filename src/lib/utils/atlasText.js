// Display-only tidy-up of a model's reply text. The stored message is not changed.

// A line that is nothing but a leaked piece of tool-call markup.
const STRAY_TAG = /^\s*<\/?(?:invoke|tool_call|function|parameter)(?:[\s=][^<>]*)?>\s*$/;
// "**Done** —", "**Open:**" and so on, when they follow other text on the same line.
const REPORT_MARK =
	/(\S)[ \t]*(?:·[ \t]*)?(?=\*\*(?:Done|Verified|Not done|Open|Next)(?::\*\*|\*\*[ \t]*[—–·:]))/g;
const LIST_OR_BLOCK = /^\s*(?:[-*+]\s|\d+\.\s|\||#|>)/;

export const tidyReply = (text) => {
	let inCode = false;
	const out = [];
	for (const line of (text ?? '').split('\n')) {
		if (/^\s*(?:```|~~~)/.test(line)) inCode = !inCode;
		else if (!inCode && STRAY_TAG.test(line)) continue;
		out.push(inCode || LIST_OR_BLOCK.test(line) ? line : line.replace(REPORT_MARK, '$1\n\n'));
	}
	return out.join('\n');
};
