document.addEventListener("DOMContentLoaded", () => {

  window.setLang = function(lang){
    document.querySelectorAll("[data-ja]").forEach(el=>{
      el.textContent = el.dataset[lang];
    });
    document.getElementById("btn-ja").classList.remove("active");
    document.getElementById("btn-en").classList.remove("active");
    document.getElementById("btn-"+lang).classList.add("active");
  };

  setLang("ja");

  const observer = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting) e.target.classList.add("show");
    });
  });
  document.querySelectorAll(".fade").forEach(el=>observer.observe(el));

});
