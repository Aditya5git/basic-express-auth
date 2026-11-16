import {createServer} from "node:http"
import router from "./app"

async function main() {
    try {
        const server=createServer(app)
        const PORT : number = 8080
        server.listen(PORT,()=>{
            console.log(`http server is running on PORT ${PORT}`)
        })
    } catch (error) {
        console.log(`Error starting http server`)
        throw error
    }
    
}

main()