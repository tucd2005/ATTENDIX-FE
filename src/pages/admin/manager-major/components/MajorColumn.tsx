import React from 'react'
import { Major } from '../../../../common/types/Major'
import queryClient from '../../../../common/services/queryClient';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { restoreMajor, softDeleteMajor } from '../../../../common/services/majorServices';
import { Button, message, Popconfirm, Space, Tag } from 'antd';
import TextCell from '../../../../component/common/TextCell';
import FormMajor from './FormMajor';
import { DeleteOutlined, EditOutlined, RotateLeftOutlined } from '@ant-design/icons';

const MajorColumn = (
    getSorterProps: (field: keyof Major) => object
) => {
    const queryClient = useQueryClient();
    const deleteMutation = useMutation({
        mutationFn: softDeleteMajor,
        onSuccess: () => {
            message.success("Xoa chuyen nganh that bai ");
            queryClient.invalidateQueries({
                queryKey: ["majors"]
            })
        },
        onError: () => message.error("Xoa chuyen nganh that bai"),
    });

    const restoreMutation = useMutation({
        mutationFn: restoreMajor,
        onSuccess: () => {
            message.success("Khoi phuc chuyen nganh thanh cong");
            queryClient.invalidateQueries({
                queryKey: ["majors"]
            });
        },
        onError: () => message.error("Khoi phuc chuyen nganh that bai"),
    });
  return [
    {
      title: "Mã",
      dataIndex: "code",
      key: "code",
      width: 100,
      ...getSorterProps("code"),
    },
    {
      title: "Tên chuyên ngành",
      dataIndex: "name",
      key: "name",
      width: 200,
      render: (name: string) => <TextCell text={name} />,
      ...getSorterProps("name"),
    },
    {
      title: "Mô tả",
      dataIndex: "description",
      key: "description",
      render: (description: string) => <TextCell text={description} />,
    },
    {
      title: "Trạng thái",
      dataIndex: "deletedAt",
      key: "deletedAt",
      width: 120,
      render: (deletedAt: string | null) =>
        deletedAt ? (
          <Tag color="red">Đã xóa</Tag>
        ) : (
          <Tag color="green">Hoạt động</Tag>
        ),
    },
    {
      title: "Hành động",
      key: "action",
      width: 180,
      render: (_: any, record: Major) => (
        <Space>
          {!record.deletedAt && (
            <FormMajor majorEdit={record}>
              <Button type="link" disabled={!!record.deletedAt}>
                <EditOutlined /> Cập nhật
              </Button>
            </FormMajor>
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
      ),
    },
  ]
}

export default MajorColumn
