import type { Meta, StoryObj } from '@storybook/react';
import SearchForm from './SearchForm';
import { fn } from 'storybook/test';

const meta: Meta<typeof SearchForm> = {
  title: 'Components/SearchForm',
  component: SearchForm,
};

export default meta;
type Story = StoryObj<typeof SearchForm>;

export const Default: Story = {
  args: {
    onSearch: fn(),
    onClear: fn(),
    initialQuery: '',
    loading: false,
  },
};

export const WithInitialQuery: Story = {
  args: {
    onSearch: fn(),
    onClear: fn(),
    initialQuery: 'pasta',
    loading: false,
  },
};

export const Loading: Story = {
  args: {
    onSearch: fn(),
    initialQuery: 'chicken',
    loading: true,
  },
};
