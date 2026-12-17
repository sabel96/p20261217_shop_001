import { euros, type Pieza } from "./catalogo";
const items: (Pieza & { url: string; img: string })[] = JSON.parse(
  document.getElementById("data")!.textContent!,
);
const el = (id: string) => document.getElementById(id)!;
const panel = document.querySelector("dialog")!;
type Group = "fav" | "bag";
function read(key: Group): Set<string> {
  try {
    const saved = JSON.parse(localStorage.getItem("ev-" + key) || "[]");
    return new Set(
      items
        .filter(
          (p) =>
            saved.includes(p.slug) &&
            (key === "fav" || p.estado === "Disponible"),
        )
        .map((p) => p.slug),
    );
  } catch {
    return new Set();
  }
}
let state = { bag: read("bag"), fav: read("fav") };
function sync() {
  el("count").textContent = String(state.bag.size);
  document
    .querySelector("[data-open=bag]")
    ?.setAttribute("aria-label", "Ver cesta, " + state.bag.size + " piezas");
  document
    .querySelectorAll<HTMLButtonElement>("[data-save]")
    .forEach((b) =>
      b.setAttribute("aria-pressed", String(state.fav.has(b.dataset.save!))),
    );
  document
    .querySelectorAll<HTMLButtonElement>("[data-add]")
    .forEach(
      (b) =>
        (b.textContent = state.bag.has(b.dataset.add!)
          ? "Ver en la cesta"
          : "Añadir a la cesta"),
    );
}
function change(key: Group, id: string) {
  const ids = state[key];
  if (ids.has(id)) ids.delete(id);
  else ids.add(id);
  try {
    localStorage.setItem("ev-" + key, JSON.stringify([...ids]));
  } catch {
    el("status").textContent = "El navegador no permite guardar la selección";
  }
  sync();
}
function show(key: Group | "nav") {
  el("dt").textContent = { nav: "Menú", fav: "Favoritos", bag: "Tu cesta" }[
    key
  ];
  el("mobile").hidden = key !== "nav";
  const list = el("list");
  list.replaceChildren();
  el("total").textContent = "";
  if (key !== "nav") {
    const selection = items.filter((p) => state[key].has(p.slug));
    if (!selection.length)
      list.textContent =
        key === "fav"
          ? "Todavía no has guardado ninguna pieza."
          : "Tu cesta está vacía.";
    for (const p of selection) {
      const row = document.createElement("div"),
        link = document.createElement("a"),
        img = new Image(),
        del = document.createElement("button");
      img.src = p.img;
      img.alt = "";
      link.href = p.url;
      link.append(
        img,
        p.nombre +
          " · " +
          (p.estado === "Disponible" ? euros(p.precio) : p.estado),
      );
      del.textContent = "Quitar";
      del.setAttribute("aria-label", "Quitar " + p.nombre);
      del.onclick = () => {
        change(key, p.slug);
        show(key);
        panel.querySelector<HTMLButtonElement>("[data-close]")!.focus();
      };
      row.append(link, del);
      list.append(row);
    }
    if (key === "bag" && selection.length)
      el("total").textContent =
        "Subtotal · " +
        euros(selection.reduce((s, p) => s + p.precio, 0)) +
        " — Cesta de demostración. No se reservan piezas ni se procesan pagos.";
  }
  if (!panel.open) panel.showModal();
}
document
  .querySelectorAll<HTMLElement>(".tools,[data-save],[data-add],.filters")
  .forEach((e) => (e.hidden = false));
document
  .querySelectorAll<HTMLButtonElement>(
    "button[data-open],button[data-save],button[data-add],button[data-close]",
  )
  .forEach((b) => {
    b.onclick = () => {
      const { open, save, add } = b.dataset;
      if (open) show(open as Group | "nav");
      else if (save) change("fav", save);
      else if (add) {
        if (!state.bag.has(add)) change("bag", add);
        show("bag");
      } else panel.close();
    };
  });
el("mobile").onclick = () => panel.close();
sync();
const only = el("only") as HTMLInputElement | null;
const order = el("order") as HTMLSelectElement | null;
if (only && order) {
  const cards = Array.from(
    document.querySelectorAll<HTMLElement>("article[data-precio]"),
  );
  const url = new URL(location.href);
  only.checked = url.searchParams.get("estado") === "disponibles";
  order.value =
    ["asc", "desc"].find((v) => v === url.searchParams.get("orden")) || "nuevo";
  const update = () => {
    let n = 0;
    const sorted = [...cards];
    if (order.value !== "nuevo")
      sorted.sort(
        (a, b) =>
          (Number(a.dataset.precio) - Number(b.dataset.precio)) *
          (order.value === "asc" ? 1 : -1),
      );
    for (const card of sorted) {
      card.hidden = only.checked && card.dataset.estado !== "Disponible";
      if (!card.hidden) n++;
      card.parentElement!.append(card);
    }
    el("results").textContent =
      n === 0
        ? "No hay piezas disponibles"
        : n === 1
          ? "1 pieza"
          : n + " piezas";
    if (only.checked) url.searchParams.set("estado", "disponibles");
    else url.searchParams.delete("estado");
    if (order.value !== "nuevo") url.searchParams.set("orden", order.value);
    else url.searchParams.delete("orden");
    history.replaceState(null, "", url);
  };
  only.onchange = order.onchange = update;
  update();
}
for (const event of ["pageshow", "storage"])
  window.addEventListener(event, () => {
    state = { bag: read("bag"), fav: read("fav") };
    sync();
  });
