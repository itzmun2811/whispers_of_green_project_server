const express =require('express');
const cors=require('cors');
const app =express();
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
require('dotenv').config()
const port =process.env.PORT || 3000;

app.use(cors());
app.use(express.json());


const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.nywi6wf.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {

     const gardeningTipsCollection = client.db("tipCollection").collection('tip');

    app.get("/gardeningTips",async(req,res)=>{
        const result= await gardeningTipsCollection.find().toArray();
        res.send(result)
    })
    app.get("/gardeningTips/:id",async(req,res)=>{
        const id =req.params.id;
        const query ={
            _id : new ObjectId(id)
        };
        const result = await gardeningTipsCollection.findOne(query);
        res.send(result)
    })

     app.post("/gardeningTips",async(req,res)=>{
        const body = req.body;
        const result = await gardeningTipsCollection.insertOne(body);
        res.send(result);
     })

     app.put("/gardeningTips/:id",async(req,res)=>{
       const id =req.params.id;
       const filter ={
        _id : new ObjectId(id)
       };
       const options ={upsert : true};
       const updatedTips = req.body;
       const updatedDoc ={
        $set: updatedTips
       }
       const result = await gardeningTipsCollection.updateOne(filter,updatedDoc,options);
       res.send(result)


     })
    
     app.delete('/gardeningTips/:id', async(req,res)=>{
         const id=req.params.id;
        const query ={_id:new ObjectId(id)};
        const result = await gardeningTipsCollection.deleteOne(query);
        res.send(result)
     })


    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    
  }
}
run().catch(console.dir);



app.get('/',(req,res)=>{
  res.send("gardening server is working")
})
app.listen(port,()=>{
    console.log(`server is working on ${port}`)
})