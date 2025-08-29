

var cursor=document.querySelector("#cursor");

window.addEventListener("mousemove",function(dets){
    gsap.to(cursor,{
        x:dets.x,
        y:dets.y,
        durarion:0.10,

    })
})