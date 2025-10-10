import Services from "./Services";

export default class ChatServices extends Services {

  async getChats() {
    try {
      const response = await this.get("chats");
      return response;
    } catch (error) {
      console.error("Erreur survenue lors de la récupération des chats :", error);
      throw error;
    }
  }

  async getChat(id: string) {
    try {
      const response = await this.get(`chats/${id}`);
      return response;
    } catch (error) {
      console.error("Erreur survenue lors de la récupération du chat :", error);
      throw error;
    }
  }
}
