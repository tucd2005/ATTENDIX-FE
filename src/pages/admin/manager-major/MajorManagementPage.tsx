import { useQuery } from "@tanstack/react-query";
import { useTable } from "../../../common/hooks/useTable"
import { Major } from "../../../common/types/Major"
import { getAllMajors } from "../../../common/services/majorServices";
import Select, { DefaultOptionType } from "antd/es/select";
import { Button, Space, Tag } from "antd";
import TableDisplay from "../../../component/common/TableDisplay";
import FormMajor from "./components/FormMajor";
import { UndoOutlined } from "@ant-design/icons";
import SearchInput from "../../../component/common/SearchInput";
import MajorColumn from "./components/MajorColumn";

const MajorManagermentPage = () => {
    const {
        query,
        getSorterProps,
        onFilter,
        onSelectPaginateChange,
        onChangeSearchInput,
        onSubmitSearch,
        resetFilter,
    } = useTable<Major>();

    const {data, isLoading} = useQuery({
        queryKey: ["majors", ...Object.values(query)],
        queryFn: () => getAllMajors({limit: "5", ...query}),
        retry: 0,
    });

    const options: DefaultOptionType[] = [
        {value: "", label: <Tag color="blue">Tat ca</Tag>},
        { value: "false", label: <Tag color="green">Đang hoạt động</Tag> },
        { value: "true", label: <Tag color="red">Đã xoá</Tag> },
    ];
    return (
        <div>
          <h2 style={{ marginBottom: 16 }}>Quản lý chuyên ngành</h2>
          <Space
            style={{
              marginBottom: 16,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <SearchInput
                placeholder="Tìm kiếm theo mã, tên, mô tả..."
                onSearch={(e) => onSubmitSearch(e)}
                onChangeSearchInput={(value) =>
                  onChangeSearchInput(value, { enableOnChangeSearch: true })
                }
                defaultValue={query?.search}
                style={{ width: 300 }}
              />
              <Select
                allowClear
                value={query?.isDeleted}
                onChange={(value) => onFilter({ isDeleted: value })}
                placeholder="Trạng thái hoạt động"
                options={options}
                style={{
                  width: 150,
                }}
              />
              {Object.keys(query).some(
                (key) =>
                  !["page", "limit"].includes(key) &&
                  query[key] !== undefined &&
                  query[key] !== ""
              ) && (
                <Button onClick={() => resetFilter({ keepPageAndLimit: true })}>
                  <UndoOutlined />
                </Button>
              )}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <FormMajor>
                <Button type="primary">Thêm chuyên ngành</Button>
              </FormMajor>
            </div>
          </Space>
          <TableDisplay<Major>
            columns={MajorColumn(getSorterProps)}
            dataSource={data?.data}
            onFilter={onFilter}
            currentPage={data?.meta.page || 1}
            totalDocs={data?.meta.total}
            isLoading={isLoading}
            pageSize={data?.meta.limit}
            onSelectPaginateChange={onSelectPaginateChange}
          />
        </div>
      );

}

export default MajorManagermentPage