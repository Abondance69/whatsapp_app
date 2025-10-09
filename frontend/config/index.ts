import { Platform } from "react-native";

let BACKEND_API_URL = "";

// 🌐 Si on est sur le Web → on utilise directement Render
if (Platform.OS === "web") {
  BACKEND_API_URL = "http://localhost:5000/api" ;
  // "https://whatsapp-app-77x0.onrender.com/api";
}
// 📱 Si on est sur un vrai téléphone ou simulateur
else {
   BACKEND_API_URL = "https://whatsapp-app-77x0.onrender.com/" ;
}

export const config = {
  BACKEND_API_URL,
};
