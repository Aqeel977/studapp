import mongoose from "mongoose";

const StudentSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  quiz: {
    type: Number,
    required: true,
  },
  me: {
    type: Number,
    required: true,
  },
  fe: {
    type: Number,
    required: true,
  },
  tm: {
    type: Number,
    required: true,
  },
  grade: {
    type: String,
    required: true,
  },
});

const StudentModel = mongoose.model("students", StudentSchema);
export default StudentModel;
