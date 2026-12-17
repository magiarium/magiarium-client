import utilityStyles from '@/styles/index.module.scss';

type ClassNames<T> = (keyof T & string)[];

type GenerateModuleClassNamesProps<T extends Record<string, string>> = {
  utilityClassName?: ClassNames<typeof utilityStyles>;
  module?: {
    className: ClassNames<T>;
    styles: T;
  };
};

export const generateModuleClassNames = <T extends Record<string, string>>({
  utilityClassName,
  module,
}: GenerateModuleClassNamesProps<T>): string => {
  const classNames: string[] = [];

  if (utilityClassName) {
    classNames.push(...utilityClassName.map((name) => utilityStyles[name]));
  }

  if (module) {
    classNames.push(...module.className.map((name) => module.styles[name]));
  }

  return classNames.join(' ');
};
