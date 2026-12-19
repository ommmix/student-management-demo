
let students = [];
let editingRoll = null;

function displayStudents(list = students) {
    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    list.forEach(function(student) {
        const row = document.createElement("tr");

        row.insertCell(0).textContent = student.name;
        row.insertCell(1).textContent = student.roll;
        row.insertCell(2).textContent = student.course;

        const actionCell = row.insertCell(3);

        // EDIT BUTTON
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.style.backgroundColor = "#16a34a";
        editButton.style.color = "white";
        editButton.style.marginRight = "8px";

        editButton.onclick = function() {
            editStudent(student.roll);
        };

        actionCell.appendChild(editButton);

        // DELETE BUTTON
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.style.backgroundColor = "#dc2626";
        deleteButton.style.color = "white";

        deleteButton.onclick = function() {
            deleteStudent(student.roll);
        };

        actionCell.appendChild(deleteButton);
    });
}

// ADD OR UPDATE STUDENT
function addStudent() {
    const name = document.getElementById("name").value.trim();
    const roll = document.getElementById("roll").value.trim();
    const course = document.getElementById("course").value.trim();

    if (!name || !roll || !course) {
        alert("Please fill all fields!");
        return;
    }

    if (editingRoll !== null) {
        const duplicate = students.some(function(s) {
            return s.roll === roll && s.roll !== editingRoll;
        });

        if (duplicate) {
            alert("Roll number already exists!");
            return;
        }

        const student = students.find(s => s.roll === editingRoll);

        if (!student) {
            alert("Student not found!");
            return;
        }

        student.name = name;
        student.roll = roll;
        student.course = course;

        editingRoll = null;

        alert("Student updated successfully!");

    } else {
        const duplicate = students.some(s => s.roll === roll);

        if (duplicate) {
            alert("Roll number already exists!");
            return;
        }

        students.push({
            name: name,
            roll: roll,
            course: course
        });

        alert("Student added successfully!");
    }

    clearForm();
    searchStudents();
}

// EDIT STUDENT
function editStudent(roll) {
    const student = students.find(s => s.roll === roll);

    if (!student) return;

    document.getElementById("name").value = student.name;
    document.getElementById("roll").value = student.roll;
    document.getElementById("course").value = student.course;

    editingRoll = roll;
}

// DELETE STUDENT
function deleteStudent(roll) {
    if (confirm("Are you sure you want to delete this student?")) {
        students = students.filter(s => s.roll !== roll);

        if (editingRoll === roll) {
            editingRoll = null;
            clearForm();
        }

        searchStudents();
    }
}

// SEARCH STUDENT
function searchStudents() {
    const searchBox = document.getElementById("search");
    const query = searchBox.value.toLowerCase().trim();

    const filtered = students.filter(function(student) {
        return (
            student.name.toLowerCase().includes(query) ||
            student.roll.toLowerCase().includes(query) ||
            student.course.toLowerCase().includes(query)
        );
    });

    displayStudents(filtered);
}

// CLEAR INPUT FIELDS
function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("course").value = "";
}

// INITIAL DISPLAY
displayStudents();




        

   
   
    
  
    


