import "./App.css";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col } from "reactstrap"; //import the Reactstrap Components
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ListOrders from "./Components/ListStudents";
import Student from "./Components/Student";
import ListStudents from "./Components/ListStudents";
import UpdateStudent from "./Components/UpdateStudent";
import Register from "./Components/Register";
import Login from "./Components/Login";
import Home from "./Components/Home";
import { useSelector } from "react-redux";
import Location from "./Components/Location";
import About from "./Components/About";

const App = () => {
  const isSuccess = useSelector((state) => state.users.isSuccess);

  return (
    <Container fluid>
      <Router>
        <Row>{isSuccess ? <Header /> : null}</Row>
        <Row className="main">
          {/* create the following routes. */}
          <Routes>
            <Route path="/student" element={<Student />}></Route>
            <Route path="/list" element={<ListStudents />}></Route>
            <Route path="/update/:id" element={<UpdateStudent />}></Route>
            <Route path="/register" element={<Register />}></Route>
            <Route path="/login" element={<Login />}></Route>
            <Route path="/" element={<Home />}></Route>
            <Route path="/location" element={<Location />}></Route>
            <Route path="/about" element={<About />}></Route>
          </Routes>
        </Row>

        <Row>
          <Footer />
        </Row>
      </Router>
    </Container>
  );
};

export default App;
