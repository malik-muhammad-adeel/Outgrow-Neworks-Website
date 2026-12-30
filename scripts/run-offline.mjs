import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
// Explicit test mode: production font fetching remains unchanged.
const development = process.argv.includes('--dev');
const child=spawn(process.execPath,['node_modules/next/dist/bin/next',development?'dev':'build','--webpack',...(development?['--port','3100']:[])],{stdio:'inherit',env:{...process.env,NEXT_FONT_GOOGLE_MOCKED_RESPONSES:fileURLToPath(new URL('./offline-fonts.cjs',import.meta.url))}});
child.on('exit',code=>process.exitCode=code??1);
child.on('error',error=>{console.error(error.message);process.exitCode=1;});
