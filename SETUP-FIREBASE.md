# คู่มือติดตั้ง Firebase – Christmas Gift Catch

ชุดไฟล์นี้เตรียมไว้สำหรับ GitHub Pages โดยมี 6 ไฟล์:

1. `index.html` – หน้า Christmas Event Programme และเกมสำหรับแขกเล่นบนมือถือ
2. `leaderboard.html` – หน้าจอ Top 10 แบบเรียลไทม์สำหรับ TV / Projector
3. `firebase-config.js` – จุดใส่ค่า Firebase Web App config ของโครงการคุณ
4. `firebase-leaderboard.js` – ระบบ Anonymous Authentication, ส่งคะแนน และรับอันดับสด
5. `database.rules.json` – กฎความปลอดภัยสำหรับ Realtime Database
6. `SETUP-FIREBASE.md` – คู่มือนี้

> **สำคัญ:** ตอนนี้ไฟล์ `firebase-config.js` ยังเป็นค่า placeholder จึงยังไม่เชื่อมต่อฐานข้อมูลจริง ต้องสร้าง Firebase Project และใส่ค่าจาก Console ก่อน

## ขั้นตอนที่ 1: สร้าง Firebase Project

1. เปิด [Firebase Console](https://console.firebase.google.com/)
2. กด **Add project** แล้วตั้งชื่อ เช่น `chanalai-christmas-game`
3. เมื่อสร้างเสร็จ เข้า Project Overview แล้วกดไอคอนเว็บ `</>` เพื่อเพิ่ม Web App
4. ตั้งชื่อ Web App เช่น `Christmas Gift Catch` แล้ว Register app
5. Firebase จะแสดง `firebaseConfig` ให้คัดลอกค่าทั้งหมดไว้

## ขั้นตอนที่ 2: เปิด Realtime Database

1. ในเมนู Build เลือก **Realtime Database**
2. กด **Create Database**
3. เลือก Region ที่ใกล้ประเทศไทย เช่น Singapore หากมีให้เลือก
4. เลือก **Locked mode** แล้วกด Enable
5. หลังสร้างเสร็จ คัดลอก Database URL ที่แสดงด้านบนของหน้า Database

## ขั้นตอนที่ 3: เปิด Anonymous Authentication

1. ไปที่ Build → **Authentication**
2. กด Get started หากยังไม่เคยเปิด
3. เปิดแท็บ **Sign-in method**
4. เลือก **Anonymous** แล้วกด Enable และ Save

## ขั้นตอนที่ 4: ใส่ Firebase Config ในไฟล์

เปิดไฟล์ `firebase-config.js` แล้วแทนค่า `PASTE_...` ด้วยค่าจาก Web App config ของคุณ ตัวอย่างรูปแบบ:

```js
export const firebaseConfig = {
  apiKey: "ค่าจาก Firebase Console",
  authDomain: "ชื่อโปรเจกต์.firebaseapp.com",
  databaseURL: "URL ของ Realtime Database ที่คัดลอกมา",
  projectId: "ชื่อโปรเจกต์",
  storageBucket: "ค่าจาก Firebase Console",
  messagingSenderId: "ค่าจาก Firebase Console",
  appId: "ค่าจาก Firebase Console"
};
```

ต้องใส่ `databaseURL` ให้ตรงกับ URL จริงจากหน้า Realtime Database เพราะ URL อาจลงท้ายด้วย `firebasedatabase.app` หรือ `firebaseio.com` ตาม Region

## ขั้นตอนที่ 5: ตั้งค่า Database Rules

1. ไปที่ Realtime Database → **Rules**
2. เปิดไฟล์ `database.rules.json` แล้วคัดลอกเนื้อหาทั้งหมด
3. วางแทน Rules เดิมใน Firebase Console
4. กด **Publish**

กฎที่เตรียมไว้มีหลักการดังนี้:
- ทุกคนอ่านคะแนน Top 10 ได้ เพื่อให้หน้าจอ TV และมือถือเห็นอันดับเดียวกัน
- ผู้เล่นต้องผ่าน Anonymous Authentication ก่อนส่งคะแนน
- ผู้เล่นเขียนได้เฉพาะ record ที่ผูกกับ UID ของตัวเอง
- UID หนึ่งส่งคะแนนได้ 1 ครั้งต่อรอบ/Browser session
- ชื่อแสดงผล 1–18 ตัวอักษร และคะแนนจำกัด 0–1,000
- ไม่อนุญาตให้แก้ไขหรือลบคะแนนเดิมผ่านหน้าเว็บผู้เล่น

## ขั้นตอนที่ 6: อนุญาตโดเมน GitHub Pages

1. ไปที่ Authentication → Settings → **Authorized domains**
2. ตรวจสอบว่ามีโดเมน GitHub Pages ของคุณ เช่น `YOUR-USERNAME.github.io`
3. หากไม่มี ให้เพิ่มโดเมนดังกล่าว

## ขั้นตอนที่ 7: Upload ไฟล์ขึ้น GitHub Pages

อัปโหลดทั้ง 6 ไฟล์ไว้ในโฟลเดอร์เดียวกัน (Root ของ Repository):

- `index.html`
- `leaderboard.html`
- `firebase-config.js`
- `firebase-leaderboard.js`
- `database.rules.json`
- `SETUP-FIREBASE.md`

กด Commit changes และรอ GitHub Pages อัปเดต โดยไฟล์ Rules ต้องนำไป Publish ใน Firebase Console แยกต่างหาก GitHub Pages ไม่ได้ติดตั้ง Rules ให้โดยอัตโนมัติ

## วิธีเปิดใช้งานในงาน

- **มือถือผู้เล่น:** เปิด URL หน้าเว็บหลักของ GitHub Pages แล้วสแกน QR Code ให้แขกเข้าเล่น
- **จอ TV / Projector:** เปิด `leaderboard.html` ใน Browser ของ Smart TV หรือคอมพิวเตอร์ที่ต่อจอ ระบบจะแสดง Top 10 และอัปเดตอัตโนมัติ

ตัวอย่าง URL (เปลี่ยนชื่อผู้ใช้และ Repository เป็นของจริง):

- ผู้เล่น: `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`
- จอ TV: `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/leaderboard.html`

## การบันทึกคะแนน

เมื่อหมดเวลา 60 วินาที ผู้เล่นกรอกชื่อเล่นแล้วกด Save Score คะแนนจะถูกส่งเข้า Firebase และมือถือ/TV ทุกเครื่องที่เปิด Leaderboard จะเห็นอันดับใหม่โดยอัตโนมัติ คะแนนเรียงจากมากไปน้อย หากคะแนนเท่ากัน ผู้ที่ส่งคะแนนก่อนจะอยู่ลำดับสูงกว่า

## รีเซ็ตคะแนนหลังจบงาน

เข้า Firebase Console → Realtime Database → Data แล้วลบ Node ชื่อ `scores` หลังจากบันทึกผลรางวัลที่ต้องการเก็บไว้แล้วเท่านั้น อย่าเปิดสิทธิ์ Delete ให้ผู้เล่นทั่วไป

## ข้อควรระวังด้านความปลอดภัย

- Firebase Web App config เป็นค่าที่ใช้ใน Browser และไม่ใช่ Secret แต่ห้ามอัปโหลด Service Account JSON, Database Secret หรือ Private Key
- Rules ช่วยป้องกันการเขียนโดยผู้ไม่ Login, การเขียนข้าม UID, การแก้ไขคะแนนเดิม และค่าที่อยู่นอกช่วง
- อย่างไรก็ตาม เกมคำนวณคะแนนใน Browser จึงยังไม่สามารถป้องกันผู้ที่มีความรู้ทางเทคนิคจากการแก้ไข JavaScript หรือส่งคะแนนปลอมภายในช่วงที่ Rules อนุญาตได้ทั้งหมด
- เหมาะสำหรับกิจกรรมสนุก ๆ และ Leaderboard ในงาน หากมีรางวัลมูลค่าสูง ควรเพิ่ม Backend ที่ตรวจสอบคะแนนฝั่ง Server ก่อนประกาศผู้ชนะ
- ใช้ชื่อเล่นเท่านั้น ไม่ควรให้แขกกรอกเบอร์โทรศัพท์ อีเมล หรือข้อมูลส่วนบุคคล

## โควตาฟรี

Firebase Realtime Database บน Spark Plan มีโควตาฟรีตามเงื่อนไขปัจจุบัน ได้แก่ พื้นที่ 1 GB และดาวน์โหลดข้อมูล 10 GB ต่อเดือน โดย Spark รองรับการเชื่อมต่อพร้อมกันสูงสุด 100 connections สำหรับ Realtime Database ควรตรวจสอบหน้า Usage ก่อนและระหว่างกิจกรรม
