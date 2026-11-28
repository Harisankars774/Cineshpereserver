const jsonServer=require('json-server') 
const server=jsonServer.create()
const router=jsonServer.router('db.json')
const middleware=jsonServer.defaults()
const PORT=3000
server.use(middleware) //converting step
server.use(router)  //after converting then only need to go to router
server.listen(PORT,()=>
{
    console.log("JSON Server started")
})  