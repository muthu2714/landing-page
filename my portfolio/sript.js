
// Skill card animation

const skillBox = document.querySelectorAll(".skill-box");

skillBox.forEach((box)=>{

    box.addEventListener("mousemove", ()=>{

        box.style.transform = "scale(1.05)";
    });

    box.addEventListener("mouseleave", ()=>{

        box.style.transform = "scale(1)";
    });

});


const projects =[
  { title:"3D Portfolio Website", desc:"Immersive portfolio built with Three.js and Framer Motion.", stack:["JS","Three.js","Framer"], demo:"#", github:"#" },
  { title:"AI Chat Interface",   desc:"Sleek streaming chat UI with markdown and dark mode.", stack:["JS","CSS","API"], demo:"#", github:"#" },
  { title:"E-commerce Storefront", desc:"Modern shop with animated product grids and cart.", stack:["JS","CSS"], demo:"#", github:"#" },
  { title:"Animated Dashboard",  desc:"Analytics with smooth chart transitions and live data.", stack:["JS","Charts"], demo:"#", github:"#" },
  { title:"Glass Music Player",  desc:"Glassmorphic music player with WebAudio visualizer.", stack:["JS","WebAudio"], demo:"#", github:"#" },
  { title:"Particle Playground", desc:"Interactive particle experiments with particles.js.", stack:["JS","Canvas"], demo:"#", github:"#" },
];
const skillsGrid = document.getElementById("skillsGrid");
SKILLS.forEach(s => {
  skillsGrid.insertAdjacentHTML("beforeend", `
    <div class="skill" data-anim="fade-up" data-level="${s.level}">
      <div class="skill-head"><span class="skill-icon">${s.icon}</span><span class="skill-pct">${s.level}%</span></div>
      <p class="skill-name">${s.name}</p>
      <div class="bar"><div class="bar-fill"></div></div>
    </div>`);
});


// const PROJECTS = [

//   const projGrid = document.getElementById("projectsGrid");

// PROJECTS.forEach(p => {
//   projGrid.insertAdjacentHTML("beforeend", `
//     <article class="project">
//       <h3>${p.title}</h3>
//       <p>${p.desc}</p>
//       <div class="tags">
//       ${p.stack.map(t =>'<span class="tag">${t}</span>').join("")}
//       </div>
//     </article>
//   `);
// });]

/* ---------- Year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Mobile menu ---------- */
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");
menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", ()=>navLinks.classList.remove("open")));

/* ---------- Particles.js ---------- */
particlesJS("particles-js", {
  particles:{
    number:{value:70,density:{enable:true,value_area:900}},
    color:{value:["#a855f7","#ec4899","#3b82f6"]},
    shape:{type:"circle"},
    opacity:{value:.5,random:true},
    size:{value:3,random:true},
    line_linked:{enable:true,distance:140,color:"#a855f7",opacity:.3,width:1},
    move:{enable:true,speed:1.4,out_mode:"out"}
  },
  interactivity:{
    detect_on:"canvas",
    events:{onhover:{enable:true,mode:"grab"},onclick:{enable:true,mode:"push"},resize:true},
    modes:{grab:{distance:160,line_linked:{opacity:.7}},push:{particles_nb:4}}
  },
  retina_detect:true
});

/* ---------- Three.js hero blob ---------- */
(function initThree(){
  const container = document.getElementById("hero-canvas");
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, container.clientWidth/container.clientHeight, 0.1, 100);
  camera.position.z = 3.2;

  const renderer = new THREE.WebGLRenderer({ alpha:true, antialias:true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  container.appendChild(renderer.domElement);

  const geo = new THREE.IcosahedronGeometry(1.2, 4);
  const mat = new THREE.MeshStandardMaterial({
    color:0xa855f7, emissive:0xec4899, emissiveIntensity:.4,
    roughness:.25, metalness:.7, wireframe:false
  });
  const blob = new THREE.Mesh(geo, mat);
  scene.add(blob);

  const wire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.4, 2),
    new THREE.MeshBasicMaterial({color:0x3b82f6, wireframe:true, transparent:true, opacity:.25})
  );
  scene.add(wire);

  scene.add(new THREE.AmbientLight(0xffffff, .4));
  const p1 = new THREE.PointLight(0xec4899, 2, 10); p1.position.set(2,2,2); scene.add(p1);
  const p2 = new THREE.PointLight(0x3b82f6, 2, 10); p2.position.set(-2,-2,2); scene.add(p2);

  let mx=0,my=0;
  window.addEventListener("mousemove",e=>{
    mx=(e.clientX/window.innerWidth-.5)*.6;
    my=(e.clientY/window.innerHeight-.5)*.6;
  });

  function animate(){
    requestAnimationFrame(animate);
    blob.rotation.x += .004; blob.rotation.y += .006;
    wire.rotation.x -= .002; wire.rotation.y -= .003;
    blob.position.x += (mx - blob.position.x)*.05;
    blob.position.y += (-my - blob.position.y)*.05;
    renderer.render(scene,camera);
  }
  animate();

  window.addEventListener("resize",()=>{
    camera.aspect = container.clientWidth/container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });
})();

/* ---------- Framer Motion entrance + scroll reveal ---------- */


document.querySelectorAll('[data-anim]').forEach(el => {
  inView(el, () => {
    el.classList.add("in");
    if (el.classList.contains("skill")) {
      const fill = el.querySelector(".bar-fill");
      const lvl = el.dataset.level;
      requestAnimationFrame(()=> fill.style.width = lvl + "%");
    }
  }, { amount: .2 });
});

/* Hero stagger using framer-motion's animate() */
if (animate) {
  animate(
    ".hero [data-anim]",
    { opacity:[0,1], y:[40,0] },
    { duration:.8, delay: (i)=> .15 + i*.15, easing:[.2,.8,.2,1] }
  );
}

/* ---------- Scroll-spy ---------- */
const sections = document.querySelectorAll("section[id]");
const navAs = document.querySelectorAll(".nav-links a");
const spy = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      navAs.forEach(a=>a.classList.toggle("active", a.getAttribute("href") === "#"+e.target.id));
    }
  });
},{rootMargin:"-45% 0px -50% 0px"});
sections.forEach(s=>spy.observe(s));

/* ---------- Custom cursor ---------- */
const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");
let rx=0,ry=0,tx=0,ty=0;
window.addEventListener("mousemove",e=>{
  tx=e.clientX; ty=e.clientY;
  dot.style.transform = `translate(${tx}px,${ty}px) translate(-50%,-50%)`;
});
function loop(){
  rx += (tx-rx)*.18; ry += (ty-ry)*.18;
  ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
  requestAnimationFrame(loop);
}
loop();
document.querySelectorAll("a,button,.project,.skill,input,textarea").forEach(el=>{
  el.addEventListener("mouseenter",()=>ring.classList.add("hover"));
  el.addEventListener("mouseleave",()=>ring.classList.remove("hover"));
});

/* ---------- Contact form (mailto) ---------- */
document.getElementById("contactForm").addEventListener("submit",e=>{
  e.preventDefault();
  const f = new FormData(e.target);
  const name=f.get("name"), email=f.get("email"), msg=f.get("message");
  window.location.href = `mailto:muthu84290@example.com?subject=Portfolio contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(msg+"\n\nFrom: "+name+" ("+email+")")}`;
});
EOF
