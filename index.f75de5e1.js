"use strict";
document.querySelectorAll("textarea").forEach((textarea)=>{
    textarea.style.height = "auto";
    textarea.style.height = textarea.scrollHeight + "px";
    textarea.addEventListener("input", ()=>{
        textarea.style.height = "auto";
        textarea.style.height = textarea.scrollHeight + "px";
    });
});

//# sourceMappingURL=index.f75de5e1.js.map
