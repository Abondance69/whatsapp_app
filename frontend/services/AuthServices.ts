import AsyncStorage from '@react-native-async-storage/async-storage';
import Services from '@/services/Services';

export default class AuthServices extends Services {
  // 🔑 LOGIN
  async login(data: any) {
    try {
      const res = await this.post('auth/login', data, true);
      if (!res.ok) throw new Error('Invalid credentials');

      const json = await res.json();
      if (json?.token) await AsyncStorage.setItem('auth_token', json.token);

      return json.user;
    } catch (error) {
      console.error('Erreur lors de la connexion :', error);
      throw error;
    }
  }

  // 🧍 REGISTER
  async register(data: any) {
    try {
      const res = await this.post('auth/register', data, true);
      if (!res.ok) throw new Error('Registration failed');
      return await res.json();
    } catch (error) {
      console.error('Erreur lors de la création de l’utilisateur :', error);
      throw error;
    }
  }

  async me() {
    try {
      console.log("Merci");
      const res = await this.get('auth/me');
      console.log(res);

      return res.user;
    } catch (error) {
      console.log(error);
      console.error('Erreur lors de la récupération du profil :', error);
      throw error;
    }
  }

  // 🚪 LOGOUT
  async logout() {
    try {
      await AsyncStorage.removeItem('auth_token');
      return true;
    } catch (error) {
      console.error('Erreur lors de la déconnexion :', error);
      throw error;
    }
  }
}
