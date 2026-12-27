// Turns "**bold**", "`code`" and "[words](address)" inside a text into bold words, code and links.
export default function Rich({ children }) {
  return children.split(/(\*\*.+?\*\*|`.+?`|\[.+?\]\(.+?\))/).map((part, i) => {
    if (i % 2 === 0) return part;
    if (part[0] === '*') return <b key={i}>{part.slice(2, -2)}</b>;
    if (part[0] === '`') return <code key={i}>{part.slice(1, -1)}</code>;
    const [words, address] = part.slice(1, -1).split('](');
    return <a key={i} href={address}>{words}</a>;
  });
}
