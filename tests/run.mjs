// `npm test`: build e Playwright com o mesmo ambiente de teste. Só valores públicos ou fictícios.
// Variável já definida no ambiente prevalece; QA_NO_GADS=1 roda sem a tag do Ads.
import { spawnSync } from 'node:child_process';

const env = { ...process.env };
const defaults = {
  PUBLIC_SITE_BRAND: 'Torno',
  PUBLIC_BOOKING_URL: 'https://calendly.com/henriquepett/45min',
  PUBLIC_GADS_ID: env.QA_NO_GADS ? '' : 'AW-000000000',
};
for (const [name, value] of Object.entries(defaults)) env[name] ??= value;
env.QA_BOOKING_URL ??= env.PUBLIC_BOOKING_URL;

for (const [command, args] of [['astro', ['build']], ['playwright', ['test', ...process.argv.slice(2)]]]) {
  const { status } = spawnSync(command, args, { stdio: 'inherit', env });
  if (status !== 0) process.exit(status ?? 1);
}
