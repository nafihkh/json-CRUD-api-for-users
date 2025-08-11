let Name = document.getElementById("name");
let email = document.getElementById("email");
let age = document.getElementById("age");
let saveBtn = document.getElementById("save");
let cancelBtn = document.getElementById("cancel");
let userList = document.getElementById("userList");
let editIndex = null;
function saveItem() {
    if (Name.value === "" || email.value === "" || age.value === "") {
        alert("Please enter all fields.");
        return;
    }

    let user = {
        name: Name.value,
        email: email.value,
        age: age.value
    };

    let url = '/submit';
    if (editIndex !== null) {
        user.index = editIndex;
        url = '/edit';
    }

    fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(user)
    })
    .then(res => {
        if (res.status === 409) {
            return res.text().then(msg => { throw new Error(msg); });
        }
        return res.text();
    })
    .then(() => {
        Name.value = "";
        email.value = "";
        age.value = "";
        editIndex = null;
        saveBtn.textContent = "Save";
        getUserList();
    })
    .catch(err => {
        alert(err.message);
    });
}

function getUserList() {
    fetch('/users')
        .then(res => res.json())
        .then(data => {
            userList.innerHTML = "";
            data.forEach((user, index) => {
                let tr = document.createElement("tr");
                let slNo = document.createElement("td");
                let nameShow = document.createElement("td");
                let emailShow = document.createElement("td");
                let ageShow = document.createElement("td");
                let Buttons = document.createElement("td");
                let edit = document.createElement("button");
                let remove = document.createElement("button");
                tr.append(Buttons);
                
                edit.classList.add('btn','btn-warning','btn-sm','editbutton');
                remove.classList.add('btn','btn-danger','btn-sm');
                edit.addEventListener('click', () => editUser(index))
                remove.addEventListener('click', () => deleteUser(index))

                slNo.textContent = index + 1;
                nameShow.textContent = user.name;
                emailShow.textContent = user.email;
                ageShow.textContent = user.age;

                remove.textContent = 'Delete';
                edit.textContent = 'Edit';

                Buttons.append(edit,remove);
                tr.append(slNo, nameShow, emailShow, ageShow,Buttons);
                userList.append(tr);
            });
        });
}
function deleteUser(index) {
    fetch('/delete', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ index })
    })
    .then(res => res.text())
    .then(() => {
        getUserList();
    });
}
function editUser(index) {
    fetch('/users')
        .then(res => res.json())
        .then(data => {
            let user = data[index];
            Name.value = user.name;
            email.value = user.email;
            age.value = user.age;
            editIndex = index;
            saveBtn.textContent = "Update";
        });
}
saveBtn.addEventListener('click', function(e) {
    e.preventDefault();
    saveItem();
});
cancelBtn.addEventListener('click', () => {
    Name.value = "";
    email.value = "";
    age.value = "";
});


getUserList();
