
/**
 * Basic email obfuscation utility for SvelteKit.
 * Prevents the complete address from appearing in the
 * initial server-rendered HTML.
 */

export function decodeEmail(parts: number[][]): string {
	return parts
		.map((part) => String.fromCharCode(...part))
		.join('');
}

export function getEmailLink(): {
	email: string;
	href: string;
} {
	const email = decodeEmail([
		[105, 110, 102, 111],
		[64],
		[112, 101, 114, 116, 104, 115, 111, 117, 112, 46, 99, 97]
	]);

	return {
		email,
		href: `mailto:${email}`
	};
}
