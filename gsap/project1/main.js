gsap.to(".box2 h1",{
    // color:"red",
    transform: "translateX(-150%)",
     duration:20,
     delay:1,
     scrollTrigger:{
        scroller: "body",
        trigger:".box2",
        start:"top 30%",
        end:"top 100%",
        markers:true,
        scrub:20,
        pin:true,
     }
})


// gsap.to(".box .moving",{
//     x:500,
//     duration:1,
//     delay:1,
// })

