import { ReturnType } from "@/type/ApiReturn.type";
import { Api } from "./api";
import { Professional } from "@/domains/professional.domain";

class ProfessionalAPI extends Api {
    getAll(): Promise<ReturnType<Professional[]>> {
        return this.get('/professional');
    }

    getById(id: number): Promise<ReturnType<Professional>> {
        return this.get(`/professional/${id}`);
    }

    create(data: Professional): Promise<ReturnType<Professional>> {
        return this.post('/professional', data);
    }

    update(id: number, data: Professional): Promise<ReturnType<Professional>> {
        return this.put(`/professional/${id}`, data);
    }

    deactivate(id: number): Promise<ReturnType<Professional>> {
        return this.put(`/professional/${id}/deactivate`);
    }

    deleteProfessional(id: number): Promise<ReturnType<null>> {
        return this.delete(`/professional?id=${id}`);
    }
}

export default new ProfessionalAPI();