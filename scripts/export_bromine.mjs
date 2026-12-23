// Optional classroom export. The website itself has no build step.
import {build} from 'esbuild';
import {readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const path=name=>fileURLToPath(new URL('../chemistry/'+name,import.meta.url));
const load=name=>readFile(path(name),'utf8');
const [source,css,license]=await Promise.all(['bromine.html','bromine.css','vendor/THREE-LICENSE.txt'].map(load));
const js=await build({
 entryPoints:[path('src/bromine.mjs')],bundle:true,minify:true,format:'iife',write:false,
 alias:{'three/addons/controls/OrbitControls.js':path('vendor/OrbitControls.js'),three:path('vendor/three.module.js')},
 legalComments:'inline',charset:'utf8'
});
const html=source
 .replace('<link rel="stylesheet" href="./bromine.css">',()=>'<style>'+css+'</style>')
 .replace(/<script type="importmap">.*?<\/script>/,'')
 .replace('<a class="brand" href="../index.html">','<a class="brand" href="#">')
 .replace(/<nav>.*?<\/nav>/,'<strong>工业化学课堂</strong>')
 .replace('id="topics"','id="topics" style="display:none" disabled')
 .replace('<script type="module" src="./src/bromine.mjs"></script>',()=>'<!--\n'+license+'\n-->\n<script>'+js.outputFiles[0].text+'</script>');
await writeFile(process.argv[2]||'bromine-classroom.html',html);
