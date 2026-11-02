import {
    Pill as MantinePill,
    PillGroupProps as MantinePillGroupProps,
    PillProps as MantinePillProps
} from '@mantine/core';
import * as React from 'react';

import { type StrictProps } from '../../../types/props';

export type PillGroupProps = StrictProps<MantinePillGroupProps>;
export type PillProps = StrictProps<MantinePillProps>;

/**
 * Mantine [Pill](https://mantine.dev/core/pill/) with `size="sm"` by default.
 */
const Pill = React.forwardRef<HTMLDivElement, PillProps>(
    ({ children, size = 'sm', ...props }, ref) => (
        <MantinePill size={size} {...props} ref={ref}>
            {children}
        </MantinePill>
    )
);

/**
 * Lays out several `Pill`s with consistent spacing.
 */
const PillGroup = React.forwardRef<HTMLDivElement, PillGroupProps>(
    ({ children, size = 'sm', ...props }, ref) => (
        <MantinePill.Group size={size} {...props} ref={ref}>
            {children}
        </MantinePill.Group>
    )
);

Pill.displayName = 'Pill';
PillGroup.displayName = 'PillGroup';

export { PillGroup };
export default Pill;
