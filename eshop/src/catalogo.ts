export const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
export const marca = "Edy Vidal";
export const demo = true;
export const categorias = [
  {
    slug: "bolsos",
    nombre: "Bolsos",
    descripcion:
      "Bolsos artesanales de Edy Vidal. Explora las piezas disponibles y descubre los diseños que ya han encontrado hogar.",
  },
];
export interface Pieza {
  slug: string;
  nombre: string;
  categoria: string;
  precio: number;
  color: string;
  descripcion: string;
  estado: "Disponible" | "Vendida" | "Reservada";
}
export const piezas: Pieza[] = [
  {
    slug: "arena",
    nombre: "Alba",
    color: "Marfil",
    precio: 85,
    categoria: "bolsos",
    estado: "Disponible",
    descripcion:
      "Bolso de mano en tono marfil. Las asas circulares de madera enmarcan un tejido de flores en relieve.",
  },
  {
    slug: "cacao",
    nombre: "Duna",
    color: "Cacao",
    precio: 95,
    categoria: "bolsos",
    estado: "Disponible",
    descripcion:
      "Bolso de hombro en color cacao con cuerpo flexible, punto grueso y asa trenzada integrada.",
  },
  {
    slug: "oliva",
    nombre: "Vega",
    color: "Oliva",
    precio: 65,
    categoria: "bolsos",
    estado: "Disponible",
    descripcion:
      "Cartera de mano de líneas rectas en verde oliva. La solapa se cierra con un nudo del mismo hilo.",
  },
  {
    slug: "teja",
    nombre: "Cala",
    color: "Terracota",
    precio: 90,
    categoria: "bolsos",
    estado: "Vendida",
    descripcion:
      "Bolso de hombro en forma de media luna con una bandolera ancha tejida en tono terracota.",
  },
];
export const euros = (precio: number) =>
  new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
  }).format(precio);
export const ruta = (p: Pieza) => base + "pieza/" + p.slug + "/";
export const categoria = (slug: string) => base + "tienda/" + slug + "/";
export const foto = (p: Pieza, w = 620) =>
  base + "fotos/" + p.slug + "-" + w + ".webp";
