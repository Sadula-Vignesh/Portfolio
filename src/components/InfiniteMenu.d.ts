import React from 'react';

export interface InfiniteMenuItem {
  image: string;
  link: string;
  title: string;
  description: string;
}

export interface InfiniteMenuProps {
  items?: InfiniteMenuItem[];
  scale?: number;
}

export default function InfiniteMenu(props: InfiniteMenuProps): React.JSX.Element;
