let MouseMoving = document.querySelector(".mouse-moving");
document.addEventListener("mousemove",(e)=>{
    MouseMoving.style.top =`${e.y-80}px`
    MouseMoving.style.left =`${e.x-80}px`
})
let video = document.querySelector(".video");
video.addEventListener("mouseenter",()=>{
    MouseMoving.innerHTML =`<p>view more <br/> click</p>`
    gsap.to(".mouse-moving",{
        duration:0.1,
        opacity:1,
        height:"7vw",
        width:"7vw",
    })
})

video.addEventListener("mouseleave",()=>{
    gsap.to(".mouse-moving",{
        duration:0.1,
        opacity:0,
    })
})

