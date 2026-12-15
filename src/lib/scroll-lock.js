// Bloqueo de scroll compartido por el menú móvil y el chat.
// Lenis ignora `overflow: hidden`, así que además hay que pararlo.
let lenis = null;
let locks = 0;

export const registerLenis = (instance) => {
  lenis = instance;
};

export const lockScroll = () => {
  locks += 1;
  if (locks > 1) return;
  document.documentElement.style.overflow = "hidden";
  lenis?.stop();
};

export const unlockScroll = () => {
  locks = Math.max(0, locks - 1);
  if (locks > 0) return;
  document.documentElement.style.overflow = "";
  lenis?.start();
};
