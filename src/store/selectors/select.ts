import { type ISelectState } from '@/types';

export const getOptionsItems = (state: { select: ISelectState }) => state.select.options.items;
export const getOptionsLoading = (state: { select: ISelectState }) => state.select.options.isLoading;
export const getOptionsError = (state: { select: ISelectState }) => state.select.options.error;

export const getConfirmationMessage = (state: { select: ISelectState }) => state.select.confirmation.message;
export const getConfirmationLoading = (state: { select: ISelectState }) => state.select.confirmation.isLoading;
export const getConfirmationError = (state: { select: ISelectState }) => state.select.confirmation.error;
