document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger, SplitText);

  var tl = gsap.timeline();
  tl.from("#demo", { opacity: 0, duration: 1 }).from("#demo h1", { opacity: 0, y: 50 }).from("p", { opacity: 0, y: -50 });

  const items = document.querySelectorAll(".item");
  gsap.defaults({ duration: 0.3 });

  items.forEach((item) => {
    const tl = gsap
      .timeline({ paused: true })
      .to(item.querySelector(".text"), { color: "white", x: 10, scale: 1.2, transformOrigin: "left center" })
      .to(item.querySelector(".dot"), { backgroundColor: "#F93", scale: 1.5 }, 0);

    item.addEventListener("mouseenter", () => tl.play());
    item.addEventListener("mouseleave", () => tl.reverse());
  });

  gsap.set("#demo-splittext", { autoAlpha: 1 });
  const split = new SplitText("#demo-splittext h1", { type: "chars, words" });
  const animationText = gsap.timeline({ repeat: -1, repeatDelay: 0.5 });

  animationText.from(split.chars, {
    opacity: 0,
    y: 120,
    scale: 0.5,
    rotation: 60,
    transformOrigin: "50% 50%",
    stagger: 0.03,
    ease: "back",
    duration: 1,
  });
});
