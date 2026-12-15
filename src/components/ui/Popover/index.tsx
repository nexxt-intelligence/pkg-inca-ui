import {
    Popover as MantinePopover,
    PopoverProps as MantinePopoverProps
} from '@mantine/core';
import * as React from 'react';

import { type StrictProps } from '../../../types/props';
import classes from './Popover.module.css';

export type PopoverListItem = {
    label: React.ReactNode;
    value: React.ReactNode;
};

export interface PopoverProps
    extends Omit<StrictProps<MantinePopoverProps>, 'variant'> {
    /** `list` only. Column labels above the items. */
    header?: PopoverListItem;
    /** `list` only. Item / value rows. */
    items?: PopoverListItem[];
    /** `list` only. Popover title. */
    title?: React.ReactNode;
    /** `list` only. Row under a divider at the end of the items. */
    total?: PopoverListItem;
    /**
     * `default`: Mantine Popover, pass `Popover.Target` and `Popover.Dropdown` as children.
     * `list`: inca-ui list popover, `children` is the element that opens it.
     */
    variant?: 'default' | 'list';
}

const Row = ({
    className,
    item
}: {
    className?: string;
    item: PopoverListItem;
}) => (
    <div className={`${classes.row} ${className ?? ''}`}>
        <div className={classes.label}>{item.label}</div>
        <div className={classes.value}>{item.value}</div>
    </div>
);

/**
 * Popover. Built on Mantine [Popover](https://v6.mantine.dev/core/popover/).
 *
 * `default` works exactly like Mantine. inca-ui adds a `list` variant: 300px wide, title + item/value rows,
 * scrolls past 360px.
 */
const Popover = ({
    children,
    header,
    items,
    title,
    total,
    variant = 'default',
    ...props
}: PopoverProps) => {
    if (variant === 'default') {
        return <MantinePopover {...props}>{children}</MantinePopover>;
    }

    return (
        <MantinePopover
            classNames={{ arrow: classes.arrow, dropdown: classes.dropdown }}
            position="bottom"
            shadow="sm"
            width={300}
            withArrow
            withinPortal
            {...props}
        >
            <MantinePopover.Target>
                <span className={classes.target}>{children}</span>
            </MantinePopover.Target>
            <MantinePopover.Dropdown>
                {title && <div className={classes.title}>{title}</div>}
                {header && <Row className={classes.header} item={header} />}
                <div className={classes.scroll}>
                    {items?.map((item, index) => (
                        <Row item={item} key={index} />
                    ))}
                    {total && <Row className={classes.total} item={total} />}
                </div>
            </MantinePopover.Dropdown>
        </MantinePopover>
    );
};

Popover.Target = MantinePopover.Target;
Popover.Dropdown = MantinePopover.Dropdown;

export default Popover;
