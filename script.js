function page1Animation(){
     var tl = gsap.timeline()

tl.from("nav h1, nav h4, nav button",{
     y: -30,
     duration: 0.7,
     delay: 0.5,
     opacity: 0,
     stagger: 0.15 
})

tl.from(".center-part1 h1 ",{
     x: -200,
     opacity:0,
     duration: 0.5,
},"-=0.3")

tl.from(".center-part1 p",{
     x: -100,
     opacity:0,
     duration: 0.4 ,
})

tl.from(".center-part1 button ",{
     opacity:0,
     duration: 0.4,
})
tl.from(".center-part2 img ",{
     opacity: 0,
     duration: 0.3,
     x: 200
},"-=0.7")

tl.from(".section1bottom img",{
     opacity: 0,
     y: 30,
     stagger: 0.15,
     duration: 0.6
})
}

function page2Animation(){ 
     var tl2 = gsap.timeline({
     scrollTrigger:{
          trigger: ".section2",
          scroller: "body",
          start: "top 50%",
          end:"top -75%",
          scrub: 2
     }
})

tl2.from(".services",{
     y:30,
     opacity:0,
     duration:0.5
})

//Line1
tl2.from(".elem.line1.left",{
     x:-300,
     opacity:0,
     duration:1
},"anim1")

tl2.from(".elem.line1.right",{
     x: 300,
     opacity:0,
     duration:1
},"anim1")

//Line2
tl2.from(".elem.line2.left",{
     x:-300,
     opacity:0,
     duration:1
},"anim2")
tl2.from(".elem.line2.right",{
     x: 300,
     opacity:0,
     duration:1
},"anim2")


//Line3
tl2.from(".elem.line3.left",{
     x:-300,
     opacity:0,
     duration:1
},"anim3")
tl2.from(".elem.line3.right",{
     x: 300,
     opacity:0,
     duration:1
},"anim3")

//Line4
tl2.from(".elem.line4.left",{
     x:-300,
     opacity:0,
     duration:1
},"anim4")
tl2.from(".elem.line4.right",{
     x: 300,
     opacity:0,
     duration:1
},"anim4")
}


function page3Animation() {
  gsap.registerPlugin(ScrollTrigger);

  const tl3 = gsap.timeline({
    scrollTrigger: {
      trigger: ".section3",
      start: "top 80%",
      end: "bottom 50%",
      toggleActions: "play none none reverse",
      // scrub: 1, // uncomment for scroll-tied cinematic feel
    }
  });

  tl3.from(".section3 .lower1 h2", {
    y: 60,
    opacity: 0,
    duration: 1.2,
    ease: "power4.out"
  })
  tl3.from(".section3 .lower1 p", {
    y: 40,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  }, "-=0.8")
  tl3.from(".section3 .lower1 button", {
    scale: 0.85,
    opacity: 0,
    duration: 0.8,
    ease: "back.out(1.7)"
  }, "-=0.6");

   tl3.from(".section3 .lower1 img", {
    scale: 0.50,
    opacity: 0,
    duration: 0.4,
    ease: "back.out(1.7)"
  }, "-=0.6");
}


page1Animation()
page2Animation()
page3Animation()
