const { exec, spawn } = require('child_process');
const http = require('http');
const path = require('path');
const fs = require('fs');

const ROOT = path.resolve(__dirname, '..');
process.chdir(ROOT);

function runCmd(cmd, args = [], opts = {}) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: 'inherit', shell: true, ...opts });
    p.on('error', reject);
    p.on('exit', (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} ${args.join(' ')} exited ${code}`))));
  });
}

function requestHealth(timeout = 3000) {
  return new Promise((resolve, reject) => {
    const req = http.get('http://localhost:3001/api/health', { timeout }, (res) => {
      resolve(res.statusCode === 200);
    });
    req.on('error', () => resolve(false));
    req.on('timeout', () => { req.destroy(); resolve(false); });
  });
}

async function findBackendPids() {
  // Use WMIC to find node processes that reference backend\\server.js
  return new Promise((resolve) => {
    exec('wmic process where "CommandLine like \"%backend\\\\server.js%\"" get ProcessId,CommandLine /FORMAT:LIST', { windowsHide: true }, (err, stdout) => {
      if (err || !stdout) return resolve([]);
      const lines = stdout.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
      const pids = [];
      for (let i = 0; i < lines.length; i += 2) {
        // The output alternates CommandLine=... then ProcessId=...
        const cl = lines[i] || '';
        const pidLine = lines[i+1] || '';
        const pidMatch = pidLine.match(/ProcessId=(\d+)/);
        if (pidMatch) pids.push(Number(pidMatch[1]));
      }
      resolve(pids);
    });
  });
}

async function killPids(pids) {
  for (const pid of pids) {
    try {
      console.log('Killing PID', pid);
      await runCmd('taskkill', ['/PID', String(pid), '/F']);
    } catch (e) {
      console.warn('Failed to kill', pid, e.message);
    }
  }
}

async function startBackendDetached() {
  console.log('Starting backend: node backend/server.js');
  const out = fs.openSync(path.join(ROOT, 'backend_stdout.log'), 'a');
  const err = fs.openSync(path.join(ROOT, 'backend_stderr.log'), 'a');
  const child = spawn('node', ['backend/server.js'], { detached: true, stdio: ['ignore', out, err], cwd: ROOT, windowsHide: true });
  child.unref();
  console.log('Backend started (detached).');
}

(async () => {
  try {
    if (fs.existsSync(path.join(ROOT, 'node_modules'))) {
      console.log('1) node_modules exists — skipping install');
    } else {
      console.log('1) Installing dependencies (npm ci)...');
      await runCmd('npm', ['ci']);
    }

    // If build already exists, skip building to avoid filesystem issues on low-disk systems.
    const buildIndex = path.join(ROOT, 'build', 'index.html');
    if (fs.existsSync(buildIndex)) {
      console.log('\n2) Build already exists (build/index.html found) — skipping build step');
    } else {
      console.log('\n2) Building project (node ./node_modules/react-scripts/scripts/build.js)...');
      await runCmd('node', ['./node_modules/react-scripts/scripts/build.js']);
    }

    console.log('\n3) Restarting backend if needed...');
    const pids = await findBackendPids();
    if (pids.length > 0) {
      console.log('Found backend PIDs:', pids);
      await killPids(pids);
      // Wait briefly
      await new Promise(r => setTimeout(r, 1000));
    } else {
      console.log('No running backend process detected.');
    }

    await startBackendDetached();

    console.log('\n4) Waiting for health endpoint to be ready...');
    const start = Date.now();
    let ready = false;
    while (Date.now() - start < 30000) {
      if (await requestHealth()) { ready = true; break; }
      process.stdout.write('.');
      await new Promise(r => setTimeout(r, 1000));
    }
    console.log('');
    if (!ready) throw new Error('Health endpoint did not respond in time');

    console.log('\n5) Running smoke tests...');
    await runCmd('node', ['scripts/smoke.js']);

    console.log('\n✅ Staging deploy succeeded.');
  } catch (err) {
    console.error('\n❌ Staging deploy failed:', err.message);
    process.exit(1);
  }
})();