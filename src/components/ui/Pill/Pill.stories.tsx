import type { Meta, StoryObj } from '@storybook/react';

import { Group, Pill, PillGroup, Stack } from '../../..';
import StoryLabel from '../../../docs/StoryLabel';

const pillSizes = ['xs', 'sm', 'md', 'lg'] as const;
const pillVariants = ['default', 'contrast'] as const;

const meta = {
    args: {
        children: 'Pill',
        disabled: false,
        size: 'sm',
        variant: 'default',
        withRemoveButton: false
    },
    argTypes: {
        children: { control: 'text' },
        disabled: {
            control: 'boolean',
            table: { defaultValue: { summary: 'false' } }
        },
        size: {
            control: 'radio',
            options: pillSizes,
            table: { defaultValue: { summary: 'sm' } }
        },
        variant: {
            control: 'radio',
            options: pillVariants,
            table: { defaultValue: { summary: 'default' } }
        },
        withRemoveButton: {
            control: 'boolean',
            table: { defaultValue: { summary: 'false' } }
        }
    },
    component: Pill,
    title: 'UI/Data Display/Pill'
} satisfies Meta<typeof Pill>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Variants: Story = {
    argTypes: { variant: { table: { disable: true } } },
    render: (args) => (
        <Group align="flex-end" gap="xl">
            {pillVariants.map((variant) => (
                <Stack align="center" gap="2xs" key={variant}>
                    <Pill {...args} variant={variant} />
                    <StoryLabel>{variant}</StoryLabel>
                </Stack>
            ))}
        </Group>
    )
};

export const Sizes: Story = {
    argTypes: { size: { table: { disable: true } } },
    render: (args) => (
        <Group align="flex-end" gap="xl">
            {pillSizes.map((size) => (
                <Stack align="center" gap="2xs" key={size}>
                    <Pill {...args} size={size} />
                    <StoryLabel>{size}</StoryLabel>
                </Stack>
            ))}
        </Group>
    )
};

export const Removable: Story = {
    args: {
        withRemoveButton: true
    },
    render: (args) => (
        <Pill {...args} onRemove={() => undefined}>
            {args.children}
        </Pill>
    )
};

export const WithPillGroup: Story = {
    render: (args) => (
        <PillGroup>
            <Pill {...args}>Research</Pill>
            <Pill {...args}>Analysis</Pill>
            <Pill {...args} withRemoveButton>
                Removable
            </Pill>
        </PillGroup>
    )
};
