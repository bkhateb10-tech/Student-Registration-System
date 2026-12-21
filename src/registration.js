function registerStudent(student, students = []) {
  if (!student || typeof student !== "object") {
    return { success: false, message: "Student data is required." };
  }

  const name = String(student.name || "").trim();
  const email = String(student.email || "").trim().toLowerCase();
  const age = Number(student.age);

  if (!name) {
    return { success: false, message: "Name is required." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, message: "A valid email is required." };
  }

  if (!Number.isInteger(age) || age < 16 || age > 100) {
    return { success: false, message: "Age must be an integer between 16 and 100." };
  }

  const alreadyRegistered = students.some(
    (item) => String(item.email).toLowerCase() === email
  );

  if (alreadyRegistered) {
    return { success: false, message: "This email is already registered." };
  }

  const registeredStudent = { name, email, age };
  students.push(registeredStudent);

  return {
    success: true,
    message: "Student registered successfully.",
    student: registeredStudent
  };
}

function listStudents(students = []) {
  return [...students];
}

module.exports = { registerStudent, listStudents };
