const reveal = () => {
  const reveals = document.querySelectorAll(".revealFromBottom");
  for (let c = 0; c < reveals.length; c++) {
    const wheight = window.innerHeight;
    const revealTop = reveals[c].getBoundingClientRect().top;
    const revealPoint = 150;
    

    if (revealTop < wheight - revealPoint) {
      reveals[c].classList.add("active");
    } else {
      reveals[c].classList.remove("active");
    }
  }
};

export default reveal;