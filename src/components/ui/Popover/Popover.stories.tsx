import type { Meta, StoryObj } from '@storybook/react';

import { Button, Center, Popover, Text } from '../../..';

const items = [
    {
        label: 'Item name: Long names wrap onto multiple lines.',
        value: 'Value'
    },
    { label: 'Item', value: 'Value' },
    { label: 'Item', value: 'Value' },
    { label: 'Item', value: 'Value' }
];

const listArgs = {
    children: <Button>Open popover</Button>,
    header: { label: 'Item', value: 'Value' },
    items,
    title: 'Popover title',
    total: { label: 'Total', value: 'Value' },
    variant: 'list' as const
};

const meta = {
    args: {
        children: (
            <>
                <Popover.Target>
                    <Button>Open popover</Button>
                </Popover.Target>
                <Popover.Dropdown>
                    <Text size="sm">Mantine popover content</Text>
                </Popover.Dropdown>
            </>
        ),
        position: 'bottom',
        variant: 'default'
    },
    argTypes: {
        position: {
            control: 'radio',
            options: ['bottom', 'top', 'left', 'right'],
            table: { defaultValue: { summary: 'bottom' } }
        },
        variant: {
            control: 'radio',
            options: ['default', 'list'],
            table: { defaultValue: { summary: 'default' } }
        }
    },
    component: Popover,
    render: (args) => (
        <Center h={480}>
            <Popover {...args} />
        </Center>
    ),
    title: 'UI/Overlays/Popover'
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const List: Story = {
    args: { ...listArgs, defaultOpened: true }
};

export const ListOverflow: Story = {
    args: {
        ...listArgs,
        defaultOpened: true,
        items: [...items, ...items, ...items]
    }
};
