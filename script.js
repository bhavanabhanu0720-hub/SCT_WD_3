const quizData=[
{
question:'What does HTML stand for?',
options:['Hyper Text Markup Language','High Text Machine Language','Hyper Transfer Markup Language','Home Tool Markup Language'],
answer:'Hyper Text Markup Language'
},
{
question:'Which language is used for styling web pages?',
options:['HTML','CSS','Python','SQL'],
answer:'CSS'
},
{
question:'Which language is used for web interactivity?',
options:['Java','C++','JavaScript','PHP'],
answer:'JavaScript'
}
];

let currentQuestion=0;
let score=0;

const questionEl=document.getElementById('question');
const answersEl=document.getElementById('answers');
const nextBtn=document.getElementById('nextBtn');
const resultEl=document.getElementById('result');

function loadQuestion(){
const q=quizData[currentQuestion];
questionEl.textContent=q.question;
answersEl.innerHTML='';

q.options.forEach(option=>{
const btn=document.createElement('button');
btn.textContent=option;
btn.onclick=()=>selectAnswer(option);
answersEl.appendChild(btn);
});
}

function selectAnswer(option){
if(option===quizData[currentQuestion].answer){
score++;
}
Array.from(answersEl.children).forEach(btn=>btn.disabled=true);
}

nextBtn.addEventListener('click',()=>{
currentQuestion++;
if(currentQuestion<quizData.length){
loadQuestion();
}else{
showResult();
}
});

function showResult(){
questionEl.style.display='none';
answersEl.style.display='none';
nextBtn.style.display='none';
resultEl.innerHTML=`<h2>Your Score: ${score}/${quizData.length}</h2>`;
}

loadQuestion();
