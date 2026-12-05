const ADMIN={user:'admin',pass:'admin123'};
let currentUser=null;

const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(msg){$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>$('toast').classList.remove('show'),2400)}

/* قراءة البيانات من الطبقة الواحدة */
const S=()=>DB.state;
const courses=()=>S().courses;
const doctors=()=>S().doctors;
const students=()=>S().students;
const registrations=()=>S().registrations;
const course=id=>courses().find(c=>c.id===Number(id));
const student=id=>students().find(s=>s.id===id);
const doctor=id=>doctors().find(d=>d.id===Number(id));
const doctorName=id=>{const d=doctor(id);return d?d.name:'—'};
const regCount=cid=>registrations().filter(r=>r.courseId===Number(cid)).length;
const seatsLeft=c=>Math.max(0,(Number(c.seats)||0)-regCount(c.id));
const isFull=c=>seatsLeft(c)===0;
const isAdmin=()=>currentUser&&currentUser.role==='admin';
const initials=s=>String(s).trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();
function applyHero(){const hero=$('heroImage');if(!hero)return;const src=(S().settings&&S().settings.heroImage)||'hero.png';if(hero.getAttribute('src')!==src)hero.src=src}

/* ===== Auth ===== */
document.querySelectorAll('.ltab').forEach(t=>t.onclick=()=>{
  document.querySelectorAll('.ltab').forEach(x=>x.classList.toggle('active',x===t));
  $('adminLogin').hidden=t.dataset.role!=='admin';
  $('studentLogin').hidden=t.dataset.role!=='student';
});
$('adminLogin').onsubmit=e=>{e.preventDefault();
  if($('adminUser').value.trim()===ADMIN.user&&$('adminPass').value===ADMIN.pass){login({role:'admin',name:'Administrator'})}
  else toast(t('loginFailed'));
};
$('studentLogin').onsubmit=e=>{e.preventDefault();
  const id=$('stuId').value.trim(),pass=$('stuPass').value;
  const s=students().find(s=>s.id.toLowerCase()===id.toLowerCase()&&s.password===pass);
  if(s) login({role:'student',id:s.id,name:s.name}); else toast(t('loginFailed'));
};
function login(u){currentUser=u;sessionStorage.setItem('ur_user',JSON.stringify(u));enterApp()}
function logout(){currentUser=null;sessionStorage.removeItem('ur_user');location.reload()}
$('logout').onclick=logout;

function enterApp(){
  $('login').hidden=true;$('app').hidden=false;
  document.body.classList.toggle('student-mode',!isAdmin());
  $('roleLabel').textContent=isAdmin()?t('admin'):currentUser.name;
  $('welcomeTitle').textContent=isAdmin()?t('welcomeAdmin'):t('welcomeStudent').replace('{name}',currentUser.name);
  $('welcomeText').textContent=isAdmin()?t('welcomeTextAdmin'):t('welcomeTextStudent');
  $('coursesTitle').textContent=isAdmin()?t('courses'):t('myLectures');
  $('coursesSub').textContent=isAdmin()?t('coursesSubAdmin'):t('coursesSubStudent');
  $('regStatLabel').textContent=isAdmin()?t('registrations'):t('myRegistrations');
  $('recentTitle').textContent=isAdmin()?t('recentRegistrations'):t('myRegistrations');
  render();
  if(!isAdmin())page('courses');
}
window.refreshUI=()=>{if(currentUser)enterApp()};

/* ===== Render ===== */
function myRegs(){return isAdmin()?registrations():registrations().filter(r=>r.studentId===currentUser.id)}
function tableRows(list,withStudent=true){
  if(!list.length)return `<div class="empty">${t('noRecords')}</div>`;
  return `<table><thead><tr>${withStudent?`<th>${t('student')}</th>`:''}<th>${t('courses')}</th><th>${t('code')}</th><th>${t('date')}</th><th>${t('status')}</th>${isAdmin()?'<th></th>':''}</tr></thead><tbody>${list.map(r=>{
    let s=student(r.studentId),c=course(r.courseId);
    return `<tr>${withStudent?`<td>${s?esc(s.name):t('unknown')}</td>`:''}<td>${c?esc(c.name):'-'}</td><td>${c?c.code:'-'}</td><td>${esc(r.date)}</td><td><span class="badge">${t('confirmed')}</span></td>${isAdmin()?`<td><div class="row-actions"><button class="btn-sm btn-danger" data-delreg="${r.id}">${t('delete')}</button></div></td>`:''}</tr>`;
  }).join('')}</tbody></table>`;
}
function render(){
  applyHero();
  $('studentCount').textContent=students().length;
  $('courseCount').textContent=courses().length;
  $('registrationCount').textContent=myRegs().length;
  $('recent').innerHTML=tableRows([...myRegs()].reverse().slice(0,5),isAdmin());

  let q=$('studentSearch').value.toLowerCase(),found=students().filter(s=>(s.name+s.email+s.id).toLowerCase().includes(q));
  $('studentsTable').innerHTML=found.length?`<table><thead><tr><th>${t('name')}</th><th>${t('studentId')}</th><th>${t('emailAddress')}</th><th>${t('registrations')}</th><th></th></tr></thead><tbody>${found.map(s=>`<tr><td>${esc(s.name)}</td><td>${esc(s.id)}</td><td>${esc(s.email)}</td><td>${registrations().filter(r=>r.studentId===s.id).length}</td><td><div class="row-actions"><button class="btn-sm btn-edit" data-editstu="${esc(s.id)}">${t('edit')}</button><button class="btn-sm btn-danger" data-delstu="${esc(s.id)}">${t('delete')}</button></div></td></tr>`).join('')}</tbody></table>`:`<div class="empty">${t('noStudentsFound')}</div>`;

  $('courseCards').innerHTML=courses().map(c=>{
    const already=!isAdmin()&&!!registrations().find(r=>r.courseId===c.id&&r.studentId===currentUser.id);
    const full=isFull(c);
    const meta=`<p>${esc(doctorName(c.doctorId))} · ${c.credits} ${t('credits')}</p><p class="meta">${esc(c.day)} ${esc(c.time)}</p><p class="seats ${full?'full':''}">${full?t('full'):`${t('seatsAvailable')}: ${seatsLeft(c)} / ${c.seats}`}</p>`;
    return `<article class="course"><span class="code">${esc(c.code)}</span><h3>${esc(c.name)}</h3><p>${esc(c.desc)}</p>${meta}${isAdmin()?`<div class="course-actions"><button class="btn-sm btn-edit" data-editcourse="${c.id}">${t('edit')}</button><button class="btn-sm btn-danger" data-delcourse="${c.id}">${t('delete')}</button></div>`:`<button class="btn-register" data-regcourse="${c.id}" ${already||full?'disabled':''}>${already?t('registered'):(full?t('full'):t('register'))}</button>`}</article>`;
  }).join('');

  let term=$('registrationSearch').value.toLowerCase(),regs=[...myRegs()].reverse().filter(r=>{let s=student(r.studentId),c=course(r.courseId);return ((s?.name||'')+(s?.id||'')+(c?.name||'')+(c?.code||'')).toLowerCase().includes(term)});
  $('registrationsTable').innerHTML=tableRows(regs,isAdmin());
}
DB.subscribe(()=>{if(currentUser)render()});

/* ===== Navigation ===== */
function page(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id===id));
  document.querySelectorAll('.nav').forEach(n=>n.classList.toggle('active',n.dataset.page===id));
  $('title').textContent=t(id);
  if(id==='profile')openProfile();
  closeMenu();
}
document.querySelectorAll('.nav').forEach(n=>n.onclick=()=>page(n.dataset.page));

/* ===== Profile (student) ===== */
function openProfile(){
  const me=student(currentUser.id);
  $('profileName').value=me?me.name:currentUser.name;
  const av=$('profileAvatar');
  if(me&&me.image){av.innerHTML=`<img src="${me.image}" alt="">`;}
  else av.textContent=initials(currentUser.name);
  $('profilePhoto').value='';
}
$('profileForm').onsubmit=e=>{
  e.preventDefault();
  const me=student(currentUser.id);if(!me)return;
  const name=$('profileName').value.trim();if(!name)return toast(t('errName'));
  me.name=name;currentUser.name=name;
  const file=$('profilePhoto').files[0];
  const done=()=>{DB.save();toast(t('profileSaved'));openProfile();render()};
  if(file){const r=new FileReader();r.onload=()=>{me.image=r.result;done()};r.readAsDataURL(file);}
  else done();
};

/* ===== Students CRUD ===== */
function openStudent(id){
  $('studentForm').reset();$('editStudentId').value='';
  if(id){const s=student(id);if(!s)return;$('editStudentId').value=s.id;$('studentName').value=s.name;$('studentEmail').value=s.email;$('studentId').value=s.id;$('studentPass').value=s.password||'';$('studentDialogTitle').textContent=t('editStudentTitle');}
  else $('studentDialogTitle').textContent=t('addStudentTitle');
  $('studentDialog').showModal();
}
$('addStudent').onclick=()=>openStudent();
$('studentForm').onsubmit=e=>{
  e.preventDefault();
  const editId=$('editStudentId').value;
  const name=$('studentName').value.trim(),email=$('studentEmail').value.trim(),id=$('studentId').value.trim(),password=$('studentPass').value;
  if(!name)return toast(t('errName'));
  if(students().some(s=>s.id.toLowerCase()===id.toLowerCase()&&s.id!==editId))return toast(t('errStudentId'));
  if(students().some(s=>s.email.toLowerCase()===email.toLowerCase()&&s.id!==editId))return toast(t('errEmail'));
  if(editId){Object.assign(student(editId),{name,email,id,password});}
  else students().push({name,email,id,password});
  DB.save();$('studentDialog').close();toast(editId?t('regStudentUpdated'):t('regStudentAdded'));
};

/* ===== Courses CRUD ===== */
function openCourse(id){
  $('courseForm').reset();$('editCourseId').value='';
  $('regCourseDoctor').innerHTML=`<option value="">${t('selectDoctor')}</option>`+doctors().map(d=>`<option value="${d.id}">${esc(d.name)}</option>`).join('');
  if(id){const c=course(id);if(!c)return;$('editCourseId').value=c.id;$('courseCode').value=c.code;$('courseName').value=c.name;$('regCourseDoctor').value=c.doctorId||'';$('courseCredits').value=c.credits;$('courseDay').value=c.day||'';$('courseTime').value=c.time||'';$('courseSeats').value=c.seats||'';$('courseDesc').value=c.desc;$('courseDialogTitle').textContent=t('editCourseTitle');}
  else $('courseDialogTitle').textContent=t('addCourseTitle');
  $('courseDialog').showModal();
}
$('addCourse').onclick=()=>openCourse();
$('courseForm').onsubmit=e=>{
  e.preventDefault();
  const editId=$('editCourseId').value;
  const code=$('courseCode').value.trim(),name=$('courseName').value.trim(),doctorId=Number($('regCourseDoctor').value)||null,credits=Number($('courseCredits').value),day=$('courseDay').value.trim(),time=$('courseTime').value.trim(),seats=Number($('courseSeats').value),desc=$('courseDesc').value.trim();
  if(!name)return toast(t('errName'));
  if(!(credits>0))return toast(t('errCredits'));
  if(!(seats>0))return toast(t('errSeats'));
  if(courses().some(c=>c.code.toLowerCase()===code.toLowerCase()&&c.id!==Number(editId)))return toast(t('errCourseCode'));
  if(editId){Object.assign(course(editId),{code,name,doctorId,credits,day,time,seats,desc});}
  else courses().push({id:Date.now(),code,name,doctorId,credits,day,time,seats,desc});
  DB.save();$('courseDialog').close();toast(editId?t('regCourseUpdated'):t('regCourseAdded'));
};

/* ===== Registration ===== */
function openRegistration(preCourse){
  if(!isAdmin()&&!students().length){toast(t('noStudents'));return}
  if(!courses().length){toast(t('errAddCourseFirst'));return}
  if(isAdmin()){
    if(!students().length){toast(t('errAddStudentFirst'));page('students');return}
    $('regStudent').innerHTML=students().map(s=>`<option value="${esc(s.id)}">${esc(s.name)} (${esc(s.id)})</option>`).join('');
    $('regStudent').disabled=false;
  }else{
    $('regStudent').innerHTML=`<option value="${esc(currentUser.id)}">${esc(currentUser.name)}</option>`;
    $('regStudent').disabled=true;
  }
  $('regCourse').innerHTML=courses().map(c=>`<option value="${c.id}">${c.code} — ${c.name}${isFull(c)?` (${t('full')})`:''}</option>`).join('');
  if(preCourse)$('regCourse').value=preCourse;
  $('registrationDialog').showModal();
}
$('addRegistration').onclick=()=>openRegistration();$('quick').onclick=()=>openRegistration();
$('registrationForm').onsubmit=e=>{
  e.preventDefault();
  const studentId=isAdmin()?$('regStudent').value:currentUser.id,courseId=Number($('regCourse').value);
  const c=course(courseId);if(!c)return toast(t('errSelectCourse'));
  if(registrations().some(r=>r.studentId===studentId&&r.courseId===courseId))return toast(t('errAlready'));
  if(isFull(c))return toast(t('errFull'));
  registrations().push({id:Date.now(),studentId,courseId,date:new Date().toLocaleDateString()});
  DB.save();$('registrationDialog').close();toast(t('regRegistered'));
};

/* ===== Global click delegation for row actions ===== */
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.delreg){const id=Number(b.dataset.delreg);S().registrations=S().registrations.filter(r=>r.id!==id);DB.save();toast(t('regDeleted'));}
  else if(b.dataset.editstu)openStudent(b.dataset.editstu);
  else if(b.dataset.delstu){const id=b.dataset.delstu;S().students=S().students.filter(s=>s.id!==id);S().registrations=S().registrations.filter(r=>r.studentId!==id);DB.save();toast(t('regDeleted'));}
  else if(b.dataset.editcourse)openCourse(b.dataset.editcourse);
  else if(b.dataset.delcourse){const id=Number(b.dataset.delcourse);S().courses=S().courses.filter(c=>c.id!==id);S().registrations=S().registrations.filter(r=>r.courseId!==id);DB.save();toast(t('regDeleted'));}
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
DB.init();
const saved=JSON.parse(sessionStorage.getItem('ur_user')||'null');
if(saved){currentUser=saved;enterApp()}