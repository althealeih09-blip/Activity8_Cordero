import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Alert,
  Badge,
} from "react-bootstrap";

import StudentForm from "./components/StudentForm";
import StudentMap from "./components/StudentMap";
import StudentTable from "./components/StudentTable";

const DEFAULT_LOCATION = [14.5995, 120.9842];

function App() {
  const [students, setStudents] = useState([]);

  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    course: "",
    email: "",
    address: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [selectedLocation, setSelectedLocation] =
    useState(DEFAULT_LOCATION);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstname.trim()) {
      newErrors.firstname = "Firstname is required.";
    }

    if (!formData.lastname.trim()) {
      newErrors.lastname = "Lastname is required.";
    }

    if (!formData.course) {
      newErrors.course = "Please select a course.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email
      )
    ) {
      newErrors.email = "Enter a valid email.";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          formData.address
        )}&limit=1`,
        {
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Geocoding failed.");
      }

      const data = await response.json();

      if (data.length === 0) {
        setErrors({
          address:
            "Address not found. Please enter a more complete address.",
        });

        setLoading(false);
        return;
      }

      const latitude = parseFloat(data[0].lat);
      const longitude = parseFloat(data[0].lon);

      const newStudent = {
        id: Date.now(),
        firstname: formData.firstname.trim(),
        lastname: formData.lastname.trim(),
        course: formData.course,
        email: formData.email.trim(),
        address: formData.address.trim(),
        latitude,
        longitude,
      };

      setStudents((previous) => [
        ...previous,
        newStudent,
      ]);

      setSelectedLocation([
        latitude,
        longitude,
      ]);

      setFormData({
        firstname: "",
        lastname: "",
        course: "",
        email: "",
        address: "",
      });

      setErrors({});

      setMessage(
        `${newStudent.firstname} ${newStudent.lastname} was successfully registered.`
      );
    } catch (error) {
      console.error(error);

      setErrors({
        address:
          "Unable to locate address. Please try again.",
      });
    }

    setLoading(false);
  };

  const handleDelete = (id) => {
    const student = students.find(
      (item) => item.id === id
    );

    if (!student) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete ${student.firstname} ${student.lastname}?`
    );

    if (!confirmed) return;

    setStudents((previous) =>
      previous.filter(
        (student) => student.id !== id
      )
    );

    setMessage(
      `${student.firstname} ${student.lastname} was deleted.`
    );
  };

  return (
    <div className="min-vh-100 pink-background">
      <header className="pink-header">
        <Container>
          <div className="py-4">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
              <div>
                <h1 className="fw-bold mb-1">
                  Student Location System
                </h1>

                <p className="mb-0 header-subtitle">
                  Student registration and location management
                </p>
              </div>

              <Badge className="student-counter">
                {students.length} Students
              </Badge>
            </div>
          </div>
        </Container>
      </header>

      <Container className="py-4">
        {message && (
          <Alert
            variant="success"
            dismissible
            onClose={() => setMessage("")}
            className="border-0 shadow-sm rounded-3"
          >
            {message}
          </Alert>
        )}

        <Row className="g-4">
          <Col lg={4}>
            <Card className="border-0 shadow-sm rounded-3 h-100">
              <Card.Body className="p-4">
                <div className="section-title mb-4">
                  <div className="title-accent"></div>

                  <div>
                    <h2 className="fw-bold mb-1">
                      Register Student
                    </h2>

                    <p className="text-muted mb-0 small">
                      Enter the required student information.
                    </p>
                  </div>
                </div>

                <StudentForm
                  formData={formData}
                  errors={errors}
                  loading={loading}
                  onChange={handleChange}
                  onSubmit={handleSubmit}
                />
              </Card.Body>
            </Card>
          </Col>

          <Col lg={8}>
            <Card className="border-0 shadow-sm rounded-3 overflow-hidden">
              <Card.Body className="p-0">
                <div className="map-header">
                  <div className="section-title">
                    <div className="title-accent"></div>

                    <div>
                      <h2 className="fw-bold mb-1">
                        Student Locations
                      </h2>

                      <p className="text-muted mb-0 small">
                        Select a marker to view student information.
                      </p>
                    </div>
                  </div>
                </div>

                <StudentMap
                  students={students}
                  selectedLocation={selectedLocation}
                />
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Card className="border-0 shadow-sm rounded-3 mt-4">
          <Card.Body className="p-4">
            <div className="d-flex flex-column flex-md-row justify-content-between gap-3 mb-4">
              <div className="section-title">
                <div className="title-accent"></div>

                <div>
                  <h2 className="fw-bold mb-1">
                    Registered Students
                  </h2>

                  <p className="text-muted mb-0 small">
                    Overview of registered student records.
                  </p>
                </div>
              </div>

              <Badge className="table-counter align-self-start">
                {students.length} Registered
              </Badge>
            </div>

            <StudentTable
              students={students}
              onDelete={handleDelete}
            />
          </Card.Body>
        </Card>

        <footer className="text-center py-4">
          <small className="text-muted">
            Student Location System
          </small>

          <div className="small text-muted mt-1">
            React · React Bootstrap · Tailwind CSS · Leaflet
          </div>
        </footer>
      </Container>
    </div>
  );
}

export default App;