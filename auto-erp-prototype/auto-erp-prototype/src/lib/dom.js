const erpDom = {
  find: selector => document.querySelector(selector),
  all: selector => document.querySelectorAll(selector),
  byId: id => document.getElementById(id),
  create: tag => document.createElement(tag),
  listen: (type, handler) => document.addEventListener(type, handler),
  scrollToTop: () => window.scrollTo(0, 0),
  expose: (name, binding) => { window[name] = binding }
};
