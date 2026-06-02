import postcssNested from 'postcss-nested';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

export default {
  plugins: [
    postcssNested,  // هكذا يستخدم المتغير المستورد
    tailwindcss,
    autoprefixer,
  ],
};