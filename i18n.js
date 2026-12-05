/* ===== الترجمة والوضع الليلي (i18n.js) ===== */
const I18N={
  ar:{
    admin:'المدير',student:'طالب',username:'اسم المستخدم',password:'كلمة المرور',
    loginAdmin:'دخول كمدير',loginStudent:'دخول كطالب',studentId:'معرّف الطالب',
    studentHint:'استخدم المعرّف وكلمة المرور التي أنشأها المدير.',
    dashboard:'لوحة التحكم',students:'الطلاب',courses:'المواد',registrations:'التسجيلات',
    newRegistration:'+ تسجيل جديد',addStudent:'+ إضافة طالب',addCourse:'+ إضافة مادة',
    totalStudents:'إجمالي الطلاب',availableCourses:'المواد المتاحة',
    manageStudents:'إدارة سجلات طلاب الجامعة.',trackStudents:'تتبع الطلاب المسجّلين في المواد.',
    searchStudents:'ابحث عن طلاب...',searchRegistrations:'ابحث عن تسجيلات...',
    welcomeAdmin:'أهلاً بك في Chi students',
    welcomeStudent:'أهلاً، {name}',
    welcomeTextAdmin:'إدارة الطلاب والمقررات والتسجيلات في مكان واحد بكل سهولة.',
    welcomeTextStudent:'شاهد المحاضرات المتاحة وسجّل في المواد بكل سهولة.',
    myLectures:'محاضراتي',coursesSubAdmin:'المواد المتاحة بالجامعة.',
    coursesSubStudent:'المحاضرات المتاحة — اضغط Register للتسجيل.',
    myRegistrations:'تسجيلاتي',recentRegistrations:'التسجيلات الأخيرة',
    registered:'✓ مسجّل',full:'مكتمل',register:'سجّل',
    edit:'تعديل',delete:'حذف',cancel:'إلغاء',doctors:'الدكاترة',department:'القسم',
    saveCourse:'حفظ المادة',updateCourse:'تحديث المادة',saveDoctor:'حفظ الدكتور',updateDoctor:'تحديث الدكتور',
    errDept:'القسم مطلوب.',errEmailReq:'الإيميل مطلوب.',errCode:'أدخل كود المادة.',
    courseDeleted:'تم حذف المادة.',doctorAdded:'تمت إضافة الدكتور.',doctorUpdated:'تم تحديث الدكتور.',
    seatsAvailable:'المقاعد المتاحة',seatsLabel:'المقاعد المتاحة',
    studentRecord:'سجل طالب',fullName:'الاسم الكامل',emailAddress:'البريد الإلكتروني',
    save:'حفظ',courseEnrollment:'تسجيل مادة',newRegistrationTitle:'تسجيل جديد',
    selectStudent:'اختر الطالب',selectCourse:'اختر المادة',confirmRegistration:'تأكيد التسجيل',
    courseRecord:'سجل مادة',code:'الكود',name:'الاسم',doctor:'الدكتور',credits:'الساعات',
    day:'اليوم',time:'الميعاد',seats:'الأماكن',description:'الوصف',
    dayPh:'مثال: الأحد',timePh:'مثال: 09:00-11:00',
    selectDoctor:'— اختر الدكتور —',
    addStudentTitle:'إضافة طالب جديد',editStudentTitle:'تعديل طالب',
    addCourseTitle:'إضافة مادة جديدة',editCourseTitle:'تعديل مادة',
    regStudentAdded:'تمت إضافة الطالب بنجاح.',regStudentUpdated:'تم تحديث الطالب.',
    regCourseAdded:'تمت إضافة المادة.',regCourseUpdated:'تم تحديث المادة.',
    regDeleted:'تم الحذف.',regRegistered:'تم التسجيل.',
    errName:'الاسم مطلوب.',errStudentId:'معرّف الطالب موجود مسبقاً.',
    errEmail:'البريد الإلكتروني موجود مسبقاً.',errCourseCode:'كود المادة موجود مسبقاً.',
    errCredits:'الساعات يجب أن تكون رقماً موجباً.',errSeats:'الأماكن يجب أن تكون رقماً موجباً.',
    errFull:'المادة مكتملة العدد.',errAlready:'مسجّل في هذه المادة بالفعل.',
    errSelectCourse:'اختر مادة.',errAddCourseFirst:'أضف مادة أولاً.',errAddStudentFirst:'أضف طالباً أولاً.',
    noStudents:'لا يوجد طلاب بعد.',noCourses:'لا توجد مواد.',noDoctors:'لا يوجد دكاترة.',
    loginFailed:'بيانات الدخول غير صحيحة.',welcomeBack:'أهلاً بعودتك',
    confirmDeleteCourse:'حذف المادة؟ سيتم حذف تسجيلاتها أيضاً.',
    confirmDeleteDoctor:'حذف الدكتور؟ المواد المرتبطة ستظهر بدون دكتور.',
    confirmReset:'استرجاع البيانات الأصلية؟ سيتم حذف كل التعديلات.',
    resetDone:'تم استرجاع البيانات الأصلية.',doctorDeleted:'تم حذف الدكتور.',
    gateHint:'كلمة مرور بسيطة لمنع العبث فقط — ليست أماناً حقيقياً.',
    enter:'دخول',backToSite:'العودة للموقع',resetDefaults:'استرجاع البيانات الأصلية',
    manageTitle:'إدارة المواد والدكاترة',adminArea:'ADMIN AREA',
    profile:'البروفايل',profileSub:'عدّل اسمك وصورتك الشخصية.',photo:'الصورة الشخصية',
    profileSaved:'تم تحديث البروفايل.',siteImage:'صورة الموقع',changeImage:'تغيير صورة الموقع',
    imageUpdated:'تم تحديث الصورة.',imageHint:'اختر صورة لعرضها في الصفحة الرئيسية.',
    universityManagement:'إدارة الجامعة',
    adminPanel:'لوحة الإدارة',
    footer:'Chi students • مبنية بـ HTML و CSS و JavaScript',
    date:'التاريخ',status:'الحالة',confirmed:'مؤكّد',unknown:'غير معروف',
    noRecords:'لا توجد سجلات لعرضها بعد.',noStudentsFound:'لا يوجد طلاب. أضف أول طالب.'
  },
  en:{
    admin:'Admin',student:'Student',username:'Username',password:'Password',
    loginAdmin:'Login as Admin',loginStudent:'Login as Student',studentId:'Student ID',
    studentHint:'Use the ID and password created by the admin.',
    dashboard:'Dashboard',students:'Students',courses:'Courses',registrations:'Registrations',
    newRegistration:'+ New Registration',addStudent:'+ Add Student',addCourse:'+ Add Course',
    totalStudents:'Total Students',availableCourses:'Available Courses',
    manageStudents:'Manage university student records.',trackStudents:'Track students enrolled in courses.',
    searchStudents:'Search students...',searchRegistrations:'Search registrations...',
    welcomeAdmin:'Welcome to Chi students',
    welcomeStudent:'Welcome, {name}',
    welcomeTextAdmin:'Manage students, courses, and registrations in one place.',
    welcomeTextStudent:'Watch available lectures and register for courses easily.',
    myLectures:'My Lectures',coursesSubAdmin:'Available university courses.',
    coursesSubStudent:'Available lectures — click Register to enroll.',
    myRegistrations:'My Registrations',recentRegistrations:'Recent Registrations',
    registered:'✓ Registered',full:'Full',register:'Register',
    edit:'Edit',delete:'Delete',cancel:'Cancel',doctors:'Doctors',department:'Department',
    saveCourse:'Save Course',updateCourse:'Update Course',saveDoctor:'Save Doctor',updateDoctor:'Update Doctor',
    errDept:'Department is required.',errEmailReq:'Email is required.',errCode:'Enter the course code.',
    courseDeleted:'Course deleted.',doctorAdded:'Doctor added.',doctorUpdated:'Doctor updated.',
    seatsAvailable:'Seats available',seatsLabel:'Seats available',
    studentRecord:'STUDENT RECORD',fullName:'Full Name',emailAddress:'Email Address',
    save:'Save',courseEnrollment:'COURSE ENROLLMENT',newRegistrationTitle:'New Registration',
    selectStudent:'Select Student',selectCourse:'Select Course',confirmRegistration:'Confirm Registration',
    courseRecord:'COURSE RECORD',code:'Code',name:'Name',doctor:'Doctor',credits:'Credits',
    day:'Day',time:'Time',seats:'Seats',description:'Description',
    dayPh:'e.g. Sunday',timePh:'e.g. 09:00-11:00',
    selectDoctor:'— Select Doctor —',
    addStudentTitle:'Add New Student',editStudentTitle:'Edit Student',
    addCourseTitle:'Add New Course',editCourseTitle:'Edit Course',
    regStudentAdded:'Student added successfully.',regStudentUpdated:'Student updated.',
    regCourseAdded:'Course added.',regCourseUpdated:'Course updated.',
    regDeleted:'Deleted.',regRegistered:'Registration completed.',
    errName:'Name is required.',errStudentId:'Student ID already exists.',
    errEmail:'Email already exists.',errCourseCode:'Course code already exists.',
    errCredits:'Credits must be a positive number.',errSeats:'Seats must be a positive number.',
    errFull:'The course is full.',errAlready:'Already registered in this course.',
    errSelectCourse:'Select a course.',errAddCourseFirst:'Add a course first.',errAddStudentFirst:'Add a student first.',
    noStudents:'No students yet.',noCourses:'No courses.',noDoctors:'No doctors.',
    loginFailed:'Invalid login credentials.',welcomeBack:'Welcome back',
    confirmDeleteCourse:'Delete the course? Its registrations will also be deleted.',
    confirmDeleteDoctor:'Delete the doctor? Linked courses will show no doctor.',
    confirmReset:'Restore original data? All changes will be removed.',
    resetDone:'Original data restored.',doctorDeleted:'Doctor deleted.',
    gateHint:'A simple password to prevent tampering only — not real security.',
    enter:'Enter',backToSite:'Back to site',resetDefaults:'Restore original data',
    manageTitle:'Courses & Doctors Management',adminArea:'ADMIN AREA',
    profile:'Profile',profileSub:'Edit your name and photo.',photo:'Photo',
    profileSaved:'Profile updated.',siteImage:'Site Image',changeImage:'Change Site Image',
    imageUpdated:'Image updated.',imageHint:'Choose an image to show on the home page.',
    universityManagement:'UNIVERSITY MANAGEMENT',
    adminPanel:'Admin Panel',
    footer:'Chi students • Built with HTML, CSS and JavaScript',
    date:'Date',status:'Status',confirmed:'Confirmed',unknown:'Unknown',
    noRecords:'No records to display yet.',noStudentsFound:'No students found. Add your first student.'
  }
};

let LANG=localStorage.getItem('ur_lang')||'en';
let THEME=localStorage.getItem('ur_theme')||'dark';
const t=k=>{const s=(I18N[LANG]||I18N.ar)[k];return s==null?k:s};

function applyStatic(){
  document.documentElement.lang=LANG;
  document.documentElement.dir=LANG==='ar'?'rtl':'ltr';
  document.body.classList.toggle('en',LANG==='en');
  document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n)});
  document.querySelectorAll('[data-i18n-ph]').forEach(el=>{el.placeholder=t(el.dataset.i18nPh)});
  const lt=document.getElementById('langToggle');if(lt)lt.textContent=LANG==='ar'?'English':'Arabic';
  const lt2=document.getElementById('langToggle2');if(lt2)lt2.textContent=LANG==='ar'?'English':'Arabic';
  const lt3=document.getElementById('langToggleL');if(lt3)lt3.textContent=LANG==='ar'?'English':'Arabic';
}
function applyTheme(){
  document.body.classList.toggle('dark',THEME==='dark');
  const tt=document.getElementById('themeToggle');if(tt)tt.textContent=THEME==='dark'?'☀️':'🌙';
  const tt2=document.getElementById('themeToggle2');if(tt2)tt2.textContent=THEME==='dark'?'☀️':'🌙';
  const tt3=document.getElementById('themeToggleL');if(tt3)tt3.textContent=THEME==='dark'?'☀️':'🌙';
}
function applyAll(){applyStatic();if(typeof window.refreshUI==='function')window.refreshUI()}
function toggleLang(){LANG=LANG==='ar'?'en':'ar';localStorage.setItem('ur_lang',LANG);applyAll()}
function toggleTheme(){THEME=THEME==='dark'?'light':'dark';localStorage.setItem('ur_theme',THEME);applyTheme()}

document.addEventListener('DOMContentLoaded',()=>{
  applyStatic();applyTheme();
  ['themeToggle','themeToggle2','themeToggleL'].forEach(id=>{const e=document.getElementById(id);if(e)e.onclick=toggleTheme});
  ['langToggle','langToggle2','langToggleL'].forEach(id=>{const e=document.getElementById(id);if(e)e.onclick=toggleLang});
});
/* Also apply immediately (scripts run at end of body) */
applyStatic();applyTheme();
['themeToggle','themeToggle2','themeToggleL'].forEach(id=>{const e=document.getElementById(id);if(e)e.onclick=toggleTheme});
['langToggle','langToggle2','langToggleL'].forEach(id=>{const e=document.getElementById(id);if(e)e.onclick=toggleLang});