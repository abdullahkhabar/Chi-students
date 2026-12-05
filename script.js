const DEFAULT_COURSES=[
 {id:1,code:'CS101',name:'Introduction to Programming',teacher:'Dr. Ahmed',credits:3,desc:'Programming fundamentals and problem solving.'},
 {id:2,code:'DB202',name:'Database Systems',teacher:'Dr. Sara',credits:3,desc:'Database design, SQL, and data management.'},
 {id:3,code:'NW210',name:'Computer Networks',teacher:'Dr. Omar',credits:2,desc:'Network concepts and communication.'},
 {id:4,code:'SE301',name:'Software Engineering',teacher:'Dr. Mona',credits:3,desc:'Software processes and system design.'},
 {id:5,code:'WD110',name:'Web Development',teacher:'Dr. Youssef',credits:3,desc:'Building websites with web technologies.'},
 {id:6,code:'MA120',name:'Discrete Mathematics',teacher:'Dr. Hany',credits:2,desc:'Logic, sets, and mathematical foundations.'}];

const ADMIN={user:'admin',pass:'admin123'};

/* ===== Firebase config =====
   املأ القيم التالية من إعدادات مشروعك في Firebase Console
   (Project settings > Your apps > SDK setup). اتركها فارغة للعمل المحلي فقط. */
const FIREBASE_CONFIG={
  apiKey:"AIzaSyDBmbHsPnkzcajlvFvp_ba-9NvztoeJdEw",
  authDomain:"chi-students.firebaseapp.com",
  databaseURL:"https://chi-students-default-rtdb.firebaseio.com",
  projectId:"chi-students",
  storageBucket:"chi-students.firebasestorage.app",
  messagingSenderId:"1084717887431",
  appId:"1:1084717887431:web:8ee1c6ad904f107820f3e2",
  measurementId:"G-2958MRXX8F"
};
const USE_FIREBASE=!!(FIREBASE_CONFIG.apiKey&&FIREBASE_CONFIG.databaseURL);
let db=null;

let courses=JSON.parse(localStorage.getItem('ur_courses')||'null')||DEFAULT_COURSES.slice();
let students=JSON.parse(localStorage.getItem('ur_students')||'[]');
let registrations=JSON.parse(localStorage.getItem('ur_regs')||'[]');
let currentUser=null;

const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function save(){
  if(USE_FIREBASE&&db){
    db.ref('courses').set(courses);
    db.ref('students').set(students);
    db.ref('registrations').set(registrations);
    return;
  }
  localStorage.setItem('ur_courses',JSON.stringify(courses));
  localStorage.setItem('ur_students',JSON.stringify(students));
  localStorage.setItem('ur_regs',JSON.stringify(registrations));
}
function toast(msg){$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>$('toast').classList.remove('show'),2400)}
const course=id=>courses.find(c=>c.id===Number(id));
const student=id=>students.find(s=>s.id===id);
const isAdmin=()=>currentUser&&currentUser.role==='admin';

/* ===== Auth ===== */
document.querySelectorAll('.ltab').forEach(t=>t.onclick=()=>{
  document.querySelectorAll('.ltab').forEach(x=>x.classList.toggle('active',x===t));
  $('adminLogin').hidden=t.dataset.role!=='admin';
  $('studentLogin').hidden=t.dataset.role!=='student';
});
$('adminLogin').onsubmit=e=>{e.preventDefault();
  if($('adminUser').value.trim()===ADMIN.user&&$('adminPass').value===ADMIN.pass){login({role:'admin',name:'Administrator'})}
  else toast('Invalid admin credentials.');
};
$('studentLogin').onsubmit=e=>{e.preventDefault();
  const id=$('stuId').value.trim(),pass=$('stuPass').value;
  const s=students.find(s=>s.id.toLowerCase()===id.toLowerCase()&&s.password===pass);
  if(s) login({role:'student',id:s.id,name:s.name}); else toast('Invalid student ID or password.');
};
function login(u){currentUser=u;sessionStorage.setItem('ur_user',JSON.stringify(u));enterApp()}
function logout(){currentUser=null;sessionStorage.removeItem('ur_user');location.reload()}
$('logout').onclick=logout;

function enterApp(){
  $('login').hidden=true;$('app').hidden=false;
  document.body.classList.toggle('student-mode',!isAdmin());
  $('roleLabel').textContent=isAdmin()?'Administrator':currentUser.name;
  $('welcomeTitle').textContent=isAdmin()?'Welcome to Chi students':`Welcome, ${currentUser.name}`;
  $('welcomeText').textContent=isAdmin()?'إدارة الطلاب والمقررات والتسجيلات في مكان واحد بكل سهولة.':'شاهد المحاضرات المتاحة وسجّل في المواد بكل سهولة.';
  $('coursesTitle').textContent=isAdmin()?'Courses':'My Lectures';
  $('coursesSub').textContent=isAdmin()?'Available university courses.':'المحاضرات المتاحة — اضغط Register للتسجيل.';
  $('regStatLabel').textContent=isAdmin()?'Registrations':'My Registrations';
  $('recentTitle').textContent=isAdmin()?'Recent Registrations':'My Registrations';
  if(!isAdmin()){page('courses')}
  render();
}

/* ===== Render ===== */
function myRegs(){return isAdmin()?registrations:registrations.filter(r=>r.studentId===currentUser.id)}
function tableRows(list,withStudent=true){
  if(!list.length)return '<div class="empty">No records to display yet.</div>';
  return `<table><thead><tr>${withStudent?'<th>Student</th>':''}<th>Course</th><th>Code</th><th>Date</th><th>Status</th>${isAdmin()?'<th></th>':''}</tr></thead><tbody>${list.map(r=>{
    let s=student(r.studentId),c=course(r.courseId);
    return `<tr>${withStudent?`<td>${s?esc(s.name):'Unknown'}</td>`:''}<td>${c?esc(c.name):'-'}</td><td>${c?c.code:'-'}</td><td>${esc(r.date)}</td><td><span class="badge">Confirmed</span></td>${isAdmin()?`<td><div class="row-actions"><button class="btn-sm btn-danger" data-delreg="${r.id}">Delete</button></div></td>`:''}</tr>`;
  }).join('')}</tbody></table>`;
}
function render(){
  $('studentCount').textContent=students.length;
  $('courseCount').textContent=courses.length;
  $('registrationCount').textContent=myRegs().length;
  $('recent').innerHTML=tableRows([...myRegs()].reverse().slice(0,5),isAdmin());

  let q=$('studentSearch').value.toLowerCase(),found=students.filter(s=>(s.name+s.email+s.id).toLowerCase().includes(q));
  $('studentsTable').innerHTML=found.length?`<table><thead><tr><th>Name</th><th>Student ID</th><th>Email</th><th>Registrations</th><th></th></tr></thead><tbody>${found.map(s=>`<tr><td>${esc(s.name)}</td><td>${esc(s.id)}</td><td>${esc(s.email)}</td><td>${registrations.filter(r=>r.studentId===s.id).length}</td><td><div class="row-actions"><button class="btn-sm btn-edit" data-editstu="${esc(s.id)}">Edit</button><button class="btn-sm btn-danger" data-delstu="${esc(s.id)}">Delete</button></div></td></tr>`).join('')}</tbody></table>`:'<div class="empty">No students found. Add your first student.</div>';

  $('courseCards').innerHTML=courses.map(c=>{
    const reg=registrations.find(r=>r.courseId===c.id&&(!isAdmin()&&r.studentId===currentUser.id));
    const already=isAdmin()?false:!!reg;
    return `<article class="course"><span class="code">${esc(c.code)}</span><h3>${esc(c.name)}</h3><p>${esc(c.desc)}</p><p>${esc(c.teacher)} · ${c.credits} Credits</p>${isAdmin()?`<div class="course-actions"><button class="btn-sm btn-edit" data-editcourse="${c.id}">Edit</button><button class="btn-sm btn-danger" data-delcourse="${c.id}">Delete</button></div>`:`<button class="btn-register" data-regcourse="${c.id}" ${already?'disabled':''}>${already?'✓ Registered':'Register'}</button>`}</article>`;
  }).join('');

  let term=$('registrationSearch').value.toLowerCase(),regs=[...myRegs()].reverse().filter(r=>{let s=student(r.studentId),c=course(r.courseId);return ((s?.name||'')+(s?.id||'')+(c?.name||'')+(c?.code||'')).toLowerCase().includes(term)});
  $('registrationsTable').innerHTML=tableRows(regs,isAdmin());
}

/* ===== Navigation ===== */
function page(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id===id));
  document.querySelectorAll('.nav').forEach(n=>n.classList.toggle('active',n.dataset.page===id));
  $('title').textContent=id[0].toUpperCase()+id.slice(1);
  closeMenu();
}
document.querySelectorAll('.nav').forEach(n=>n.onclick=()=>page(n.dataset.page));

/* ===== Students CRUD ===== */
function openStudent(id){
  $('studentForm').reset();$('editStudentId').value='';
  if(id){const s=student(id);if(!s)return;$('editStudentId').value=s.id;$('studentName').value=s.name;$('studentEmail').value=s.email;$('studentId').value=s.id;$('studentPass').value=s.password||'';$('studentDialogTitle').textContent='Edit Student';}
  else $('studentDialogTitle').textContent='Add New Student';
  $('studentDialog').showModal();
}
$('addStudent').onclick=()=>openStudent();
$('studentForm').onsubmit=e=>{
  e.preventDefault();
  const editId=$('editStudentId').value;
  const name=$('studentName').value.trim(),email=$('studentEmail').value.trim(),id=$('studentId').value.trim(),password=$('studentPass').value;
  if(students.some(s=>s.id.toLowerCase()===id.toLowerCase()&&s.id!==editId))return toast('Student ID already exists.');
  if(students.some(s=>s.email.toLowerCase()===email.toLowerCase()&&s.id!==editId))return toast('Email already exists.');
  if(editId){const s=student(editId);Object.assign(s,{name,email,id,password});}
  else students.push({name,email,id,password});
  save();$('studentDialog').close();render();toast(editId?'Student updated.':'Student added successfully.');
};

/* ===== Courses CRUD ===== */
function openCourse(id){
  $('courseForm').reset();$('editCourseId').value='';
  if(id){const c=course(id);if(!c)return;$('editCourseId').value=c.id;$('courseCode').value=c.code;$('courseName').value=c.name;$('courseTeacher').value=c.teacher;$('courseCredits').value=c.credits;$('courseDesc').value=c.desc;$('courseDialogTitle').textContent='Edit Course';}
  else $('courseDialogTitle').textContent='Add New Course';
  $('courseDialog').showModal();
}
$('addCourse').onclick=()=>openCourse();
$('courseForm').onsubmit=e=>{
  e.preventDefault();
  const editId=$('editCourseId').value;
  const code=$('courseCode').value.trim(),name=$('courseName').value.trim(),teacher=$('courseTeacher').value.trim(),credits=Number($('courseCredits').value),desc=$('courseDesc').value.trim();
  if(courses.some(c=>c.code.toLowerCase()===code.toLowerCase()&&c.id!==Number(editId)))return toast('Course code already exists.');
  if(editId){Object.assign(course(editId),{code,name,teacher,credits,desc});}
  else courses.push({id:Date.now(),code,name,teacher,credits,desc});
  save();$('courseDialog').close();render();toast(editId?'Course updated.':'Course added.');
};

/* ===== Registration ===== */
function openRegistration(preCourse){
  if(!isAdmin()&&!students.length){toast('No students yet.');return}
  if(!courses.length){toast('Add a course first.');return}
  if(isAdmin()){
    if(!students.length){toast('Add a student first.');page('students');return}
    $('regStudent').innerHTML=students.map(s=>`<option value="${esc(s.id)}">${esc(s.name)} (${esc(s.id)})</option>`).join('');
    $('regStudent').disabled=false;
  }else{
    $('regStudent').innerHTML=`<option value="${esc(currentUser.id)}">${esc(currentUser.name)}</option>`;
    $('regStudent').disabled=true;
  }
  $('regCourse').innerHTML=courses.map(c=>`<option value="${c.id}">${c.code} — ${c.name}</option>`).join('');
  if(preCourse)$('regCourse').value=preCourse;
  $('registrationDialog').showModal();
}
$('addRegistration').onclick=()=>openRegistration();$('quick').onclick=()=>openRegistration();
$('registrationForm').onsubmit=e=>{
  e.preventDefault();
  const studentId=isAdmin()?$('regStudent').value:currentUser.id,courseId=Number($('regCourse').value);
  if(registrations.some(r=>r.studentId===studentId&&r.courseId===courseId))return toast('Already registered in this course.');
  registrations.push({id:Date.now(),studentId,courseId,date:new Date().toLocaleDateString()});
  save();$('registrationDialog').close();render();toast('Registration completed.');
};

/* ===== Global click delegation for row actions ===== */
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.delreg){registrations=registrations.filter(r=>r.id!==Number(b.dataset.delreg));save();render();toast('Registration deleted.');}
  else if(b.dataset.editstu)openStudent(b.dataset.editstu);
  else if(b.dataset.delstu){const id=b.dataset.delstu;students=students.filter(s=>s.id!==id);registrations=registrations.filter(r=>r.studentId!==id);save();render();toast('Student deleted.');}
  else if(b.dataset.editcourse)openCourse(b.dataset.editcourse);
  else if(b.dataset.delcourse){const id=Number(b.dataset.delcourse);courses=courses.filter(c=>c.id!==id);registrations=registrations.filter(r=>r.courseId!==id);save();render();toast('Course deleted.');}
  else if(b.dataset.regcourse)openRegistration(b.dataset.regcourse);
});

/* ===== Dialog close ===== */
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>$(b.dataset.close).close());

/* ===== Search ===== */
$('studentSearch').oninput=render;$('registrationSearch').oninput=render;

/* ===== Mobile menu ===== */
function closeMenu(){document.body.classList.remove('rtl-open');$('overlay').classList.remove('show')}
$('menuBtn').onclick=()=>{document.body.classList.add('rtl-open');$('overlay').classList.add('show')};
$('menuClose').onclick=closeMenu;$('overlay').onclick=closeMenu;

/* ===== Boot ===== */
function initFirebase(){
  try{
    firebase.initializeApp(FIREBASE_CONFIG);
    db=firebase.database();
    db.ref('courses').on('value',snap=>{courses=snap.val()||[];if(currentUser)render()});
    db.ref('students').on('value',snap=>{students=snap.val()||[];if(currentUser)render()});
    db.ref('registrations').on('value',snap=>{registrations=snap.val()||[];if(currentUser)render()});
    db.ref('courses').once('value').then(s=>{if(!s.val()||!s.val().length)db.ref('courses').set(DEFAULT_COURSES)});
  }catch(err){console.warn('Firebase init failed, using local mode.',err);}
}
const saved=JSON.parse(sessionStorage.getItem('ur_user')||'null');
if(USE_FIREBASE)initFirebase();
if(saved){currentUser=saved;enterApp()}