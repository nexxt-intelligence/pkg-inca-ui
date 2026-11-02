import {
    CloseButton as MantineCloseButton,
    CloseButtonProps as MantineCloseButtonProps
} from '@mantine/core';

import { type StrictButtonProps } from '../../../types/props';

export type CloseButtonProps = StrictButtonProps<MantineCloseButtonProps>;

/**
 * The X button. Mantine [CloseButton](https://mantine.dev/core/close-button/) with inca-ui defaults.
 */
const CloseButton = (props: CloseButtonProps) => {
    return <MantineCloseButton {...props} />;
};

export default CloseButton;
