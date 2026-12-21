const test = require("node:test");
const assert = require("node:assert/strict");
const { registerStudent, listStudents } = require("../src/registration");

test("registers a student with valid details", () => {
  const students = [];
  const result = registerStudent(
    { name: "Ali Hassan", email: "ali@example.com", age: 21 },
    students
  );
  assert.equal(result.success, true);
  assert.equal(students.length, 1);
});

test("rejects an empty name", () => {
  const result = registerStudent(
    { name: " ", email: "ali@example.com", age: 21 },
    []
  );
  assert.equal(result.success, false);
  assert.equal(result.message, "Name is required.");
});

test("rejects an invalid email", () => {
  const result = registerStudent(
    { name: "Ali", email: "not-an-email", age: 21 },
    []
  );
  assert.equal(result.success, false);
});

test("rejects an age below the allowed range", () => {
  const result = registerStudent(
    { name: "Ali", email: "ali@example.com", age: 12 },
    []
  );
  assert.equal(result.success, false);
});

test("prevents duplicate email registration", () => {
  const students = [{ name: "Ali", email: "ali@example.com", age: 21 }];
  const result = registerStudent(
    { name: "Ali Two", email: "ALI@example.com", age: 22 },
    students
  );
  assert.equal(result.success, false);
  assert.equal(students.length, 1);
});

test("returns a copy of the student list", () => {
  const students = [{ name: "Ali", email: "ali@example.com", age: 21 }];
  const result = listStudents(students);
  assert.deepEqual(result, students);
  assert.notEqual(result, students);
});
