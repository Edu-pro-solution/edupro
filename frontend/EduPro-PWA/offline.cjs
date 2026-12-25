const fs=require('fs'),crypto=require('crypto');
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>{
 const p=dir+'/'+e.name;
 return e.isDirectory()?walk(p):[p];
})}
const files=walk('build').filter(p=>/^build\/(static|assets)\/.*\.(js|css|woff2?|ttf|otf)$/i.test(p)).map(p=>p.slice(5));
files.push('/edupro.webmanifest','/edupro-icon.png');
const hash=crypto.createHash('sha256');
for(const f of ['/index.html',...files])hash.update(f).update(fs.readFileSync('build'+f));
const version='edupro-cbt-'+hash.digest('hex').slice(0,16);
fs.writeFileSync('build/edupro-sw.js','const cacheName='+JSON.stringify(version)+', files='+JSON.stringify(files)+';\n'+fs.readFileSync(__dirname+'/worker.js','utf8'));
console.log('EduPro offline assets:',files.length);
