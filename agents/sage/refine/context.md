# refine — glossary

## Safety level

**Definition:** ขั้นที่ต่ำกว่านี้ตีบวกสำเร็จ 100%
**Invariants:** `fromLevel < safetyLevel` ⇒ success rate = 100
**Related:** Refine equip type

## Refine equip type

**Definition:** ชนิดอุปกรณ์ที่กำหนดตาราง rate: `weapon_lv1`–`weapon_lv5`, `armor_lv1`, `armor_lv2`, `shadow_weapon`, `shadow_armor` (`RefineEquipType`)
**Excludes:** event item id (`event_*`) — เป็น string แยก ตรวจด้วย `isEventRefineType()`

## Ore ปกติ / Enriched / HD

**Definition:** `OreType = 'normal' | 'enriched' | 'hd'` — แร่ปกติ, Enriched (rate สูงกว่า ใช้ได้ถึง +9 ยังแตกได้) และ HD (rate เท่า Enriched ใช้ช่วงขั้นสูง ล้มแล้วลด 1 ขั้นไม่แตก ยกเว้น ether type)
**Excludes:** `'enrichedHd'` — เหลือเป็นชื่อตาราง rate ที่สองแร่ใช้ร่วมกัน (`getRateKey`) และค่าเก่าใน localStorage (`parseOreType`)
**Invariants:** ชื่อแร่เปลี่ยนที่ +10 (เช่น Oridecon → Bradium, Etherdeocon → Ether Bradium) ยกเว้น HD ของ ether type ที่เปลี่ยนที่ +15 · แร่ปกติของอาวุธ Lv.1 = Phracon, Lv.2 = Emveretarcon (ถึง +9)

## Ether type

**Definition:** `weapon_lv5` และ `armor_lv2` — ใช้แร่ Ether
**Invariants:** ล้มที่ต่ำกว่า +10 ไม่แตก แต่ลดขั้น 3 (ปกติ) หรือ 1 (Enriched); ตั้งแต่ +10 แตกทุกแร่ กันได้ด้วย BSB เท่านั้น

## BSB (Blacksmith's Blessing)

**Definition:** ไอเทมกันลดขั้น/แตกเมื่อล้ม (`noLevelLoss`) จำนวนตาม `BSB_COSTS[fromLevel]` (+7 ถึง +14 — ขั้นอื่นใช้ไม่ได้) หรือ `BSB_EVENT_COSTS` ช่วง event
**Invariants:** เสียทุกครั้งที่ตี ไม่ว่าสำเร็จหรือล้มเหลว
**Related:** noBreak

## Event item

**Definition:** ไอเทมที่มีตาราง refine ของตัวเองใน `EVENT_REFINE_ITEMS` (`[Event]`, `[MP]` shadow, `[Rate Up]`)
**Includes:** built-in no-break/no-level-loss items (Ayothaya Helm, MP shadow) ที่มี ore + zeny ของตัวเอง
**Related:** Rate Up item, Pity

## Rate Up item

**Definition:** event item ที่จำลองช่วง "Grade & Refine Rate Up" — อุปกรณ์มาตรฐาน (`baseEquipType`) แต่ rate สูงขึ้นชั่วคราว
**Invariants:** ใช้กลไกล้มเหลวมาตรฐานเหมือน base type; มี `enrichedRates` แยก

## Pity

**Definition:** ทุกครั้งที่ล้มที่ขั้นเดิม rate เพิ่ม `pityPerFail`% จนถึง `pityCaps[fromLevel]`; reset เป็น 0 เมื่อสำเร็จ
**Invariants:** ใช้เฉพาะ item ที่ไม่ลดขั้น (ขั้นคงที่ pity จึงสะสมได้); เมื่อใช้ `enrichedRates` จะไม่คิด pity
