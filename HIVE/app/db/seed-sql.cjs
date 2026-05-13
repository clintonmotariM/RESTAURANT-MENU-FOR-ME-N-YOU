const mysql = require('mysql2/promise');

const dbUrl = 'mysql://4MdqddiwSpkkmED.root:DybwEwv6wq6R4VbZWQ0bTXEfuIbUwPpI@ep-t4ni387b5e83b7519dc8.epsrv-t4n281l4mrmemi4zls9a.ap-southeast-1.privatelink.aliyuncs.com:4000/19da937b-0db2-811f-8000-092756d58531';

async function seed() {
  const conn = await mysql.createConnection(dbUrl);
  await conn.query('SET FOREIGN_KEY_CHECKS = 0');

  // Location
  await conn.query(`INSERT INTO locations (id, name, address, phone, email, is_active) VALUES ('loc-001', 'The Hive - Nairobi', '123 Kimathi Street, Nairobi', '+254 712 345 678', 'hello@thehive.co.ke', true)`);
  console.log('1. Location');

  // Tables
  await conn.query(`INSERT INTO tables (id, location_id, table_number, table_name, wifi_ssid, wifi_password, capacity, status, is_active) VALUES 
    ('tbl-01','loc-001','T1','Honeycomb 1','TheHive-Guest','SweetTreats2024',4,'available',true),
    ('tbl-02','loc-001','T2','Honeycomb 2','TheHive-Guest','SweetTreats2024',4,'available',true),
    ('tbl-03','loc-001','T3','Garden View','TheHive-Guest','SweetTreats2024',4,'available',true),
    ('tbl-04','loc-001','T4','Window Seat','TheHive-Guest','SweetTreats2024',4,'available',true)`);
  console.log('2. Tables');

  // Categories
  await conn.query(`INSERT INTO categories (id, location_id, name, swahili_name, icon, badge_text, description, filter_tags, display_order, is_active) VALUES
    ('cat-cakes','loc-001','Cakes','Keki','cake','Top Rated','Layered dreams baked daily','["All","Chocolate","Fruit","Vegan"]',1,true),
    ('cat-breads','loc-001','Breads','Mikate','bread','Fresh Batch','Warm from the oven every morning','["All","Sourdough","Flatbread","Sweet"]',2,true),
    ('cat-pastries','loc-001','Pastries','Mikate ya Siagi','croissant','Chef Special','Buttery flaky layers of perfection','["All","Laminated","Filled","Soft"]',3,true)`);
  console.log('3. Categories');

  // Menu Items
  await conn.query(`INSERT INTO menu_items (id, category_id, name, swahili_name, price, emoji, badge, dietary_tags, station, prep_time_mins, description, display_order, is_active) VALUES
    ('mi-c1','cat-cakes','Black Forest Slice','Msitu Mweusi',450,'cake','Chef\\'s Special','["Contains Dairy"]','Pastry',5,'Dark chocolate layers with morello cherries',1,true),
    ('mi-c2','cat-cakes','Lemon Drizzle','Limao Tamu',380,'lemon','Fresh Batch','["Vegetarian"]','Pastry',3,'Zesty lemon sponge with citrus glaze',2,true),
    ('mi-c3','cat-cakes','Chocolate Fudge','Chokoleti Tamu',500,'chocolate','Chef\\'s Special','["Contains Dairy"]','Pastry',5,'Triple chocolate ganache with salted caramel',3,true),
    ('mi-c4','cat-cakes','Coconut Vegan','Keki ya Nazi',420,'coconut','Fresh Batch','["Vegan","Gluten Free"]','Pastry',3,'Light coconut sponge with mango cream',4,true),
    ('mi-b1','cat-breads','Sourdough Loaf','Mkate Chachu',280,'bread','Fresh Batch','["Vegan"]','Bakery',2,'48-hour fermented sourdough',1,true),
    ('mi-b2','cat-breads','Chapati (12 pcs)','Chapati Mbili Mbili',200,'flatbread','Chef\\'s Special','["Vegetarian"]','Bakery',5,'Soft layered chapati with pure ghee',2,true),
    ('mi-b3','cat-breads','Mandazi (6 pcs)','Maandazi Matamu',150,'doughnut','Fresh Batch','["Vegetarian"]','Bakery',3,'Coconut-spiced East African doughnuts',3,true),
    ('mi-p1','cat-pastries','Butter Croissant','Kroisani ya Siagi',320,'croissant','Chef\\'s Special','["Contains Dairy"]','Pastry',2,'72-hour laminated dough',1,true),
    ('mi-p2','cat-pastries','Pain au Chocolat','Mkate Chokoleti',350,'chocolate','Fresh Batch','["Contains Dairy"]','Pastry',2,'Dark Valrhona chocolate pastry',2,true),
    ('mi-p3','cat-pastries','Cinnamon Roll','Mkate wa Dalasini',290,'cinnamon','Chef\\'s Special','["Contains Dairy"]','Pastry',3,'Pillowy soft with cream cheese frosting',3,true)`);
  console.log('4. Menu items');

  // Size Options
  await conn.query(`INSERT INTO item_size_options (id, menu_item_id, name, swahili_name, price_multiplier, is_default) VALUES
    ('iso-c1-s','mi-c1','Slice','Kipande',1.00,true),('iso-c1-h','mi-c1','Half Cake','Nusu Keki',2.50,false),('iso-c1-f','mi-c1','Full Cake','Keki Kamili',4.50,false),
    ('iso-c2-s','mi-c2','Slice','Kipande',1.00,true),('iso-c2-h','mi-c2','Half','Nusu',2.40,false),('iso-c2-w','mi-c2','Whole','Kamili',4.20,false),
    ('iso-c3-s','mi-c3','Slice','Kipande',1.00,true),('iso-c3-6','mi-c3','6-inch','Inchi 6',2.80,false),('iso-c3-8','mi-c3','8-inch','Inchi 8',4.50,false),
    ('iso-c4-s','mi-c4','Slice','Kipande',1.00,true),('iso-c4-h','mi-c4','Half','Nusu',2.30,false),('iso-c4-w','mi-c4','Whole','Kamili',4.00,false),
    ('iso-b1-h','mi-b1','Half','Nusu',0.60,true),('iso-b1-f','mi-b1','Full','Kamili',1.00,false),('iso-b1-sl','mi-b1','Sliced','Imekatwa',1.10,false),
    ('iso-b2-6','mi-b2','6 pcs','Mfululizo 6',0.50,true),('iso-b2-12','mi-b2','12 pcs','Mfululizo 12',1.00,false),('iso-b2-24','mi-b2','24 pcs','Mfululizo 24',1.80,false),
    ('iso-b3-6','mi-b3','6 pcs','Mfululizo 6',1.00,true),('iso-b3-12','mi-b3','12 pcs','Mfululizo 12',1.80,false),
    ('iso-p1-s','mi-p1','Single','Moja',1.00,true),('iso-p1-t','mi-p1','Twin Pack','Jozi',1.80,false),('iso-p1-b6','mi-p1','Box of 6','Kisanduku cha 6',4.80,false),
    ('iso-p2-s','mi-p2','Single','Moja',1.00,true),('iso-p2-t','mi-p2','Twin Pack','Jozi',1.80,false),('iso-p2-b4','mi-p2','Box of 4','Kisanduku cha 4',3.40,false),
    ('iso-p3-s','mi-p3','Single','Moja',1.00,true),('iso-p3-b4','mi-p3','Box of 4','Kisanduku cha 4',3.40,false),('iso-p3-b8','mi-p3','Box of 8','Kisanduku cha 8',6.00,false)`);
  console.log('5. Size options');

  // Modifiers
  await conn.query(`INSERT INTO item_modifiers (id, menu_item_id, name, price_adjustment) VALUES
    ('im-c1-1','mi-c1','Extra Cream',50),('im-c1-2','mi-c1','Gluten Free',30),('im-c1-3','mi-c1','Less Sugar',0),
    ('im-c2-1','mi-c2','Extra Icing',40),('im-c2-2','mi-c2','Vegan',20),('im-c2-3','mi-c2','Add Berries',60),
    ('im-c3-1','mi-c3','Extra Fudge',50),('im-c3-2','mi-c3','Salted Caramel',40),('im-c3-3','mi-c3','Nut-Free',0),
    ('im-c4-1','mi-c4','Extra Mango',50),('im-c4-2','mi-c4','Toasted Coconut',30),('im-c4-3','mi-c4','Less Sweet',0),
    ('im-b1-1','mi-b1','Seeded',20),('im-b1-2','mi-b1','Whole Wheat',10),('im-b1-3','mi-b1','Extra Crust',0),
    ('im-b2-1','mi-b2','Extra Ghee',20),('im-b2-2','mi-b2','Whole Wheat',15),('im-b2-3','mi-b2','Thin Crust',0),
    ('im-b3-1','mi-b3','Extra Coconut',15),('im-b3-2','mi-b3','Cinnamon Sugar',10),('im-b3-3','mi-b3','Plain',0),
    ('im-p1-1','mi-p1','Plain',0),('im-p1-2','mi-p1','Almond Filled',40),('im-p1-3','mi-p1','Ham & Cheese',60),
    ('im-p2-1','mi-p2','Dark Choc',0),('im-p2-2','mi-p2','Milk Choc',0),('im-p2-3','mi-p2','White Choc',0),
    ('im-p3-1','mi-p3','Extra Frosting',30),('im-p3-2','mi-p3','Pecan Nuts',40),('im-p3-3','mi-p3','Raisin-Free',0)`);
  console.log('6. Modifiers');

  // Staff
  await conn.query(`INSERT INTO staff (id, location_id, full_name, pin_hash, role, avatar_initial, avatar_color, is_active, default_shift_start, default_shift_end, hourly_rate) VALUES
    ('staff-w1','loc-001','James Mwangi','1234','waiter','JM','#FFB800',true,'10:00:00','18:00:00',250),
    ('staff-w2','loc-001','Grace Wanjiru','2345','waiter','GW','#4ECDC4',true,'10:00:00','18:00:00',250),
    ('staff-k1','loc-001','Peter Ochieng','3456','kitchen','PO','#FF6B35',true,'10:00:00','18:00:00',300),
    ('staff-k2','loc-001','Amina Hassan','4567','kitchen','AH','#C41E3A',true,'10:00:00','18:00:00',300),
    ('staff-m1','loc-001','David Kimani','9999','manager','DK','#3D2817',true,'08:00:00','18:00:00',500)`);
  console.log('7. Staff');

  // Kitchen Stations
  await conn.query(`INSERT INTO kitchen_stations (id, location_id, name, display_name, icon, color, is_active) VALUES
    ('ks-all','loc-001','all','All Stations','utensils','#FFB800',true),
    ('ks-pastry','loc-001','pastry','Pastry','cake','#FF9500',true),
    ('ks-bakery','loc-001','bakery','Bakery','bread','#C41E3A',true)`);
  console.log('8. Kitchen stations');

  // KDS Settings
  await conn.query(`INSERT INTO kds_settings (id, location_id, sound_enabled, stale_alert_threshold_mins, queue_penalty_multiplier) VALUES ('kds-default','loc-001',true,10,'0.80')`);
  console.log('9. KDS settings');

  // System Settings - using JSON strings
  await conn.query(`INSERT INTO system_settings (id, location_id, category, \`key\`, value, description) VALUES
    ('ss-tax','loc-001','tax','vat_rate',JSON_QUOTE('16'),'VAT rate'),
    ('ss-curr','loc-001','general','currency',JSON_QUOTE('KES'),'Currency'),
    ('ss-mpesa','loc-001','mpesa','enabled',JSON_QUOTE('true'),'M-Pesa enabled')`);
  console.log('10. System settings');

  await conn.query('SET FOREIGN_KEY_CHECKS = 1');
  await conn.end();
  console.log('\nSeed complete! The Hive is ready.');
}

seed().catch(e => { console.error(e.message); process.exit(1); });
