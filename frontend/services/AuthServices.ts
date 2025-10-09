import Services from "./Services";
import { config } from "@/config";

export default class AuthServices extends Services {
  baseUrl = config.BACKEND_API_URL;

  async login(data: any) {
    try {
      const response = await this.post("auth/login", data, true, true);

      if (!response.ok) {
        if (response.status === 400)
          throw new Error("Les idenfiant sont incorrects");

        if (response.status === 401)
          throw new Error("Les idenfiant sont incorrects");

        if (response.status == 403)
          throw new Error(
            "Une erreur est survenue, vueillez contacter l'administrateur"
          );

        if (response.status == 404)
          throw new Error(
            "Une erreur est survenue, vueillez contacter l'administrateur"
          );

        if (response.status == 500)
          throw new Error("Un erreur est survenue lors de la connexion");
      }

      return await response.json();
    } catch (error) {
      console.error("Erreur lors de la connexion :", error);
      throw error;
    }
  }

  async register(data: any) {
    try {
      const response = await this.post("auth/register", data, true);

      if (!response.ok) {
        if (response.status == 400)
          throw new Error("L'utilisateur existe déjà");

        if (response.status == 500)
          throw new Error(
            "Un erreur est survenue lors de la création de l'utilisateur"
          );
      }

      return response;
    } catch (error) {
      console.error("Erreur lors de la création de l'utilisateur :", error);
      throw error;
    }
  }

  async logout() {
    try {
      const response = await this.post("auth/logout", {}, true, true);

      if (!response.ok) {
        throw new Error("Erreur lors de la déconnexion");
      }

      return response;
    } catch (error) {
      console.error("Erreur lors de la déconnexion :", error);
      throw error;
    }
  }

  async me() {
    const res = await fetch(`${this.baseUrl}/auth/me`, {
      method: "GET",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) throw new Error("Not authenticated");

    const json = await res.json();
    return json.user;
  }

  async forgotPassword(email: string) {
    try {
      const response = await this.post("auth/forgot-password", { email }, true);

      if (!response.ok) {
        if (response.status == 404)
          throw new Error("L'utilisateur n'existe pas");

        if (response.status == 500)
          throw new Error(
            "Un erreur est survenue lors de la reelection de mot de passe"
          );
      }

      return response;
    } catch (error) {
      console.error(
        "Erreur lors de la demande de reelection de mot de passe :",
        error
      );
      throw error;
    }
  }

  async resetPassword(data: any) {
    try {
      const response = await this.post("auth/reset-password", data, true);

      if (!response.ok) {
        if (response.status == 404)
          throw new Error("L'utilisateur n'existe pas");

        if (response.status == 500)
          throw new Error(
            "Un erreur est survenue lors de la reelection de mot de passe"
          );
      }

      return response;
    } catch (error) {
      console.error("Erreur lors de la reelection de mot de passe :", error);
      throw error;
    }
  }
}
