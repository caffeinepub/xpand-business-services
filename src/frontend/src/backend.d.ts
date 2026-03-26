import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactForm {
    service: string;
    name: string;
    email: string;
    message: string;
    timestamp: Time;
    phone: string;
}
export type Time = bigint;
export interface backendInterface {
    deleteContactById(id: string): Promise<void>;
    getAllContacts(): Promise<Array<ContactForm>>;
    getContactById(id: string): Promise<ContactForm>;
    submitContactForm(name: string, phone: string, email: string, service: string, message: string): Promise<string>;
}
