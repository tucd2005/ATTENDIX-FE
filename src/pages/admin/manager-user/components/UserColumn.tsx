import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateBlockUser } from '../../../../common/services/userServices';
import { Button, message, Popconfirm, Popover, Space, Tag, Tooltip } from 'antd';
import { EditOutlined, EllipsisOutlined, EyeOutlined, LockOutlined, UnlockOutlined } from '@ant-design/icons';
import TextCell from '../../../../component/common/TextCell';
import { getColorByRole, translateRoles } from '../../../../common/utils/translateRoles';
import User from '../../../../common/types/user';
import ModalDetailUser from './ModalDetailUser';
import UserForm from './UserForm';

const UserColumn = (getSorterProps: (field: string) => object) => {
    const queryClient = useQueryClient();
    const lockMutation = useMutation({
        mutationFn: async (id: string) => await updateBlockUser(id, true),
        onSuccess: () => {
            message.success("khoa nguoi dung thanh cong");
            queryClient.invalidateQueries({ queryKey: ["users"]});
        },
        onError: () => message.error("MO khoa nguoi dung that bai")
    });

    const unlockMutation = useMutation({
        mutationFn: async (id: string) => await updateBlockUser(id, false), 
        onSuccess: () => {
            message.success("mo khoa nguoi dung thanh cong");
            queryClient.invalidateQueries({queryKey: ["users"]});
        },
        onError: () => message.error("Mo khoa nguoi dung that bai"),
    });
    return [
        {
          title: "Mã",
          dataIndex: "studentId",
          key: "studentId",
          render: (id: string) => <TextCell text={id} />,
          ...getSorterProps("studentId"),
        },
        {
          title: <p style={{ whiteSpace: "nowrap", margin: 0 }}>Tên người dùng</p>,
          dataIndex: "username",
          key: "username",
          wdith: 150,
          render: (userName: string) => <TextCell text={userName} />,
          ...getSorterProps("username"),
        },
        {
          title: "Email",
          dataIndex: "email",
          key: "email",
          width: 20,
          render: (email: string) => <TextCell text={email} />,
          ...getSorterProps("email"),
        },
        {
          title: "Họ tên",
          dataIndex: "fullname",
          key: "fullname",
          render: (fullName: string) => <TextCell text={fullName} />,
          ...getSorterProps("fullname"),
        },
        {
          title: "Vai trò",
          dataIndex: "role",
          key: "role",
          render: (role: string) => (
            <Tag color={getColorByRole(role)}>{translateRoles(role)}</Tag>
          ),
        },
        {
          title: "Trạng thái",
          dataIndex: "isBlocked",
          key: "isBlocked",
          render: (isBlocked: boolean, record: User) =>
            record.deletedAt ? (
              <Tag color="gray">Đã xóa</Tag>
            ) : isBlocked ? (
              <Tag color="red">Đã khóa</Tag>
            ) : (
              <Tag color="green">Hoạt động</Tag>
            ),
        },
        {
          title: "Hành động",
          key: "action",
          render: (_: any, record: User) => (
            <Space style={{
                display: 'flex',
                justifyContent: 'center',
                gap: 12
            }}>
              <Tooltip title="Xem chi tiết" >
               <ModalDetailUser userInfo={record}>
                 <EyeOutlined style={{ cursor: "pointer", color: 'blue', fontSize: 18 }} />
               </ModalDetailUser>
              </Tooltip>
              <Popover
                placement="bottomLeft"
                content={
                  <Space direction="vertical">
                    {!record.deletedAt && (
                      <UserForm userEdit={record}>
                        <Button
                          type="text"
                          icon={<EditOutlined />}
                          disabled={record.isBlocked}
                        >
                          Cập nhật
                        </Button>
                      </UserForm>
                    )}
                    {!record.deletedAt && !record.isBlocked && (
                      <Popconfirm
                        title="Bạn chắc chắn muốn khóa?"
                        onConfirm={() => lockMutation.mutate(record._id)}
                      >
                        <Button type="text" danger icon={<LockOutlined />}>
                          Khóa
                        </Button>
                      </Popconfirm>
                    )}
                    {!record.deletedAt && record.isBlocked && (
                      <Button
                        type="text"
                        icon={<UnlockOutlined />}
                        onClick={() => unlockMutation.mutate(record._id)}
                      >
                        Mở khóa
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
      ];
}

export default UserColumn
