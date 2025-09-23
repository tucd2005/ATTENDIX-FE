import { useInfiniteQuery } from "@tanstack/react-query";
import { Select, Spin } from "antd";
import { debounce } from "lodash";
import { useCallback, useRef, useState } from "react";
import { InfiniteSelectProps } from "../../common/types/Props";

export function InfiniteSelect<T>({
  value,
  onChange,
  fetchFn,
  labelDataIndex,
  valueDataIndex,
  placeholder = "Lựa chọn đi",
  pageSize = 10,
  queryKey,
  debounceTime = 500,
  placement,
  styles,
  style,
  mode,
}: InfiniteSelectProps<T>) {
  const [search, setSearch] = useState("");
  const scrollRef = useRef<HTMLElement | null>(null);

  const onChangeSearchInput = useCallback(
    debounce((text: string) => setSearch(text), debounceTime),
    [debounceTime]
  );

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: [...queryKey, search],
      queryFn: ({ pageParam = 1 }) =>
        fetchFn({ page: pageParam, limit: pageSize.toString(), search }),
      initialPageParam: 1,
      getNextPageParam: (lastPage, allPages) =>
        lastPage.data.length < pageSize ? undefined : allPages.length + 1,
      retry: 0,
    });

  const options =
    data?.pages.flatMap((page) =>
      page.data.map((item) => ({
        label:
          typeof labelDataIndex === "function"
            ? labelDataIndex(item)
            : String(item[labelDataIndex as keyof T]),
        value:
          typeof valueDataIndex === "function"
            ? valueDataIndex(item)
            : String(item[valueDataIndex as keyof T]),
      }))
    ) || [];

  return (
    <Select
      value={value}
      style={{ ...style }}
      styles={{ ...styles }}
      onChange={onChange}
      allowClear
      mode={mode}
      popupMatchSelectWidth={false}
      showSearch
      placement={placement}
      placeholder={placeholder}
      filterOption={false}
      onSearch={onChangeSearchInput}
      options={options}
      onPopupScroll={(e) => {
        const target = e.target as HTMLElement;
        scrollRef.current = target;
        const { scrollTop, clientHeight, scrollHeight } = target;

        if (
          scrollHeight - scrollTop <= clientHeight + 10 &&
          hasNextPage &&
          !isFetchingNextPage
        ) {
          const prevScrollTop = scrollTop;
          fetchNextPage().then(() => {
            if (scrollRef.current) {
              scrollRef.current.scrollTop = prevScrollTop;
            }
          });
        }
      }}
      notFoundContent={isFetchingNextPage ? <Spin size="small" /> : undefined}
    />
  );
}
