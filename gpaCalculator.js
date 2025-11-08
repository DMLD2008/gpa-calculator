const courseCode = document.getElementById("course-code")
const creditUnit = document.getElementById("credit-unit")
const grade = document.getElementById("grade")
const courseBtn = document.getElementById("addCourseBtn")
const coursesContainer = document.getElementById("container")
const resultContainer = document.getElementById("result-container")
const comment = document.getElementById("comment")
const calculateBtn = document.getElementById("calculate")
const clearBtn = document.getElementById("clear")


let totalCreditUnit = 0;
let totalGradePoint = 0;
let GPA = 0;


function addCourse(courseValue, creditUnitValue, gradeValue) {

    if (courseValue.trim() == "" || creditUnitValue.trim() == "" || gradeValue.trim() == "") {
        alert("fill every section")
        return
    }
    let courseContainer = document.createElement("div")
    courseContainer.classList.add("course-container")
    let course = document.createElement("p")
    let creditUnit = document.createElement("p")
    let grade = document.createElement("p")
    let courseGradePoint = 0;

    if (gradeValue == "a" ||  gradeValue == "A") {
        courseGradePoint = 5;
    } else if (gradeValue == "b"|| gradeValue == "B") {
       courseGradePoint = 4; 
    } else if (gradeValue == "c"|| gradeValue == "C") {
       courseGradePoint = 3; 
    } else if (gradeValue == "d"|| gradeValue == "D") {
       courseGradePoint = 2; 
    }else if (gradeValue == "e"|| gradeValue == "E") {
       courseGradePoint = 1; 
    }else if (gradeValue == "f"|| gradeValue == "F") {
       courseGradePoint = 0; 
    }

    totalCreditUnit += parseInt(creditUnitValue);
    totalGradePoint += courseGradePoint * creditUnitValue;
    console.log(totalGradePoint);
    console.log(totalCreditUnit);
    
    

    course.textContent = courseValue;
    creditUnit.textContent = creditUnitValue;
    grade.textContent= gradeValue;
    courseContainer.appendChild(course)
    courseContainer.appendChild(creditUnit)
    courseContainer.appendChild(grade)
    coursesContainer.appendChild(courseContainer)


     clearInputs();
    
}

function calculateGPA() {
    GPA = totalGradePoint / totalCreditUnit;
    resultContainer.textContent = GPA.toFixed(2);
}

function clearInputs() {
    courseCode.value = "";
    creditUnit.value = "";
    grade.value = "";
    
}
function clear() {
   let courses = document.querySelectorAll(".course-container")
   courses.forEach(course => course.remove());
    totalCreditUnit = 0;
   totalGradePoint = 0;
   resultContainer.textContent = "";
}


clearBtn.addEventListener("click", () => {clear()})
calculateBtn.addEventListener("click", () => {calculateGPA()})
courseBtn.addEventListener("click", () => {addCourse(courseCode.value, creditUnit.value, grade.value)})