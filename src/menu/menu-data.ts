export type menu = {
  label: string;
  children?: menu[];
  isOpen?: boolean;
};

export const MENU_DATA: menu[] = [
  {
    label: 'Home',
  },
  {
    label: 'Products',
    children: [
      {
        label: 'Phones',
        children: [
          {
            label: 'iPhone',
          },
          {
            label: 'Android',
            children: [
              {
                label: 'Samsung',
                children: [
                  {
                    label: 'S25',
                  },
                  {
                    label: 'S24',
                  },
                ],
              },
              {
                label: 'Pixel',
              },
            ],
          },
        ],
      },
      { label: 'Laptops' },
    ],
  },
  {
    label: 'About',
  },
];
