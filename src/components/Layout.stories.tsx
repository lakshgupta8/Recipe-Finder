import type { Meta, StoryObj } from '@storybook/react';
import Layout from './Layout';
import { MemoryRouter } from 'react-router-dom';

const meta: Meta<typeof Layout> = {
  title: 'Components/Layout',
  component: Layout,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Layout>;

export const Default: Story = {
  args: {
    children: (
      <div className="bg-white/60 p-8 rounded-xl text-dark-teal text-lg text-center">
        Page content goes here
      </div>
    ),
  },
};
