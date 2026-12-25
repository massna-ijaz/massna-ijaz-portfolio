// Turns "plain **bold** plain" into text with bold words.
export default function Rich({ children }) {
  return children.split('**').map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part));
}
