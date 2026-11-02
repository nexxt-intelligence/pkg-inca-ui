import {
    Text as MantineText,
    TextProps as MantineTextProps
} from '@mantine/core';

import { type StrictProps } from '../../../types/props';

export type TextProps = {
    /** Same as `ta`. Kept for Mantine 6 compatibility. */
    align?: MantineTextProps['ta'];
    /** Same as `c`. Kept for Mantine 6 compatibility. */
    color?: MantineTextProps['c'];
} & Omit<StrictProps<MantineTextProps>, 'color'>;

/**
 * Mantine [Text](https://mantine.dev/core/text/) with the default weight set to 400. Use `c="var(--text-…)"` for color.
 */
const Text = ({ align, color, fw = 400, ...props }: TextProps) => {
    return <MantineText c={color} fw={fw} ta={align} {...props} />;
};

export default Text;
