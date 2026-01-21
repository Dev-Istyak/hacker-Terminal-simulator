
//hacker terminal 

const addItem=async(item)=>{
    await RandomDelay();
    let div=document.createElement('div');
    div.innerHTML=item;
    document.body.append(div)
}

const RandomDelay=()=>{
    return new Promise((resolve, reject) => {
        timeout=1+Math.random()*5
        setTimeout(() => {
            resolve()
        }, timeout*1000);
    })
}

async function main(){
 
    


let t=setInterval(() => {
    let last =document.body.getElementsByTagName("div");
    last=last[last.length -1];
    if(last.innerHTML.endsWith("...")){
        last.innerHTML=last.innerHTML.slice(0,last.innerHTML.length-3)
    }
    else{
        last.innerHTML=last.innerHTML + "."
    }
}, 200);

let text =["Initializing Hacking",
"Reading your Files",
"Password files detected",
"Sending all passwords  and personal files to server",
"Cleaning up"]

for (const item of text) {
    await addItem(item)
}
 await RandomDelay();
 clearInterval(t);

}
main();