export type Theme = 'light' | 'dark';

export type Booleanish = boolean | 'true' | 'false' | '';

export type Numberish = number | `${number}`;

export type EventHandlers = {
  [key in `on${string}`]?: (event: Event) => void;
};

export type BaseComponentProps = EventHandlers & {
  id?: string;
  theme?: Theme;
  slot?: string;
  class?: string;
  className?: string;
  children?: Node | string | number | boolean | null | Array<Node | string | number | boolean | null>;
};
