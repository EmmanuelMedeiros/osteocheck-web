import { Patient } from "./patient.domain";

export interface Professional {
    id: number;

    name: string;

    email: string;

    password: string;

    accountConfirmationToken: string;

    forgotPasswordToken?: string;

    hasConfirmedAccount: boolean;

    patients: Patient[];

    updatedAt: Date;

    deletedAt: Date;

    deactivated: boolean;
}