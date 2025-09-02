const express=require("express")
const app=express()
const port=3333;
app.use(express.json())
const mongoose=require("mongoose")
const cors=require("cors")
app.use(cors())

mongoose.connect("mongodb+srv://Ganga:ganga2006@cluster0.60bxy38.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")


.then(()=>{
    console.log("connected succesfully")
})
.catch((error)=>{
    console.log("connection failed")
})
app.get("/expense",(req,res)=>{

  res.send("hello world")
})

const expenseSchema=new mongoose.Schema({
    title:{type:String,
        required:true,
    },
    amount:{type:Number,
        required:true,
    }

})
const Expense=mongoose.model("Expense",expenseSchema)

   app.post("/post", async (req, res) => {
    try {
        const { title, amount } = req.body;
        const NewExpense = new Expense({
            title,
            amount,
        });
        await NewExpense.save();
        res.json({ message: "Expense created successfully", expense: NewExpense });
    } catch (error) {
        res.send({ message: "error", error: error.message });
    }
});
app.get("/get",async(req,res)=>{
     try{
        const expres =await Expense.find();
        res.json(expres)
     }
     catch(error){
          res.json("error ocuured")
     }
})
app.delete("/get/:id",async(req,res)=>{
    try {
        const{id}=req.params;
        const  expresss=await Expense.findByIdAndDelete(id);
        res.json({message:"deleted successfully",expresss})
    } catch (error) {
        res.json("error found")
    }

})

app.listen(port,()=>{
    console.log(`Server  is running on http://localhost:${port}`)
})
