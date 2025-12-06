import express from 'express';

const app = express();
//Middle ware Method
app.use(express.json());
// Get -> retrieve
app.get('/',(req,res) => {
    res.send("Api success");
})
// Post -> Add the new data
app.post('/add-user',(req,res) => {
    let data = req.body;
    console.log(data);
    res.send("Data transfer successfully");
})
// Put -> Update the data
app.put('/edit-user',(req,res)=>{
    console.log("Data passed succesfully");
    res.send("ok");
})
// Delete -> Delete the data
app.delete('/delete-user',(req,res)=>{
    console.log("Deleted Successfully");
    res.send("ok");
})
app.listen(7008,() => {
    console.log("port is running on 7008");
})