const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const mongoose = require("mongoose");

const app = express();

// mail = gavas47306@kosave.com

mongoose.connect("mongodb+srv://smartking00001_db_user:I6Zzh8XvgewxcAcV@cluster0.pp9h1cy.mongodb.net/bulkmail").then(() => {
    console.log("db connected");
}).catch((err) => {
    console.log("failed");
})

const log = mongoose.model("log",{
    subject:String,
    recipient:Array,
    body:String,
    status:Boolean,
    date: {
        type: Date,
        default: Date.now
    }
},"log")

const user = mongoose.model("user",{},"user")

app.use(cors());
app.use(express.json());


app.post("/send",(req,res) => {
    const subject = req.body.subject;
    const recipient = req.body.recipient;
    const body = req.body.body;
    
    user.find().then((data) => {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: data[0].toJSON().user,
                pass: data[0].toJSON().pass,
            },
        });

        new Promise (async(resolve,reject) => {
            try{
              for(let i = 0;i < recipient.length;i++){
                    await transporter.sendMail({
                        from: data[0].toJSON().user,
                        to: recipient[i],
                        subject: subject,
                        text: body
                    });
                }  
                resolve(true)
            }catch(err){
                reject(false)
            }
        }).then((data) => {
            log.create({subject:subject,recipient:recipient,body:body,status:true});
            res.send(true);
        }).catch((err) => {
            log.create({subject:subject,recipient:recipient,body:body,status:false});
             res.send(false);
        })
            
    })
})

app.get("/get/maillist",async(req,res) => {
    try {
        const data = await log.find().sort({date: -1})
        res.status(200).send(data)
    }catch(e){
        res.status(500).send([])
    }
})

app.listen(8000,() => {
    console.log("server connected");
})