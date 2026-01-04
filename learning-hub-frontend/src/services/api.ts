import axios from "axios";
import type { Section } from '../types/section';

const API_BASE_URL = 'http://localhost:8080/api';

export const api = {
    async getSections() : Promise<Section[]> {
        const response = await axios.get(`${API_BASE_URL}/sections`);
        return response.data;
    },

    async getSectionById(id: number): Promise<Section> {
        const response = await axios.get(`${API_BASE_URL}/sections/${id}`);
        return response.data;
    }
}