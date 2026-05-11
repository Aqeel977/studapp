import {
  Form,
  FormGroup,
  Input,
  Label,
  Button,
  Container,
  Row,
  Col,
} from "reactstrap";
import { useState, useEffect } from "react";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
// Import the useSelector and useDispatch from react-redux.
import { useSelector, useDispatch } from "react-redux";
import pic from "../Images/pic.jpg";
import { addStudent, updateStudent } from "../Features/StudentSlice"; // Replace with your actual slice name
import { studentSchemaValidation } from "../Validations/studentSchemaValidation";
import { saveStudent } from "../Features/StudentSlice";
import { useParams } from "react-router-dom";
import axios from "axios";

const UpdateStudent = () => {
  // Create the state variables required for all the data from the form.
  const [name, setname] = useState("");
  const [quiz, setquiz] = useState(0);
  const [me, setme] = useState(0);
  const [fe, setfe] = useState(0);

  const id = useParams().id;
  // Form validation using react-hook-form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(studentSchemaValidation),
  });

  // Declare a variable for the useDispatch.
  const dispatch = useDispatch();

  const getStudent = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3001/getStudent/${id}`
      );
      const student = response.data.student;
      setname(student.name);
      setquiz(student.quiz);
      setme(student.me);
      setfe(student.fe);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getStudent();
  }, []);

  // ✅ Handle form submission
  const onSubmit = (data) => {
    var tm = 0;
    var grade = "";

    alert("test");
    try {
      tm = data.quiz + data.me + data.fe;

      if (tm >= 90 && tm <= 100) {
        grade = "A";
      } else if (tm >= 70 && tm <= 89) {
        grade = "B";
      } else if (tm >= 50 && tm <= 69) {
        grade = "C";
      } else {
        grade = "D";
      }

      const studentData = {
        id: id,
        name: data.name,
        quiz: data.quiz,
        me: data.me,
        fe: data.fe,
        tm: tm,
        grade: grade,
      };

      console.log(studentData);
      dispatch(updateStudent(studentData));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Container fluid className="mt-4">
      <Row>
        <Col md={12}>
          {/* Write the code to add the image. */}
          <img src={pic} />
        </Col>
      </Row>

      <Row>
        <Col md={12}>
          <h1 className="mt-3 mb-3">Update Student Marks Form</h1>
          {/* Use the register function to register all form elements */}
          {/* Display an error message display for each validation error encountered. */}
          <form onSubmit={handleSubmit(onSubmit)}>
            <section>
              <div className="form-group mb-3">
                <Label>Student Name</Label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter student name..."
                  name="sname"
                  value={name}
                  {...register("name", {
                    onChange: (e) => setname(e.target.value),
                  })}
                />
                <p> {errors.name?.message}</p>
              </div>

              <div className="form-group mb-3">
                <Label>Quiz</Label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Enter quiz marks..."
                  name="quiz"
                  value={quiz}
                  {...register("quiz", {
                    onChange: (e) => setquiz(e.target.value),
                  })}
                />
                <p> {errors.quiz?.message}</p>
              </div>

              <div className="form-group mb-3">
                <Label>Midterm</Label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Enter midterm marks..."
                  name="me"
                  value={me}
                  {...register("me", {
                    onChange: (e) => setme(e.target.value),
                  })}
                />
                <p> {errors.me?.message}</p>
              </div>

              <div className="form-group mb-3">
                <Label>Final Exam</Label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Enter final exam marks..."
                  name="fe"
                  value={fe}
                  {...register("fe", {
                    onChange: (e) => setfe(e.target.value),
                  })}
                />
                <p> {errors.fe?.message}</p>
              </div>

              <Button color="primary" className="button">
                Compute Total Marks
              </Button>
            </section>
          </form>
        </Col>
      </Row>
    </Container>
  );
};

export default UpdateStudent;
