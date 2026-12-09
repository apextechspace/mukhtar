const cases=[
["Real Estate CRM","Real estate operations","Property teams need one place to manage listings, leads and client communication.","Connect property discovery and lead follow-up in a CRM built around real estate operations.","Laravel · React · MySQL · Maps API · Twilio","https://ourproperty.com.ng/","crm.png",null,"Existing portfolio capture · public project interface"],
["Investors Web Application","Agricultural investment","Investors need to understand available opportunities and track the information behind their decisions.","Browse investment opportunities, then use the published portfolio and analytics workflow to follow investments.","WordPress · PHP · MySQL · JavaScript · CSS","https://investors.umera.ng/","investors.png",null,"Existing portfolio capture · public project interface"],
["Laundry Booking System","Service booking","Customers need a clear path from choosing a laundry service to tracking an order.","The published project describes scheduling, payment and order tracking. The capture shows how customers compare plans.","React · Node.js · MongoDB · Stripe · Express","https://laundryluxecleaning.onrender.com/","laundry.png",null,"Existing portfolio capture · booking site returned HTTP 503 during review"],
["Apex AI","Public product demo","Content creators need a starting point for different formats without losing the intended tone.","The demo starts with a content type, then presents fields for the generation brief. The desktop and phone images show the same public web demo.","Node.js · React · OpenAI · MongoDB · Docker","https://mukhtar-nova-verse.vercel.app/ai-content-generator.html","apex-desktop.jpg","apex-mobile.jpg","Public web demo · desktop and phone viewport captures"]
];
const motion=matchMedia("(prefers-reduced-motion: no-preference)");
const qs=id=>document.getElementById(id);
const buttons=[...document.querySelectorAll("[data-project]")];
const stage=document.querySelector(".devices");
const screenshot=qs("project-image"),phone=qs("phone-image");
let revision=0;
for(const button of buttons) button.addEventListener("click",async()=>{
 const turn=++revision;
 const [title,type,problem,workflow,stack,url,src,mobile,credit]=cases[Number(button.dataset.project)];
 const ready=new Image();
 ready.src="assets/"+src;
 const mobileImage=mobile ? new Image() : null;
 if(mobileImage)mobileImage.src="assets/"+mobile;
 const [main,compact]=await Promise.allSettled([ready.decode(),mobileImage?.decode()]);
 if(turn!==revision)return;
 if(main.status==="rejected"){
  status.textContent="The preview could not load. The previous project is still displayed.";
  return;
 }
 for(const item of buttons)item.setAttribute("aria-pressed",String(item===button));
 for(const [id,text] of Object.entries({"project-title":title,"case-type":type,problem,workflow,"project-stack":stack,"capture-label":credit,"selection-status":"Showing "+title}))qs(id).textContent=text;
 qs("project-link").href=url;
 screenshot.src=ready.src;screenshot.alt=title+" interface";
 phone.parentElement.hidden=!mobileImage||compact.status==="rejected";
 if(mobileImage&&compact.status==="fulfilled"){phone.src=mobileImage.src;phone.alt=title+" at phone width";}
 if(motion.matches&&window.gsap)gsap.fromTo(stage,{opacity:.72,y:7},{opacity:1,y:0,duration:.36,ease:"power2.out",overwrite:true,clearProps:"transform,opacity"});
});

if(window.gsap && window.ScrollTrigger){
 gsap.registerPlugin(ScrollTrigger);
 const media=gsap.matchMedia();
 media.add("(prefers-reduced-motion: no-preference)",()=>{
   const hero=document.querySelector(".architect");
   let sequence;
   const root = document.documentElement;
   if (root.classList.contains("hero-entrance-pending")) {
     const select = gsap.utils.selector(hero);
     root.classList.remove("hero-entrance-pending");
     sequence = gsap.timeline({defaults: {ease: "power3.out"}});
     sequence
       .addLabel("portrait", 0)
       .addLabel("headline", .10)
       .addLabel("details", .32)
       .from(select(".arch-photo"), {
         yPercent: 100, duration: 1.35, clearProps: "transform"
       }, "portrait")
       .from(select(".arch-mask > span"), {
         yPercent: 110, duration: .75, stagger: .12, clearProps: "transform"
       }, "headline")
       .from(select(".arch-label, .arch-rule, .arch-role, .arch-summary, .arch-button"), {
         y: 8, duration: .62, stagger: .055, clearProps: "transform"
       }, "details")
       .from(select(".arch-process li"), {
         opacity: 0, y: 7, stagger: .065, duration: .39, clearProps: "transform,opacity"
       }, "details")
       .fromTo(select(".draw"), {strokeDasharray: "1", strokeDashoffset: 1}, {
         strokeDashoffset: 0, duration: 1.1, stagger: .025, clearProps: "strokeDasharray,strokeDashoffset"
       }, "portrait+=.05");
   }
   const settle=()=>sequence?.progress(1);
   window.addEventListener("scroll",settle,{once:true,passive:true});
   document.addEventListener("focusin",settle,{once:true});
   for(const section of gsap.utils.toArray(".editorial-case,.work-heading,.about-intro,.studio-inner")){
     gsap.from(section,{y:16,duration:.63,ease:"power2.out",clearProps:"transform",scrollTrigger:{trigger:section,start:"top 92%",once:true}});
   }
   return()=>{window.removeEventListener("scroll",settle);document.removeEventListener("focusin",settle)};
 });
 media.add("(pointer:fine) and (min-width:1001px) and (prefers-reduced-motion: no-preference)",()=>{
  const hero=document.querySelector(".architect");
  const x=gsap.quickTo(".arch-photo img","x",{duration:.65,ease:"power3.out"});
  const y=gsap.quickTo(".arch-photo img","y",{duration:.65,ease:"power3.out"});
  const move=(event)=>{const r=hero.getBoundingClientRect();x(((event.clientX-r.left)/r.width-.5)*7);y(((event.clientY-r.top)/r.height-.5)*5)};
  const reset=()=>{x(0);y(0)};
  hero.addEventListener("pointermove",move,{passive:true});hero.addEventListener("pointerleave",reset);
  return()=>{hero.removeEventListener("pointermove",move);hero.removeEventListener("pointerleave",reset)};
 });
}
