export const pointers = [
  { id: "ring", name: "Ring" },
  { id: "comet", name: "Comet" },
  { id: "heart", name: "Heart" },
  { id: "bolt", name: "Bolt" },
  { id: "eye", name: "Eye" },
  { id: "moon", name: "Moon" },
  { id: "hex", name: "Hex" },
  { id: "wave", name: "Wave" },
  { id: "pin", name: "Pin" },
  { id: "star", name: "Star" },
  { id: "note", name: "Note" },
  { id: "leaf", name: "Leaf" },
  { id: "yin", name: "Yin" },
  { id: "flag", name: "Flag" },
  { id: "key", name: "Key" },
  { id: "cloud", name: "Cloud" },
  { id: "smile", name: "Smile" },
  { id: "bow", name: "Bow" },
  { id: "fish", name: "Fish" },
  { id: "glass", name: "Glass" },
]

export function readPointer() {
  try {
    const saved = localStorage.getItem("pointer")
    if (pointers.some((item) => item.id === saved)) return saved
  } catch {
    /* storage can be blocked */
  }
  return "ring"
}
