// Things you might spot from a car window, grouped by how often you'll see them.
// tier 1 = common, tier 2 = uncommon, tier 3 = rare.
export type Tier = 1 | 2 | 3

export interface Item {
  id: string
  name: string
  emoji: string
  tier: Tier
}

const common: [string, string, string][] = [
  ['car', 'Car', '🚗'],
  ['suv', 'SUV', '🚙'],
  ['pickup', 'Pickup Truck', '🛻'],
  ['semi', 'Semi Truck', '🚛'],
  ['delivery', 'Delivery Truck', '🚚'],
  ['motorcycle', 'Motorcycle', '🏍️'],
  ['bus', 'Bus', '🚌'],
  ['tree', 'Tree', '🌳'],
  ['pine', 'Pine Tree', '🌲'],
  ['house', 'House', '🏠'],
  ['stop-sign', 'Stop Sign', '🛑'],
  ['traffic-light', 'Traffic Light', '🚦'],
  ['gas-station', 'Gas Station', '⛽'],
  ['construction', 'Road Work', '🚧'],
  ['cow', 'Cow', '🐄'],
  ['bird', 'Bird', '🐦'],
  ['dog', 'Dog', '🐕'],
  ['cloud', 'Cloud', '☁️'],
  ['airplane', 'Airplane', '✈️'],
  ['office', 'Tall Building', '🏢'],
  ['store', 'Store', '🏪'],
  ['burger', 'Fast Food', '🍔'],
  ['school', 'School', '🏫'],
  ['church', 'Church', '⛪'],
  ['flag', 'Flag', '🚩'],
  ['bridge', 'Bridge', '🌉'],
  ['corn', 'Corn Field', '🌽'],
  ['flowers', 'Flowers', '🌻'],
  ['parking', 'Parking Sign', '🅿️'],
  ['highway', 'Highway', '🛣️'],
  ['walker', 'Person Walking', '🚶'],
  ['bicycle', 'Bicycle', '🚲'],
]

const uncommon: [string, string, string][] = [
  ['horse', 'Horse', '🐎'],
  ['sheep', 'Sheep', '🐑'],
  ['pig', 'Pig', '🐖'],
  ['goat', 'Goat', '🐐'],
  ['chicken', 'Chicken', '🐓'],
  ['cat', 'Cat', '🐈'],
  ['duck', 'Duck', '🦆'],
  ['squirrel', 'Squirrel', '🐿️'],
  ['tractor', 'Tractor', '🚜'],
  ['train', 'Train', '🚂'],
  ['tracks', 'Train Tracks', '🛤️'],
  ['police', 'Police Car', '🚓'],
  ['ambulance', 'Ambulance', '🚑'],
  ['fire-truck', 'Fire Truck', '🚒'],
  ['van', 'Van', '🚐'],
  ['taxi', 'Taxi', '🚕'],
  ['scooter', 'Scooter', '🛵'],
  ['helicopter', 'Helicopter', '🚁'],
  ['boat', 'Boat', '🚤'],
  ['river', 'River', '🏞️'],
  ['mountain', 'Mountain', '⛰️'],
  ['water', 'Lake', '🌊'],
  ['hospital', 'Hospital', '🏥'],
  ['hotel', 'Hotel', '🏨'],
  ['bank', 'Bank', '🏦'],
  ['factory', 'Factory', '🏭'],
  ['crane', 'Crane', '🏗️'],
  ['mailbox', 'Mailbox', '📫'],
  ['bus-stop', 'Bus Stop', '🚏'],
  ['trash', 'Trash Can', '🗑️'],
  ['dish', 'Satellite Dish', '📡'],
  ['stadium', 'Stadium', '🏟️'],
  ['wheat', 'Hay Field', '🌾'],
  ['jogger', 'Jogger', '🏃'],
]

const rare: [string, string, string][] = [
  ['deer', 'Deer', '🦌'],
  ['eagle', 'Eagle', '🦅'],
  ['owl', 'Owl', '🦉'],
  ['fox', 'Fox', '🦊'],
  ['rabbit', 'Rabbit', '🐇'],
  ['turtle', 'Turtle', '🐢'],
  ['skunk', 'Skunk', '🦨'],
  ['turkey', 'Turkey', '🦃'],
  ['bison', 'Bison', '🦬'],
  ['snake', 'Snake', '🐍'],
  ['rainbow', 'Rainbow', '🌈'],
  ['moon', 'Daytime Moon', '🌙'],
  ['ferris-wheel', 'Ferris Wheel', '🎡'],
  ['roller-coaster', 'Roller Coaster', '🎢'],
  ['castle', 'Castle', '🏰'],
  ['statue', 'Statue', '🗽'],
  ['fountain', 'Fountain', '⛲'],
  ['sailboat', 'Sailboat', '⛵'],
  ['ship', 'Big Ship', '🚢'],
  ['canoe', 'Canoe', '🛶'],
  ['tent', 'Tent', '⛺'],
  ['race-car', 'Race Car', '🏎️'],
  ['siren', 'Flashing Lights', '🚨'],
  ['small-plane', 'Small Plane', '🛩️'],
  ['cable-car', 'Cable Car', '🚡'],
  ['trolley', 'Trolley', '🚋'],
  ['balloon', 'Balloon', '🎈'],
  ['kite', 'Kite', '🪁'],
  ['horse-rider', 'Horse Rider', '🏇'],
]

const build = (rows: [string, string, string][], tier: Tier): Item[] =>
  rows.map(([id, name, emoji]) => ({ id, name, emoji, tier }))

export const ITEMS: Item[] = [...build(common, 1), ...build(uncommon, 2), ...build(rare, 3)]

export const itemsByTier = (tier: Tier) => ITEMS.filter((i) => i.tier === tier)
