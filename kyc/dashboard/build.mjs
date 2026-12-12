import {build} from 'esbuild'
import {readFile, writeFile} from 'node:fs/promises'

await build({
  entryPoints: ['src/app.jsx'],
  outfile: 'public/app.js',
  bundle: true,
  minify: true,
  target: 'es2020',
  legalComments: 'inline',
  loader: {'.woff2': 'dataurl'},
})
const packages = ['three','react','react-dom','scheduler','lucide-react','@fontsource-variable/space-grotesk','@fontsource-variable/jetbrains-mono','@fontsource/barlow-condensed']
const notices = await Promise.all(packages.map(async name => {
  const file = 'node_modules/' + name + '/LICENSE'
  const license = await readFile(file,'utf8').catch(()=>readFile(file+'.txt','utf8'))
  return name+'\n'+license
}))
await writeFile('public/licenses.txt', notices.join('\n\n'))

