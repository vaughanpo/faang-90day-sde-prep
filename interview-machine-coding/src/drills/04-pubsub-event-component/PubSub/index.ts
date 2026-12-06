import Counter from "./Counter";
import EventLog from "./EventLog";
import Publisher from "./Publisher";

export function mountVanillaPubSub(container: HTMLElement): () => void {
  container.innerHTML = `
    <div class="space-y-4">
      <div id="publisher-root" class="p-4 rounded-lg border border-slate-800"></div>
      <div id="subscriber-root" class="p-4 rounded-lg border border-slate-800 text-sm text-emerald-400"></div>
      <div id="event-log-root" class="p-4 rounded-lg border border-slate-800"></div>
    </div>
  `;

  const cleanups = [
    Counter(container.querySelector("#publisher-root")!),
    EventLog(container.querySelector("#subscriber-root")!),
    Publisher(container.querySelector("#event-log-root")!),
  ];

  return () => {
    cleanups.forEach((fn) => fn());
    container.innerHTML = "";
  };
}
