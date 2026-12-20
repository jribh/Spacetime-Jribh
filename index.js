// Place this at the start of your code
const log = console.log;
console.log = () => {};
const warn = console.warn;
console.warn = () => {};
const error = console.error;
console.error = () => {};

function mainPage() {

    gsap.registerPlugin(ScrollTrigger);


    // for(let i=1; i<22; i++) {

    // if(i===8) {
    //     ScrollTrigger.create({
    //         trigger : `#pinned-container-${i}`,
    //         start : "top 100px",
    //         end : "bottom 830px",
    //         pin : `#sticky-viz-${i}`
    //     })
    // } else if(i===20) {
    //     ScrollTrigger.create({
    //         trigger : `#pinned-container-${i}`,
    //         start : "top 50px",
    //         end : "bottom 820px",
    //         pin : `#sticky-viz-${i}`
    //     })
    // }
    // else if(i===18) {
    //     ScrollTrigger.create({
    //         trigger : `#pinned-container-${i}`,
    //         start : "top 30px",
    //         end : "bottom 820px",
    //         pin : `#sticky-viz-${i}`
    //     })
    // }
    // else if(i===11) {
    //     ScrollTrigger.create({
    //         trigger : `#pinned-container-${i}`,
    //         start : "top 40px",
    //         end : "bottom 820px",
    //         pin : `#sticky-viz-${i}`
    //     })
    // }
    // else if(i===13) {
    //     ScrollTrigger.create({
    //         trigger : `#pinned-container-${i}`,
    //         start : "top 40px",
    //         end : "bottom 820px",
    //         pin : `#sticky-viz-${i}`
    //     })
    // }
    // else if(i===15) {
    //     ScrollTrigger.create({
    //         trigger : `#pinned-container-${i}`,
    //         start : "top 40px",
    //         end : "bottom 820px",
    //         pin : `#sticky-viz-${i}`
    //     })
    // }
    // else {
    //     ScrollTrigger.create({
    //         trigger : `#pinned-container-${i}`,
    //         start : "top 100px",
    //         end : "bottom 650px",
    //         pin : `#sticky-viz-${i}`
    //     })        
    // }

    // }

    // for top banner

    //slider

    let slider = document.querySelector("#top-banner-range");
    let bannerCircleSvg = document.querySelector("#banner-circle-svg");
    let bannerFireCircle = document.querySelector("#banner-fire-circle");

    let fireTrailSvg = document.querySelector("#fire-trail-svg");
    let bannerFireTrail = document.querySelector("#banner-fire-trail");

    let rocket = document.querySelector("#rocket-png-banner")

    let starsDiv = document.querySelector("#stars-div");

    let bannerWhiteTop = document.querySelector("#banner-white-top");
    let bannerBlue3Top = document.querySelector("#banner-blue-3-top");
    let bannerBlue2Top = document.querySelector("#banner-blue-2-top");

    let bannerWhiteBottom = document.querySelector("#banner-white-bottom");
    let bannerBlue3Bottom = document.querySelector("#banner-blue-3-bottom");
    let bannerBlue2Bottom = document.querySelector("#banner-blue-2-bottom");

    fireTrailSvg.style.height = "10px";

    let topReduce, t, t2, t3, t4;

    slider.addEventListener("input", function() {

        let val = slider.value/1000;

        // val is 0.001 to 1

        bannerCircleSvg.style.width = `${28.808 * val * 2 + 28.808}px`;
        bannerCircleSvg.style.height = `${28.808 * val * 2 + 28.808}px`;

        topReduce = (28.808 * val * 2 + 28.808) / 2;

        // positions are from the rocket's centre (#banner-ship)

        bannerFireCircle.style.top = `${-topReduce}px`;
        bannerFireCircle.style.right = `${90 - 28.8 * val}px`;

        // fire trail

        fireTrailSvg.style.height = `${10 + 10 * val}px`;

        bannerFireTrail.style.top = `${-8 - ((5 + 10 * val) * val) / 4}px`
        bannerFireTrail.style.right = `${101 - 14.4 * val}px`;

        // rocket

        rocket.style.width = `${350 - 350 * val * 0.3}px`;
        rocket.style.height = "122.82px";

    })

    slider.addEventListener("input", function() {

        let val = slider.value/1000;

        // background stars

        t = -44.44 * val + 50.44;

        t2 = -13.13 * val + 20.13;

        t3 = -10.1 * val + 15.1;

        t4 = -9.595 * val + 12.095;

        // the stars' picture is longer than the waves', so it takes longer to pass at the same speed

        starsDiv.style.animation = `wave ${t * 3742 / 1920}s linear infinite`;

        // divs

        bannerBlue2Top.style.animation = `wave ${t2}s linear infinite`;
        bannerBlue2Bottom.style.animation = `wave ${t2}s linear infinite`;

        bannerBlue3Top.style.animation = `wave ${t3}s linear infinite`; 
        bannerBlue3Bottom.style.animation = `wave ${t3}s linear infinite`; 

        bannerWhiteTop.style.animation = `wave ${t4}s linear infinite`; 
        bannerWhiteBottom.style.animation = `wave ${t4}s linear infinite`; 

    })

    // top banner ends

    // Text darkens as it's scrolled into view. Each topic (.reveal) does so on its own, all of them as their top passes
    // the same line, 65% of the way down the screen, and fades again if scrolled back below it. The observer keeps up with
    // any change of screen size; its tall top margin counts everything above the line as read, however fast the page got there.

    let revealObserver = new IntersectionObserver(function(entries) {

        entries.forEach((entry) => entry.target.classList.toggle("in-view", entry.isIntersecting));

    }, { rootMargin : "1000000px 0px -35% 0px" });

    document.querySelectorAll(".reveal").forEach((text) => revealObserver.observe(text));

    // the videos behind the big words only play while they're on the screen

    let videoObserver = new IntersectionObserver(function(entries) {

        entries.forEach((entry) => {

            if(entry.isIntersecting) entry.target.play().catch(() => {});
            else entry.target.pause();

        })

    }, { rootMargin : "200px 0px" });

    document.querySelectorAll(".video-container video").forEach((video) => videoObserver.observe(video));

}

mainPage();



