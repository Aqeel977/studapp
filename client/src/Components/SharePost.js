import { Button, Container, Input, Row, Col } from "reactstrap";

const SharePosts = () => {
  return (
    <Container>
      <Row>
        <Col md={12}>
          <Input
            id="share"
            name="share"
            placeholder="Share your thoughts..."
            type="textarea"
          />
          <Button>Post </Button>
        </Col>
      </Row>
    </Container>
  );
};

export default SharePosts;
