import { Icon } from './icon';
import type { Meta, StoryObj } from '@storybook/angular';

const meta: Meta<Icon> = {
  title: 'DSIcon',
  component: Icon,
  excludeStories: /.*Data$/,
  tags: ['autodocs'],
  args: {},
  argTypes: {
    name: {
      control: 'text',
      description: 'Any awesome valid name or a .svg image URL.',
    },
    color: {
      control: 'select',
      options: ['primary', 'dark', 'danger', 'success'],
      description: 'Icon borderColor.',
    },
    size: {
      control: 'select',
      options: ['small', 'default', 'medium', 'large'],
      description: 'Icon size.',
    },
    rotate: {
      control: 'number',
      description: 'Icon rotation. Values allowed: 0, 90, 180, 270.',
    },
    class: {
      control: 'text',
      description:
        "The `class` property allows you to apply CSS class(es) to the component. You can utilize this to style and customize the appearance of the component in alignment with the rest of your application's design.",
    },
  },
};

export default meta;
type Story = StoryObj<Icon>;

export const Default: Story = {
  args: {},
};

export const Src: Story = {
  name: 'Src',
  args: {
    name: 'plus',
  },
  parameters: {
    docs: {
      source: {
        code: '<ds-icon variant="plus" name="home" />',
      },
    },
  },
};

export const ImageIcon: Story = {
  args: {
    name: '/images/claveunica-icon.svg',
  },
};
