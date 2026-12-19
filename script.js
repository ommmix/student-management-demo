
let students = [];

function displayStudents(list = students) {
    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    list.forEach(function(student) {
        const row = document.createElement("tr");

        const nameCell = row.insertCell(0);
        const rollCell = row.insertCell(1);
        const courseCell = row.insertCell(2);
        const actionCell = row.insertCell(3);

        nameCell.textContent = student.name;
        rollCell.textContent = student.roll;
        courseCell.textContent = student.course;

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.style.backgroundColor = "#dc2626";
        deleteButton.style.color = "white";
        deleteButton.style.padding = "9px 15px";
        deleteButton.style.borderRadius = "6px";
        deleteButton.style.border = "none";
        deleteButton.style.cursor = "pointer";

        deleteButton.onclick = function() {
            deleteStudent(student.roll);
        };

        actionCell.appendChild(deleteButton);
    });
}

function addStudent() {
    const name = document.getElementById("name").value.trim();
    const roll = document.getElementById("roll").value.trim();
    const course = document.getElementById("course").value.trim();

    if (!name || !roll || !course) {
        alert("Please fill all fields!");
        return;
    }

    if (students.some(s => s.roll === roll)) {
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
    const query = document.getElementById("search").value.toLowerCase();

    const filtered = students.filter(function(student) {
        return (
            student.name.toLowerCase().includes(query) ||
            student.roll.toLowerCase().includes(query) ||
            student.course.toLowerCase().includes(query)
        );
    });

    displayStudents(filtered);
}

function deleteStudent(roll) {
    if (confirm("Are you sure you want to delete this student?")) {
        students = students.filter(s => s.roll !== roll);
        searchStudents();
    }
}


        

   
   
    
  
    


