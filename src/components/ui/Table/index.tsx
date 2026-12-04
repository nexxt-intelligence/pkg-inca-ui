import {
    Table as MantineTable,
    TableProps as MantineTableProps
} from '@mantine/core';
import * as React from 'react';

import { type StrictProps } from '../../../types/props';
import { cx } from '../../../utils/cx';
import Text from '../Text';
import classes from './Table.module.css';

export type TableCellTextProps = {
    /** Main line. */
    children: React.ReactNode;
    /** Smaller line under the main one, such as a date, ID or detail. */
    description?: React.ReactNode;
    /** Dims both lines, for example for an expired or disabled row. */
    muted?: boolean;
};

export type TableProps = {
    /** `Table.Thead` and `Table.Tbody` rows (or plain `thead` and `tbody`). */
    children: React.ReactNode;
    /** Highlights the row under the cursor. */
    highlightOnHover?: boolean;
    /** Draws the rounded outer border. Turn it off when the table sits inside another bordered container. */
    withBorder?: boolean;
} & Omit<StrictProps<MantineTableProps>, 'withTableBorder'>;

/**
 * Data table. Built on Mantine [Table](https://mantine.dev/core/table/), so write `Table.Thead`, `Table.Tbody`, `Table.Tr`,
 * `Table.Th` and `Table.Td` (or plain `thead`, `tr`, `td`…) as usual.
 *
 * inca-ui adds a rounded border, a gray header row with monospace labels and row dividers.
 * Use `Table.CellText` for a cell with a second, smaller line.
 * Put a `Pagination` with `summary` under it for paged data.
 */
const Table = ({
    children,
    className,
    highlightOnHover = false,
    withBorder = true,
    withRowBorders = false,
    ...props
}: TableProps) => {
    return (
        <div
            className={classes.container}
            data-with-border={withBorder || undefined}
        >
            <MantineTable
                className={cx(classes.root, className)}
                highlightOnHover={highlightOnHover}
                withRowBorders={withRowBorders}
                {...props}
            >
                {children}
            </MantineTable>
        </div>
    );
};

/** Two-line cell content: a main line and an optional smaller description. */
const TableCellText = ({
    children,
    description,
    muted = false
}: TableCellTextProps) => {
    return (
        <div className={classes.cellText}>
            <Text
                c={muted ? 'var(--text-subtle)' : 'var(--text-default)'}
                size="sm"
            >
                {children}
            </Text>
            {description !== undefined && description !== null && (
                <Text c="var(--text-subtle)" size="xs">
                    {description}
                </Text>
            )}
        </div>
    );
};

// Keep Mantine's parts so `Table.Tr`, `Table.Td`, … still work.
Table.Caption = MantineTable.Caption;
Table.CellText = TableCellText;
Table.ScrollContainer = MantineTable.ScrollContainer;
Table.Tbody = MantineTable.Tbody;
Table.Td = MantineTable.Td;
Table.Tfoot = MantineTable.Tfoot;
Table.Th = MantineTable.Th;
Table.Thead = MantineTable.Thead;
Table.Tr = MantineTable.Tr;

export default Table;
