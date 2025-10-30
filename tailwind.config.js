/** @type {import('tailwindcss').Config} */
module.exports = {
  // content: [],
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      boxShadow: {
        focus: '0 35px 60px -15px rgba(0, 0, 0, 0.3)',
        '01': '0px 0.47px 1.41px 0.47px rgba(0, 0, 0, 0.15), 0px 0.47px 0.94px 0px rgba(0, 0, 0, 0.3)',
        '02': '0px 0.94px 2.83px 0.94px rgba(0, 0, 0, 0.15), 0px 0.47px 0.94px 0px rgba(0, 0, 0, 0.3)',
        '03': '0px 1.89px 3.77px 1.41px rgba(0, 0, 0, 0.15), 0px 0.47px 1.41px 0px rgba(0, 0, 0, 0.3)',
        '04': '0px 2.83px 4.72px 1.89px rgba(0, 0, 0, 0.15), 0px 0.94px 1.41px 0px rgba(0, 0, 0, 0.3)',
        '05': '0px 3.77px 5.66px 2.83px rgba(0, 0, 0, 0.15), 0px 1.89px 1.89px 0px rgba(0, 0, 0, 0.3)',
      },
      backgroundImage: {
        qualification: 'url(/images/emoji-qualification.png)',
      },
      backgroundPosition: {
        'angry-cal': '0 0',
        'dislike-cal': '-60px 0',
        'neutral-cal': '-120px 0',
        'like-cal': '-180px 0',
        'love-cal': '-240px 0',
      },
      fontFamily: {
        robotoNormal: ['Roboto'],
        robotoBold: ['Roboto bold'],
        robotoSlab: ['Roboto Slab'],
        robotoSlabBold: ['Roboto Slab bold'],
        inriaSans: ['Roboto'],
        inriaSansBold: ['Roboto bold'],
      },
      colors: {
        primary: {
          50: '#BFEEFF', // Lighten
          100: '#A1D2FF',
          200: '#83B6FF',
          300: '#649CFD',
          400: '#4282E0',
          500: '#0F69C4', // Default
          600: '#0051A8',
          700: '#003B8D',
          800: '#002673',
          900: '#00135A', // Dark
        },
        accent: {
          50: '#FFECEF', // Lighten
          100: '#FFCFD3',
          200: '#FA9E9B',
          300: '#F37874',
          400: '#FF584F',
          500: '#FF4731', // Default
          600: '#F63E32',
          700: '#E4332C',
          800: '#D72C25',
          900: '#C82018', // Darken
        },
        dark: {
          500: '#272727', // Default
          900: '#111111', // Darken
        },
        success: {
          50: '#E8F5E9', // Lighten
          100: '#C8E6C9',
          200: '#A5D6A7',
          300: '#81C784',
          400: '#66BB6A',
          500: '#4CAF50', // Default
          600: '#43A047',
          700: '#388E3C',
          800: '#2E7D32',
          900: '#1B5E20', // Darken
        },
        info: {
          50: '#E3F2FD', // Lighten
          100: '#BBDEFB',
          200: '#90CAF9',
          300: '#64B5F6',
          400: '#42A5F5',
          500: '#2196F3', // Default
          600: '#1E88E5',
          700: '#1976D2',
          800: '#1565C0',
          900: '#0D47A1', // Darken
        },
        warning: {
          50: '#FBE9E7', // Lighten
          100: '#FFCCBC',
          200: '#FFAB91',
          300: '#FF8A65',
          400: '#FF7043',
          500: '#FF5722', // Default
          600: '#F4511E',
          700: '#E64A19',
          800: '#D84315',
          900: '#BF360C', // Darken
        },
        danger: {
          50: '#FFEBEF', // Lighten
          100: '#FFCDD2',
          200: '#F2999C',
          300: '#E97175',
          400: '#F54E53',
          500: '#FB3B3B', // Default
          600: '#EC313A',
          700: '#D32F2F',
          800: '#CD1E2C',
          900: '#BE0A1F', // Darken
        },
        cyan: {
          500: '#f1f8ff', // Default
          900: '#D2EAFF',
        },
        gris: {
          50: '#F2F2F2', // Lighten
          100: '#E6E6E6',
          200: '#CCCCCC',
          300: '#B3B3B3',
          400: '#999999',
          500: '#808080', // Base
          600: '#666666',
          700: '#4D4D4D',
          800: '#333333',
          900: '#1A1A1A', // Darken
        },
        link: {
          100: '#4C2C92', // Visited
          500: '#1D70B8', // Base
          600: '#003078', // Hover
          900: '#373737', // Active
        },
        focus: {
          500: '#FFBE5C', // Base
          900: '#373737', // Text
        },
        cualitativa: {
          1: '#FA4D56',
          2: '#6929C4',
          3: '#19803B',
          4: '#009D9A',
          5: '#000070',
          6: '#D3354F',
          7: '#FAE250',
          8: '#C9EE63',
          9: '#61B258',
          10: '#70D1F0',
          11: '#4A62D1',
          12: '#A56EFF',
          13: '#DD45DF',
          14: '#F1C0D3',
          15: '#F9D9B6',
          16: '#FEFACD',
          17: '#BDFDC8',
          18: '#D7BFFA',
        },
        secuencial: {
          50: '#EDF5FF',
          100: '#D0E2FF',
          200: '#A6C8FF',
          300: '#78A9FF',
          400: '#4589FF',
          500: '#0F62FE',
          600: '#0043CE',
          700: '#002D9C',
          800: '#001D6C',
          900: '#001141',
        },
        fijas: {
          300: '#D7BFFA',
          400: '#009D9A',
          500: '#6929C4',
          600: '#000070',
        },
        divergente: {
          50: '#294090',
          100: '#3A6EAE',
          200: '#5D9BC7',
          300: '#88C3DC',
          400: '#B9E1EE',
          500: '#E8EAC5',
          600: '#FFD581',
          700: '#FFAA5C',
          800: '#F97145',
          900: '#DC2D2A',
          950: '#9D0024',
        },
        footer: {
          500: '#092039',
        },
        'dark-primary': {
          500: '#625AF6',
        },
        'dark-focus': {
          500: '#D8D7FA',
        },
      },
    },
  },
  plugins: [],
};
