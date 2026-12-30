// Load this script where the collection should appear.
(() => {
  const script = document.currentScript;
  const frame = document.createElement('iframe');
  frame.title = 'Read and Watched in 2026';
  frame.style.cssText = 'display:block;width:100%;border:0;height:850px';
  frame.addEventListener('load', () => {
    const page = frame.contentDocument;
    if (!page || !page.body) return;
    const resize = () => {
      frame.style.height = Math.ceil(page.body.getBoundingClientRect().height) + 'px';
    };
    new ResizeObserver(resize).observe(page.body);
    resize();
  });
  frame.src = new URL('index.html', script.src).href;
  script.after(frame);
})();
