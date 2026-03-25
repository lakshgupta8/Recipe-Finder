import type { Meta, StoryObj } from "@storybook/react";
import LoadingSpinner from "./LoadingSpinner";

const meta: Meta<typeof LoadingSpinner> = {
  title: "Components/LoadingSpinner",
  component: LoadingSpinner,
};

export default meta;
type Story = StoryObj<typeof LoadingSpinner>;

export const Small: Story = { args: { size: "sm" } };
export const Medium: Story = {
  args: { size: "md", message: "Loading recipes…" },
};
export const Large: Story = { args: { size: "lg", message: "Fetching data…" } };
