import {
    Button as MantineButton,
    ButtonProps as MantineButtonProps
} from '@mantine/core';
import * as React from 'react';

import { type StrictButtonProps } from '../../../types/props';
import Icon, { TablerIconKeys } from '../Icon';

const getIconSize = (size: ButtonProps['size']) =>
    size === 'md'
        ? 'sm'
        : typeof size === 'string' && size.startsWith('compact-')
        ? size.replace('compact-', '')
        : size;

export interface ButtonProps
    extends Omit<
        StrictButtonProps<MantineButtonProps>,
        'leftIcon' | 'leftSection' | 'rightIcon' | 'rightSection'
    > {
    /** Reduces height and horizontal padding. */
    compact?: boolean;
    /** Icon before the label: a Tabler icon name, e.g. `"IconPlus"` or `"IconDownload"`. React elements still work but will be removed later. */
    leftIcon?: React.ReactElement | TablerIconKeys;
    /** Icon after the label: a Tabler icon name, e.g. `"IconChevronDown"` or `"IconArrowRight"`. React elements still work but will be removed later. */
    rightIcon?: React.ReactElement | TablerIconKeys;
}

/**
 * Mantine [Button](https://mantine.dev/core/button/) with inca-ui sizes and defaults.
 *
 * `leftIcon` / `rightIcon` take a Tabler icon name.
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            children,
            color,
            compact = false,
            leftIcon,
            rightIcon,
            size = 'sm',
            variant = 'filled',
            ...props
        },
        ref
    ) => {
        const resolvedSize =
            compact && typeof size === 'string' && !size.startsWith('compact-')
                ? (`compact-${size}` as MantineButtonProps['size'])
                : size;

        return (
            <MantineButton
                color={color}
                leftSection={
                    typeof leftIcon === 'string' ? (
                        <Icon
                            size={getIconSize(resolvedSize)}
                            type={leftIcon}
                        />
                    ) : (
                        leftIcon
                    )
                }
                ref={ref}
                rightSection={
                    typeof rightIcon === 'string' ? (
                        <Icon
                            size={getIconSize(resolvedSize)}
                            type={rightIcon}
                        />
                    ) : (
                        rightIcon
                    )
                }
                size={resolvedSize}
                variant={variant}
                {...props}
            >
                {children}
            </MantineButton>
        );
    }
);

export default Button;
