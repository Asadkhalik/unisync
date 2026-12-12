// One-time setup: create .env from the example and install JS dependencies.
// Usage: npm run setup
import { copyFileSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';

if (!existsSync('.env')) {
  copyFileSync('.env.example', '.env');
  console.log('✓ Created .env from .env.example (development defaults)');
} else {
  console.log('• .env already exists, left unchanged');
}

execSync('npm install', { stdio: 'inherit' });
console.log('\n✓ Setup complete. Start everything with: npm run dev');
