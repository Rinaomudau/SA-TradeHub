// Demo data for SA TradeHub. All accounts, listings, runners and areas below are fictional.
if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
}

const { initDb } = require('./database');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

async function seed() {
  const db = await initDb();
  console.log('🌱 Seeding SA TradeHub national demo database…');

  db.exec(`
    DELETE FROM notifications; DELETE FROM reviews;
    DELETE FROM messages;      DELETE FROM transactions;
    DELETE FROM runners;       DELETE FROM listings;
    DELETE FROM safe_zones;    DELETE FROM users;
  `);

  const hash = await bcrypt.hash('password123', 10);
  const users = [
    { name: 'Rinao Mudau', phone: '0821234567', section: 'Thohoyandou', province: 'Limpopo', initials: 'RM', verified: 1, anchors: 3, rating: 4.8, sales: 34, earned: 2400 },
    { name: 'Ndangeni Khaukanani', phone: '0829876543', section: 'Soweto', province: 'Gauteng', initials: 'NK', verified: 1, anchors: 5, rating: 4.9, sales: 42, earned: 3700 },
    { name: 'Tshilidzi Blessings Mudau', phone: '0831112233', section: 'Durban', province: 'KwaZulu-Natal', initials: 'TB', verified: 1, anchors: 2, rating: 4.7, sales: 18, earned: 1200 },
    { name: 'Tshanduko Mudau', phone: '0844445566', section: 'Cape Town', province: 'Western Cape', initials: 'TM', verified: 0, anchors: 1, rating: 4.5, sales: 7, earned: 980 },
    { name: 'SA TradeHub Runner 1', phone: '0855556677', section: 'Polokwane', province: 'Limpopo', initials: 'TH', verified: 1, anchors: 4, rating: 4.9, sales: 0, earned: 0, runner: 1, rt: 'bicycle', rr: 15 },
    { name: 'SA TradeHub Runner 2', phone: '0866667788', section: 'Bloemfontein', province: 'Free State', initials: 'TH', verified: 1, anchors: 3, rating: 4.6, sales: 0, earned: 0, runner: 1, rt: 'foot', rr: 10 },
    { name: 'SA TradeHub Runner 3', phone: '0877778899', section: 'Gqeberha', province: 'Eastern Cape', initials: 'TH', verified: 1, anchors: 2, rating: 4.8, sales: 0, earned: 0, runner: 1, rt: 'bicycle', rr: 12 },
    { name: 'SA TradeHub Runner 4', phone: '0888889900', section: 'Mbombela', province: 'Mpumalanga', initials: 'TH', verified: 1, anchors: 3, rating: 4.7, sales: 0, earned: 0, runner: 1, rt: 'foot', rr: 8 },
    { name: 'SA TradeHub Seller 1', phone: '0811223344', section: 'Polokwane', province: 'Limpopo', initials: 'ST', verified: 1, anchors: 2, rating: 4.6, sales: 12, earned: 1800 },
    { name: 'Tshililo Ndou', phone: '0890000001', section: 'Pretoria', province: 'Gauteng', initials: 'TN', verified: 1, anchors: 2, rating: 4.7, sales: 9, earned: 950 },
    { name: 'Pfano Masevhe', phone: '0890000002', section: 'Durban', province: 'KwaZulu-Natal', initials: 'PM', verified: 1, anchors: 2, rating: 4.6, sales: 8, earned: 780 },
    { name: 'Nkhumiseni Mabege', phone: '0890000003', section: 'Cape Town', province: 'Western Cape', initials: 'NM', verified: 1, anchors: 1, rating: 4.5, sales: 6, earned: 620 },
    { name: 'Lavhelesani Nndwa', phone: '0890000004', section: 'Rustenburg', province: 'North West', initials: 'LN', verified: 1, anchors: 2, rating: 4.8, sales: 11, earned: 1100 },
    { name: 'Tshedza Nepile', phone: '0890000005', section: 'Kimberley', province: 'Northern Cape', initials: 'TN', verified: 1, anchors: 1, rating: 4.6, sales: 5, earned: 540 },
    { name: 'Kenneth Malambe', phone: '0890000006', section: 'East London', province: 'Eastern Cape', initials: 'KM', verified: 1, anchors: 2, rating: 4.7, sales: 10, earned: 890 },
  ].map(u => ({ id: uuidv4(), ...u }));

  const insU = db.prepare(`INSERT INTO users
    (id,name,phone,password_hash,section,avatar_initials,is_verified,
     verification_anchors,rating,total_sales,total_earnings,is_runner,runner_transport,runner_rate,province)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`);
  for (const u of users)
    insU.run(u.id,u.name,u.phone,hash,u.section,u.initials,u.verified,u.anchors,
      u.rating,u.sales,u.earned,u.runner ? 1 : 0,u.rt||null,u.rr||null,u.province);

  const insR = db.prepare(`INSERT INTO runners
    (id,user_id,transport,rate,is_online,current_section,total_deliveries,rating)
    VALUES (?,?,?,?,1,?,?,?)`);
  users.filter(u=>u.runner).forEach((u,i)=>
    insR.run(uuidv4(),u.id,u.rt,u.rr,u.section,[34,19,26,12][i]||10,u.rating));

  // Suggested public meeting points are spread across provinces. They are not safety certifications.
  const insZ = db.prepare(`INSERT INTO safe_zones
    (id,name,type,section,distance_km,walk_minutes,hours,has_cctv)
    VALUES (?,?,?,?,?,?,?,?)`);
  [
    [uuidv4(),'Thavhani Mall public area','MALL','Thohoyandou',0.8,10,'Confirm locally',0],
    [uuidv4(),'Sandton City public area','MALL','Sandton',0.7,9,'Confirm locally',0],
    [uuidv4(),'Gateway Theatre of Shopping public area','MALL','Durban',0.6,8,'Confirm locally',0],
    [uuidv4(),'V&A Waterfront public area','MALL','Cape Town',0.9,12,'Confirm locally',0],
    [uuidv4(),'Menlyn Park public area','MALL','Pretoria',0.7,9,'Confirm locally',0],
  ].forEach(z=>insZ.run(...z));

  const flashEnd = h => new Date(Date.now()+h*3_600_000).toISOString().replace('T',' ').slice(0,19);
  const insL = db.prepare(`INSERT INTO listings
    (id,seller_id,title,description,price,category,condition,section,emoji,is_flash_sale,flash_ends_at,status,province)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,'active',?)`);
  const listings = [
    [users[1].id,'Fresh vegetables bundle','Seasonal spinach, tomatoes and onions from a local grower.',35,'Food','New','Soweto','🥬',1,flashEnd(2),'Gauteng'],
    [users[2].id,'Samsung Galaxy A14','Pre-owned phone in good working condition. Charger included.',850,'Electronics','Good','Durban','📱',0,null,'KwaZulu-Natal'],
    [users[3].id,'School shoes — size 6','Pre-loved school shoes in good condition.',180,'Fashion','Good','Cape Town','👞',0,null,'Western Cape'],
    [users[8].id,'Locally made peanut butter','Fresh small-batch peanut butter. Contact seller for collection details.',55,'Food','New','Polokwane','🥜',0,null,'Limpopo'],
    [users[1].id,'Free-range eggs — 30 pack','Fresh eggs. Collection in Soweto.',65,'Food','New','Soweto','🥚',1,flashEnd(3),'Gauteng'],
    [users[2].id,'Homemade chilli sauce','Small-batch chilli sauce made locally.',30,'Food','New','Durban','🌶️',1,flashEnd(5),'KwaZulu-Natal'],
    [users[3].id,'Fresh baked scones','A pack of freshly baked scones. Order ahead.',40,'Food','New','Cape Town','🥐',1,flashEnd(1),'Western Cape'],
    [users[10].id,'Phone screen replacement','Phone repair service. Ask for a quote before booking.',250,'Services','New','Durban','🔧',0,null,'KwaZulu-Natal'],
    [users[9].id,'Grade 12 Maths tutoring','One-on-one tutoring and help with past papers.',80,'Education','New','Pretoria','📚',0,null,'Gauteng'],
    [users[11].id,'Hair braiding service','Braiding by appointment. Contact seller for styles and availability.',180,'Beauty','New','Cape Town','💇',0,null,'Western Cape'],
    [users[14].id,'Winter jacket — size M','Pre-loved jacket in good condition.',150,'Fashion','Good','East London','🧥',0,null,'Eastern Cape'],
    [users[12].id,'Handmade bead accessories','Locally made accessories. Various designs available.',70,'Fashion','New','Rustenburg','📿',1,flashEnd(6),'North West'],
    [users[13].id,'Mountain bike — 26 inch','Well looked-after bike. Collection in Kimberley.',1200,'Other','Good','Kimberley','🚲',0,null,'Northern Cape'],
    [users[11].id,'Laptop — 8GB RAM','Works well for school or office. Charger included.',3500,'Electronics','Good','Cape Town','💻',0,null,'Western Cape'],
    [users[10].id,'Fresh seafood platter','Order ahead for collection in Durban.',220,'Food','New','Durban','🦐',1,flashEnd(4),'KwaZulu-Natal'],
    [users[14].id,'Plumbing and repairs','Home repairs and plumbing. Ask for a quote first.',350,'Services','New','East London','🔧',0,null,'Eastern Cape'],
    [users[5].id,'Study desk and chair','Solid wooden desk with chair. Pick-up only.',900,'Furniture','Good','Bloemfontein','🪑',0,null,'Free State'],
    [users[7].id,'Braai stand and tongs','Heavy-duty braai stand, barely used.',450,'Other','Good','Mbombela','🔥',0,null,'Mpumalanga'],
  ];
  const listingIds = listings.map(() => uuidv4());
  listings.forEach((l, i) => insL.run(listingIds[i],l[0],...l.slice(1)));

  db.prepare(`INSERT INTO transactions
    (id,reference,buyer_id,seller_id,listing_id,item_price,runner_fee,total,
     delivery_method,status,qr_scanned,completed_at)
    VALUES (?,?,?,?,?,35,15,50,'runner','completed',1,datetime('now','-2 hours'))`)
    .run(uuidv4(),'SA-2026-0001',users[0].id,users[1].id,listingIds[0]);

  const insN = db.prepare(`INSERT INTO notifications
    (id,user_id,type,title,body,icon,is_read,link_screen)
    VALUES (?,?,?,?,?,?,?,?)`);
  [
    ['runner_update','Runner on the way!','SA TradeHub Runner 1 has collected your order.','🚴',0,'transactions'],
    ['message','New message from a buyer','Is the item still available?','💬',0,'messages'],
    ['review','New 5-star review!','Your buyer left a positive review.','⭐',1,'profile'],
    ['flash_sale','Flash sale ending soon','Fresh vegetables bundle — limited quantity.','⚡',1,'home'],
    ['verification','Community verification updated','Your profile verification details have been updated.','✅',1,'profile'],
  ].forEach(([type,title,body,icon,read,screen])=>
    insN.run(uuidv4(),users[0].id,type,title,body,icon,read,screen));

  console.log(`✅ Seeded: ${users.length} fictional demo users · ${listings.length} demo listings across all nine provinces · 5 public meet-up suggestions · 4 demo runners`);
  process.exit(0);
}

seed().catch(err=>{ console.error('❌', err.message); process.exit(1); });
