import Services from "./Services";
import { config } from "@/config";

export default class MessageServices extends Services {
  async getMessage(id: string) {
    try {
      const response = await this.get(`messages/${id}`);
      return response;
    } catch (error) {
      console.error("Erreur survenue lors de la récupération du message :", error);
      throw error;
    }
  }

  async sendMessage(data: any) {
    try {
      const response = await this.post(`messages/send`, data, false, true);
      return response;
    } catch (error) {
      console.error("Erreur survenue lors de l'envoi du message :", error);
      throw error;
    }
  }
}
