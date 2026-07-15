import { CATEGORIAS, Lugar } from '@/data/lugares';
import { normalizar } from '@/lib/random';

const EMOJI_POR_TEMA: Array<[RegExp, string]> = [
  [/taco|taquer|birria|suadero|cochinita|carnitas|lengua|pastor/, '🌮'],
  [/quesadilla|gordita|antojito|esquite|tetela|sope|tostada|tamal/, '🫓'],
  [/torta|lonche|pambazo|sando|slider/, '🥪'],
  [/marisc|ostion|ostión|pescado|ceviche|almeja|jaiba|cangrejo|lubina/, '🦐'],
  [/caldo|sopa/, '🍲'],
  [/helado|gelato|niev|palet/, '🍦'],
  [/panader|panque|pan\b|pastel|repost|churro|polvor|croissant|bagel/, '🥐'],
  [/chocolat|dulce|mazap|confiter/, '🍬'],
  [/caf[eé]|espresso|cafeter|tostador/, '☕'],
  [/t[eé] cultivado|casa .*de t[eé]|matcha/, '🍵'],
  [/mezcal|pulqu|agave|hidromiel|cantina/, '🥃'],
  [/vermut|vino|vinos|wine|uva/, '🍷'],
  [/cerveza|bar\b|cocteler|mixolog|speakeasy|martini|trago/, '🍸'],
  [/museo|exposici|escultur|mural|arte|galer[ií]a/, '🖼️'],
  [/bibliotec|librer|libro/, '📚'],
  [/casa|palacio|castillo|arquitect|edificio|capilla|catedral|templo|sinagoga|colegio|monumento|mansion|mansión/, '🏛️'],
  [/parque|jard[ií]n|bosque|plaza/, '🌳'],
  [/mercado|tianguis/, '🧺'],
  [/joyer/, '💍'],
  [/perfum/, '🌸'],
  [/ropa|moda|denim|zapat|calzado|vintage|sastrer|boutique|bota/, '👗'],
  [/m[uú]sica|vinilo|listening|mariachi|disco|ballet|show/, '🎶'],
  [/lucha|arena/, '🤼'],
  [/torre|mirador/, '🗼'],
];

/** Emoji ilustrativo por lugar: primero por tema del texto, si no, el de su categoría. */
export function emojiDe(lugar: Lugar): string {
  const texto = normalizar(`${lugar.titulo} ${lugar.texto}`);
  for (const [patron, emoji] of EMOJI_POR_TEMA) {
    if (patron.test(texto)) return emoji;
  }
  return CATEGORIAS[lugar.etiqueta].emoji;
}
