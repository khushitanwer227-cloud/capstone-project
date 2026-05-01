const CROP_BASE = {
  Wheat: 120, Rice: 180, Tomato: 90, Sugarcane: 200,
  Cotton: 150, Potato: 100, Maize: 130, Mustard: 80, Onion: 95,
}

export function calculateFertilizer({ crop, area, irrigated }) {
  const base = (CROP_BASE[crop] || 100) * parseFloat(area || 1)
  const factor = irrigated === 'yes' ? 1.15 : 0.9
  const total = Math.round(base * factor)
  return {
    total,
    urea: Math.round(total * 0.45),
    dap:  Math.round(total * 0.30),
    mop:  Math.round(total * 0.25),
    cost: Math.round(total * 22),
  }
}
