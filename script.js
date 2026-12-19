let students = [];

function displayStudents(list = students) {
    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    list.forEach(function(student) {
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

    if (!name || !roll || !course) {
        alert("Please fill all fields!");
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


