import { modals } from '@mantine/modals';
import * as React from 'react';

import Text from '../components/ui/Text';

export type ConfirmationModalProps = {
    cancelLabel?: string;
    children?: React.ReactNode;
    confirmLabel?: string;
    message?: string;
    title: string;
} & OpenConfirmModal;

type OpenConfirmModal = Parameters<typeof modals.openConfirmModal>[0];

export const useConfirmationModal = () => {
    const showConfirmationModal = ({
        cancelLabel = 'Cancel',
        centered = true,
        children = <></>,
        confirmLabel = 'Confirm',
        title,
        ...props
    }: ConfirmationModalProps): Promise<boolean> => {
        return new Promise((resolve) => {
            modals.openConfirmModal({
                centered,
                children,
                groupProps: { justify: 'space-between', mt: 'md' },
                labels: { cancel: cancelLabel, confirm: confirmLabel },
                onCancel: () => resolve(false),
                onConfirm: () => resolve(true),
                styles: { title: { fontWeight: 500 } },
                title,
                ...props
            });
        });
    };

    const showSimpleConfirmationModal = ({
        cancelLabel = 'Cancel',
        centered = true,
        confirmLabel = 'Confirm',
        message = '',
        title,
        ...props
    }: ConfirmationModalProps): Promise<boolean> => {
        return new Promise((resolve) => {
            modals.openConfirmModal({
                centered,
                children: <Text>{message}</Text>,
                groupProps: { justify: 'space-between', mt: 'md' },
                labels: { cancel: cancelLabel, confirm: confirmLabel },
                onCancel: () => resolve(false),
                onConfirm: () => resolve(true),
                styles: { title: { fontWeight: 500 } },
                title,
                ...props
            });
        });
    };

    return { showConfirmationModal, showSimpleConfirmationModal };
};
