<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Student Birthday Reminder System</title>

<style>
    body {
        font-family: Arial, Helvetica, sans-serif;
        background: #f4f4f4;
        margin: 0;
        padding: 0;
    }

    header {
        background: #4a76a8;
        padding: 20px;
        color: white;
        text-align: center;
        font-size: 28px;
        font-weight: bold;
    }

    .container {
        width: 90%;
        margin: 20px auto;
        background: white;
        padding: 20px;
        border-radius: 10px;
        box-shadow: 0 0 10px rgba(0,0,0,0.1);
    }

    .input-group {
        margin-bottom: 20px;
    }

    label {
        font-weight: bold;
    }

    input {
        width: 100%;
        padding: 10px;
        font-size: 16px;
        margin-top: 5px;
        border: 1px solid #ccc;
        border-radius: 5px;
    }

    button {
        padding: 10px 18px;
        font-size: 16px;
        background: #4a76a8;
        color: white;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        margin-top: 5px;
    }

    button:hover {
        background: #3a5b82;
    }

    table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 25px;
    }

    th, td {
        padding: 12px;
        border-bottom: 1px solid #ddd;
        text-align: center;
    }

    th {
        background: #4a76a8;
        color: white;
    }

    /* NOTIFICATION BOX */
    #notification {
        position: fixed;
        top: -100px;
        left: 50%;
        transform: translateX(-50%);
        background: #ffeaa7;
        border-left: 8px solid #e19a00;
        padding: 20px;
        min-width: 300px;
        max-width: 500px;
        border-radius: 8px;
        font-size: 18px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        transition: all 0.6s ease-in-out;
        z-index: 999;
    }

    #notification.show {
        top: 20px;
    }

    #notification button {
        background: #d63031;
        padding: 8px 12px;
        border-radius: 5px;
    }

    .edit-btn { background: #0984e3; }
    .delete-btn { background: #d63031; }
</style>
</head>

<body>

<header>Student Birthday Reminder System</header>

<div id="notification">
    <span id="messageArea"></span>
    <button onclick="closeNotification()">X</button>
</div>

<div class="container">

    <h2>Add Student Birthday</h2>

    <div class="input-group">
        <label>Student Name:</label>
        <input type="text" id="nameInput">
    </div>

    <div class="input-group">
        <label>Birthday:</label>
        <input type="date" id="birthdayInput">
    </div>

    <button onclick="addStudent()">Add Student</button>

    <h2>Student List</h2>
    <table id="studentsTable">
        <tr>
            <th>Name</th>
            <th>Birthday</th>
            <th>Actions</th>
        </tr>
    </table>
</div>

<script>
    let students = JSON.parse(localStorage.getItem("students")) || [];

    function saveData() {
        localStorage.setItem("students", JSON.stringify(students));
    }

    function renderTable() {
        const table = document.getElementById("studentsTable");
        table.innerHTML = `
            <tr>
                <th>Name</th>
                <th>Birthday</th>
                <th>Actions</th>
            </tr>
        `;

        students.forEach((student, index) => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${student.name}</td>
                <td>${student.birthday}</td>
                <td>
                    <button class="edit-btn" onclick="editStudent(${index})">Edit</button>
                    <button class="delete-btn" onclick="deleteStudent(${index})">Delete</button>
                </td>
            `;
            table.appendChild(row);
        });
    }

    function addStudent() {
        const name = document.getElementById("nameInput").value;
        const birthday = document.getElementById("birthdayInput").value;

        if (name.trim() === "" || birthday === "") {
            alert("Please fill out all fields!");
            return;
        }

        students.push({ name, birthday });
        saveData();
        renderTable();

        document.getElementById("nameInput").value = "";
        document.getElementById("birthdayInput").value = "";
    }

    function editStudent(index) {
        const newName = prompt("Enter new name:", students[index].name);
        const newBirthday = prompt("Enter new birthday (YYYY-MM-DD):", students[index].birthday);

        if (newName && newBirthday) {
            students[index].name = newName;
            students[index].birthday = newBirthday;
            saveData();
            renderTable();
        }
    }

    function deleteStudent(index) {
        if (confirm("Are you sure you want to delete this student?")) {
            students.splice(index, 1);
            saveData();
            renderTable();
        }
    }

    // BIRTHDAY CHECKER
    function checkBirthday() {
        const today = new Date();
        const todayMD = (today.getMonth() + 1).toString().padStart(2, "0") + "-" +
                        today.getDate().toString().padStart(2, "0");

        let birthdayPeople = students.filter(s => s.birthday.slice(5) === todayMD);

        if (birthdayPeople.length > 0) {
            const names = birthdayPeople.map(s => s.name).join(", ");
            showNotification(`🎉 Today is ${names}'s birthday! 🎂`);
        }
    }

    // SHOW NOTIFICATION
    function showNotification(message) {
        document.getElementById("messageArea").textContent = message;
        const box = document.getElementById("notification");
        box.classList.add("show");

        setTimeout(() => {
            box.classList.remove("show");
        }, 8000);
    }

    // CLOSE NOTIFICATION
    function closeNotification() {
        document.getElementById("notification").classList.remove("show");
    }

    // Initialize
    renderTable();
    checkBirthday();
</script>

</body>
</html>
