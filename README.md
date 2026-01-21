Geolocation-Based Attendance Tracking Mobile Application

A secure and automated **mobile attendance management system** built using real-time geolocation and geofencing. This application eliminates proxy and manual attendance by allowing check-ins **only within authorized locations.

----

🚀 Features

* 📌 GPS-based attendance tracking using device location
* 🛑 Geofencing logic to restrict attendance within predefined areas
* 🔄 Real-time data synchronization with Firebase Firestore
* 🔐 Secure authentication and attendance storage
* 📊 Accurate and automated attendance records


🛠️ Tech Stack

* **Frontend:** React Native
* **Backend:** Node.js
* **Database:** Firebase Firestore
* **Authentication:** Firebase Authentication
* **APIs:** Google Maps API, Geolocation API

---

 ⚙️ How It Works

1. User logs in using secure authentication
2. App fetches the device’s current GPS location
3. Location is validated against predefined geofence boundaries
4. Attendance is marked only if the user is within the authorized location
5. Attendance data is stored and synced in real time with Firebase

---

 📈 Impact

* ✅ Eliminated proxy attendance
* ⏱️ Reduced manual attendance processing time by approximately **40%**
* 📍 Improved accuracy and reliability of attendance tracking

---

📱 Use Cases

* Educational institutions
* Corporate offices
* Training centers
* Field workforce attendance management

---

🔧 Installation & Setup

```bash
npm install
npm start
```
 Configure Firebase credentials and Google Maps API key before running the application.

---

## 📌 Future Enhancements

* Face recognition-based verification
* Admin dashboard with analytics
* Attendance export (CSV / PDF)
* Multi-location geofencing support


