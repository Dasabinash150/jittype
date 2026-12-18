export const words="time people world work learn think day new make life good way first part small place great after every right where through change school number system program computer practice skill better speed focus effort knowledge success future strong clear simple write read words hand letter each more most other about today follow open point house child water friend light sound study build move answer question understand always progress result improve quick brown fox jumps over lazy dog".split(" ");
export const paragraphs=[
"The ability to type quickly and accurately is a valuable skill in the modern world. Regular practice helps us develop confidence and improve our performance. Start slowly, focus on each letter, and gradually increase your speed. Small improvements every day can lead to remarkable results over time. Keep your hands relaxed and pay attention to the words on the screen.",
"Education opens the door to new opportunities. A good learner remains curious and patient, asks thoughtful questions, and takes time to understand new ideas. Technology allows us to connect with people and share useful information. With determination and a clear plan, anyone can develop the skills they need for the future.",
"Every morning brings a chance to make meaningful progress. Set realistic goals and give each task your full attention. A quiet workspace and a consistent routine can help you build better habits. Remember that mistakes are a natural part of learning, and every challenge offers an opportunity to improve."
];
export const exams=[
 {id:'ssc',title:'SSC-style English',desc:'Formal prose with punctuation and capital letters.',time:600,text:"Public services play an important role in the development of a nation. Effective administration requires transparency, accountability and dedication to the welfare of citizens. Government departments must maintain accurate records and deliver services in a timely manner. Citizens should have access to essential information, and public institutions should strive to improve efficiency through the responsible use of technology."},
 {id:'odisha',title:'Odisha recruitment practice',desc:'Administrative passages for regional exam preparation.',time:600,text:"The development of rural areas depends on effective planning and cooperation among local institutions. Odisha has a rich cultural heritage and diverse natural resources. Public authorities work to improve access to education, healthcare, agriculture and infrastructure. Accurate documentation and clear communication are essential for the smooth functioning of offices."},
 {id:'office',title:'Office data entry',desc:'Practise dates, numbers and formal correspondence.',time:300,text:"Reference No. 124/2026. The monthly report must be submitted by 25 December 2026. A total of 148 applications were received, of which 125 were verified. Please update the records in the department register and forward the completed statement to the concerned officer. Contact the office between 10:00 AM and 5:00 PM."}
];
export const lessons=[
{id:'home',title:'Home row',desc:'A S D F · J K L ;',text:'asdf jkl; fdsa ;lkj sad lad fall ask flask dad salad'},
{id:'upper',title:'Top row',desc:'Q W E R T · Y U I O P',text:'qwert yuiop type write quiet power pretty your upper'},
{id:'lower',title:'Bottom row',desc:'Z X C V B · N M',text:'zxcvb nm mix move zoom box van cab name next'},
{id:'common',title:'Common words',desc:'Build muscle memory for everyday words',text:'the and of to in is you that it he was for on are with as'},
{id:'punctuation',title:'Punctuation',desc:'Commas, periods and capitals',text:'Hello, world! How are you? I am ready. Yes, let us begin.'},
{id:'numbers',title:'Numbers and symbols',desc:'Improve precision with digits',text:'12345 67890 2026 10:30 25% 100.50 5+7=12 #42'}
];
export const code={
 Python:"def calculate_average(values):\n    if not values:\n        return 0\n    return sum(values) / len(values)\n\nmarks = [75, 82, 91, 88]\nprint(calculate_average(marks))",
 JavaScript:"function sum(numbers) {\n  return numbers.reduce((total, value) => total + value, 0);\n}\nconst scores = [12, 24, 36];\nconsole.log(sum(scores));",
 C:"#include <stdio.h>\nint main(void) {\n    int a = 10, b = 20;\n    printf(\"%d\\n\", a + b);\n    return 0;\n}",
 Java:"public class Main {\n    public static void main(String[] args) {\n        int total = 0;\n        for (int i = 1; i <= 10; i++) {\n            total += i;\n        }\n        System.out.println(total);\n    }\n}",
 SQL:"SELECT department, COUNT(*) AS total\nFROM students\nWHERE marks >= 60\nGROUP BY department\nORDER BY total DESC;"
};
export function makeTarget(mode,kind,seed=0){
 if(mode==='code')return code[kind]||code.Python;
 if(mode==='lesson')return Array(8).fill(lessons.find(l=>l.id===kind)?.text||lessons[0].text).join(' ');
 if(mode==='exam'){let e=exams.find(x=>x.id===kind)||exams[0];return Array(16).fill(e.text).join(' ');}
 if(mode==='paragraph')return Array.from({length:12},(_,i)=>paragraphs[(i+seed)%paragraphs.length]).join(' ');
 return Array.from({length:1200},()=>words[Math.floor(Math.random()*words.length)]).join(' ');
}
