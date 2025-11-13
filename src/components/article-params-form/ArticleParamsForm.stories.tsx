import type { Meta, StoryObj } from "@storybook/react";
import { ArticleParamsForm } from "./ArticleParamsForm";

const meta: Meta<typeof ArticleParamsForm> = {
  title: "UI/ArticleParamsForm",
  component: ArticleParamsForm,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof ArticleParamsForm>;

// базовый сценарий
export const Default: Story = {};
