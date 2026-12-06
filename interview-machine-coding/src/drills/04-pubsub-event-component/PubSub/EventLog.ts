import { bus } from "./EventBus";

function EventLog(el: HTMLElement): () => void {
  el.innerHTML = `<ul class="space-y-1 text-xs font-mono text-slate-400"></ul>`;
  const list = el.querySelector("ul")!;

  return bus.on("order:created", (payload) => {
    const li = document.createElement("li");
    li.textContent = `[${new Date().toLocaleTimeString()}] order:created -> ${JSON.stringify(payload)}`;
    list.prepend(li);
  });
}

export default EventLog;
