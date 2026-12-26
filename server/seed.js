const path=require('path');require('dotenv').config({path:path.join(__dirname,'.env')});
const mongoose=require('mongoose'),{Product}=require('./models');
(async()=>{const uri=process.env.MONGO_URI||process.env.MONGODB_URI;
 if(!uri)throw Error('Set MONGO_URI or MONGODB_URI in server/.env');
 await mongoose.connect(uri,process.env.MONGO_DB_NAME?{dbName:process.env.MONGO_DB_NAME}:{});
 const starterProducts=require('./seed.json');
 if(await Product.countDocuments()){console.log('Products already exist, nothing seeded.')}
 else if(!starterProducts.length){console.log('No starter products configured. Add solar catalog products in /admin.')}
 else{await Product.insertMany(starterProducts,{ordered:true});console.log('Seeded products.')}
 await mongoose.disconnect()})().catch(e=>{console.error(e.message);process.exit(1)});
