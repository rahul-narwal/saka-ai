import { build } from 'esbuild';
await Promise.all(['main','preload'].map(name => build({entryPoints:[`electron/${name}.ts`],outfile:`dist-electron/${name}.cjs`,bundle:true,platform:'node',format:'cjs',external:['electron','node:sqlite','tesseract.js','koffi']})));
