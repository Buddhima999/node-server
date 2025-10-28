import { log } from "node:console";
import {createServer} from "node:http";
import {fileURLToPath} from "node:url";
import { dirname,join } from 'node:path';
import { pool } from "workerpool";

 const __filename=fileURLToPath(import.meta.url);
 const __dirname=dirname(__filename);

const PORT=process.env.PORT || 3000

const fileReadPool=pool(join(__dirname,"file-read-workers.js"))
createServer(async(req,res)=>{
    if(req.url==="/"){
        res.writeHead(200,{"Content-type":"text/html"})
        //read file and send it
        try {
            const result= await fileReadPool.exec('html',['index.html']);
            res.end(result);
        } catch (error) {
            error(error);
            res.end();
        }finally{
            fileReadPool.terminate();
        }
        
    }
    else if(req.url==="/about"){
        res.writeHead(200,{"Content-type":"text/html"})
        //read file and send it
        try {
            const result= await fileReadPool.exec('html',['about.html']);
            res.end(result);
        } catch (error) {
            error(error);
            res.end();
        }finally{
            fileReadPool.terminate();
        }
    }
}).listen(PORT,()=>{log(`Server is runing on ${PORT}`)}) 