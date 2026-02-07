import mongoose from "mongoose";

const connectTodb = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/Ecommerce");

    console.log("MongoDB connected");
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};

 await connectTodb();





const userSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true
    },

     email: {
      type: String,
      required: true,
      unique: true
    },
    password: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: ["user", "seller", "Admin"],
      default: "user"
    },


},{
    timestamps:true
})



const User = mongoose.model("User",userSchema);


const user = new User({
    name:"Priyanshu",
    email:"singhpriyanshutilu31@gmail.com",
    password:"ecommerce",
    role:"Admin"
})

user.save()

 .then((res) => {
    console.log("User saved:", res);
  })
  .catch((err) => {
    console.log("Save error:", err.message);
  });