function effects() {
  return {
    parallax(elem, factor = 0.04) {
      if (!elem) return;
      const element = document.querySelector(elem);

      function scroller() {
        const amount = pageYOffset * factor;
        element.style.transform = `translateY(${amount}px)`;
      }

      new IntersectionObserver((i) => {
        const { isIntersecting } = i[0];

        isIntersecting
          ? document.addEventListener("scroll", scroller)
          : document.removeEventListener("scroll", scroller);
      }).observe(element);
    },

    observer(elem, action, threshold = 0.1) {
      if (!elem) return;

      document.querySelectorAll(elem).forEach((i) => {
        new IntersectionObserver(
          (x) => {
            const { isIntersecting } = x[0];

            isIntersecting
              ? i.classList.add(action)
              : i.classList.remove(action);
          },
          { threshold: threshold },
        ).observe(i);
      });
    },

    animation(elem, num = 0) {
      if (!elem) return;
      const element = document.querySelector(elem);

      let frameID;
      let animating;

      function animate() {
        num++;
        element.style.transform = `rotate(${num}deg)`;
        frameID = requestAnimationFrame(animate);
        animating = true;
      }

      animate();

      element.addEventListener("click", () => {
        animating
          ? (cancelAnimationFrame(frameID), (animating = !animating))
          : requestAnimationFrame(animate);
      });
    },

    offset(num = 50) {
      window.pageYOffset > num
        ? (function () {
            console.log("page is offset");
          })()
        : "";
    },

    revealDetails(elem = ".weather-statement-summary") {
      if (!elem) return;
      document.querySelectorAll(elem).forEach((i) => {
        i.addEventListener("click", () => {
          i.classList.toggle("reveal");
        });
      });
    },
  };
}

export { effects };
