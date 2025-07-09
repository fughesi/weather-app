function effects() {
  return {
    trackElements(elements, func = () => console.log("tit")) {
      new IntersectionObserver((elements) => {
        func;
      });
    },
  };
}

export { effects };
