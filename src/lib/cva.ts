import { cva } from 'class-variance-authority';

export const buttonVariants = cva(
  'rounded-full font-bold text-sm tracking-wider uppercase transition-all duration-200 hover:scale-105 active:scale-95 inline-flex items-center justify-center',
  {
    variants: {
      variant: {
        primary: 'bg-[#1db954] text-black hover:bg-[#1ed760] px-8 py-4',
        outline: 'border-2 border-[#535353] text-white hover:border-[#b3b3b3] px-8 py-4',
        ghost: 'text-[#b3b3b3] hover:text-white px-4 py-2',
      },
      size: {
        sm: 'px-4 py-2 text-xs',
        md: 'px-6 py-3 text-sm',
        lg: 'px-8 py-4 text-base',
      },
      full: {
        true: 'w-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'lg',
    },
  }
);

export const cardVariants = cva(
  'rounded-xl transition-colors duration-200',
  {
    variants: {
      variant: {
        default: 'bg-[#181818]',
        hover: 'bg-[#181818] hover:bg-[#282828]',
        active: 'bg-[#282828] border border-[#1db954]',
        empty: 'bg-[#181818] border-2 border-dashed border-[#535353]',
      },
      padding: {
        sm: 'p-3',
        md: 'p-4',
        lg: 'p-6',
      },
    },
    defaultVariants: {
      variant: 'default',
      padding: 'md',
    },
  }
);

export const gameButtonVariants = cva(
  'rounded-full text-sm font-bold px-4 py-2 transition-all duration-200 border-2',
  {
    variants: {
      selected: {
        true: 'border-[#1db954] bg-[#1db954]/20 text-white',
        false: 'border-[#535353] text-[#b3b3b3] hover:border-[#b3b3b3]',
      },
    },
    defaultVariants: {
      selected: false,
    },
  }
);
