const { log, error } = require('console')
const path=require('path')
const fs=require("fs")
const fsp=require("fs/promises")
const EventEmitter = require('events'); 
const myEmitter = new EventEmitter();

// 1
// function display(){
//     const filepath=__filename
    
//     const dirpath=path.dirname(filepath)
//     console.log(`{File: "${filepath}", Dir: "${dirpath}"}`);
    

// }
// display()

//___________//


//2
// function display2(file){
//     console.log(path.basename(file));
    
// }
// display2("/user/files/report.pdf")
//______________-

// 3
// function build(f){
//     console.log(path.format(f));
    
// }
// build({ dir: "/folder", name: "app", ext: ".js"})
//______________________
// 4
// function build2(f){
//     console.log(path.extname(f));
    
// }
// build2("/docs/readme.md")
//-----------------
// 5
// function parsePath(f) {
//     const fileName = path.basename(f,path.extname(f));  
//     const fileExt = path.extname(f);

//     return { Name: fileName, Ext: fileExt };
// }


// console.log(parsePath('/home/app/main.js'));  

//____________________
//6
// function isAbsolute(a){
//     console.log(path.isAbsolute(a));
    
// }
// isAbsolute("/home/user/file.txt")
//_____________________
//7
// function joinf(...s){
//     console.log(path.join(...s));
    
// }
// joinf("src","components", "App.js")
//________________________
//8
// function resolve(s){
//     console.log(path.resolve(s));
    
// }
// resolve("./index.js")
//_______________________________
//9
// function join2(...k){
//     console.log(path.join(...k));
    
// }
// join2("/folder1", "folder2/file.txt")

//_____________________---

//10

// function deleteFile(f){
//     fs.unlink(f,(err)=>{
//         if(err){
//             console.log(`Error: ${err.message}`);
            
//         }else{
//             console.log(`The file ${f} is deleted.`);

//         }
//     })
    
// }
// deleteFile("file.txt")

// _____________________

//11
// function syncCreateFolder(fol){
//     try {
        
//         fs.mkdirSync(fol)
//         console.log("success");
        
//     } catch (error) {
        
//     }
// }
// syncCreateFolder('jkij')
//__________________________________
//12
// myEmitter.on('start', () => {
//     console.log('Welcome event triggered!');
// });

// myEmitter.emit('start');  
//_________________
//13
// myEmitter.on('login', (username) => {
//     console.log(`User logged in: ${username}`);
// });

// myEmitter.emit('login', 'Ahmed');  
//_________
//14
// function read(r){

//     try {
//         data= fs.readFileSync(r,'utf-8')
//         console.log(`file content:${data}`);
//     } catch (error) {
//         console.log("ERORR",error);
        
        
//     }
   
// }
// read("tt.txt")
//________________________
//15
// function write(filepath,content){
//     try {
//         fs.writeFileSync(filepath,content)
//     } catch (error) {
//         console.log("ERORR",error);
        
        
//     }
// }
// write("./async.txt","Async save")
//______________________
//16
// if (fs.existsSync("tt.txt" )) {
//     console.log(true);
    
    
// }else{
//     console.log(false);
    
// }
//___________
//17
const os = require('os');  

function getSystemInfo() {
    const platform = os.platform();  
    const arch = os.arch();          
    return { Platform: platform, Arch: arch };  
}

console.log(getSystemInfo());  
