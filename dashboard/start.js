// Start only the standalone dashboard. No AgentRuntime, Codex subprocess or task recovery.
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { createHash } = require('node:crypto');
const { spawn } = require('node:child_process');
const PORT = 8420;
const URL = `http://127.0.0.1:${PORT}/dashboard.html`;
const rootId = createHash('sha256').update(fs.realpathSync(__dirname)).digest('hex');

function probe() {
  return new Promise(resolve => {
    const req = http.get({ host: '127.0.0.1', port: PORT, path: '/api/dashboard/health', timeout: 1000 }, res => {
      let body = '';
      res.on('data', chunk => { body += chunk; if (body.length > 8192) req.destroy(); });
      res.on('end', () => {
        let data; try { data = JSON.parse(body); } catch (_) { /* Another service. */ }
        resolve(res.statusCode === 200 && data?.app === 'jobhuntbot-dashboard' && data.dataRootId === rootId
          ? { state: 'ready', pid: data.pid } : { state: 'occupied' });
      });
      res.on('error', () => resolve({ state: 'occupied' }));
    });
    req.on('timeout', () => req.destroy());
    req.on('error', error => resolve({ state: error.code === 'ECONNREFUSED' ? 'absent' : 'occupied' }));
  });
}

async function start(args = process.argv.slice(2)) {
  if (args.some(arg => arg !== '--no-open')) throw new Error('仅支持 --no-open；本入口固定使用同目录的看板数据。');
  let status = await probe();
  if (status.state === 'occupied') throw new Error('8420端口已有其他服务，或其数据目录不匹配；请检查占用的服务，未停止其他程序。');
  const reused = status.state === 'ready';
  if (!reused) {
    const logs = path.resolve(__dirname, '../.tmp');
    fs.mkdirSync(logs, { recursive: true });
    const stdout = fs.openSync(path.join(logs, 'dashboard-only.stdout.log'), 'a');
    const stderr = fs.openSync(path.join(logs, 'dashboard-only.stderr.log'), 'a');
    let launchError;
    try {
      const child = spawn(process.execPath, [path.join(__dirname, 'server.js')], {
        cwd: __dirname, detached: true, windowsHide: true, stdio: ['ignore', stdout, stderr],
      });
      child.on('error', error => { launchError = error; });
      child.unref();
    } finally { fs.closeSync(stdout); fs.closeSync(stderr); }
    const deadline = Date.now() + 10000;
    do {
      if (launchError) throw launchError;
      await new Promise(resolve => setTimeout(resolve, 150));
      status = await probe();
    } while (status.state === 'absent' && Date.now() < deadline);
    if (status.state !== 'ready') throw new Error('看板未正常启动，请查看 .tmp/dashboard-only.stderr.log。');
  }
  if (!args.includes('--no-open')) {
    await new Promise((resolve, reject) => {
      const command = process.platform === 'win32' ? 'cmd.exe' : process.platform === 'darwin' ? 'open' : 'xdg-open';
      const browserArgs = process.platform === 'win32' ? ['/d', '/c', 'start', '', URL] : [URL];
      const child = spawn(command, browserArgs, { windowsHide: true, stdio: 'ignore' });
      child.once('error', reject);
      child.once('exit', code => code === 0 ? resolve() : reject(new Error('打开浏览器失败，请手动打开 ' + URL)));
    });
  }
  console.log(`${reused ? '复用' : '已启动'}独立看板：${URL}`);
  return { pid: status.pid, reused, url: URL };
}

if (require.main === module) start().catch(error => { console.error(error.message); process.exitCode = 1; });
module.exports = { start, probe };
