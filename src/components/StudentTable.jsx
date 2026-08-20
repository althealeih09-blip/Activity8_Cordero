import {
  Table,
  Button,
  Badge,
} from "react-bootstrap";

function StudentTable({
  students,
  onDelete,
}) {
  return (
    <>
      {students.length === 0 ? (
        <div className="empty-state">
          <h5 className="fw-bold mb-2">
            No Students Registered
          </h5>

          <p className="text-secondary mb-0">
            Register a student using the form above.
          </p>
        </div>
      ) : (
        <div className="table-responsive">
          <Table
            striped
            bordered
            hover
            responsive
            className="align-middle mb-0"
          >
            <thead className="table-primary">
              <tr>
                <th>#</th>
                <th>Student</th>
                <th>Course</th>
                <th>Email</th>
                <th>Address</th>
                <th>Coordinates</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student, index) => (
                <tr key={student.id}>
                  <td>
                    <Badge bg="secondary">
                      {index + 1}
                    </Badge>
                  </td>

                  <td className="fw-semibold">
                    {student.firstname}{" "}
                    {student.lastname}
                  </td>

                  <td>
                    <Badge
                      bg="info"
                      text="dark"
                    >
                      {student.course}
                    </Badge>
                  </td>

                  <td>
                    {student.email}
                  </td>

                  <td>
                    {student.address}
                  </td>

                  <td>
                    <small>
                      {student.latitude.toFixed(5)}
                      <br />
                      {student.longitude.toFixed(5)}
                    </small>
                  </td>

                  <td>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() =>
                        onDelete(student.id)
                      }
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}
    </>
  );
}

export default StudentTable;