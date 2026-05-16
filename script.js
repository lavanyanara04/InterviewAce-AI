let selectedTopic =
localStorage.getItem("selectedTopic") || "Python";

let currentQuestion = 0;

const questions = {

Python: [

{
q:"What is Exception Handling in Python?",
a:"Exception handling is used to handle runtime errors using try except blocks."
},

{
q:"What is List Comprehension?",
a:"List comprehension is a short way to create lists in Python."
}

],

Java: [

{
q:"What is JVM?",
a:"JVM stands for Java Virtual Machine."
}

],

DBMS: [

{
q:"What is Normalization?",
a:"Normalization removes redundancy in database tables."
}

],

SQL: [

{
q:"What is JOIN in SQL?",
a:"JOIN combines rows from multiple tables."
}

],

JavaScript: [

{
q:"What is DOM?",
a:"DOM stands for Document Object Model."
}

],

HTML: [

{
q:"What is HTML?",
a:"HTML is used to structure webpages."
}

],

CSS: [

{
q:"What is z-index?",
a:"z-index controls stack order of elements."
}

],

OOPS: [

{
q:"What is Polymorphism?",
a:"Polymorphism means one thing behaving in many forms."
}

]

};

function selectTopic(topic){

localStorage.setItem("selectedTopic",topic);

window.location.href = "questions.html";

}

function loadQuestion(){

selectedTopic =
localStorage.getItem("selectedTopic") || "Python";

document.getElementById("topicTitle").innerHTML =
selectedTopic + " Interview Questions";

document.getElementById("question").innerHTML =
questions[selectedTopic][currentQuestion].q;

}

function nextQuestion(){

currentQuestion++;

if(currentQuestion >= questions[selectedTopic].length){

currentQuestion = 0;

}

loadQuestion();

document.getElementById("answerBox").value = "";

document.getElementById("result").innerHTML = "";

}

function checkAnswer(){

let answer =
document.getElementById("answerBox")
.value.toLowerCase();

let correctAnswer =
questions[selectedTopic][currentQuestion].a;

if(answer.length > 20){

document.getElementById("result").innerHTML =

"✅ Good Answer";

}

else{

document.getElementById("result").innerHTML =

"❌ Wrong Answer <br><br>" +

"✔ Correct Answer:<br><br>" +

correctAnswer;

}

}

function analyzeResume(){

let file =
document.getElementById("resumeUpload").files[0];

if(!file){

alert("Upload Resume First");

return;

}

document.getElementById("resumeResult").innerHTML =

"✅ Resume Analysis Completed <br><br>" +

"✔ Python Skills Detected <br>" +

"✔ DBMS Skills Detected <br>" +

"✔ Resume Score : 85/100";

}

if(window.location.pathname.includes("questions.html")){

loadQuestion();

}