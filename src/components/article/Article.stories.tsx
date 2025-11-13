import type { Meta, StoryObj } from '@storybook/react';

import { Article } from "./"

const meta: Meta<typeof Article> = {
  title: "Pages/Article",
  component: Article,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof Article>;

export const Default: Story = {};