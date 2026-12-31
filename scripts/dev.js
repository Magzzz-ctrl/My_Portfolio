const { spawn } = require('child_process');
const path = require('path');

function launchNode(name, cwd, args) {
  const child = spawn(process.execPath, args, {
    cwd,
    stdio: 'inherit',
  });
  child.on('exit', (code) => {
    if (code !== 0 && code !== null) {
      console.error(`[${name}] exited with code ${code}`);
    }
  });
  return child;
}

const rootDir = path.join(__dirname, '..');
const serverDir = path.join(rootDir, 'server');
const clientDir = path.join(rootDir, 'client');
const viteBin = path.join(clientDir, 'node_modules', 'vite', 'bin', 'vite.js');

const serverProc = launchNode('server', serverDir, ['--watch', 'server.js']);
const clientProc = launchNode('client', clientDir, [viteBin]);

function shutdown() {
  serverProc.kill();
  clientProc.kill();
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
