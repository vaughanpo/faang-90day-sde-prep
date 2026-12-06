import { bus } from "./EventBus";

function Publisher(el: HTMLElement): () => void {
  el.innerHTML = `<button id="pub-btn" class="px-3 py-1.5 rounded bg-indigo-600 text-white text-xs">Emit Order</button>`;

  const btn = el.querySelector<HTMLButtonElement>("#pub-btn")!;

  const onClick = () =>
    bus.emit("order:created", { id: Math.floor(Math.random() * 1000) });
  btn.addEventListener("click", onClick);

  return () => btn.removeEventListener("click", onClick);
}

export default Publisher;
