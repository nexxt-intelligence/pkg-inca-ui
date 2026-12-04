import {
    ComboboxItem,
    Loader,
    Select as MantineSelect,
    SelectProps as MantineSelectProps
} from '@mantine/core';
import { type ReactNode } from 'react';

import { type StrictProps } from '../../../types/props';
import Icon, { TablerIconKeys } from '../Icon';
import Label, { type LabelProps } from '../Label';
import classes from './Select.module.css';

export interface SelectProps
    extends Omit<
        StrictProps<MantineSelectProps>,
        'comboboxProps' | 'leftSection' | 'onOptionSubmit' | 'renderOption'
    > {
    /** Props passed to the Mantine Combobox (dropdown position, width, …). */
    comboboxProps?: MantineSelectProps['comboboxProps'];
    /** Lets the user add a new option by typing it. */
    creatable?: boolean;
    /** Label of the "create" option. Defaults to `+ Add {query}`. */
    getCreateLabel?: (query: string) => ReactNode;
    /** Tabler icon name shown on the left of the input, e.g. `"IconSearch"` or `"IconUsers"`. */
    icon?: TablerIconKeys;
    /** Shows a loader on the right side. */
    loading?: boolean;
    /** Called with the typed text when a new option is created. Return the new value. */
    onCreate?: (query: string) => string;
    /** Shows an "add" option that calls this instead of creating a value (e.g. to open a modal). */
    onCreateAction?: () => void;
    /** Called when an option is picked, with its value. */
    onOptionSubmit?: MantineSelectProps['onOptionSubmit'];
    /** Custom render function for each option. */
    renderOption?: MantineSelectProps['renderOption'];
    /** Decides whether the create option is shown for the current query. */
    shouldCreate?: (query: string, items: ComboboxItem[]) => boolean;
    /** Help text shown in a tooltip next to the label. */
    tooltip?: string;
    /** Props passed to the label tooltip (e.g. `position`, `multiline`). */
    tooltipProps?: LabelProps['tooltipProps'];
    /** Renders the dropdown in a portal. */
    withinPortal?: boolean;
}

/**
 * Mantine [Select](https://mantine.dev/core/select/) with a help tooltip, a loading state and an "add" option (`creatable` or `onCreateAction`).
 */
const Select = ({
    comboboxProps,
    creatable,
    data = [],
    getCreateLabel,
    icon,
    label,
    loading,
    onCreate,
    onCreateAction,
    onOptionSubmit,
    readOnly,
    renderOption,
    shouldCreate,
    tooltip,
    tooltipProps,
    variant = 'default',
    withinPortal = true,
    ...props
}: SelectProps) => {
    const isCreateAction = !!onCreateAction && !creatable;
    const hasCreatable = !!creatable || isCreateAction;

    const handleOptionSubmit: MantineSelectProps['onOptionSubmit'] = (
        value
    ) => {
        if (hasCreatable && value === props.searchValue) {
            if (isCreateAction) {
                onCreateAction();
                return;
            }

            onCreate?.(value);
        }

        onOptionSubmit?.(value);
    };

    const handleRenderOption: MantineSelectProps['renderOption'] = (item) => {
        if (hasCreatable && item.option.value === props.searchValue) {
            return (
                <span className={classes.createLabel}>
                    {getCreateLabel?.(item.option.value) ??
                        `+ Add ${item.option.value}`}
                </span>
            );
        }

        return renderOption?.(item) ?? item.option.label;
    };

    const shouldRenderCreateOption =
        hasCreatable &&
        !!props.searchValue &&
        (isCreateAction ||
            shouldCreate?.(props.searchValue, [] as ComboboxItem[]) !== false);

    const resolvedData =
        shouldRenderCreateOption && props.searchValue
            ? [...data, { label: props.searchValue, value: props.searchValue }]
            : data;

    const handleCreateAction = () => {
        if (isCreateAction && props.searchValue) {
            onCreateAction();
        }
    };

    return (
        <MantineSelect
            classNames={{
                input: classes.input,
                option: classes.option
            }}
            comboboxProps={{ ...comboboxProps, withinPortal }}
            data={resolvedData}
            data-readonly={readOnly}
            label={
                label ? (
                    <Label
                        label={label}
                        tooltip={tooltip}
                        tooltipProps={tooltipProps}
                    />
                ) : null
            }
            leftSection={typeof icon === 'string' ? <Icon type={icon} /> : icon}
            onClick={handleCreateAction}
            onOptionSubmit={handleOptionSubmit}
            readOnly={readOnly}
            renderOption={handleRenderOption}
            variant={variant}
            {...props}
            {...(loading
                ? {
                      rightSection: <Loader size="xs" />
                  }
                : {})}
        />
    );
};

export default Select;
