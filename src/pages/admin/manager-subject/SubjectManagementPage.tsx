import { useQuery } from "@tanstack/react-query";
import { useTable } from "../../../common/hooks/useTable";
import { Subject } from "../../../common/types/Subject";
import { getAllSubjects } from "../../../common/services/subjectService";
import Select, { DefaultOptionType } from "antd/es/select";
import { Button, Space, Tag } from "antd";
import SearchInput from "../../../component/common/SearchInput";
import { UndoOutlined } from "@ant-design/icons";
import FormSubject from "./components/FormSubject";
import TableDisplay from "../../../component/common/TableDisplay";
import SubjectColumn from "./components/SubjectColumn";

const SubjectManagementPage = () => {
    // Lấy các hàm cần thiết ở trong hook useTable để dùng cho component
    const {
      query,
      onFilter,
      onChangeSearchInput,
      onSubmitSearch,
      getSorterProps,
      onSelectPaginateChange,
      resetFilter,
    } = useTable<Subject>();
  
    // Query danh sách môn học
    const { data, isLoading } = useQuery({
      queryKey: ["subjects", ...Object.values(query)],
      queryFn: () => getAllSubjects({ limit: "5", ...query }),
    });
  
    const subjects = data?.data;
    const pagination = data?.meta;
  
    const options: DefaultOptionType[] = [
      { value: "", label: <Tag color="blue">Tất cả</Tag> },
      { value: "false", label: <Tag color="green">Đang hoạt động</Tag> },
      { value: "true", label: <Tag color="red">Đã xoá</Tag> },
    ];
    return (
      <div>
        <h2 style={{ marginBottom: 16 }}>Quản lý môn học</h2>
        <Space
          style={{
            marginBottom: 16,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <SearchInput
              defaultValue={query.search}
              onSearch={(value) => onSubmitSearch(value)}
              onChangeSearchInput={(value) =>
                onChangeSearchInput(value, { enableOnChangeSearch: true })
              }
              placeholder="Tìm kiếm theo mã, tên, mô tả..."
              style={{
                width: 300,
              }}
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
            <FormSubject>
              <Button type="primary">Thêm môn học</Button>
            </FormSubject>
          </div>
        </Space>
  
        <TableDisplay<Subject>
          columns={SubjectColumn(getSorterProps)}
          dataSource={subjects}
          isLoading={isLoading}
          currentPage={pagination?.page || 1}
          onFilter={onFilter}
          totalDocs={pagination?.total}
          pageSize={pagination?.limit}
          onSelectPaginateChange={onSelectPaginateChange}
        />
      </div>
    );
  };
  
  export default SubjectManagementPage;
  