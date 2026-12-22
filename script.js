function checkPassword(){
 const p=document.getElementById('password').value; let score=0, tips=[];
 if(p.length>=12) score++; else tips.push('Use at least 12 characters.');
 if(/[a-z]/.test(p)&&/[A-Z]/.test(p)) score++; else tips.push('Mix uppercase and lowercase letters.');
 if(/[0-9]/.test(p)) score++; else tips.push('Include numbers.');
 if(/[^A-Za-z0-9]/.test(p)) score++; else tips.push('Consider adding symbols.');
 const labels=['Very weak','Needs improvement','Fair','Good','Strong'];
 document.getElementById('passwordResult').textContent=p ? labels[score]+' — '+(tips.join(' ')||'Good work. Use a unique password and MFA.') : 'Enter a sample password first.';
}
function checkUrl(){
 const raw=document.getElementById('url').value.trim(), out=document.getElementById('urlResult');out.innerHTML='';
 if(!raw){out.textContent='Enter a URL to check.';return;}
 let notes=[];
 try{
  const u=new URL(raw);
  if(u.protocol!=='https:')notes.push('The link does not use HTTPS.');
  if(u.username||u.password)notes.push('The URL contains unusual embedded login information.');
  if(u.hostname.includes('xn--'))notes.push('The domain uses encoded characters; verify it carefully.');
  if(u.hostname.split('.').length>4)notes.push('The domain has many subdomain levels.');
  if(!notes.length)notes.push('No basic warning sign detected. This does NOT prove the link is safe.');
 }catch(e){notes.push('This does not look like a complete valid URL. Do not open unfamiliar links.');}
 notes.forEach(n=>{const li=document.createElement('li');li.textContent=n;out.appendChild(li);});
}
const questions=[
 {q:'What should you do with an unexpected message asking for your OTP?',a:['Share it quickly','Never share it; verify the request','Post it online','Forward it to everyone'],c:1,e:'Correct: OTPs should remain private.'},
 {q:'What is phishing?',a:['A computer upgrade','A type of backup','A deceptive attempt to steal information','A safe browsing mode'],c:2,e:'Correct: phishing uses deceptive messages or websites.'},
 {q:'Which practice improves account security?',a:['Reusing one password','Turning on multi-factor authentication','Sharing passwords','Ignoring updates'],c:1,e:'Correct: MFA adds another layer of protection.'},
 {q:'What is malware?',a:['A malicious software program','A secure website','A password manager','A network cable'],c:0,e:'Correct: malware is software designed to cause harm or gain unauthorized access.'},
 {q:'What should you do before clicking an unfamiliar link?',a:['Click immediately','Check the sender and destination','Enter your password','Disable security tools'],c:1,e:'Correct: verify unexpected links before opening them.'}
];let qi=0,points=0,answered=false;
function renderQuestion(){answered=false;document.getElementById('quizFeedback').textContent='';document.getElementById('question').textContent=(qi+1)+'. '+questions[qi].q;const box=document.getElementById('answers');box.innerHTML='';questions[qi].a.forEach((a,i)=>{const b=document.createElement('button');b.textContent=a;b.style.display='block';b.style.margin='8px 0';b.onclick=()=>answer(i);box.appendChild(b)});document.getElementById('next').textContent=qi===questions.length-1?'Restart quiz':'Next question';document.getElementById('score').textContent='Score: '+points+'/'+questions.length;}
function answer(i){if(answered)return;answered=true;const q=questions[qi];if(i===q.c)points++;document.getElementById('quizFeedback').textContent=(i===q.c?'Correct! ':'Not quite. ')+q.e;document.getElementById('score').textContent='Score: '+points+'/'+questions.length;}
function nextQuestion(){if(!answered){document.getElementById('quizFeedback').textContent='Choose an answer first.';return;}if(qi===questions.length-1){qi=0;points=0;}else qi++;renderQuestion();}
renderQuestion();
