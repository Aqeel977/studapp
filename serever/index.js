import mongoose from "mongoose";
import cors from "cors";
import express from "express";
import StudentModel from "./Models/StudentModel.js";
import UserModel from "./Models/UserModel.js";
import bcrypt from "bcrypt";
import * as ENV from"./config.js";
const app = express();
app.use(express.json());
const corsOptions = {
  origin: ENV.CLIENT_URL, //client URL local
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  credentials: true, // Enable credentials (cookies, authorization headers, etc.)
};
app.use(cors());

//Database connection
//Mongodb Atlas
//const connectString =  `mongodb+srv://admin:admin1234@cluster0.tn51xnq.mongodb.net/studdb?appName=Cluster0`;

const connectString =  `mongodb+srv://${ENV.DB_USER}:${ENV.DB_PASSWORD}@${ENV.DB_CLUSTER}/${ENV.DB_NAME}?appName=Cluster0`;

//Local db
//const connectString = "mongodb://localhost:27017/studDb";
mongoose.connect(connectString);
/*----Creating / Saving to DB-----*/
app.post("/addStudent", async (req, res) => {
  try {
    const name = req.body.name;
    const quiz = req.body.quiz;
    const me = req.body.me;
    const fe = req.body.fe;
    const tm = req.body.tm;
    const grade = req.body.grade;

    const student = new StudentModel({
      name,
      quiz,
      me,
      fe,
      tm,
      grade,
    });
    await student.save();
    res.send({ student: student, msg: "Student Added" });
  } catch (error) {
    console.log(error);
  }
});

/*----End of Creating / Saving to DB-----*/

app.get("/liststudents", async (req, res) => {
  try {
    //Sort by name in ascending
    const students = await StudentModel.find({}).sort({ name: 1 });
    const count = await StudentModel.countDocuments({});
    res.send({ students: students, count: count });
  } catch (error) {
    console.log(error);
  }
});

app.get("/getstudent/:id/", async (req, res) => {
  try {
    const id = req.params.id;
    const student = await StudentModel.findOne({ _id: id });
    res.send({ student: student });
  } catch (error) {
    console.log(error);
  }
});

app.delete("/deleteStudent/:id/", async (req, res) => {
  try {
    const id = req.params.id;
    const student = await StudentModel.findByIdAndDelete(id);
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.send({ msg: "Student deleted." });
  } catch (error) {
    console.log(error);
  }
});

app.put("/updateStudent/:id/", async (req, res) => {
  try {
    const id = req.params.id;

    //  console.log(req.body);
    // console.log(id);
    const name = req.body.name;
    const quiz = req.body.quiz;
    const me = req.body.me;
    const fe = req.body.fe;
    const tm = req.body.tm;
    const grade = req.body.grade;

    const student = await StudentModel.findOne({ _id: id });
    if (!student) {
      return res.status(404).json({ error: "Student not found." });
    }
    student.name = name;
    student.quiz = quiz;
    student.me = me;
    student.fe = fe;
    student.tm = tm;
    student.grade = grade;
    //console.log(student);
    await student.save();

    res.send({ student: student });
  } catch (error) {
    console.log(error);
  }
});

app.post("/registerUser", async (req, res) => {
  try {
    console.log(req.body);
    const name = req.body.name;
    const email = req.body.email;
    const password = req.body.password;

    const hashedpassword = await bcrypt.hash(password, 10);

    const user = new UserModel({
      name: name,
      email: email,
      password: hashedpassword,
    });
    await user.save();
    res.send({ user: user, msg: "Added." });
  } catch (error) {
    console.log(error);
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body; //using destructuring

    //search the user

    const user = await UserModel.findOne({ email: email });
    //if not found

    if (!user) {
      return res.status(500).json({ error: "User not found." });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ error: "Authentication failed" });
    }
    //if everything is ok, send the user and message
    res.status(200).json({ user, message: "Success." });
  } catch (error) {
    console.log(error);
    //res.status(500).json({ error: err.message });
  }
});

//POST API-logout
app.post("/logout", async (req, res) => {
  res.status(200).json({ message: "Logged out successfully" });
});

const port = ENV.PORT || 3001;
app.listen(port, () => {
  console.log(`You are connected at port: ${port}`);

}); 
