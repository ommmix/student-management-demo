let students = [];

function displayStudents(list = students) {
    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    list.forEach(function(student) {
        let row = table.insertRow();

        row.insertCell(0).innerText = student.name;
        row.insertCell(1).innerText = student.roll;
        row.insertCell(2).innerText = student.course;

        let actionCell = row.insertCell(3);
        let deleteButton = document.createElement("button");

        deleteButton.innerText = "Delete";
        deleteButton.style.background = "#dc2626";

        deleteButton.onclick = function() {
            deleteStudent(student.roll);
        };

        actionCell.appendChild(deleteButton);
    });
}

function addStudent() {
    let name = document.getElementById("name").value.trim();
    let roll = document.getElementById("roll").value.trim();
    let course = document.getElementById("course").value.trim();

    if (!name || !roll || !course) {
        alert("Please fill all fields!");
        return;
    }

    if (students.some(student => student.roll === roll)) {
        alert("Roll number already exists!");
        return;
    }

    students.push({ name, roll, course });

    displayStudents();

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("course").value = "";
}

function searchStudents() {
    let query = document.getElementById("search").value.toLowerCase();

    let filteredStudents = students.filter(function(student) {
        return (
            student.name.toLowerCase().includes(query) ||
            student.roll.toLowerCase().includes(query) ||
            student.course.toLowerCase().includes(query)
        );
    });

    displayStudents(filteredStudents);
}

function deleteStudent(roll) {
    if (confirm("Are you sure you want to delete this student?")) {
        students = students.filter(student => student.roll !== roll);
        searchStudents();
    }
}

    


