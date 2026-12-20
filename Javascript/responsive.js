// Shared by every visualisation: scales it to its column, rests it while it's off the screen,
// and lets a finger scroll the page past it. Loaded before the visualisations.

const Viz = (function() {

    // Phones: drawings are cropped to what they show, so they stay as large as possible (same width as in index.css)
    const phone = window.matchMedia("(max-width: 600px)");

    // For d3's .call() on an <svg>: gives it a viewBox ("x y width height"), so CSS can scale it down with its column.
    // phoneBox is used on phones, wideBox elsewhere (by default the whole drawing).

    function fitSvg(svg, phoneBox, wideBox) {

        const whole = wideBox || `0 0 ${svg.attr("width")} ${svg.attr("height")}`;

        function setBox() {

            const box = phone.matches && phoneBox ? phoneBox : whole;
            const size = box.split(" ");

            svg.attr("viewBox", box)
                .attr("width", size[2])
                .attr("height", size[3]);

        }

        phone.addEventListener("change", setBox);
        setBox();

    }

    // WebGL drawings and the labels over them: drawn at width x height where there's room, in the same proportions where there isn't

    function fitCanvas(host, width, height, renderers) {

        host.style.width = "100%";
        host.style.maxWidth = `${width}px`;

        let current = 0;

        function setSize() {

            const w = Math.min(width, host.clientWidth) || width;

            if(w === current) return;
            current = w;

            renderers.forEach((renderer) => {
                if(renderer.setPixelRatio) renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
                renderer.setSize(w, Math.round(w * height / width));
            })

        }

        setSize();
        new ResizeObserver(setSize).observe(host);

    }

    // Returns a function telling whether the element is on the screen, or about to be

    function onScreen(element) {

        let visible = false;

        new IntersectionObserver((entries) => {
            visible = entries[entries.length - 1].isIntersecting;
        }, { rootMargin : "200px 0px" }).observe(element);

        return () => visible;

    }

    // The orbit controls take every touch on a drawing, so the page couldn't be scrolled from one. A mostly vertical drag
    // is kept from them and scrolls the page; a sideways one turns the drawing.

    function letPageScroll(host) {

        let startX, startY, scrolling;

        host.style.touchAction = "pan-y";

        host.addEventListener("touchstart", (event) => {
            startX = event.touches[0].clientX;
            startY = event.touches[0].clientY;
            scrolling = undefined;
        }, { capture : true, passive : true });

        host.addEventListener("touchmove", (event) => {

            if(scrolling === undefined) {
                const x = Math.abs(event.touches[0].clientX - startX);
                const y = Math.abs(event.touches[0].clientY - startY);
                scrolling = event.touches.length === 1 && y >= x;
            }

            if(scrolling) event.stopPropagation();

        }, { capture : true, passive : true });

    }

    return { phone, fitSvg, fitCanvas, onScreen, letPageScroll };

})();
