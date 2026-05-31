// GET ADD EMPLOYEE FORM AND EMPLOYEE TABLE FROM THE DOM
let form = document.getElementById("addForm");
let employeesTable = document.getElementById("employees");
let empCount = document.getElementById("empCount");

// SET A COUNT VARIABLE TO DISPLAY NEXT TO EMPLOYEES HEADER
let count = 0;
empCount.value = "(" + count + ")";

// ADD EMPLOYEE
form.addEventListener("submit", function (e) {
    // PREVENT FORM SUBMISSION
    e.preventDefault();

    // GET THE VALUES FROM THE TEXT BOXES
    let idValue = document.getElementById("id").value;
    let nameValue = document.getElementById("name").value;
    let extValue = document.getElementById("extension").value;
    let emailValue = document.getElementById("email").value;
    let deptValue = document.getElementById("department").value;

    // INSERT A NEW ROW AT THE END OF THE EMPLOYEES TABLE
    let row = employeesTable.insertRow(-1);

    // INSERT A CELL FOR EACH ITEM WITHIN THE NEW ROW
    let cell1 = row.insertCell(0);
    let cell2 = row.insertCell(1);
    let cell3 = row.insertCell(2);
    let cell4 = row.insertCell(3);
    let cell5 = row.insertCell(4);
    let cell6 = row.insertCell(5);

    // APPEND THE TEXT VALUES AS TEXT NODES WITHIN THE CELLS
    cell1.appendChild(document.createTextNode(idValue));
    cell2.appendChild(document.createTextNode(nameValue));
    cell3.appendChild(document.createTextNode(extValue));

    let emailLink = document.createElement("a");
    emailLink.href = "mailto:" + emailValue;
    emailLink.appendChild(document.createTextNode(emailValue));
    cell4.appendChild(emailLink);

    cell5.appendChild(document.createTextNode(deptValue));

    // CREATE THE DELETE BUTTON
    let deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "btn btn-danger btn-sm";
    deleteButton.appendChild(document.createTextNode("X"));
    cell6.appendChild(deleteButton);

    // RESET THE FORM
    form.reset();

    // SET FOCUS BACK TO THE ID TEXT BOX
    document.getElementById("id").focus();

    // INCREMENT THE NUMBER OF EMPLOYEES IN THE TABLE
    count++;
    empCount.value = "(" + count + ")";
});

// DELETE EMPLOYEE
employeesTable.addEventListener("click", function (e) {
    if (e.target.tagName === "BUTTON") {
        let answer = confirm("Are you sure you want to delete this employee?");

        if (answer === true) {
            let rowIndex = e.target.parentNode.parentNode.rowIndex;
            employeesTable.deleteRow(rowIndex);

            count--;
            empCount.value = "(" + count + ")";
        }
    }
});