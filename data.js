/* ==========================================================
   طبقة البيانات الواحدة (تستخدمها index.html و admin.html)
   المصدر المشترك: Firebase (لو متفعّل) + localStorage كنسخة احتياطية
   ========================================================== */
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

/* البيانات الأصلية (تُستخدم عند الاسترجاع / أول تشغيل) */
const DEFAULT_DOCTORS=[
  {id:1,name:'Dr. Ahmed',dept:'Computer Science',email:'ahmed@chi.edu'},
  {id:2,name:'Dr. Sara',dept:'Information Systems',email:'sara@chi.edu'},
  {id:3,name:'Dr. Omar',dept:'Computer Science',email:'omar@chi.edu'},
  {id:4,name:'Dr. Mona',dept:'Software Engineering',email:'mona@chi.edu'},
  {id:5,name:'Dr. Youssef',dept:'Web Technologies',email:'youssef@chi.edu'},
  {id:6,name:'Dr. Hany',dept:'Mathematics',email:'hany@chi.edu'}
];
const DEFAULT_COURSES=[
  {id:1,code:'CS101',name:'Introduction to Programming',credits:3,doctorId:1,day:'Sunday',time:'09:00-11:00',seats:30,desc:'Programming fundamentals and problem solving.'},
  {id:2,code:'DB202',name:'Database Systems',credits:3,doctorId:2,day:'Tuesday',time:'11:00-13:00',seats:25,desc:'Database design, SQL, and data management.'},
  {id:3,code:'NW210',name:'Computer Networks',credits:2,doctorId:3,day:'Monday',time:'13:00-15:00',seats:20,desc:'Network concepts and communication.'},
  {id:4,code:'SE301',name:'Software Engineering',credits:3,doctorId:4,day:'Wednesday',time:'09:00-11:00',seats:30,desc:'Software processes and system design.'},
  {id:5,code:'WD110',name:'Web Development',credits:3,doctorId:5,day:'Thursday',time:'11:00-13:00',seats:25,desc:'Building websites with web technologies.'},
  {id:6,code:'MA120',name:'Discrete Mathematics',credits:2,doctorId:6,day:'Sunday',time:'13:00-15:00',seats:40,desc:'Logic, sets, and mathematical foundations.'}
];

const DB=(function(){
  const hasFB=!!(FIREBASE_CONFIG.apiKey&&FIREBASE_CONFIG.databaseURL);
  let db=null;
  const listeners=[];
  const state={courses:[],doctors:[],students:[],registrations:[],settings:{heroImage:''}};

  function normalize(){
    state.courses=(state.courses||[]).map(c=>({
      id:c.id,code:c.code||'',name:c.name||'',credits:Number(c.credits)||0,
      doctorId:c.doctorId!=null?Number(c.doctorId):null,
      day:c.day||'',time:c.time||'',seats:(Number(c.seats)>0?Number(c.seats):30),
      desc:c.desc||c.description||''
    }));
    state.doctors=(state.doctors||[]).map(d=>({id:d.id,name:d.name||'',dept:d.dept||'',email:d.email||''}));
    state.students=state.students||[];
    state.registrations=state.registrations||[];
    state.settings=state.settings||{heroImage:''};
  }
  function notify(){listeners.forEach(fn=>{try{fn(state)}catch(e){console.error(e)}})}
  function persistLocal(){
    try{
      localStorage.setItem('ur_courses',JSON.stringify(state.courses));
      localStorage.setItem('ur_doctors',JSON.stringify(state.doctors));
      localStorage.setItem('ur_students',JSON.stringify(state.students));
      localStorage.setItem('ur_regs',JSON.stringify(state.registrations));
      localStorage.setItem('ur_settings',JSON.stringify(state.settings));
    }catch(e){}
  }
  function loadLocal(){
    try{
      state.courses=JSON.parse(localStorage.getItem('ur_courses')||'null')||DEFAULT_COURSES.slice();
      state.doctors=JSON.parse(localStorage.getItem('ur_doctors')||'null')||DEFAULT_DOCTORS.slice();
      state.students=JSON.parse(localStorage.getItem('ur_students')||'[]');
      state.registrations=JSON.parse(localStorage.getItem('ur_regs')||'[]');
      state.settings=JSON.parse(localStorage.getItem('ur_settings')||'null')||{heroImage:''};
    }catch(e){state.courses=DEFAULT_COURSES.slice();state.doctors=DEFAULT_DOCTORS.slice();}
    normalize();
  }
  function save(){
    if(hasFB&&db){
      db.ref('courses').set(state.courses);
      db.ref('doctors').set(state.doctors);
      db.ref('students').set(state.students);
      db.ref('registrations').set(state.registrations);
      db.ref('settings').set(state.settings);
    }
    persistLocal();
    notify();
  }
  function init(){
    loadLocal();
    if(hasFB){
      try{
        firebase.initializeApp(FIREBASE_CONFIG);
        db=firebase.database();
        db.ref('courses').on('value',s=>{state.courses=s.val()||[];normalize();notify()});
        db.ref('doctors').on('value',s=>{state.doctors=s.val()||[];normalize();notify()});
        db.ref('students').on('value',s=>{state.students=s.val()||[];notify()});
        db.ref('registrations').on('value',s=>{state.registrations=s.val()||[];notify()});
        db.ref('settings').on('value',s=>{state.settings=s.val()||{heroImage:''};notify()});
        db.ref('doctors').once('value').then(s=>{if(!s.val()||!s.val().length)db.ref('doctors').set(DEFAULT_DOCTORS)});
        db.ref('courses').once('value').then(s=>{if(!s.val()||!s.val().length)db.ref('courses').set(DEFAULT_COURSES)});
      }catch(e){console.warn('Firebase init failed, local mode.',e)}
    }
    return state;
  }
  function subscribe(fn){listeners.push(fn);return()=>{const i=listeners.indexOf(fn);if(i>=0)listeners.splice(i,1)}}
  function resetDefaults(){state.courses=DEFAULT_COURSES.slice();state.doctors=DEFAULT_DOCTORS.slice();save()}
  return {init,subscribe,save,resetDefaults,get state(){return state},hasFirebase:()=>hasFB&&!!db};
})();