// owns: graph-aware map layout, heading and camera contract tests
// edit for: forest measurements, guide columns and camera bounds
const test = require('node:test');
const assert = require('node:assert/strict');
const catalog = require('../js/catalog.js');
const map = require('../js/map.js');

const depthOf = genre => {
	let depth = 0;
	for (let step = genre; step.parent; step = catalog.get(step.parent)) depth++;
	return depth;
};

test('ancestor rows stay centered over visible leaves and trace ancestry across depths', () => {
	const records = new Map(catalog.genres.map(genre => [genre.id, { genre, visible: true, children: [] }]));
	for (const node of records.values()) {
		node.parent = records.get(node.genre.parent);
		if (node.parent) node.parent.children.push(node);
	}
	const origin = records.get('blues');
	const leafCount = [...records.values()].filter(node => !node.children.length).length;
	const nodes = [...records.values()];
	const roots = nodes.filter(node => !node.parent);
	const view = Object.assign(Object.create(map), { nodes, roots });
	assert.equal(view.measureForest(), leafCount);
	assert.deepEqual(roots.map(node => node.unit), [...new Set(roots.map(node => node.unit))].sort((a, b) => a - b));
	assert.equal(map.isAncestor(origin, records.get('dub')), false);
	assert.equal(map.isAncestor(origin, records.get('dnb')), true);
	assert.equal(map.isAncestor(records.get('jazz'), records.get('funk')), false);
	const leavesUnder = node => node.children.length ? node.children.reduce((sum, child) => sum + leavesUnder(child), 0) : 1;
	const house = records.get('house');
	const techno = records.get('techno');
	assert.equal(records.get('disco').unit,
		(house.unit * leavesUnder(house) + techno.unit * leavesUnder(techno)) / (leavesUnder(house) + leavesUnder(techno)));
	for (const id of ['hardcore', 'jungle', 'dnb']) assert.equal(records.get(id).unit, records.get('dnb_pop').unit);
	assert.notEqual(records.get('punk').unit, records.get('grunge').unit);
	view.branch = 'rock';
	view.markVisible();
	assert.deepEqual(nodes.filter(node => node.visible).map(node => node.genre.id), nodes.filter(node => node.genre.family === 'rock' || node === origin).map(node => node.genre.id));
	view.branch = 'mento';
	view.markVisible();
	assert.equal(view.measureForest(), 2);
	assert.ok(records.get('mento').visible && records.get('dub').visible && !origin.visible);
});

test('column geometry and guide headings follow the maximum depth in the catalog', t => {
	const guides = [];
	global.$ = () => ({ append: guide => guides.push(guide.innerHTML) });
	global.document = { createElement: () => ({}) };
	t.after(() => { delete global.$; delete global.document; });
	const view = Object.assign(Object.create(map), { catalog, depth: Math.max(...catalog.genres.map(depthOf)) });
	view.makeGuides();
	const deepest = Math.max(...catalog.genres.map(depthOf)) + 1;
	assert.equal(guides.length, deepest);
	const labels = catalog.generations;
	assert.deepEqual(guides, Array.from({ length: deepest }, (_, i) => `<b>0${i + 1}</b>${labels[i] || labels.at(-1)}`));
	for (const compact of [false, true]) {
		view.compact = compact;
		const columns = view.computeColumns();
		assert.equal(columns.length, guides.length);
		assert.ok(columns[0] > 0 && columns.at(-1) < 1);
		const gaps = columns.slice(1).map((value, i) => value - columns[i]);
		assert.ok(gaps.every(gap => gap > 0));
		assert.ok(Math.max(...gaps) - Math.min(...gaps) < 1e-9, 'columns stay evenly spaced');
	}
});

test('the camera fits a wide plane or reveals offscreen nodes without shrinking them', () => {
	const view = Object.assign(Object.create(map), { viewWidth: 290, width: 768, height: 360, space: { style: {} }, updateZoom() {} });
	const node = { x: 680, y: 235, width: 70, height: 36, visible: true };
	view.setCamera(1);
	view.revealNode(node);
	assert.equal(view.scale, 1);
	assert.ok(view.dx < 0 && node.x + view.dx + node.width / 2 < view.viewWidth);
	assert.equal(view.dy, 0);
	const shift = view.dx;
	view.revealNode(node);
	assert.equal(view.dx, shift);
	view.fit();
	assert.equal(view.scale, view.viewWidth / view.width);
	assert.equal(view.dx, 0);
	assert.ok(Math.abs(view.dy * 2 + view.height * view.scale - view.height) < 1e-9);
	view.zoom(.1);
	assert.equal(view.scale, view.fitScale());
});
