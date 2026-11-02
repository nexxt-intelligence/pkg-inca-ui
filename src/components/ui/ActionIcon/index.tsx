import {
    ActionIcon as MantineActionIcon,
    ActionIconProps as MantineActionIconProps,
    MantineSize
} from '@mantine/core';
import * as React from 'react';

import { type StrictButtonProps } from '../../../types/props';
import Icon, { TablerIconKeys } from '../Icon';

export interface ActionIconProps
    extends StrictButtonProps<MantineActionIconProps> {
    /** Tabler icon name, e.g. `"IconPencil"` or `"IconTrash"`. */
    icon: TablerIconKeys;
    /** Rotates the icon, in degrees. */
    iconRotate?: number;
    /** Icon size. Defaults to the button `size`. */
    iconSize?: '2xs' | ({} & string) | MantineSize | number;
}

/**
 * Icon-only button. Built on Mantine [ActionIcon](https://mantine.dev/core/action-icon/).
 *
 * inca-ui adds `icon` (a Tabler icon name) and a `muted` variant.
 */
const ActionIcon = React.forwardRef<HTMLButtonElement, ActionIconProps>(
    (
        { color, icon, iconRotate, iconSize, size = 'sm', variant, ...props },
        ref
    ) => {
        return (
            <MantineActionIcon
                color={color}
                size={size}
                variant={variant}
                {...props}
                ref={ref}
            >
                <Icon
                    iconRotate={iconRotate}
                    size={iconSize ?? size}
                    type={icon}
                />
            </MantineActionIcon>
        );
    }
);

export default ActionIcon;
