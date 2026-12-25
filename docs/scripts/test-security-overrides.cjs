// Exercise the APIs used by upstream parents across the temporary major overrides.
const assert = require('node:assert/strict');
const { mkdtemp, writeFile, rm } = require('node:fs/promises');
const { createRequire } = require('node:module');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { test } = require('node:test');
const { pathToFileURL } = require('node:url');

test('Docusaurus worker options, context, and task execution', async () => {
  const parentRequire = createRequire(require.resolve('@docusaurus/core/package.json'));
  const { default: Tinypool } = await import(pathToFileURL(parentRequire.resolve('tinypool')));
  const directory = await mkdtemp(join(tmpdir(), 'aiotraq-tinypool-'));
  let pool;
  try {
    const filename = join(directory, 'worker.cjs');
    await writeFile(filename, `
      const { workerData } = require('node:worker_threads');
      module.exports = task => ({
        task,
        params: workerData[1].params,
        hasWorkerId: Boolean(process.__tinypool_state__.workerId),
      });
    `);
    pool = new Tinypool({
      filename,
      minThreads: 2,
      maxThreads: 2,
      concurrentTasksPerWorker: 1,
      runtime: 'worker_threads',
      isolateWorkers: false,
      workerData: { params: { site: 'aiotraq' } },
    });
    assert.deepEqual(await pool.run({ pathnames: ['/docs/intro/'] }), {
      task: { pathnames: ['/docs/intro/'] },
      params: { site: 'aiotraq' },
      hasWorkerId: true,
    });
  } finally {
    await pool?.destroy();
    await rm(directory, { recursive: true, force: true });
  }
});

test('SockJS can use the CommonJS uuid.v4 API', () => {
  const parentRequire = createRequire(require.resolve('sockjs'));
  assert.match(parentRequire('uuid').v4(), /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  assert.equal(typeof require('sockjs').createServer().installHandlers, 'function');
});

test('SockJS recognizes a WebSocket upgrade through Faye', () => {
  const parentRequire = createRequire(require.resolve('sockjs'));
  const WebSocket = parentRequire('faye-websocket');
  const headers = { connection: 'Upgrade', upgrade: 'websocket' };
  assert.equal(WebSocket.isWebSocket({ method: 'GET', headers }), true);
  assert.equal(WebSocket.isWebSocket({ method: 'GET', headers: {} }), false);
});

test('Cheerio resolves compound selectors with the overridden CSS parser', () => {
  const $ = require('cheerio').load('<ul><li>first</li><li class="item">second</li></ul>');
  assert.equal($('ul > li.item:nth-child(2)').text(), 'second');
});

test('Cheerio parses, traverses and serializes HTML with parse5 and domutils', () => {
  const $ = require('cheerio').load('<section><p>A &amp; B</p></section>');
  assert.equal($('section').find('p').text(), 'A & B');
  assert.equal($('section').html(), '<p>A &amp; B</p>');
});
