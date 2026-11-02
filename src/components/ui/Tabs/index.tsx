import {
    Tabs as MantineTabs,
    TabsProps as MantineTabsProps
} from '@mantine/core';
import * as React from 'react';

import { type StrictProps } from '../../../types/props';
import classes from './Tabs.module.css';

export interface TabsProps
    extends Omit<
        StrictProps<MantineTabsProps>,
        'children' | 'defaultValue' | 'onTabChange' | 'value' | 'variant'
    > {
    children: React.ReactNode;
    defaultValue?: string;
    fullWidth?: boolean;
    onTabChange?: (value: null | string) => void;
    tabs: {
        disabled?: boolean;
        label: string;
        value: string;
    }[];
    value?: null | string;
    variant?: 'contained' | 'default' | 'outline' | 'pills';
}

const Tabs = ({
    children,
    tabs,
    defaultValue = tabs[0].value,
    fullWidth,
    onTabChange: controlledOnTabChange,
    value: controlledValue,
    variant = 'default',
    ...props
}: TabsProps) => {
    /** Had to go with controlled tabs because of interference with React-tab in portal-client */
    const [activeTab, setActiveTab] = React.useState<null | string>(
        defaultValue
    );

    // Use controlled value if provided, otherwise use internal state
    const currentValue =
        controlledValue !== undefined ? controlledValue : activeTab;

    const handleTabChange = (value: null | string) => {
        // If controlled, call the parent's handler
        if (controlledOnTabChange) controlledOnTabChange(value);

        // If uncontrolled, update internal state
        if (controlledValue === undefined) setActiveTab(value);
    };

    return (
        <div onClick={(e) => e.stopPropagation()}>
            <MantineTabs
                classNames={{
                    list: classes.tabsList,
                    panel: classes.panel,
                    root: classes.root,
                    tab: classes.tab
                }}
                data-variant={variant}
                onChange={handleTabChange}
                value={currentValue}
                variant={variant}
                {...props}
            >
                {tabs.length > 0 && (
                    <MantineTabs.List grow={fullWidth}>
                        {tabs.map((tab) => (
                            <MantineTabs.Tab
                                disabled={tab.disabled}
                                key={tab.value}
                                value={tab.value}
                            >
                                {tab.label}
                            </MantineTabs.Tab>
                        ))}
                    </MantineTabs.List>
                )}
                {children}
            </MantineTabs>
        </div>
    );
};

Tabs.Panel = MantineTabs.Panel;

export default Tabs;
