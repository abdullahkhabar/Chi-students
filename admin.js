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
  }else toast('كلمة المرور غير صحيحة.');
};

/* ===== Render tables ===== */
function render(){
  // doctor options for the course form
  const opts='<option value="">— Select Doctor —</option>'+doctors().map(d=>`<option value="${d.id}">${esc(d.name)}</option>`).join('');
  const keep=$('courseDoctor').value;
  $('courseDoctor').innerHTML=opts;
  if(keep)$('courseDoctor').value=keep;

  // courses table
  $('coursesTable').innerHTML=courses().length?`<table><thead><tr><th>Code</th><th>Name</th><th>Doctor</th><th>Credits</th><th>Day</th><th>Time</th><th>Seats</th><th></th></tr></thead><tbody>${courses().map(c=>`<tr><td>${esc(c.code)}</td><td>${esc(c.name)}</td><td>${esc(doctorName(c.doctorId))}</td><td>${c.credits}</td><td>${esc(c.day)}</td><td>${esc(c.time)}</td><td>${c.seats}</td><td><div class="row-actions"><button class="btn-sm btn-edit" data-editcourse="${c.id}">Edit</button><button class="btn-sm btn-danger" data-delcourse="${c.id}">Delete</button></div></td></tr>`).join('')}</tbody></table>`:'<div class="empty">لا توجد مواد.</div>';

  // doctors table
  $('doctorsTable').innerHTML=doctors().length?`<table><thead><tr><th>Name</th><th>Department</th><th>Email</th><th></th></tr></thead><tbody>${doctors().map(d=>`<tr><td>${esc(d.name)}</td><td>${esc(d.dept)}</td><td>${esc(d.email)}</td><td><div class="row-actions"><button class="btn-sm btn-edit" data-editdoctor="${d.id}">Edit</button><button class="btn-sm btn-danger" data-deldoctor="${d.id}">Delete</button></div></td></tr>`).join('')}</tbody></table>`:'<div class="empty">لا يوجد دكاترة.</div>';
}
DB.subscribe(render);

/* ===== Course form ===== */
function resetCourseForm(){
  $('courseForm').reset();$('editCourseId').value='';
  $('courseSave').textContent='Save Course';$('courseCancel').hidden=true;
}
$('courseCancel').onclick=resetCourseForm;
$('courseForm').onsubmit=e=>{
  e.preventDefault();
  const editId=$('editCourseId').value;
  const code=$('courseCode').value.trim(),name=$('courseName').value.trim(),doctorId=Number($('courseDoctor').value)||null,credits=Number($('courseCredits').value),day=$('courseDay').value.trim(),time=$('courseTime').value.trim(),seats=Number($('courseSeats').value),desc=$('courseDesc').value.trim();
  if(!code)return toast('أدخل كود المادة.');
  if(!name)return toast('أدخل اسم المادة.');
  if(!doctorId)return toast('اختر الدكتور.');
  if(!(credits>0))return toast('الساعات يجب أن تكون رقماً موجباً.');
  if(!(seats>0))return toast('عدد الأماكن يجب أن يكون رقماً موجباً.');
  if(courses().some(c=>c.code.toLowerCase()===code.toLowerCase()&&c.id!==Number(editId)))return toast('كود المادة موجود مسبقاً.');
  if(editId){Object.assign(courses().find(c=>c.id===Number(editId)),{code,name,doctorId,credits,day,time,seats,desc});}
  else courses().push({id:Date.now(),code,name,doctorId,credits,day,time,seats,desc});
  DB.save();resetCourseForm();toast(editId?'تم تحديث المادة.':'تمت إضافة المادة.');
};

/* ===== Doctor form ===== */
function resetDoctorForm(){
  $('doctorForm').reset();$('editDoctorId').value='';
  $('doctorSave').textContent='Save Doctor';$('doctorCancel').hidden=true;
}
$('doctorCancel').onclick=resetDoctorForm;
$('doctorForm').onsubmit=e=>{
  e.preventDefault();
  const editId=$('editDoctorId').value;
  const name=$('doctorName').value.trim(),dept=$('doctorDept').value.trim(),email=$('doctorEmail').value.trim();
  if(!name)return toast('أدخل اسم الدكتور.');
  if(!dept)return toast('أدخل القسم.');
  if(!email)return toast('أدخل الإيميل.');
  if(doctors().some(d=>d.email.toLowerCase()===email.toLowerCase()&&d.id!==Number(editId)))return toast('الإيميل موجود مسبقاً.');
  if(editId){Object.assign(doctors().find(d=>d.id===Number(editId)),{name,dept,email});}
  else doctors().push({id:Date.now(),name,dept,email});
  DB.save();resetDoctorForm();toast(editId?'تم تحديث الدكتور.':'تمت إضافة الدكتور.');
};

/* ===== Row actions (delegation) ===== */
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.editcourse){
    const c=courses().find(x=>x.id===Number(b.dataset.editcourse));if(!c)return;
    $('editCourseId').value=c.id;$('courseCode').value=c.code;$('courseName').value=c.name;$('courseDoctor').value=c.doctorId||'';$('courseCredits').value=c.credits;$('courseDay').value=c.day||'';$('courseTime').value=c.time||'';$('courseSeats').value=c.seats||'';$('courseDesc').value=c.desc||'';
    $('courseSave').textContent='Update Course';$('courseCancel').hidden=false;window.scrollTo({top:0,behavior:'smooth'});
  }
  else if(b.dataset.delcourse){
    const id=Number(b.dataset.delcourse);
    if(!confirm('حذف المادة؟ سيتم حذف تسجيلاتها أيضاً.'))return;
    S().courses=S().courses.filter(c=>c.id!==id);
    S().registrations=S().registrations.filter(r=>r.courseId!==id);
    DB.save();toast('تم حذف المادة.');
  }
  else if(b.dataset.editdoctor){
    const d=doctors().find(x=>x.id===Number(b.dataset.editdoctor));if(!d)return;
    $('editDoctorId').value=d.id;$('doctorName').value=d.name;$('doctorDept').value=d.dept;$('doctorEmail').value=d.email;
    $('doctorSave').textContent='Update Doctor';$('doctorCancel').hidden=false;window.scrollTo({top:0,behavior:'smooth'});
  }
  else if(b.dataset.deldoctor){
    const id=Number(b.dataset.deldoctor);
    if(!confirm('حذف الدكتور؟ المواد المرتبطة ستظهر بدون دكتور.'))return;
    S().doctors=S().doctors.filter(d=>d.id!==id);
    S().courses=S().courses.map(c=>c.doctorId===id?{...c,doctorId:null}:c);
    DB.save();toast('تم حذف الدكتور.');
  }
});

/* ===== Reset to defaults ===== */
$('resetDefaults').onclick=()=>{
  if(!confirm('استرجاع البيانات الأصلية؟ سيتم حذف كل التعديلات.'))return;
  DB.resetDefaults();resetCourseForm();resetDoctorForm();toast('تم استرجاع البيانات الأصلية.');
};

/* ===== Boot ===== */
DB.init();