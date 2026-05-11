import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = { value: [] }; //list of student is an object with empty array as initial value

export const saveStudent = createAsyncThunk(
  "student/addStudent",
  async (studData) => {
    try {
      const response = axios.post("http://localhost:3001/addStudent", {
        name: studData.name,
        quiz: studData.quiz,
        me: studData.me,
        fe: studData.fe,
        tm: studData.tm,
        grade: studData.grade,
      });
      const student = response.data.student;
      const msg = response.data.msg;
      //Return to redux
      return student;
    } catch (error) {
      console.log(error);
    }
  }
);

export const getStudents = createAsyncThunk(
  "student/liststudents",
  async () => {
    try {
      const response = await axios.get("http://localhost:3001/liststudents");
      //return response to redux
      return response.data.students;
    } catch (error) {
      console.log(error);
    }
  }
);

export const deleteStudent = createAsyncThunk(
  "student/deleteStudent",
  async (id) => {
    try {
      const response = await axios.delete(
        `http://localhost:3001/deleteStudent/${id}`
      );
      return id;
    } catch (error) {
      console.log(error);
    }
  }
);

export const updateStudent = createAsyncThunk(
  "student/updateStudent",
  async (studData) => {
    try {
      const response = await axios.put(
        `http://localhost:3001/updateStudent/${studData.id}`,
        {
          name: studData.name,
          quiz: studData.quiz,
          me: studData.me,
          fe: studData.fe,
          tm: studData.tm,
          grade: studData.grade,
        }
      );
      // return id;
    } catch (error) {
      console.log(error);
    }
  }
);

export const StudentSlice = createSlice({
  name: "student",
  initialState,
  reducers: {
    // addStudent: (state, action) => {
    //   state.value.push(action.payload);
    // },
  },
  extraReducers: (builder) => {
    builder
      .addCase(saveStudent.fulfilled, (state, action) => {
        state.value.push(action.payload);
      })
      .addCase(getStudents.fulfilled, (state, action) => {
        state.value = action.payload;
      })
      .addCase(deleteStudent.fulfilled, (state, action) => {
        state.value = state.value.filter(
          (student) => student._id !== action.payload
        );
      });
  },
});

//export the reducer
export const { addStudent } = StudentSlice.actions;
export default StudentSlice.reducer;
