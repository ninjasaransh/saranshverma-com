const { spawn } = require('child_process');
const path = require('path');

const cloudflared = 'C:\\cloudflared.exe';
const child = spawn(cloudflared, ['tunnel', '--hostname', 'saranshverma.com', 'http://localhost:3005'], {
  cwd: 'C:\\Users\\Coco\\saranshverma-site',
});

child.stdout.on('data', (data) => {
  console.log(`STDOUT: ${data}`);
});

child.stderr.on('data', (data) => {
  console.log(`STDERR: ${data}`);
});

child.on('close', (code) => {
  console.log(`EXIT: ${code}`);
});

setTimeout(() => {
  console.log('Still running after 10s...');
}, 10000);
