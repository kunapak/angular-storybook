import { Typography } from './typography';
import type { Meta, StoryObj } from '@storybook/angular';

const meta: Meta<Typography> = {
  title: 'DSTypography',
  component: Typography,
  excludeStories: /.*Data$/,
  tags: ['autodocs'],
  args: {},
  argTypes: {
    variant: {
      control: {
        type: 'select',
      },
      options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p'],
      description: 'The variant property determines the HTML heading level or paragraph style.',
    },
    class: {
      control: 'text',
      description: 'The class property is used to apply CSS styles to HTML elements.',
    },
    text: {
      control: 'text',
      description: 'The text property holds the typographic content displayed by the component.',
    },
  },
};

export default meta;
type Story = StoryObj<Typography>;

export const Default: Story = {
  args: {},
};

export const SlotExample: Story = {
  args: {
    text: 'Example',
  },
  parameters: {
    docs: {
      source: {
        code: '<ds-typography><ng-content>Example</ng-content></ds-typography>',
      },
    },
  },
};

export const H1: Story = {
  name: 'H1',
  args: {
    // default: 'h1. Encabezado UiKit',
    variant: 'h1',
    text: 'h1. Encabezado UiKit',
  },
  parameters: {
    docs: {
      source: {
        code: '<ds-typography variant="h1"><ng-content>h1. Encabezado UiKit</ng-content></ds-typography>',
      },
    },
  },
};

export const H2 = {
  name: 'H2',
  args: {
    text: 'h2. Encabezado UiKit',
    variant: 'h2',
  },
  parameters: {
    docs: {
      source: {
        code: '<ds-typography variant="h2"><ng-content>h2. Encabezado UiKit</ng-content></ds-typography>',
      },
    },
  },
};

export const H3: Story = {
  name: 'H3',
  args: {
    text: 'h3. Encabezado UiKit',
    variant: 'h3',
  },
  parameters: {
    docs: {
      source: {
        code: '<ds-typography variant="h3"><ng-content>h3. Encabezado UiKit</ng-content></ds-typography>',
      },
    },
  },
};

export const H4: Story = {
  name: 'H4',
  args: {
    text: 'h4. Encabezado UiKit',
    variant: 'h4',
  },
  parameters: {
    docs: {
      source: {
        code: '<ds-typography variant="h4"><ng-content>h4. Encabezado UiKit</ng-content></ds-typography>',
      },
    },
  },
};

export const H5: Story = {
  name: 'H5',
  args: {
    text: 'h5. Encabezado UiKit',
    variant: 'h5',
  },
  parameters: {
    docs: {
      source: {
        code: '<ds-typography variant="h5"><ng-content>h5. Encabezado UiKit</ng-content></ds-typography>',
      },
    },
  },
};
export const H6: Story = {
  name: 'H6',
  args: {
    text: 'h6. Encabezado UiKit',
    variant: 'h6',
  },
  parameters: {
    docs: {
      source: {
        code: '<ds-typography variant="h6"><ng-content>h6. Encabezado UiKit</ng-content></ds-typography>',
      },
    },
  },
};
export const P = {
  name: 'P',
  args: {
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione omnis fugit aliquid reiciendis exercitationem pariatur sunt quibusdam, ea quo facere, maiores nemo itaque sequi corrupti, vitae eius enim magnam? Nemo.',
    variant: 'p',
  },
  parameters: {
    docs: {
      source: {
        code: '<ds-typography variant="p"><ng-content>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione omnis fugit aliquid reiciendis exercitationem pariatur sunt quibusdam, ea quo facere, maiores nemo itaque sequi corrupti, vitae eius enim magnam? Nemo.</ng-content></ds-typography>',
      },
    },
  },
};

export const FontBold: Story = {
  name: 'Font Bold',
  args: {
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione omnis fugit aliquid reiciendis exercitationem pariatur sunt quibusdam, ea quo facere, maiores nemo itaque sequi corrupti, vitae eius enim magnam? Nemo.',
    variant: 'p',
    class: 'font-bold',
  },
  parameters: {
    docs: {
      source: {
        code: '<ds-typography variant="p" class="font-bold"><ng-content>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione omnis fugit aliquid reiciendis exercitationem pariatur sunt quibusdam, ea quo facere, maiores nemo itaque sequi corrupti, vitae eius enim magnam? Nemo.</ng-content></ds-typography>',
      },
    },
  },
};

export const TextXs: Story = {
  name: 'Text XS',
  args: {
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione omnis fugit aliquid reiciendis exercitationem pariatur sunt quibusdam, ea quo facere, maiores nemo itaque sequi corrupti, vitae eius enim magnam? Nemo.',
    variant: 'p',
    class: 'text-xs',
  },
  parameters: {
    docs: {
      source: {
        code: '<ds-typography variant="p" class="text-xs"><ng-content>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione omnis fugit aliquid reiciendis exercitationem pariatur sunt quibusdam, ea quo facere, maiores nemo itaque sequi corrupti, vitae eius enim magnam? Nemo.</ng-content></ds-typography>',
      },
    },
  },
};

export const TextSm: Story = {
  name: 'Text SM',
  args: {
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione omnis fugit aliquid reiciendis exercitationem pariatur sunt quibusdam, ea quo facere, maiores nemo itaque sequi corrupti, vitae eius enim magnam? Nemo.',
    variant: 'p',
    class: 'text-sm',
  },
  parameters: {
    docs: {
      source: {
        code: '<ds-typography variant="p" class="text-sm"><ng-content>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione omnis fugit aliquid reiciendis exercitationem pariatur sunt quibusdam, ea quo facere, maiores nemo itaque sequi corrupti, vitae eius enim magnam? Nemo.</ng-content></ds-typography>',
      },
    },
  },
};

export const TextBase: Story = {
  name: 'Text Base',
  args: {
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione omnis fugit aliquid reiciendis exercitationem pariatur sunt quibusdam, ea quo facere, maiores nemo itaque sequi corrupti, vitae eius enim magnam? Nemo.',
    variant: 'p',
    class: 'text-base',
  },
  parameters: {
    docs: {
      source: {
        code: '<ds-typography variant="p" class="text-base"><ng-content>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione omnis fugit aliquid reiciendis exercitationem pariatur sunt quibusdam, ea quo facere, maiores nemo itaque sequi corrupti, vitae eius enim magnam? Nemo.</ng-content></ds-typography>',
      },
    },
  },
};

export const TextLg: Story = {
  name: 'Text LG',
  args: {
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione omnis fugit aliquid reiciendis exercitationem pariatur sunt quibusdam, ea quo facere, maiores nemo itaque sequi corrupti, vitae eius enim magnam? Nemo.',
    variant: 'p',
    class: 'text-lg',
  },
  parameters: {
    docs: {
      source: {
        code: '<ds-typography variant="p" class="text-lg"><ng-content>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione omnis fugit aliquid reiciendis exercitationem pariatur sunt quibusdam, ea quo facere, maiores nemo itaque sequi corrupti, vitae eius enim magnam? Nemo.</ng-content></ds-typography>',
      },
    },
  },
};

export const TextXl: Story = {
  name: 'Text XL',
  args: {
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione omnis fugit aliquid reiciendis exercitationem pariatur sunt quibusdam, ea quo facere, maiores nemo itaque sequi corrupti, vitae eius enim magnam? Nemo.',
    variant: 'p',
    class: 'text-xl',
  },
  parameters: {
    docs: {
      source: {
        code: '<ds-typography variant="p" class="text-xl"><ng-content>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione omnis fugit aliquid reiciendis exercitationem pariatur sunt quibusdam, ea quo facere, maiores nemo itaque sequi corrupti, vitae eius enim magnam? Nemo.</ng-content></ds-typography>',
      },
    },
  },
};

export const Text2Xl: Story = {
  name: 'Text 2XL',
  args: {
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione omnis fugit aliquid reiciendis exercitationem pariatur sunt quibusdam, ea quo facere, maiores nemo itaque sequi corrupti, vitae eius enim magnam? Nemo.',
    variant: 'p',
    class: 'text-2xl',
  },
  parameters: {
    docs: {
      source: {
        code: '<ds-typography variant="p" class="text-2xl"><ng-content>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione omnis fugit aliquid reiciendis exercitationem pariatur sunt quibusdam, ea quo facere, maiores nemo itaque sequi corrupti, vitae eius enim magnam? Nemo.</ng-content></ds-typography>',
      },
    },
  },
};

export const Text3Xl: Story = {
  name: 'Text 3XL',
  args: {
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione omnis fugit aliquid reiciendis exercitationem pariatur sunt quibusdam, ea quo facere, maiores nemo itaque sequi corrupti, vitae eius enim magnam? Nemo.',
    variant: 'p',
    class: 'text-3xl',
  },
  parameters: {
    docs: {
      source: {
        code: '<ds-typography variant="p" class="text-3xl"><ng-content>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione omnis fugit aliquid reiciendis exercitationem pariatur sunt quibusdam, ea quo facere, maiores nemo itaque sequi corrupti, vitae eius enim magnam? Nemo.</ng-content></ds-typography>',
      },
    },
  },
};

export const Text4Xl: Story = {
  name: 'Text 4XL',
  args: {
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione omnis fugit aliquid reiciendis exercitationem pariatur sunt quibusdam, ea quo facere, maiores nemo itaque sequi corrupti, vitae eius enim magnam? Nemo.',
    variant: 'p',
    class: 'text-4xl',
  },
  parameters: {
    docs: {
      source: {
        code: '<ds-typography variant="p" class="text-4xl"><ng-content>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione omnis fugit aliquid reiciendis exercitationem pariatur sunt quibusdam, ea quo facere, maiores nemo itaque sequi corrupti, vitae eius enim magnam? Nemo.</ng-content></ds-typography>',
      },
    },
  },
};

export const Text5Xl: Story = {
  name: 'Text 5XL',
  args: {
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione omnis fugit aliquid reiciendis exercitationem pariatur sunt quibusdam, ea quo facere, maiores nemo itaque sequi corrupti, vitae eius enim magnam? Nemo.',
    variant: 'p',
    class: 'text-5xl',
  },
  parameters: {
    docs: {
      source: {
        code: '<ds-typography variant="p" class="text-5xl"><ng-content>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione omnis fugit aliquid reiciendis exercitationem pariatur sunt quibusdam, ea quo facere, maiores nemo itaque sequi corrupti, vitae eius enim magnam? Nemo.</ng-content></ds-typography>',
      },
    },
  },
};
