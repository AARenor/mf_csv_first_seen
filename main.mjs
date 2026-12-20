import {closeSync,createReadStream,openSync,readdirSync,writeFileSync} from 'node:fs'

const files=readdirSync('/input').filter(name=>name.endsWith('.in'))
if(files.length!==1)throw Error('Expected one .in file')
const [name]=files,out=openSync('/output/'+name.slice(0,-3)+'.out','w')
const seen=new Set(),parts=[]
let header=true,blank=false,batch=''

function row(text){
  if(blank){seen.add('');batch+='\n';blank=false}
  if(!header){
    if(seen.has(text))return
    if(!text){blank=true;return}
    seen.add(text)
  }
  header=false
  batch+=text+'\n'
}
function flush(){
  if(batch)writeFileSync(out,batch,'latin1')
  batch=''
}
for await(const chunk of createReadStream('/input/'+name)){
  let i=0,j
  while((j=chunk.indexOf(10,i))>=0){
    let text=chunk.toString('latin1',i,j)
    if(parts[0]){text=parts.join('')+text;parts.length=0}
    row(text)
    i=j+1
  }
  if(i<chunk.length)parts.push(chunk.toString('latin1',i))
  flush()
}
if(parts[0])row(parts.join(''))
flush()
closeSync(out)
