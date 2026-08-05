const url="/students";


async function loadStudents(){

    let res=await fetch(url);

    let students=await res.json();

    let output="";


    students.forEach(student=>{

        output += `
        <tr>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.department}</td>
            <td>${student.email}</td>
            <td>
            <button class="delete" onclick="deleteStudent('${student._id}')">
            Delete
            </button>
            </td>
        </tr>
        `;

    });


    document.getElementById("students").innerHTML=output;

}


async function addStudent(){

    let student={
        name:document.getElementById("name").value,
        age:document.getElementById("age").value,
        department:document.getElementById("department").value,
        email:document.getElementById("email").value
    };


    await fetch(url,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(student)
    });


    loadStudents();

}


async function deleteStudent(id){

    await fetch(url+"/"+id,{
        method:"DELETE"
    });

    loadStudents();

}


loadStudents();