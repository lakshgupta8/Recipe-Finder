import type { Meta, StoryObj } from "@storybook/react";
import ErrorState from "./ErrorState";
import { fn } from "storybook/test";

const meta: Meta<typeof ErrorState> = {
  title: "Components/ErrorState",
  component: ErrorState,
};

export default meta;
type Story = StoryObj<typeof ErrorState>;

export const Default: Story = {
  args: {
    onRetry: fn(),
  },
};

export const CustomMessage: Story = {
  args: {
    message: "Network connection lost.",
    onRetry: fn(),
  },
};

export const WithoutRetry: Story = {
  args: {
    message: "API key is invalid.",
  },
};
