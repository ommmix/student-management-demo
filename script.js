let students = JSON.parse(localStorage.getItem("students")) || [];

function displayStudents() {
    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    students.forEach(function(student) {
        let row = table.insertRow();

        row.insertCell(0).innerText = student.name;
        row.insertCell(1).innerText = student.roll;
        row.insertCell(2).innerText = student.course;
    });
}

function addStudent() {
    let name = document.getElementById("name").value.trim();
    let roll = document.getElementById("roll").value.trim();
    let course = document.getElementById("course").value.trim();

    if (name === "" || roll === "" || course === "") {
        alert("Please fill all fields!");
        return;
    }

    if (students.some(student => student.roll === roll)) {
        alert("Roll number already exists!");
        return;
    }

    students.push({ name, roll, course });

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("course").value = "";

    alert("Student added successfully!");
}

displayStudents();

