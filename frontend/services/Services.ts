import { config } from "@/config";

export default class Services {
  baseUrl = config.BACKEND_API_URL;

  async get(endpoint: string) {
    const res = await fetch(`${this.baseUrl}/${endpoint}`, {
      credentials: "include",
    });
    if (!res.ok) throw new Error("Erreur GET");
    return res.json();
  }

  async post(
    endpoint: string,
    data: any,
    response = false,
    withCredentials = false,
    contentType = "application/json"
  ) {
    const options: any = {
      method: "POST",
      body: data instanceof FormData ? data : JSON.stringify(data),
      ...(withCredentials && { credentials: "include" }),
    };

    if (!(data instanceof FormData)) {
      options.headers = { "Content-Type": contentType };
    }

    const res = await fetch(`${this.baseUrl}/${endpoint}`, options);

    if (response) return res;
    if (!res.ok) throw new Error("Erreur POST");
    return res.json();
  }

  async put(
    endpoint: string,
    data: any,
    response = false,
    withCredentials = true,
    contentType = "application/json"
  ) {
    const options: any = {
      method: "PUT",
      body: data instanceof FormData ? data : JSON.stringify(data),
      ...(withCredentials && { credentials: "include" }),
    };

    if (!(data instanceof FormData)) {
      options.headers = { "Content-Type": contentType };
    }

    const res = await fetch(`${this.baseUrl}/${endpoint}`, options);

    if (response) return res;
    if (!res.ok) throw new Error("Erreur PUT");
    return res.json();
  }

  async delete(endpoint: string) {
    const res = await fetch(`${this.baseUrl}/${endpoint}`, {
      method: "DELETE",
      credentials: "include", // si besoin pour DELETE
    });
    if (!res.ok) throw new Error("Erreur DELETE");
    return res.json();
  }
}
