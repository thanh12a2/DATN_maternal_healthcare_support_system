const { spawnSync } = require('node:child_process');
const { mkdtempSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const net = require('node:net');
const { randomUUID } = require('node:crypto');

async function main() {
  const { default: EmbeddedPostgres } = await import('embedded-postgres');
  const directory = mkdtempSync(path.join(tmpdir(), 'mhc-push-test-'));
  const port = await new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const assigned = server.address().port;
      server.close((error) => (error ? reject(error) : resolve(assigned)));
    });
  });
  const password = randomUUID();
  const pg = new EmbeddedPostgres({
    databaseDir: directory,
    user: 'postgres',
    password,
    port,
    persistent: false,
    initdbFlags: ['--encoding=UTF8', '--locale=C'],
    onLog: () => {},
    onError: () => {},
  });
  const cwd = path.resolve(__dirname, '..');
  let code = 1;
  try {
    await pg.initialise();
    await pg.start();
    await pg.createDatabase('codex_mobile_push_test');
    // Never read the application's configured DB URL: migrations run only here.
    const env = {
      ...process.env,
      NOTIFICATION_DATABASE_URL: `postgresql://postgres:${password}@127.0.0.1:${port}/codex_mobile_push_test?schema=public`,
      MOBILE_PUSH_INTEGRATION: '1',
    };
    for (const args of [
      [
        'node_modules/prisma/build/index.js',
        'migrate',
        'deploy',
        '--schema',
        'prisma/notification/schema.prisma',
      ],
      [
        'node_modules/jest/bin/jest.js',
        '--runInBand',
        '--testPathPatterns=apps/notification-service/src',
      ],
    ]) {
      const result = spawnSync(process.execPath, args, {
        cwd,
        env,
        stdio: 'inherit',
      });
      code = result.status ?? 1;
      if (code !== 0) break;
    }
  } finally {
    await pg.stop();
    const resolved = path.resolve(directory);
    if (
      path.dirname(resolved) !== path.resolve(tmpdir()) ||
      !path.basename(resolved).startsWith('mhc-push-test-')
    ) {
      throw new Error('Unexpected test directory; cleanup refused');
    }
    rmSync(resolved, { recursive: true, force: true });
  }
  process.exitCode = code;
}
main().catch((error) => {
  console.error(`Isolated notification integration failed (${error.name}).`);
  process.exitCode = 1;
});
