/* ==========================================================
   شاشة الإدارة (admin.html)
   ملاحظة: كلمة المرور أدناه مجرد حاجز بسيط لمنع العبث
   وليست أماناً حقيقياً — أي شخص يفتح الكود يستطيع رؤيتها.
   ========================================================== */
const ADMIN_PASSWORD='admin123';

const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(msg){$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>$('toast').classList.remove('show'),2400)}

const S=()=>DB.state;
const courses=()=>S().courses;
const doctors=()=>S().doctors;
const doctorName=id=>{const d=doctors().find(x=>x.id===Number(id));return d?d.name:'—'};

/* ===== Password gate ===== */
$('gateForm').onsubmit=e=>{
  e.preventDefault();
  if($('gatePass').value===ADMIN_PASSWORD){
    $('gate').hidden=true;$('adminApp').hidden=false;
    render();
  }else toast(t('loginFailed'));
};

/* ===== Render tables ===== */
function render(){
  const prev=$('siteImagePreview');
  if(prev){const src=(S().settings&&S().settings.heroImage)||'hero.png';if(prev.getAttribute('src')!==src)prev.src=src;}
  const opts=`<option value="">${t('selectDoctor')}</option>`+doctors().map(d=>`<option value="${d.id}">${esc(d.name)}</option>`).join('');
  const keep=$('courseDoctor').value;
  $('courseDoctor').innerHTML=opts;
  if(keep)$('courseDoctor').value=keep;

  $('coursesTable').innerHTML=courses().length?`<table><thead><tr><th>${t('code')}</th><th>${t('name')}</th><th>${t('doctor')}</th><th>${t('credits')}</th><th>${t('day')}</th><th>${t('time')}</th><th>${t('seats')}</th><th></th></tr></thead><tbody>${courses().map(c=>`<tr><td>${esc(c.code)}</td><td>${esc(c.name)}</td><td>${esc(doctorName(c.doctorId))}</td><td>${c.credits}</td><td>${esc(c.day)}</td><td>${esc(c.time)}</td><td>${c.seats}</td><td><div class="row-actions"><button class="btn-sm btn-edit" data-editcourse="${c.id}">${t('edit')}</button><button class="btn-sm btn-danger" data-delcourse="${c.id}">${t('delete')}</button></div></td></tr>`).join('')}</tbody></table>`:`<div class="empty">${t('noCourses')}</div>`;

  $('doctorsTable').innerHTML=doctors().length?`<table><thead><tr><th>${t('name')}</th><th>${t('department')}</th><th>${t('emailAddress')}</th><th></th></tr></thead><tbody>${doctors().map(d=>`<tr><td>${esc(d.name)}</td><td>${esc(d.dept)}</td><td>${esc(d.email)}</td><td><div class="row-actions"><button class="btn-sm btn-edit" data-editdoctor="${d.id}">${t('edit')}</button><button class="btn-sm btn-danger" data-deldoctor="${d.id}">${t('delete')}</button></div></td></tr>`).join('')}</tbody></table>`:`<div class="empty">${t('noDoctors')}</div>`;
}
DB.subscribe(render);
window.refreshUI=render;

/* ===== Course form ===== */
function resetCourseForm(){
  $('courseForm').reset();$('editCourseId').value='';
  $('courseSave').textContent=t('saveCourse');$('courseCancel').hidden=true;
}
$('courseCancel').onclick=resetCourseForm;
$('courseForm').onsubmit=e=>{
  e.preventDefault();
  const editId=$('editCourseId').value;
  const code=$('courseCode').value.trim(),name=$('courseName').value.trim(),doctorId=Number($('courseDoctor').value)||null,credits=Number($('courseCredits').value),day=$('courseDay').value.trim(),time=$('courseTime').value.trim(),seats=Number($('courseSeats').value),desc=$('courseDesc').value.trim();
  if(!code)return toast(t('errCode'));
  if(!name)return toast(t('errName'));
  if(!doctorId)return toast(t('selectDoctor'));
  if(!(credits>0))return toast(t('errCredits'));
  if(!(seats>0))return toast(t('errSeats'));
  if(courses().some(c=>c.code.toLowerCase()===code.toLowerCase()&&c.id!==Number(editId)))return toast(t('errCourseCode'));
  if(editId){Object.assign(courses().find(c=>c.id===Number(editId)),{code,name,doctorId,credits,day,time,seats,desc});}
  else courses().push({id:Date.now(),code,name,doctorId,credits,day,time,seats,desc});
  DB.save();resetCourseForm();toast(editId?t('regCourseUpdated'):t('regCourseAdded'));
};

/* ===== Doctor form ===== */
function resetDoctorForm(){
  $('doctorForm').reset();$('editDoctorId').value='';
  $('doctorSave').textContent=t('saveDoctor');$('doctorCancel').hidden=true;
}
$('doctorCancel').onclick=resetDoctorForm;
$('doctorForm').onsubmit=e=>{
  e.preventDefault();
  const editId=$('editDoctorId').value;
  const name=$('doctorName').value.trim(),dept=$('doctorDept').value.trim(),email=$('doctorEmail').value.trim();
  if(!name)return toast(t('errName'));
  if(!dept)return toast(t('errDept'));
  if(!email)return toast(t('errEmailReq'));
  if(doctors().some(d=>d.email.toLowerCase()===email.toLowerCase()&&d.id!==Number(editId)))return toast(t('errEmail'));
  if(editId){Object.assign(doctors().find(d=>d.id===Number(editId)),{name,dept,email});}
  else doctors().push({id:Date.now(),name,dept,email});
  DB.save();resetDoctorForm();toast(editId?t('doctorUpdated'):t('doctorAdded'));
};

/* ===== Row actions (delegation) ===== */
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.editcourse){
    const c=courses().find(x=>x.id===Number(b.dataset.editcourse));if(!c)return;
    $('editCourseId').value=c.id;$('courseCode').value=c.code;$('courseName').value=c.name;$('courseDoctor').value=c.doctorId||'';$('courseCredits').value=c.credits;$('courseDay').value=c.day||'';$('courseTime').value=c.time||'';$('courseSeats').value=c.seats||'';$('courseDesc').value=c.desc||'';
    $('courseSave').textContent=t('updateCourse');$('courseCancel').hidden=false;window.scrollTo({top:0,behavior:'smooth'});
  }
  else if(b.dataset.delcourse){
    const id=Number(b.dataset.delcourse);
    if(!confirm(t('confirmDeleteCourse')))return;
    S().courses=S().courses.filter(c=>c.id!==id);
    S().registrations=S().registrations.filter(r=>r.courseId!==id);
    DB.save();toast(t('courseDeleted'));
  }
  else if(b.dataset.editdoctor){
    const d=doctors().find(x=>x.id===Number(b.dataset.editdoctor));if(!d)return;
    $('editDoctorId').value=d.id;$('doctorName').value=d.name;$('doctorDept').value=d.dept;$('doctorEmail').value=d.email;
    $('doctorSave').textContent=t('updateDoctor');$('doctorCancel').hidden=false;window.scrollTo({top:0,behavior:'smooth'});
  }
  else if(b.dataset.deldoctor){
    const id=Number(b.dataset.deldoctor);
    if(!confirm(t('confirmDeleteDoctor')))return;
    S().doctors=S().doctors.filter(d=>d.id!==id);
    S().courses=S().courses.map(c=>c.doctorId===id?{...c,doctorId:null}:c);
    DB.save();toast(t('doctorDeleted'));
  }
});

/* ===== Reset to defaults ===== */
$('resetDefaults').onclick=()=>{
  if(!confirm(t('confirmReset')))return;
  DB.resetDefaults();resetCourseForm();resetDoctorForm();toast(t('resetDone'));
};

/* ===== Site image ===== */
$('siteImageFile').onchange=()=>{
  const file=$('siteImageFile').files[0];
  if(file){const r=new FileReader();r.onload=()=>{$('siteImagePreview').src=r.result};r.readAsDataURL(file);}
};
$('siteImageSave').onclick=()=>{
  const file=$('siteImageFile').files[0];
  if(!file)return toast(t('imageHint'));
  const r=new FileReader();
  r.onload=()=>{S().settings=S().settings||{heroImage:''};S().settings.heroImage=r.result;DB.save();toast(t('imageUpdated'));render()};
  r.readAsDataURL(file);
};

/* ===== Boot ===== */
DB.init();
render();