import {
  Container,
  Row,
  Col,
  Form,
  Input,
  Label,
  FormGroup,
  Button,
} from "reactstrap";

import { useSelector } from "react-redux";
import { useState } from "react";

const ManageUsers = () => {
  const usersList = useSelector((state) => state.users.value);
  //state variables
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [confirmpassword, setconfirmpassword] = useState("");

  return (
    <Container>
      <Form>
        <Row>
          <Col md={5}>
            <Input id="name" name="name" placeholder="Name" type="text" />
            <Input id="email" name="email" placeholder="Email" type="email" />
            <Input
              id="password"
              name="password"
              placeholder="Password"
              type="password"
            />
            <Input
              id="password"
              name="confirmpassword"
              placeholder="Confirm Password"
              type="password"
            />
            <Button color="primary">Register</Button>
          </Col>
        </Row>
      </Form>
      <h1>Manage Users</h1>
      <table>
        <tbody>
          {usersList.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.password}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Container>
  );
};

export default ManageUsers;
