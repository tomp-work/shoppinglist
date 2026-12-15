export type ItemUpdate = {
    id: string;
    picked: boolean;
}

export type Item = {
    id?: string;
    name: string;
    picked: boolean;
    price: number;
}

export type ListDetails = {
    totalprice: number;
    spendingLimit: number;
}

export interface User {
    id: string
    username: string
}
