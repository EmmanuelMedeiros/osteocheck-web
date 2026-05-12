import { Patient } from "./patient.domain";
import { Professional } from "./professional.domain";

export enum ResponseStatus {
    IN_PROGRESS = 'inProgress',
    COMPLETED = 'completed',
    ABANDONED = 'abandoned',
}

export interface QuestionnaireResponse {
    id: number;

    questionnaireId: number;

    professionalId: number;

    patientId: number;

    status: ResponseStatus;

    completedAt: Date | null;

    createdAt: Date;

    updatedAt: Date;

    // relations

    professional: Professional;

    patient: Patient;
}