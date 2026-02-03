export interface IOption {
    name: string;
    value: string;
}

export interface ISelectState {
    options: {
        items: IOption[];
        isLoading: boolean;
        error: string | null;
    };
    confirmation: {
        message: string;
        isLoading: boolean;
        error: string | null;
    };
}
