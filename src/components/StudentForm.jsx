import { Form, Button } from "react-bootstrap";

function StudentForm({
  formData,
  errors,
  loading,
  onChange,
  onSubmit,
}) {
  return (
    <Form onSubmit={onSubmit}>
      <Form.Group className="mb-3">
        <Form.Label className="fw-semibold">
          Firstname
        </Form.Label>

        <Form.Control
          type="text"
          name="firstname"
          value={formData.firstname}
          onChange={onChange}
          placeholder="Enter firstname"
          isInvalid={!!errors.firstname}
        />

        <Form.Control.Feedback type="invalid">
          {errors.firstname}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label className="fw-semibold">
          Lastname
        </Form.Label>

        <Form.Control
          type="text"
          name="lastname"
          value={formData.lastname}
          onChange={onChange}
          placeholder="Enter lastname"
          isInvalid={!!errors.lastname}
        />

        <Form.Control.Feedback type="invalid">
          {errors.lastname}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label className="fw-semibold">
          Course
        </Form.Label>

        <Form.Select
          name="course"
          value={formData.course}
          onChange={onChange}
          isInvalid={!!errors.course}
        >
          <option value="">Select course</option>
          <option value="BS Information Technology">
            BS Information Technology
          </option>
          <option value="BS Computer Science">
            BS Computer Science
          </option>
          <option value="BS Information Systems">
            BS Information Systems
          </option>
          <option value="BS Business Administration">
            BS Business Administration
          </option>
          <option value="BS Hospitality Management">
            BS Hospitality Management
          </option>
        </Form.Select>

        <Form.Control.Feedback type="invalid">
          {errors.course}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label className="fw-semibold">
          Email
        </Form.Label>

        <Form.Control
          type="email"
          name="email"
          value={formData.email}
          onChange={onChange}
          placeholder="student@email.com"
          isInvalid={!!errors.email}
        />

        <Form.Control.Feedback type="invalid">
          {errors.email}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-4">
        <Form.Label className="fw-semibold">
          Address
        </Form.Label>

        <Form.Control
          as="textarea"
          rows={3}
          name="address"
          value={formData.address}
          onChange={onChange}
          placeholder="Enter student's complete address"
          isInvalid={!!errors.address}
        />

        <Form.Control.Feedback type="invalid">
          {errors.address}
        </Form.Control.Feedback>

        <Form.Text className="text-secondary">
          Enter a complete address so the system can locate it.
        </Form.Text>
      </Form.Group>

      <Button
        type="submit"
        variant="primary"
        disabled={loading}
        className="w-100 py-2 fw-semibold"
      >
        {loading ? "Locating Address..." : "Register Student"}
      </Button>
    </Form>
  );
}

export default StudentForm;