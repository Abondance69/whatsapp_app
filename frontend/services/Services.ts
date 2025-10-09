import AsyncStorage from '@react-native-async-storage/async-storage';
import { config } from '@/config';

export default class Services {
  baseUrl = config.BACKEND_API_URL;

  async getAuthHeader(): Promise<Record<string, string>> {
    const token = await AsyncStorage.getItem('auth_token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  async get(endpoint: string) {
    const authHeader = await this.getAuthHeader();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...authHeader,
    };

    const res = await fetch(`${this.baseUrl}/${endpoint}`, { headers });
    if (!res.ok) throw new Error('Erreur GET');
    return res.json();
  }

  async post(
    endpoint: string,
    data: any,
    response = false,
    withAuth = false,
    contentType = 'application/json'
  ) {
    const headers: Record<string, string> = {};

    if (!(data instanceof FormData)) {
      headers['Content-Type'] = contentType;
    }

    if (withAuth) {
      const authHeader = await this.getAuthHeader();
      Object.assign(headers, authHeader);
    }

    const res = await fetch(`${this.baseUrl}/${endpoint}`, {
      method: 'POST',
      headers: headers as HeadersInit,
      body: data instanceof FormData ? data : JSON.stringify(data),
    });

    if (response) return res;
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Erreur POST: ${errorText}`);
    }

    return res.json();
  }

  async put(
    endpoint: string,
    data: any,
    response = false,
    withAuth = true,
    contentType = 'application/json'
  ) {
    const headers: Record<string, string> = { 'Content-Type': contentType };

    if (withAuth) {
      const authHeader = await this.getAuthHeader();
      Object.assign(headers, authHeader);
    }

    const res = await fetch(`${this.baseUrl}/${endpoint}`, {
      method: 'PUT',
      headers: headers as HeadersInit,
      body: data instanceof FormData ? data : JSON.stringify(data),
    });

    if (response) return res;
    if (!res.ok) throw new Error('Erreur PUT');
    return res.json();
  }

  async delete(endpoint: string, withAuth = true) {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };

    if (withAuth) {
      const authHeader = await this.getAuthHeader();
      Object.assign(headers, authHeader);
    }

    const res = await fetch(`${this.baseUrl}/${endpoint}`, {
      method: 'DELETE',
      headers: headers as HeadersInit,
    });

    if (!res.ok) throw new Error('Erreur DELETE');
    return res.json();
  }
}
