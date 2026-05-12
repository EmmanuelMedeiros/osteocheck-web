import { Api } from "./api";
import { ReturnType } from "@/type/ApiReturn.type";
import { Patient } from "@/domains/patient.domain";

class PatientAPI extends Api {
    getAll(): Promise<ReturnType<Patient[]>> {
        return this.get('/patients');
    }

    getById(id: number): Promise<ReturnType<Patient>> {
        return this.get(`/patients/${id}`);
    }

    deleteById(id: number): Promise<ReturnType<Patient>> {
        return this.delete(`/patients/${id}`);
    }
}

export default new PatientAPI();