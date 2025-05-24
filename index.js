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
     const gardenersCollections= client.db('gardenersDb').collection('gardeners');
     const trendingTipsCollection= client.db('trendingtipsGroup').collection('trending');

// trending tips section

const trendingTips = [
  {
    title: "Water Early in the Morning",
    description: "Watering plants early reduces evaporation and helps roots absorb moisture efficiently.",
    sharedTips: 30
  },
  {
    title: "Use Compost for Rich Soil",
    description: "Compost improves soil structure, provides nutrients, and helps retain moisture.",
    sharedTips: 27
  },
  {
    title: "Grow Companion Plants",
    description: "Plant basil near tomatoes to enhance growth and deter pests naturally.",
    sharedTips: 25
  },
  {
    "title": "Inspect Leaves Regularly",
    "description": "Check the underside of leaves for pests like aphids or fungus to prevent outbreaks.",
    "sharedTips": 18
  },
   {
    "title": "Choose the Right Fertilizer",
    "description": "Match fertilizer type to plant needs—use high-nitrogen for leafy greens and phosphorus-rich for root crops.",
    "sharedTips": 14
  },
   {
    "title": "Save Rainwater",
    "description": "Collect rainwater in barrels to conserve water and reduce dependency on tap water for irrigation.",
    "sharedTips": 13
  },
  {
    title: "Use Mulch to Retain Moisture",
    description: "Mulching conserves water, prevents weeds, and keeps roots cool in hot weather.",
    sharedTips: 20
  },
  {
    "title": "Prune Plants Properly",
    "description": "Regular pruning encourages healthy growth and removes dead or diseased branches.",
    "sharedTips": 16
  }
];


app.post('/trendingTips',async(req,res)=>{
    // const body=req.body;
    // console.log(body)
    const result =await trendingTipsCollection.insertMany(trendingTips);
    req.send(result)
})
app.get('/trendingTips',async (req, res) => {
  const result = await trendingTipsCollection.find().toArray()
res.send(result);
  
});
 app.get('/trendingTips/trending',async(req,res)=>{
    const result= await trendingTipsCollection.find().limit(6).toArray();
    res.send(result)
 })



    
// gardeners section
 const gardener = [
  {
    name: "Rubel Hossain",
    age: 34,
    gender: "Male",
    status: "active",
    experience: 7,
    image: "https://i.ibb.co/YBR6tHBj/farmer2.jpg",
    sharedTips: 20,
    location: "Bogura, Bangladesh",
 
  },
  {
    name: "Sabina Akter",
    age: 29,
    gender: "Female",
    status: "active",
    experience: 5,
    image: "https://i.ibb.co/gF6dNq2z/farmer6.jpg",
    sharedTips: 17,
    location: "Chattogram, Bangladesh",
    
  },
  {
    name: "Md. Saiful Islam",
    age: 40,
    gender: "Male",
    status: "active",
    experience: 10,
    image: "https://i.ibb.co/0j783SBJ/farmer1.jpg",
    sharedTips: 25,
    location: "Rajshahi, Bangladesh",
 
  },
  {
    name: "Sharmin Sultana",
    age: 31,
    gender: "Female",
    status: "active",
    experience: 6,
    image: "https://i.ibb.co/kVH2zgVf/farmer7.webp",
    sharedTips: 19,
    location: "Sylhet, Bangladesh",
  
  },
  {
    name: "Tanvir Ahmed",
    age: 33,
    gender: "Male",
    status: "active",
    experience: 4,
    image: "https://i.ibb.co/hxbQ2xkc/farmer-3.webp",
    sharedTips: 14,
    location: "Dhaka, Bangladesh",

  },
  {
    name: "Mahmuda Khanom",
    age: 37,
    gender: "Female",
    status: "active",
    experience: 8,
    image: "https://i.ibb.co/3yx214xb/farmer8.webp",
    sharedTips: 21,
    location: "Khulna, Bangladesh",

  },
  {
    name: "Jasim Uddin",
    age: 42,
    gender: "Male",
    status: "inactive",
    experience: 12,
    image: "https://i.ibb.co/hxbQ2xkc/farmer-3.webp",
    sharedTips: 8,
    location: "Mymensingh, Bangladesh",

  },
  {
    name: "Rozina Begum",
    age: 30,
    gender: "Female",
    status: "inactive",
    experience: 3,
    image: "https://i.ibb.co/qMnp83jz/farmer-9.jpg",
    sharedTips: 4,
    location: "Barishal, Bangladesh",

  },
  {
    name: "Nurul Islam",
    age: 45,
    gender: "Male",
    status: "inactive",
    experience: 15,
    image: "https://i.ibb.co/MQxZbpm/famer5.jpg",
    sharedTips: 30,
    location: "Dinajpur, Bangladesh",
  },
  {
    name: "Farzana Islam",
    age: 28,
    gender: "Female",
    status: "inactive",
    experience: 2,
    image: "https://i.ibb.co/67GNpL5X/farmer-10.jpg",
    sharedTips: 3,
    location: "Cumilla, Bangladesh",
  
  }
     ];

app.post('/gardeners',async(req,res)=>{
    const body=req.body;
    console.log(body)
    const result =await gardenersCollections.insertMany(gardener);
    res.send(result)
})

app.get('/gardeners',async (req, res) => {
  const result = await gardenersCollections.find().toArray()
res.send(result);
  
});
 app.get('/gardeners/active',async(req,res)=>{
    const result= await gardenersCollections.find({status:"active"}).limit(6).toArray();
    res.send(result)
 })

   
   
   
    





// gardening tips section

    app.get("/gardeningTips",async(req,res)=>{
    
     const difficulty = req.query.difficulty;
      const filter = {
      availability: 'Public',
      ...(difficulty ? { difficulty } : {})
    };
//   const filter = difficulty ? { difficulty } : {};
 const result= await gardeningTipsCollection.find(filter).toArray();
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
    // app.get("/gardeningTips/:id/liked",async(req,res)=>{
    //     const id =req.params.id;
    //     const query ={
    //         _id : new ObjectId(id)
    //     };
    //     const result = await gardeningTipsCollection.findOne(query);
    //     res.send(result)
    // })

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
    
    //  app.put("/gardeningTips/:id/liked",async(req,res)=>{
    //    const id =req.params.id;
    //    const filter ={
    //     _id : new ObjectId(id)
    //    };
    //    const options ={upsert : true};
    //    const updatedTips = req.body;
    //    const updatedDoc ={
    //     $set: updatedTips
    //    }
    //    const result = await gardeningTipsCollection.updateOne(filter,updatedDoc,options);
    //    res.send(result)


    //  })
    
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