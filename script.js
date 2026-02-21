Shery.imageEffect("#back", { style: 5,config: {a: { value: 1.15, range: [0, 30] },b: { value: -0.98, range: [-1, 1] },zindex: { value: -9996999, range: [-9999999, 9999999] }, aspect: { value: 2.094573716428571 },ignoreShapeAspect: { value: true },shapePosition: { value: { x: 0, y: 0 } },shapeScale: { value: { x: 0.5, y: 0.5 } },shapeEdgeSoftness: { value: 0, range: [0, 0.5] },shapeRadius: { value: 0, range: [0, 2] },currentScroll: { value: 0 },scrollLerp: { value: 0.07 },gooey: { value: true },infiniteGooey: { value: true },growSize: { value: 3.89, range: [1, 15] },durationOut: { value: 1, range: [0.1, 5] },durationIn: { value: 1.5, range: [0.1, 5] },displaceAmount: { value: 0.5 },masker: { value: true },maskVal: { value: 1, range: [1, 5] },scrollType: { value: 0 },geoVertex: { range: [1, 64], value: 1 },noEffectGooey: { value: true },onMouse: { value: 1 },noise_speed: { value: 0.2, range: [0, 10] },metaball: { value: 0.14, range: [0, 2], _gsap: { id: 3 } },discard_threshold: { value: 0.5, range: [0, 1] },antialias_threshold: { value: 0, range: [0, 0.1] },noise_height: { value: 0.31, range: [0, 2] },noise_scale: { value: 19.85, range: [0, 100] },},gooey: true,});


var elems = document.querySelectorAll(".elem");
var images = document.querySelectorAll("#back img"); // <-- put this at top

elems.forEach(function (elem) {

  var h1s = elem.querySelectorAll("h1");
  var index = 0;

  // first text visible
  gsap.set(h1s[0], { top: "0%" });

  document.querySelector("#main").addEventListener("click", function () {

    // slide current text up
    gsap.to(h1s[index], {
      top: "-100%",
      duration: 1,
      ease: "expo.inOut"
    });

    // update index
    index = (index + 1) % h1s.length;

    // bring next text from bottom
    gsap.set(h1s[index], { top: "100%" });

    gsap.to(h1s[index], {
      top: "0%",
      duration: 1,
      ease: "expo.inOut"
    });

    // ✅ PUT IMAGE LOGIC HERE (after index update)

    images.forEach(img => img.classList.remove("active"));
    images[index].classList.add("active");

  });

});

// Button GSAP Hover Animation
var btn = document.querySelector(".cta");

btn.addEventListener("mouseenter", () => {
  gsap.to(btn, {
    scale: 1.1,
    duration: 0.3,
    ease: "power2.out"
  });
});

btn.addEventListener("mouseleave", () => {
  gsap.to(btn, {
    scale: 1,
    duration: 0.3,
    ease: "power2.out"
  });
});


