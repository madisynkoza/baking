function readMore(btn){

 
    const post = btn.parentElement;
    const hidden = post.querySelector(".hide");
    const ellipsis = post.querySelector(".ellipsis");

    if (hidden.classList.contains("expanded")) {
      hidden.classList.remove("expanded");
      ellipsis.style.display = "inline";
      btn.innerText = "Read More";
    } else {
      hidden.classList.add("expanded");
      ellipsis.style.display = "none";
      btn.innerText = "Read Less";
    }
  

}