import { useMutation, useQueryClient } from "@tanstack/react-query"
import { IClass } from "../../../../common/types/Classes";
import { restoreClass, softDeleteClass } from "../../../../common/services/classServices";
import { Button, message, Popconfirm, Popover, Space, Tag, Tooltip } from "antd";
import TextCell from './../../../../component/common/TextCell';
import { convertShiftToTime, DayOfWeekLabels, shiftColors } from "../../../../common/utils/convertShift";
import { formatDateToLocaleVN } from "../../../../common/utils/formatDate";
import { DayOfWeekEnum } from "../../../../common/types";
import { Link } from "react-router-dom";
import { DeleteOutlined, EditOutlined, EllipsisOutlined, EyeOutlined, RotateLeftOutlined } from "@ant-design/icons";
import FormClass from "./FormClass";

export const ColumnClass = (
    getSorterProps: (field: keyof IClass ) => object
) => {
    const queryClient = useQueryClient();

    const deleteMutation = useMutation({
        mutationFn: softDeleteClass,
        onSuccess: (data) => {
            message.success(data.message);
            queryClient.invalidateQueries({
                predicate: (query) => query.queryKey.includes("CLASSES"),
            });
        },
        onError: () => message.error("xoa chuyen nganh that bai")
    });

    const restoreMutation = useMutation({
        mutationFn: restoreClass,
        onSuccess: (data) => {
            message.success(data.message);
            queryClient.invalidateQueries({
                predicate: (query) => query.queryKey.includes("CLASSES"),
            });
        },
        onError: () => message.error("khoi phuc chuyen nganh that bai")
    });

    return [
        {
            title: <p style={{ whiteSpace: "nowrap", margin: 0}}>Ca</p>,
            dataIndex:"shift",
            key: "shift",
            width: 50,
            render: (name: string) => (
                <Tooltip title={convertShiftToTime(name)}>
                    <Tag color={shiftColors[name]}>
                        <TextCell text={name} />
                    </Tag>
                </Tooltip>
            ),
            ...getSorterProps("shift")
        },
        {
            title: <p style={{ whiteSpace: "nowrap", margin: 0 }}>Tên lớp</p>,
            dataIndex: "name",
            key: "name",
            width: 150,
            render: (name: string) => <TextCell text={name} />,
            ...getSorterProps("name"),
          },
          {
            title: <p style={{ whiteSpace: "nowrap", margin: 0 }}>Chuyên ngành</p>,
            dataIndex: "majorId",
            key: "major",
            width: 150,
            render: (marjor: { _id: string; name: string }) => (
              <TextCell text={marjor.name || "Chưa cập nhật"} />
            ),
          },
          {
            title: <p style={{ whiteSpace: "nowrap", margin: 0 }}>Môn học</p>,
            dataIndex: "subjectId",
            key: "subject",
            width: 150,
            render: (marjor: { _id: string; name: string }) => (
              <TextCell text={marjor.name || "Chưa cập nhật"} />
            ),
          },
          {
            title: <p style={{ whiteSpace: "nowrap", margin: 0 }}>Phòng học</p>,
            dataIndex: "room",
            key: "room",
            width: 120,
            render: (room: string, record: IClass) => {
              console.log(record);
              return (
                <Tooltip
                  title={record?.daysOfWeek
                    ?.map((day: number) => DayOfWeekLabels[day as DayOfWeekEnum])
                    .join(", ")}
                >
                  <Tag
                    color={
                      room.toString().toLowerCase() === "online" ? "blue" : "magenta"
                    }
                  >
                    <TextCell text={room} />
                  </Tag>
                </Tooltip>
              );
            },
          },
          {
            title: <p style={{ whiteSpace: "nowrap", margin: 0 }}>Giảng viên</p>,
            dataIndex: "teacherId",
            key: "teacher",
            width: 150,
            render: (teacherId: { id: string; username: string }) => (
              <TextCell text={teacherId?.username || "Chưa cập nhật"} />
            ),
          },
          {
            title: <p style={{ whiteSpace: "nowrap", margin: 0 }}>Trạng thái</p>,
            dataIndex: "deletedAt",
            key: "deletedAt",
            width: 150,
            render: (deletedAt: string | null) =>
              deletedAt ? (
                <Tag color="red">Đã xóa</Tag>
              ) : (
                <Tag color="green">Hoạt động</Tag>
              ),
          },
          {
            title: <p style={{ whiteSpace: "nowrap", margin: 0 }}>Ngày bắt đầu</p>,
            dataIndex: "startDate",
            key: "startDate",
            width: 150,
            render: (startDate: string) => (
              <TextCell text={formatDateToLocaleVN(startDate, false)} />
            ),
            ...getSorterProps("startDate"),
          },
      
          {
            title: "Hành động",
            key: "action",
            width: 150,
            render: (_: any, record: IClass) => (
              <Space
                style={{
                  display: "flex",
                  gap: 12,
                }}
              >
                <Tooltip title="Xem chi tiết">
                  <Link to={`/super-admin/classes/${record._id}`}>
                    <EyeOutlined
                      style={{ cursor: "pointer", color: "blue", fontSize: 18 }}
                    />
                  </Link>
                </Tooltip>
                <Popover
                  placement="bottomLeft"
                  content={
                    <Space direction="vertical">
                      {!record.deletedAt && (
                        <FormClass classEdit={record}>
                          <Button
                            type="text"
                            icon={<EditOutlined />}
                            disabled={!!record.deletedAt}
                          >
                            Cập nhật
                          </Button>
                        </FormClass>
                      )}
                      {!record.deletedAt ? (
                        <Popconfirm
                          title="Bạn chắc chắn muốn xóa?"
                          onConfirm={() => deleteMutation.mutate(record._id)}
                          okText="Xóa"
                          cancelText="Hủy"
                        >
                          <Button type="link" danger>
                            <DeleteOutlined /> Xoá
                          </Button>
                        </Popconfirm>
                      ) : (
                        <Button
                          type="link"
                          onClick={() => restoreMutation.mutate(record._id)}
                        >
                          <RotateLeftOutlined /> Khôi phục
                        </Button>
                      )}
                    </Space>
                  }
                  trigger="click"
                >
                  <EllipsisOutlined
                    style={{
                      fontSize: 24,
                    }}
                  />
                </Popover>
              </Space>
            ),
          },
    ]
}