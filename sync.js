const fs = require('fs');
const config = require('./config');
const { getWithingsData } = require('./index');

async function run() {
  const currentTime = Math.floor(Date.now() / 1000);

  for (const user of config.users) {
    if (!fs.existsSync(user.token_path)) {
      console.error(`[${user.id}] Missing token file: ${user.token_path}`);
      process.exitCode = 1;
      continue;
    }

    const tokens = JSON.parse(fs.readFileSync(user.token_path, 'utf8'));
    await getWithingsData(tokens.accessToken, tokens.refreshToken, currentTime, user);
  }
}

run().catch((err) => {
  console.error('Fatal sync error:', err);
  process.exit(1);
});
