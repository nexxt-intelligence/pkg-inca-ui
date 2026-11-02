import {
    NumberInput as MantineNumberInput,
    PasswordInput as MantinePasswordInput,
    TextInput as MantineTextInput,
    NumberInputProps,
    PasswordInputProps,
    TextInputProps
} from '@mantine/core';

import { cx } from '../../utils/cx';
import Icon from '../ui/Icon';
import Tooltip from '../ui/Tooltip';
import classes from './Input.module.css';

export interface InputProps {
    /** Icon shown on the left side of the input. */
    icon?: React.ReactNode;
    /** Content shown in a gray box attached to the left of the input (e.g. `https://`). */
    leftFilledSection?: React.ReactNode;
    /** Lets the tooltip text wrap onto several lines. */
    multilineTooltip?: boolean;
    /** Content shown in a gray box attached to the right of the input (e.g. `.com`). */
    rightFilledSection?: React.ReactNode;
    /** Help text shown in a tooltip next to the label. */
    tooltip?: string;
    /** Input style: `default` · `filled` · `unstyled` · `underline`. */
    variant?: string;
}

/**
 * **Deprecated custom inca-ui component.**
 *
 * @deprecated Use `TextInput`, `NumberInput` or `PasswordInput` instead.
 */
const Input = ({
    icon,
    label,
    leftFilledSection,
    multilineTooltip,
    rightFilledSection,
    rightSection,
    tooltip,
    type = 'text',
    variant = 'default',
    ...props
}: InputProps & TextInputProps) => {
    const commonProps = {
        classNames: {
            description: classes.description,
            error: classes.error,
            input: cx(
                classes.input,
                leftFilledSection && classes.inputWithLeftSection,
                rightFilledSection && classes.inputWithRightSection
            ),
            label: classes.inputLabel,
            wrapper: classes.inputWrapper
        },
        label: tooltip ? (
            <span className={classes.tooltipIcon}>
                {label}
                <Tooltip label={tooltip} multiline={multilineTooltip}>
                    <Icon size="md" type="IconHelpCircleFilled" />
                </Tooltip>
            </span>
        ) : (
            label
        ),
        labelProps: {
            fw: 400
        },
        leftSection: leftFilledSection || icon,
        leftSectionProps: {
            className: leftFilledSection ? classes.leftFilledSection : undefined
        },
        rightSection: rightFilledSection || rightSection,
        rightSectionProps: {
            className: rightFilledSection
                ? classes.rightFilledSection
                : undefined
        },
        ...props
    };

    switch (type) {
        case 'number':
            return (
                <MantineNumberInput
                    {...(commonProps as unknown as NumberInputProps)}
                    data-variant={variant}
                />
            );
        case 'password':
            return (
                <MantinePasswordInput
                    {...(commonProps as unknown as PasswordInputProps)}
                    data-variant={variant}
                />
            );
        default:
            return (
                <MantineTextInput
                    {...(commonProps as unknown as TextInputProps)}
                    data-variant={variant}
                />
            );
    }
};

export default Input;
