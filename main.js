// const lenis = new Lenis({
//     duration: 1.2,
//     easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
//     smooth: true,
// })

// function raf(time) {
//     lenis.raf(time)
//     requestAnimationFrame(raf)
// }

// requestAnimationFrame(raf)

gsap.registerPlugin(ScrollTrigger)

const isMobile = window.matchMedia("(max-width: 768px)").matches;

const tl = gsap.timeline( {
    scrollTrigger: {
        scrub: 5,
        markers: false,
        start: "0px",
        end: "200px",
    }
})

tl.to("#page1", {opacity: 0, scale: 20, })



const tl2 = gsap.timeline( {
    scrollTrigger: {
        scrub: 5,
        markers: false,
        start: "210px",
        end: "400px",
    }
})

tl2.to("#page2", {opacity: 1, scale: 1,})
    

const tlimages = gsap.timeline( {
    scrollTrigger: {
        scrub: 5,
        markers: false,
        start: "500",
        end: "865px",
    }
})

if (isMobile) {
    tlimages.to("#imgp", {opacity: 1, left: "50%", top: "5%"})
            .to("#imgp2", {opacity: 1, right: "50%", bottom: "5%"}, "<")
            .to("#img1", { opacity: 1, left: "5%", top: "15%", duration: 10, ease: "elastic.out(1, 0.6)"}, "<10")
            .to("#img2", { opacity: 1, top: "15%", right: "5%", duration: 10, ease: "elastic.out(1, 0.6)"}, "<1")
            .to("#img3", { opacity: 1, bottom: "15%", left: "5%", duration: 10, ease: "elastic.out(1, 0.6)"}, "<1")
            .to("#img4", { opacity: 1, right: "5%", bottom: "15%", duration: 10, ease: "elastic.out(1, 0.6)"}, "<1")
            .to("#img5", { opacity: 1, bottom: "-3%", left: "12%", duration: 10, ease: "elastic.out(1, 0.6)"}, "<1")
            .to("#img6", { opacity: 1, bottom: "-3%", right: "12%", duration: 10, ease: "elastic.out(1, 0.6)"}, "<1")
            .to("#img7", { opacity: 1, top: "-2%", left: "9%", duration: 10, ease: "elastic.out(1, 0.6)"}, "<1")
            .to("#img8", { opacity: 1, top: "-2%", right: "9%", duration: 10, ease: "elastic.out(1, 0.6)"}, "<1")
            .to("#img9", { opacity: 1, bottom: "53%", left: "51%", duration: 10, ease: "elastic.out(1, 0.6)"}, "<1")
            .to("#img10", { opacity: 1, bottom: "2%", right: "2%", duration: 10, ease: "elastic.out(1, 0.6)"}, "<5")
            .to("#page2", {y: 100, opacity: 0, ease: "power4.out"})
} else {
    tlimages.to("#imgp", {opacity: 1, left: "8%"})
            .to("#imgp2", {opacity: 1, right: "8%"}, "<")
            .to("#img1", { opacity: 1, left: "20%", duration: 10, ease: "elastic.out(1, 0.6)"}, "<10")
            .to("#img2", { opacity: 1, top: "5%", duration: 10, ease: "elastic.out(1, 0.6)"}, "<1")
            .to("#img3", { opacity: 1, bottom: "5%", duration: 10, ease: "elastic.out(1, 0.6)"}, "<1")
            .to("#img4", { opacity: 1, right: "20%", duration: 10, ease: "elastic.out(1, 0.6)"}, "<1")
            .to("#img5", { opacity: 1, bottom: "5%", duration: 10, ease: "elastic.out(1, 0.6)"}, "<1")
            .to("#img6", { opacity: 1, bottom: "5%", duration: 10, ease: "elastic.out(1, 0.6)"}, "<1")
            .to("#img7", { opacity: 1, top: "5%", duration: 10, ease: "elastic.out(1, 0.6)"}, "<1")
            .to("#img8", { opacity: 1, top: "5%", duration: 10, ease: "elastic.out(1, 0.6)"}, "<1")
            .to("#img9", { opacity: 1, bottom: "5%", left: "5%", duration: 10, ease: "elastic.out(1, 0.6)"}, "<1")
            .to("#img10", { opacity: 1, top: "5%", right: "5%", duration: 10, ease: "elastic.out(1, 0.6)"}, "<5")
            .to("#page2", {y: 100, opacity: 0, ease: "power4.out"})
}


    
const tl3 = gsap.timeline( {
    scrollTrigger: {
        scrub: 5,
        markers: false,
        start: "1000px",
        end: "1700px",
    }
})

tl3.to("#page3", {opacity: 1,})
tl3.to("#page3", {opacity: 0,})

const tl4 = gsap.timeline( {
    scrollTrigger: {
        scrub: 5,
        markers: false,
        start: "1800px",
        end: "2600px",
    }
})

// tl4.to("#page3", {opacity: 0,})
    .to("#finalimg", {opacity: 1,})