/** Registers an element only once (the module can be loaded twice after an update). */
export const define = (name: string, element: CustomElementConstructor): void => {
  if (!customElements.get(name)) customElements.define(name, element);
};

export const logVersion = (name: string): void =>
  console.info(`%c ${name} %c ${__VERSION__} `, "background:#2A6B60;color:#fff", "background:#333;color:#fff");
