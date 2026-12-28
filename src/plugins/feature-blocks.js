// Drops guide text about features that are switched off, using the same markers as the game (GuideTopic.filterFeatureBlocks):
// "<!-- if guilds -->" (or "<!-- if !guilds -->" for text shown only while it is off) up to "<!-- endif -->", each on
// its own line. Blocks do not nest, and a feature that isn't listed in "off" counts as on.
// Docusaurus strips comments before plugins run, so the markers are read from the source and matched by line number.
module.exports = ({ off = [] } = {}) => (root, file) => {
	let keep = true;
	const shown = String(file).split('\n').map(line => {
		const marker = /^<!-- (?:if (!?)(\S+)|endif) -->$/.exec(line.trim());
		if (marker) keep = !marker[2] || off.includes(marker[2]) === (marker[1] === '!');
		return keep;
	});
	root.children = root.children.filter(node => !node.position || shown[node.position.start.line - 1]);
};
