// Usage: yarn node scripts/hash-bcrypt.cjs <password> [rounds]
const bcrypt = require('bcrypt');

const [, , password, roundsArg] = process.argv;
if (!password) {
  console.error('Error: Missing <password> argument.');
  console.error('Usage: yarn node scripts/hash-bcrypt.cjs <password> [rounds]');
  process.exit(1);
}

const rounds = Number(roundsArg ?? 10);
if (!Number.isInteger(rounds) || rounds < 4 || rounds > 15) {
  console.error('Error: <rounds> must be an integer between 4 and 15.');
  process.exit(1);
}

const hash = bcrypt.hashSync(password, rounds);
console.log(hash);

