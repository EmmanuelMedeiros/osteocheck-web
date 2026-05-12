import { Api } from "./api";

class QuestionnaireAPI extends Api {
    downloadPDF(questionnaireResponseId: number): Promise<any> {
        return this.post(`/questionnaire/${questionnaireResponseId}/pdf`, undefined, { responseType: 'blob' });
    }
}

export default new QuestionnaireAPI();