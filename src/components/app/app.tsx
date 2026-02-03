import React, { useEffect, useState, type ChangeEvent } from 'react';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { fetchOptionsAction, sendOptionAction, selectActions } from '@store/reducers/select';
import {
    getOptionsItems,
    getOptionsLoading,
    getOptionsError,
    getConfirmationMessage,
    getConfirmationLoading,
    getConfirmationError
} from '@store/selectors'

import { CustomButton } from '@/components/custom-button';
import { CustomMessage } from '@components/custom-message';

import styles from './styles.module.css'

export const App: React.FC = () => {
    const dispatch = useAppDispatch();
    const [value, setValue] = useState<string>('');

    const options = useAppSelector(getOptionsItems);
    const isOptionsLoading = useAppSelector(getOptionsLoading);
    const optionsError = useAppSelector(getOptionsError);

    const message = useAppSelector(getConfirmationMessage);
    const isConfirmationLoading = useAppSelector(getConfirmationLoading);
    const confirmationError = useAppSelector(getConfirmationError);

    useEffect(() => {
        dispatch(fetchOptionsAction());
    }, []);

    const handleSelectChange = (e: ChangeEvent<HTMLSelectElement>) => {
        setValue(e.target.value);
        if (message || confirmationError) {
            dispatch(selectActions.clearConfirmation());
        }
    };

    const handleSend = () => {
        if (value) {
            dispatch(sendOptionAction(value));
        }
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Выбор опции</h1>

            <div className={styles.formGroup}>
                <select
                    className={styles.select}
                    value={value}
                    onChange={handleSelectChange}
                    disabled={isOptionsLoading || isConfirmationLoading}
                >
                    <option value="">
                        {isOptionsLoading ? 'Загрузка списка...' : 'Выберите число...'}
                    </option>
                    {options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.name}
                        </option>
                    ))}
                </select>

                <CustomButton
                    onClick={handleSend}
                    disabled={!value || isConfirmationLoading || isOptionsLoading}
                >
                    {isConfirmationLoading ? 'Отправка...' : 'Отправить'}
                </CustomButton>
            </div>
            <div>
                {optionsError && <CustomMessage>{optionsError}</CustomMessage>}
                {message && <CustomMessage>{message}</CustomMessage>}
                {confirmationError && <CustomMessage>{confirmationError}</CustomMessage>}
            </div>
        </div>
    );
};
