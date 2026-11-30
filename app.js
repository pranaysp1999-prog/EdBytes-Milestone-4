const questions=[{text:'Which tag is a heading?',choices:['h1','p','div'],answer:0},{text:'Which language styles a page?',choices:['CSS','SQL','C++'],answer:0},{text:'How many days in a week?',choices:['5','7','9'],answer:1}];
let index=0,score=0,answered=false;

function render(){
  document.getElementById('question').textContent = questions[index].text;
  document.getElementById('feedback').textContent = '';
  answered=false;
  let box = document.getElementById('answers') || document.getElementById('choices') || document.getElementById('options');
  if(!box){
    box = document.createElement('div');
    box.id = 'answers';
    document.getElementById('question').after(box);
  }
  box.innerHTML='';
  questions[index].choices.forEach((choice,i)=>{
    let btn = document.createElement('button');
    btn.textContent = choice;
    btn.onclick = ()=>{
      if(answered) return;
      answered=true;
      if(i === questions[index].answer){
        score++;
        document.getElementById('feedback').textContent = 'Correct!';
      } else {
        document.getElementById('feedback').textContent = 'Incorrect! Correct answer: ' + questions[index].choices[questions[index].answer];
      }
    };
    box.appendChild(btn);
  });
}

document.getElementById('next').onclick=()=>{
  if(!answered){
    document.getElementById('feedback').textContent = 'Please select an answer first!';
    return;
  }
  index++;
  if(index < questions.length){
    render();
  } else {
    document.getElementById('question').textContent = 'Quiz Finished!';
    let box = document.getElementById('answers');
    if(box) box.innerHTML='';
    document.getElementById('feedback').textContent = 'Your Score: ' + score + ' out of 3';
    document.getElementById('next').style.display='none';
  }
};
render();