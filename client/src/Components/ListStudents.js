import { Container, Row, Col, Table } from "reactstrap";
// Import the useSelector.
import { useSelector, useDispatch } from "react-redux";
import { getStudents, deleteStudent } from "../Features/StudentSlice";
import { useEffect } from "react";
import { MdDeleteForever } from "react-icons/md";
import { MdOutlineSystemUpdateAlt } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";

const ListStudents = () => {
  // ✅ Retrieve the current list of students from Redux state
  const studentsList = useSelector((state) => state.student.value);
  const isSuccess = useSelector((state) => state.users.isSuccess);

  // Get the length of the array of students.
  var num = studentsList.length;
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleDelete = (id) => {
    dispatch(deleteStudent(id));
  };

  const handleUpdate = (id) => {
    navigate("/update/" + id);
  };

  useEffect(() => {
    if (!isSuccess) {
      navigate("/login");
    } else {
      dispatch(getStudents());
    }
  }, []);

  return (
    <Container className="mt-4">
      <Row>
        <Col md={8}>
          <h1 className="mb-3">List of Students</h1>
          <Table bordered hover responsive>
            <thead className="table-dark">
              <tr>
                <th>Student Name</th>
                <th>Quiz</th>
                <th>Midterm</th>
                <th>Final Exam</th>
                <th>Total Marks</th>
                <th>Grade</th>
                <th colSpan={2}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* Use the map function to display the values from the Redux Store in the browser. */}
              {studentsList.map((student) => (
                <tr key={student.name}>
                  <td>{student.name}</td>
                  <td>{student.quiz}</td>
                  <td>{student.me}</td>
                  <td>{student.fe}</td>
                  <td>{student.tm}</td>
                  <td>{student.grade}</td>
                  <td>
                    <MdDeleteForever
                      onClick={() => {
                        if (
                          window.confirm(
                            "Are you sure you want to delete this user?"
                          )
                        ) {
                          handleDelete(student._id);
                        }
                      }}
                    />
                  </td>
                  <td>
                    <MdOutlineSystemUpdateAlt
                      onClick={() => handleUpdate(student._id)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
          {/* Display the total number of students in the list.         */}
          <h1>Total number of students: {num}</h1>
        </Col>
      </Row>
    </Container>
  );
};

export default ListStudents;
