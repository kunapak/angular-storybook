import { Icon } from './icon';
import type { Meta, StoryObj } from '@storybook/angular';

const meta: Meta<Icon> = {
  title: 'DSIcon',
  component: Icon,
  excludeStories: /.*Data$/,
  tags: ['autodocs'],

  args: { name: 'plus', color: 'dark' },
  argTypes: {
    name: {
      control: 'text',
      description: 'Any awesome valid name or a .svg image URL.',
    },
    color: {
      control: 'select',
      options: ['primary', 'dark', 'danger', 'success', 'neutral'],
      description: 'Icon color.',
    },
    size: {
      control: 'select',
      options: ['small', 'base', 'default', 'medium', 'large', 'xlarge'],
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

// export const ImageIcon: Story = {
//   args: {
//     name: '/images/claveunica-icon.svg',
//   },
// };

export const ColorPrimary: Story = {
  args: {
    name: 'star',
    color: 'primary',
  },
};

export const ColorDark: Story = {
  args: {
    name: 'star',
    color: 'dark',
  },
};

export const ColorDanger: Story = {
  args: {
    name: 'star',
    color: 'danger',
  },
};

export const ColorSuccess: Story = {
  args: {
    name: 'star',
    color: 'success',
  },
};

export const SizeSmall: Story = {
  args: {
    name: 'home',
    size: 'small',
  },
};

export const SizeDefault: Story = {
  args: {
    name: 'home',
    size: 'default',
  },
};

export const SizeMedium: Story = {
  args: {
    name: 'home',
    size: 'medium',
  },
};

export const SizeLarge: Story = {
  args: {
    name: 'home',
    size: 'large',
  },
};

export const Rotate90: Story = {
  args: {
    name: 'home',
    rotate: 90,
  },
};

export const Rotate180: Story = {
  args: {
    name: 'home',
    rotate: 180,
  },
};

export const Rotate270: Story = {
  args: {
    name: 'home',
    rotate: 270,
  },
};
