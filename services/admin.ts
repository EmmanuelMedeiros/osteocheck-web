import { ReturnType } from "@/type/ApiReturn.type";
import { Api } from "./api";
import { Admin } from "@/domains/admin.domain";

interface AdminLoginParams {
    email: string;
    password: string;
}

interface AdminLoginResponse {
    user: Admin,
    jwt: string;
}

class AdminAPI extends Api {
    adminLogin(data: AdminLoginParams): Promise<ReturnType<AdminLoginResponse>> {
        return this.post('/admin/login', data);
    }
}

export default new AdminAPI();