/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  //eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      // allow any intrinsic element
      [tagName: string]: any;
      style: {
        children?: string | string[];
      };
    }
  }
}

//eslint-disable-next-line @typescript-eslint/no-namespace
declare namespace h {
  export type Element = HTMLElement;
  export interface IntrinsicElements extends JSX.IntrinsicElements {
    // allow any intrinsic element
    [tagName: string]: any;
    style: {
      children?: string | string[];
    };
  }
}

const h = (tag: string | ((props: any) => h.Element), props: { [key: string]: any }, ...children: (Node | string)[]) => {
  if (typeof tag === 'function') {
    return tag({ ...props, children });
  }

  const element = document.createElement(tag);

  if (props) {
    for (const key of Object.keys(props)) {
      const value = props[key];
      if (key === 'style' && typeof value === 'object') {
        Object.assign(element.style, value);
      } else if (key.startsWith('on') && typeof value === 'function') {
        element.addEventListener(key.substring(2).toLowerCase(), value);
      } else if (value != null) {
        // Handle boolean attributes correctly
        if (typeof value === 'boolean') {
          if (value) {
            // For true, set attribute with empty value (HTML boolean attribute convention)
            element.setAttribute(key, '');
          }
          // For false, don't set the attribute at all (it's absence means false)
        } else {
          // For non-boolean values, convert to string
          element.setAttribute(key, value.toString());
        }
      }
    }
  }

  for (const child of children) {
    element.append(child);
  }

  return element;
};

const Fragment = (props: { children?: (Node | string)[] }) => {
  const fragment = document.createDocumentFragment();
  if (props.children) {
    for (const child of props.children) {
      fragment.append(child);
    }
  }
  return fragment;
};

export { h, Fragment };
