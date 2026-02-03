import {
    createSlice,
    createAsyncThunk,
    type ActionReducerMapBuilder,
    type GetThunkAPI,
} from '@reduxjs/toolkit';

import { type IOption, type ISelectState, type ThunkConfig } from '@/types';

const API_BASE = 'http://localhost:8000';

const initialState: ISelectState = {
    options: {
        items: [],
        isLoading: false,
        error: null,
    },
    confirmation: {
        message: '',
        isLoading: false,
        error: null,
    },
};

export const fetchOptionsAction = createAsyncThunk<IOption[], void, ThunkConfig>(
    'select/fetchOptions',
    async (_, thunkAPI: GetThunkAPI<ThunkConfig>) => {
        try {
            const response = await fetch(`${API_BASE}/options/for/select`);
            if (!response.ok) {
                return thunkAPI.rejectWithValue('Не удалось загрузить данные');
            }
            const data = await response.json();

            if (!data || (Array.isArray(data) && data.length === 0)) {
                return thunkAPI.rejectWithValue('Сервер вернул пустые данные');
            }

            return data;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

export const sendOptionAction = createAsyncThunk<string, string, ThunkConfig>(
    'select/sendOption',
    async (value: string, thunkAPI: GetThunkAPI<ThunkConfig>) => {
        try {
            const response = await fetch(`${API_BASE}/selected/option`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ value }),
            });
            if (!response.ok) {
                return thunkAPI.rejectWithValue('Ошибка при отправке');
            }
            const data = await response.json();
            return data.message;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

const selectSlice = createSlice({
    name: 'select',
    initialState,
    reducers: {
        clearConfirmation: (state) => {
            state.confirmation.message = '';
            state.confirmation.error = null;
        }
    },
    extraReducers: (builder: ActionReducerMapBuilder<ISelectState>) => {
        builder
            .addCase(fetchOptionsAction.pending, (state) => {
                state.options.isLoading = true;
                state.options.error = null;
            })
            .addCase(fetchOptionsAction.fulfilled, (state, action) => {
                state.options.isLoading = false;
                state.options.items = action.payload;
            })
            .addCase(fetchOptionsAction.rejected, (state, action) => {
                state.options.isLoading = false;
                state.options.error = action.payload ?? 'Неизвестная ошибка';
            })
            .addCase(sendOptionAction.pending, (state) => {
                state.confirmation.isLoading = true;
                state.confirmation.error = null;
                state.confirmation.message = '';
            })
            .addCase(sendOptionAction.fulfilled, (state, action) => {
                state.confirmation.isLoading = false;
                state.confirmation.message = action.payload;
            })
            .addCase(sendOptionAction.rejected, (state, action) => {
                state.confirmation.isLoading = false;
                state.confirmation.error = action.payload ?? 'Неизвестная ошибка';
            });
    }
});

export const selectActions = selectSlice.actions;
export default selectSlice.reducer;
