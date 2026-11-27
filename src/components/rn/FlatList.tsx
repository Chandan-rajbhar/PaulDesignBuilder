import React from 'react';
import { ScrollView } from './ScrollView';
import { BaseRNProps } from './types';

export interface FlatListProps<T> extends BaseRNProps {
  data: readonly T[];
  renderItem: ({ item, index }: { item: T; index: number }) => React.ReactElement | null;
  keyExtractor?: (item: T, index: number) => string;
  horizontal?: boolean;
  ItemSeparatorComponent?: React.ComponentType<any> | null;
  ListEmptyComponent?: React.ComponentType<any> | React.ReactElement | null;
  ListHeaderComponent?: React.ComponentType<any> | React.ReactElement | null;
  ListFooterComponent?: React.ComponentType<any> | React.ReactElement | null;
  contentContainerStyle?: React.CSSProperties | (React.CSSProperties | undefined)[];
}

export function FlatList<T>({
  data,
  renderItem,
  keyExtractor = (_, index) => index.toString(),
  horizontal = false,
  ItemSeparatorComponent,
  ListEmptyComponent,
  ListHeaderComponent,
  ListFooterComponent,
  contentContainerStyle,
  style,
  accessibilityLabel,
}: FlatListProps<T>) {
  if (!data || data.length === 0) {
    if (ListEmptyComponent) {
      const EmptyElement = React.isValidElement(ListEmptyComponent)
        ? ListEmptyComponent
        : React.createElement(ListEmptyComponent as React.ComponentType<any>);
      return (
        <ScrollView
          horizontal={horizontal}
          style={style}
          contentContainerStyle={contentContainerStyle}
          accessibilityLabel={accessibilityLabel}
        >
          {EmptyElement}
        </ScrollView>
      );
    }
    return null;
  }

  return (
    <ScrollView
      horizontal={horizontal}
      style={style}
      contentContainerStyle={contentContainerStyle}
      accessibilityLabel={accessibilityLabel}
    >
      {ListHeaderComponent && (
        React.isValidElement(ListHeaderComponent)
          ? ListHeaderComponent
          : React.createElement(ListHeaderComponent as React.ComponentType<any>)
      )}

      {data.map((item, index) => {
        const key = keyExtractor(item, index);
        const isLast = index === data.length - 1;
        return (
          <React.Fragment key={key}>
            {renderItem({ item, index })}
            {!isLast && ItemSeparatorComponent && (
              React.isValidElement(ItemSeparatorComponent)
                ? ItemSeparatorComponent
                : React.createElement(ItemSeparatorComponent as React.ComponentType<any>)
            )}
          </React.Fragment>
        );
      })}

      {ListFooterComponent && (
        React.isValidElement(ListFooterComponent)
          ? ListFooterComponent
          : React.createElement(ListFooterComponent as React.ComponentType<any>)
      )}
    </ScrollView>
  );
}
