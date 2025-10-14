const table = document.getElementById("userTable");
function getUserList(){  
    fetch("https://jsonplaceholder.typicode.com/users")
    .then(response=>response.json())
    .then(data=>{
        // console.log(data)
        for(user of data){
            // console.log(user);
            table.innerHTML += `
            <tr id="user-${user.id}">
              <td>${user.name}</td>
              <td>${user.username}</td>
              <td>${user.email}</td>
              <td>
                <button class="btn btn-warning" onclick="updateUser(${user.id})" >Düzenle</button>
                <button class="btn btn-danger" onclick="deleteUser(${user.id})" >Sil</button>
              </td>
            </tr>`;
        }
    })
}
getUserList();
function refreshData(){
    getUserList();
}
function getUserList(){
    const table = document.getElementById("userTable");
    fetch("https://jsonplaceholder.typicode.com/users")
    .then(response=>response.json())
    .then(data=>{
        for(user of data){
            table.innerHTML += `
            <tr>
              <td>${user.name}</td>
              <td>${user.username}</td>
              <td>${user.email}</td>
              <td>
                <button class="btn btn-warning" onclick="updateUser(${user.id})">Düzenle</button>
                <button class="btn btn-danger" onclick="deleteUser(${user.id})">Sil</button>
              </td>
            </tr>`;
        }
    })
}

getUserList();

function refreshData(){
    document.getElementById("userTable").innerHTML = "";
    getUserList();
}

function getUserList(){
    const table = document.getElementById("userTable");
    fetch("https://jsonplaceholder.typicode.com/users")
    .then(response=>response.json())
    .then(data=>{
        table.innerHTML = ""; 
        for(user of data){
            table.innerHTML += `
            <tr>
              <td>${user.name}</td>
              <td>${user.username}</td>
              <td>${user.email}</td>
              <td>
                <button class="btn btn-warning" onclick="updateUser(${user.id})">Düzenle</button>
                <button class="btn btn-danger" onclick="deleteUser(${user.id})">Sil</button>
              </td>
            </tr>`;
        }
    })
}
getUserList();


function createUser() {
  let data = {
    first_name: document.getElementById("first_name").value || "unknown",
    last_name: document.getElementById("last_name").value || "unknown",
    email: document.getElementById("email").value || "unknown"
  };

  fetch("https://jsonplaceholder.typicode.com/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json" 
    },
    body: JSON.stringify(data)
  })
  .then(response => response.json())
  .then(data => {
    // console.log( data);
       table.innerHTML += `
            <tr>
              <td>${data.first_name}</td>
              <td>${data.last_name}</td>
              <td>${data.email}</td>
              <td>
                <button class="btn btn-warning" onclick="updateUser(${data.id})">Düzenle</button>
                <button class="btn btn-danger" onclick="deleteUser(${data.id})">Sil</button>
              </td>
            </tr>`;
  
  })
  .catch(err => console.error("Xəta baş verdi:", err));
}

// function updateUser(id) {
//   let data = {
//     name: document.getElementById(`first_name_${id}`).value,
//     username: document.getElementById(`last_name_${id}`).value,
//     email: document.getElementById(`email_${id}`).value
//   }
//    fetch("https://jsonplaceholder.typicode.com/users", {
//     method: "PUT",
//     headers: {
//       "Content-Type": "application/json" 
//     },
//     body: JSON.stringify(data)
//   })
//   .then(response=>response.json())
//   .then(data=>console.log("guncellendi",data))
//    .catch(error => console.error("Xəta baş verdi:", error))
  
// }
// chat dedi ki fake api oldugu ucun sile bilermisik ona gore bele yazmaliymisiq
// let usersCache = [];
// function deleteUser(id) {
//   usersCache = usersCache.filter(u => u.id !== id);
//   const row = document.getElementById(`user-${id}`);
//   if (row) row.remove();
//   console.log(`User ${id} silindi (client-side)`);
// }







