var students = []

var nameInput = document.getElementById("name")             
var addressInput = document.getElementById("address")
var batchInput = document.getElementById("batch")

var studentList = document.getElementById("studentList")   

var totalCount = document.getElementById("totalCount")     
var bw01Count = document.getElementById("bw01Count")
var bw02Count = document.getElementById("bw02Count")

var addBtn = document.getElementById("addBtn")
var deleteBtn = document.getElementById("deleteBtn")



function addStudent()
{
    var student =
    {
        name: nameInput.value,
        address: addressInput.value,
        batch: batchInput.value
    }
    students.push(student)
    showStudents()
    clearInputs()
}



function showStudents()
{
    studentList.innerHTML = ""

    var bw01 = 0
    var bw02 = 0

    students.map((data,index)=>
    {
         studentList.innerHTML += "<li class='list-group-item'><h5>" + data.name + "</h5><p>" + data.address + "</p><span class='badge bg-dark'>" + data.batch + "</span></li>";

        if(data.batch == "BW01")
        {
            bw01++
        }

        if(data.batch == "BW02")
        {
            bw02++
        }

    })

    totalCount.innerHTML = students.length

    bw01Count.innerHTML = bw01

    bw02Count.innerHTML = bw02
}

function clearInputs()
{
    nameInput.value = ""
    addressInput.value = ""
    batchInput.value = ""
}

batchInput.onkeypress = (event)=>
{
    if(event.key == "Enter")
    {
        addStudent()
    }
}



// addBtn.onclick = ()=>
// {
//     addStudent()
// }

deleteBtn.onclick = ()=>
{ 
     var ans = confirm("Are you sure you want to delete the last record?")

     if(ans)
     {
    students.pop()

    showStudents()

     }
}