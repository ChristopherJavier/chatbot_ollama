import axios from "axios";

const baseUrl = import.meta.env.VITE_API_BASE_URL;
const iaModel = import.meta.env.VITE_IA_MODEL;
const streaming = import.meta.env.VITE_IA_STREAM === 'true';

const chatService = {
  generate: async (prompt) => {
    try {
      const response = await axios.post(`${baseUrl}/generate`, {
        model: iaModel,
        prompt: prompt,
        stream: streaming,
      });
      
      return response.data;
    } catch (e) {
      throw console.error(e);
    }
  },
};

export default chatService;
