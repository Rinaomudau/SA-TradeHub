// South African provinces and main towns, cities and townships.
// Users can also type their own town via "Other…", so any place in the country works.
const RAW = {
  'Eastern Cape': ['Aliwal North', 'Bhisho', 'Butterworth', 'East London', 'Graaff-Reinet', 'Gqeberha', 'Jeffreys Bay', 'Kariega', 'Komani', 'Makhanda', 'Mthatha', 'Qonce', 'Port Alfred', 'Humansdorp'],
  'Free State': ['Bethlehem', 'Bloemfontein', 'Botshabelo', 'Harrismith', 'Kroonstad', 'Odendaalsrus', 'Parys', 'Phuthaditjhaba', 'Sasolburg', 'Thaba Nchu', 'Virginia', 'Welkom'],
  'Gauteng': ['Alberton', 'Alexandra', 'Benoni', 'Boksburg', 'Centurion', 'Ekurhuleni', 'Germiston', 'Johannesburg', 'Katlehong', 'Kempton Park', 'Krugersdorp', 'Mamelodi', 'Midrand', 'Pretoria', 'Randburg', 'Randfontein', 'Roodepoort', 'Sandton', 'Soshanguve', 'Soweto', 'Springs', 'Tembisa', 'Vanderbijlpark', 'Vereeniging'],
  'KwaZulu-Natal': ['Ballito', 'Durban', 'Empangeni', 'Estcourt', 'Kokstad', 'KwaDukuza', 'Ladysmith', 'Margate', 'Newcastle', 'Pietermaritzburg', 'Pinetown', 'Port Shepstone', 'Richards Bay', 'Ulundi', 'Umlazi', 'Vryheid'],
  'Limpopo': ['Burgersfort', 'Bela-Bela', 'Giyani', 'Lephalale', 'Lwamondo', 'Makhado', 'Makwarela', 'Maniini', 'Mankweng', 'Modimolle', 'Mokopane', 'Muledane', 'Musina', 'Phalaborwa', 'Phiphidi', 'Polokwane', 'Shayandima', 'Sibasa', 'Thabazimbi', 'Thohoyandou', 'Tshakhuma', 'Tzaneen'],
  'Mpumalanga': ['Barberton', 'Bethal', 'eMalahleni', 'Ermelo', 'Hazyview', 'Komatipoort', 'Kriel', 'Malelane', 'Mashishing', 'Mbombela', 'Middelburg', 'Piet Retief', 'Sabie', 'Secunda', 'Standerton', 'White River'],
  'North West': ['Brits', 'Ganyesa', 'Hartbeespoort', 'Klerksdorp', 'Lichtenburg', 'Mahikeng', 'Mogwase', 'Orkney', 'Potchefstroom', 'Rustenburg', 'Stilfontein', 'Vryburg', 'Wolmaransstad', 'Zeerust'],
  'Northern Cape': ['Calvinia', 'Colesberg', 'De Aar', 'Kathu', 'Kimberley', 'Kuruman', 'Postmasburg', 'Prieska', 'Springbok', 'Sutherland', 'Upington'],
  'Western Cape': ['Beaufort West', 'Bellville', 'Cape Town', 'George', 'Hermanus', 'Khayelitsha', 'Knysna', 'Malmesbury', 'Mitchells Plain', 'Mossel Bay', 'Oudtshoorn', 'Paarl', 'Plettenberg Bay', 'Saldanha', 'Somerset West', 'Stellenbosch', 'Vredenburg', 'Worcester'],
}

export const PROVINCES = Object.keys(RAW).sort()

export function townsOf(province) {
  return RAW[province] || []
}

// "Thohoyandou, Limpopo"
export function placeLabel(town, province) {
  return [town, province].filter(Boolean).join(', ')
}

export function isKnownTown(province, town) {
  return townsOf(province).some(t => t.toLowerCase() === String(town || '').toLowerCase())
}
