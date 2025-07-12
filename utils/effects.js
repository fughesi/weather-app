function effects() {
  return {
    parallax(elem, factor = 0.04) {
      if (!elem) return;

      const entry = document.querySelector(elem);
      function scroller() {
        const amount = pageYOffset * factor;
        entry.style.transform = `translateY(${amount}px)`;
      }

      new IntersectionObserver((i) => {
        const { isIntersecting } = i[0];

        isIntersecting
          ? document.addEventListener("scroll", scroller)
          : document.removeEventListener("scroll", scroller);
      }).observe(entry);
    },
  };
}

export { effects };
